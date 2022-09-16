/* eslint-disable no-param-reassign */
/* eslint-disable spaced-comment */
/* eslint-disable max-len */
/* eslint-disable import/first */
/* eslint-disable object-curly-newline */
/* eslint-disable import/prefer-default-export */
/* eslint-disable no-unused-vars */

import { indentLess, indentMore } from '@codemirror/commands';
import { acceptCompletion } from '@codemirror/autocomplete';

import * as cm6BasicFunctions from './cm6BasicFunctions';

// for key handler functions, returning true means all further calls are suspended
// the exact order on which key events are declared is the order in which they are executed
// and as soon as one of the events for that key returns true - all firther execution is suspended
// so if you want to disallow further execution (default or custom), return true
// all of this is per key press (or group go key presses)

// keys that require permissions from ModernEditor before they can be allowed in CM6
// ArrowUp, ArrowDown, Escape, Enter

const cmdMFunction = (cm, context) => {
  context.emitter.emit('pressed-keys', {
    id: context.pageId,
    parentId: context.parentId,
    isParentSynced: context.isParentSynced,
    componentId: context.isParentSynced ? context.parentId : context.pageId,
    context: {
      codeSelected: context.codeSelected,
    },
    keyCode: 'Cmd-M',
  });
  return true;
};

const cmdCFunction = (cm, context) => {
  context.emitter.emit('pressed-keys', {
    id: context.pageId,
    parentId: context.parentId,
    isParentSynced: context.isParentSynced,
    componentId: context.isParentSynced ? context.parentId : context.pageId,
    context: {
      codeSelected: context.codeSelected,
    },
    keyCode: 'Cmd-C',
  });
  return true;
};

const cmdAFunction = (cm, context) => {
  context.emitter.emit('pressed-keys', {
    id: context.pageId,
    parentId: context.parentId,
    isParentSynced: context.isParentSynced,
    componentId: context.isParentSynced ? context.parentId : context.pageId,
    context: {},
    keyCode: 'Cmd-A',
  });
  return !(context.isJSONCode || context.isSQLCode || context.isAPICode);
};

const shiftEnterFunction = (cm, context, direction: string | null = null) => {
  // if Code Cell is from JSON or SQL
  if (context.isJSONCode) {
    context.$emit('shift-enter', cm.state.sliceDoc());
    return true;
  }

  if (context.isSQLCode) {
    context.$emit('shift-enter', cm.state.sliceDoc());
    return true;
  }

  // if Code cell is from API component
  if (context.isAPICode) {
    // deploy api?
    context.showNotification({
      text: 'Can\t run code inside API component',
      // isError: true,
      hangTime: 2000,
    });
    return true;
  }

  const currPos = cm6BasicFunctions.getCursor(cm);
  // const codeFirst = context.pageObject(context.pageId).properties.code;
  const codeFirst = cm.state.sliceDoc();
  const codeSecond = '';
  const codeSelected = codeFirst;

  context.emitter.emit('pressed-keys', {
    id: context.pageId,
    componentId: context.componentId,
    coords: cm6BasicFunctions.coordsAtPos(cm, currPos),
    context: {
      currPos,
      codeFirst, // code for the first Code.vue
      codeSecond, // code for the second Code.vue
      codeSelected, // selected code,
      direction, // up means run this and all above, down means run this and all below, null means run just this one
    },
    keyCode: 'Shift-Enter',
  });
  return true;
};

const downKey = (cm, context) => {
  const currLineIndex = cm6BasicFunctions.getLineIndex(cm, cm6BasicFunctions.getCursor(cm));
  const lineCount = cm6BasicFunctions.getLineCount(cm);
  const atBoundary = currLineIndex === lineCount;
  const canEmitEvent = context.keyOverride || atBoundary;
  if (canEmitEvent) {
    context.emitter.emit('pressed-keys', {
      id: context.pageId,
      coords: null,
      context: {
        atBoundary,
        position: 'bottom',
      },
      keyCode: 'ArrowDown',
    });
  }
  return context.keyOverride;
};

