/* eslint-disable no-param-reassign */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-unused-vars */

import * as helpers from '@/helpers/commonFunctions';

const constructMessage = (msgType, content) => {
  const msg = {
    header: {
      msg_id: helpers.guid(),
      username: '',
      session: '',
      msg_type: msgType,
      version: '5.3',
    },
    metadata: {},
    content,
    channel: 'shell',
    buffers: [],
    parent_header: {},
  };
  return msg;
};

const sendShellMessage = (msgType, content, callbacks) => {
  const msg = constructMessage(msgType, content);
  return msg;
};

const kernelQuery = (context, code, currPos, callback) => {
  let callbacks;
  if (callback) {
    callbacks = { shell: { reply: callback } };
  }

  const content = {
    code,
    cursor_pos: currPos,
    silent: false,
    store_history: false,
    user_expressions: {},
    allow_stdin: false,
  };

  return sendShellMessage('complete_request', content, callbacks);
};

const parseKernelOutputForAutoComplete = (context, jsonData) => {
  let autoCompleteMatches = [];
  autoCompleteMatches = jsonData.content?.metadata?._jupyter_types_experimental;
  if (autoCompleteMatches == null) {
    autoCompleteMatches = [];
  }
  // autoCompleteMatches = autoCompleteMatches.filter(
  //   (x) => x.type !== '<unknown>' || (x.text.includes('.csv') && x.text.includes('.py')),
  // );
  autoCompleteMatches = autoCompleteMatches.filter(
    (x) => x.type !== '<unknown>',
  );
  // console.log(autoCompleteMatches);
  autoCompleteMatches = autoCompleteMatches.map((x) => {
    let shortcut = x.type;
    if (shortcut === 'instance') {
      shortcut = 'class';
    }
    if (shortcut === 'statement') {
      shortcut = 'keyword';
    }
    shortcut = `${shortcut.charAt(0).toUpperCase()}${shortcut.slice(1)}`;
    if (x.text.includes('.csv') && x.type === '<unknown>') {
      shortcut = 'file';
    }
    if (x.text.includes('.py') && x.type === '<unknown>') {
      shortcut = 'file';
    }
    const allowedShortcuts = ['class', 'function', 'keyword', 'variable', 'module'];
    if (!allowedShortcuts.includes(shortcut)) {
      shortcut = 'keyword';
    }
    return {
      label: x.text,
      type: shortcut,
    };
  });
  // console.log(autoCompleteMatches);
  context.$store.dispatch('editor/setAutoCompleteListFromJupyter', autoCompleteMatches);
};

// this function can be used to figure out when we should show filenames in autocomplete
const ifFilenamesShown = (context) => {
  const { line } = context.editor.getCursor();
  const code = context.editor.getLine(line).trim();
  const hasImport = code.startsWith('import ') || code.includes(' import ');
  const hasWith = code.startsWith('with ') || code.includes(' with ');
  const hasFrom = code.startsWith('from ') || code.includes(' from ');
  const hasLoad = code.startsWith('load(') || code.includes('.load(');
  const hasDump = code.startsWith('dump(') || code.includes('.dump(');
  const hasSave = code.startsWith('save(') || code.includes('.save(');
  const flagForFileAutoComplete = hasImport || hasWith || hasFrom || hasLoad || hasDump || hasSave;
  let fileContext = '';
  if (hasImport || hasFrom) {
    fileContext = 'file';
  } else if (hasWith) {
    fileContext = 'data';
  } else if (hasLoad || hasDump || hasSave) {
    fileContext = 'model';
  }
  return { flagForFileAutoComplete, fileContext };
};

export default {
  kernelQuery,
  parseKernelOutputForAutoComplete,
};