const upKey = (cm, context) => {
  const currLineIndex = cm6BasicFunctions.getLineIndex(cm, cm6BasicFunctions.getCursor(cm));
  const atBoundary = currLineIndex === 1;
  const canEmitEvent = context.keyOverride || atBoundary;
  if (canEmitEvent) {
    context.emitter.emit('pressed-keys', {
      id: context.pageId,
      coords: null,
      context: {
        atBoundary,
        position: 'top',
      },
      keyCode: 'ArrowUp',
    });
  }
  return context.keyOverride;
};

const escapeKey = (cm, context) => {
  const canEmitEvent = context.keyOverride || !cm6BasicFunctions.isSomethingSelected(cm);
  if (canEmitEvent) {
    context.emitter.emit('pressed-keys', {
      id: context.pageId,
      coords: null,
      context: {},
      keyCode: 'Escape',
    });
  }
  return context.keyOverride;
};

const enterKey = (cm, context) => {
  const canEmitEvent = context.keyOverride;
  if (canEmitEvent) {
    context.emitter.emit('pressed-keys', {
      id: context.pageId,
      coords: null,
      context: {},
      keyCode: 'Enter',
    });
  }
  return context.keyOverride;
};

const backspaceKey = (cm, context) => {
  const currPos = cm6BasicFunctions.getCursor(cm);
  const currLineIndex = cm6BasicFunctions.getLineIndex(cm, currPos);
  const currLineContent = cm6BasicFunctions.getLineContent(cm, currLineIndex);
  const codeFull = cm.state.sliceDoc(); // used to be context.code, but now we access it directly
  const atBoundary = codeFull === '';
  const canEmitEvent = context.keyOverride || context.blockSelected || atBoundary;

  if (canEmitEvent) {
    context.emitter.emit('pressed-keys', {
      id: context.pageId,
      componentId: context.componentId,
      coords: null,
      context: {
        code: currLineContent,
        codeFull,
        atBoundary,
      },
      keyCode: 'Backspace',
    });
  }

  const returnFlag = atBoundary || context.blockSelected;
  // if component has no code in it, backspace should be blocked, or if blockSelected, backspace should be blocked
  return returnFlag;
};

const slashKey = (cm, context) => {
  const currPos = cm6BasicFunctions.getCursor(cm);

  // gettting the coordiantes of the slash - addin an offet to make it look aligned
  const coords = cm6BasicFunctions.coordsAtPos(cm, currPos);
  // coords.top += 18;
  // emitting the pressed-keys event to ModernEditor
  context.emitter.emit('pressed-keys', {
    id: context.pageId,
    coords,
    context: {
      currPos,
      codeFirst: cm6BasicFunctions.getRange(cm, { from: 0, to: currPos - 1 }),
      codeSecond: cm6BasicFunctions.getRange(cm, { from: currPos + 1, to: cm6BasicFunctions.getPosCount(cm) }),
      id: context.pageId,
      coords,
    },
    keyCode: 'Slash',
  });
  return false;
};

const customKeys = (context) => {
  const customKeymap = [
    { key: 'Mod-Shift-Enter', run: (cm) => shiftEnterFunction(cm, context, 'up') },
    { key: 'Alt-Shift-Enter', run: (cm) => shiftEnterFunction(cm, context, 'down') },
    { key: 'Shift-Enter', run: (cm) => shiftEnterFunction(cm, context) },
    { key: 'Mod-m', run: (cm) => cmdMFunction(cm, context) },
    { key: 'Mod-a', run: (cm) => cmdAFunction(cm, context) },
    { key: 'Mod-c', run: (cm) => cmdCFunction(cm, context) },
    { key: 'ArrowUp', run: (cm) => upKey(cm, context) },
    { key: 'ArrowDown', run: (cm) => downKey(cm, context) },
    // { key: '/', run: (cm) => slashKey(cm, context) },
    { key: 'Escape', run: (cm) => escapeKey(cm, context) },
    { key: 'Backspace', run: (cm) => backspaceKey(cm, context) },
    { key: 'Delete', run: (cm) => backspaceKey(cm, context) },
    { key: 'Enter', run: (cm) => enterKey(cm, context) },
    { key: 'Tab', run: acceptCompletion }, // this is to make sure we accept autocomplete on tab if it is showing
    { key: 'Tab', run: indentMore }, // regular tab behaviour - we will update this more when working with block params
    { key: 'Shift-Tab', run: indentLess }, // regular shift tab behaviour
  ];
  return customKeymap;
};

export { customKeys, slashKey };
