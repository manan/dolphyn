/* eslint-disable no-param-reassign */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-restricted-globals */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */

import { cloneDeep } from 'lodash';
import { nextTick } from 'vue';
import { isObjectNullOrEmpty, sleep } from '@/helpers/commonFunctions';
import * as componentHandlers from './componentHandlers';
import * as mouseHandlers from './mouseHandlers';

const isTFLogString = (str) => {
  const regex = /[\b]*\s*\d+\/\d+ \[=+\] - \d+s \d+[a-z]+\/step -/;
  const regex2 = /Epoch \d+\/\d+/;
  const regex3 = /[\b]*\s*\d+\/\d+ \[=+\] - ETA: \d+s -/;
  return regex.test(str.trim()) || regex2.test(str.trim()) || regex3.test(str.trim());
  // logger.log(str);
  // return false;
};

const outputStringType = (str) => {
  if (isTFLogString(str)) {
    return 'tfLogString';
  }
  // console.log(`****NOT TF STRING***** ${str}`);
  return 'string';
};

const addKeyToOutput = (context, id, newKey) => {
  if (context.pageObject(id).properties.outputs.keys.includes(newKey)) { return; }
  const tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
  tempOutputs.keys.push(newKey);
  context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
};

const buildTFHistory = (context, id, logStr) => {
  const logStrArray = logStr.replace('↵', '\n').split('\n');
  const tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
  if (tempOutputs.tfLogString == null) {
    tempOutputs.tfLogString = logStrArray;
  } else {
    tempOutputs.tfLogString.push(...logStrArray);
  }
  context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
};

const buildStrArray = (context, id, logStr) => {
  // console.log('inside buildStrArray');
  const logStrArray = logStr.replace('↵', '\n').split('\n');
  const tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
  if (tempOutputs.string == null) {
    tempOutputs.string = logStrArray;
  } else {
    tempOutputs.string.push(...logStrArray);
  }
  // console.log(tempOutputs);
  context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
};

const handleIncompleteStr = (context, id, logStr) => {
  // console.log('inside handleIncompleteStr');
  const logStrArray = logStr.replace('↵', '\n').split('\n');
  const tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
  if (tempOutputs.string == null) {
    tempOutputs.string = logStrArray;
  } else {
    const a = tempOutputs.string;
    const b = logStrArray;
    const al = a.length;
    // tempOutputs.string = [...(a.slice(0, al - 1)), ...b];
    tempOutputs.string = [...(a.slice(0, al)), ...b];
  }
  // console.log(tempOutputs);
  context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
};

const bundleStrings = (context, id, logStr) => {
  // console.log('inside bundleStrings');
  const logStrArray = logStr.replace('↵', '\n').split('\n');
  const endsWithNewline = logStrArray.slice(-1)[0] === '';
  const tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
  const existingNewlineFlag = tempOutputs.newline;
  if (endsWithNewline && existingNewlineFlag) {
    return logStr;
  }

  if (endsWithNewline && !existingNewlineFlag) {
    tempOutputs.newline = true;
    const { tempStr } = tempOutputs;
    tempOutputs.tempStr = '';
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    return `${tempStr} ${logStr}`;
  }

  if (!endsWithNewline) {
    tempOutputs.tempStr += `${logStr} `;
    tempOutputs.newline = false;
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    return null;
  }

  return null;
};

const processIncomingString = (context, id, strType, str) => {
  if (strType === 'string') {
    buildStrArray(context, id, str);
  } else if (strType === 'tfLogString') {
    buildTFHistory(context, id, str);
  }
};

const handleSubStrings = (logStr) => {
  const logStrArray = logStr.replace('↵', '\n').split('\n');
  return outputStringType(logStrArray[0]);
};

const aggregateDataOutput = (context, id, incoming) => {
  // console.log('inside aggregateDataOutput');
  const tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
  if (isObjectNullOrEmpty(tempOutputs.data)) {
    tempOutputs.data = {};
    // looking up fromDolphynComponent key in outputModel for output id
    // and setting isDisplayOnly flag based on it
    // DEBT use the source field in properties instead of the fromDolphynComponent field
    const isDisplayOnly = !(context.pageObject(id).properties.fromDolphynComponent);
    tempOutputs.data.isDisplayOnly = isDisplayOnly;
  }

  if (incoming.data.view) {
    tempOutputs.data.id = id;
    tempOutputs.data.view = incoming.data.view;
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    return;
  }

  if (incoming.data.plain != null) {
    tempOutputs.data.plain = incoming.data.plain;
  }

  if (incoming.data.html != null) {
    tempOutputs.data.html = incoming.data.html;
  }

  context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
};

export const deleteOutput = async (id, context) => {
  // get corresponding code component for the output, and set its outputId to null
  const { inputId } = context.configObject(id);
  if (inputId != null) {
    // console.log(inputId);
    componentHandlers.setOutputId(context, inputId, null);
  }

  const page = context.pageObject(id);
  const isAPI = page?.pageType === 'api';
  // remove page as a child
  await componentHandlers.deleteComponent(context, { componentId: id });
  // destroy api if page is api
  if (isAPI) {
    context.$store.dispatch('apiStore/destroyAPI', { apiId: id });
  }

  if (context.blocks.length === 0) {
    await context.addNewDefaultComponentAfter(-1);
  }
};

export const duplicateOutput = async (id, context) => {
  const newPageId = await context.$store.dispatch('modernPages/duplicatePage', { pageId: id });
  const idx = componentHandlers.getIndexForBlock(context, id);
  if (idx === -1) return;
  const tempBlocks = cloneDeep(context.blocks);
  tempBlocks.splice(idx + 1, 0, newPageId);
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
};

export const getUnfinishedOutputs = (context) => {
  const outputIds = []; // DEBT
  const loadingOutputIds = outputIds.filter((x) => context.pageObject(x).properties.outputs.status !== 'idle');
  return loadingOutputIds;
};

export const setErrorForIncompleteOutputs = (context, message) => {
  const loadingOutputs = getUnfinishedOutputs(context);
  loadingOutputs.forEach((id) => {
    const tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
    tempOutputs.error = {
      ename: 'Disconnected',
      evalue: message,
    };
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
  });
};

export const handleRunStatus = (context, inputId, opIncoming) => {
  if (opIncoming.status != null) {
    if (opIncoming.status === 'idle' && !opIncoming.error && context.blockRunStatus[inputId] === 'inProgress') {
      context.$store.dispatch('misc/setBlockRunStatus', { id: inputId, status: 'success' });
      return;
    }
  }
  if (opIncoming.error || opIncoming.status === 'restarting') {
    context.$store.dispatch('misc/setBlockRunStatus', { id: inputId, status: 'error' });
  }
};

export const updatePropsData = async (context, id, opIncoming) => {
  let tempOutputs;

  if (opIncoming.status != null) {
    tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
    tempOutputs.status = opIncoming.status;
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    if (opIncoming.status === 'idle' && !opIncoming.error && context.blockRunStatus[context.outputInputMap[id]] === 'inProgress') {
      context.$store.dispatch('misc/setBlockRunStatus', { id: context.outputInputMap[id], status: 'success' });
    }
  }

  tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);

  let strType = 'string';
  if (opIncoming.string) {
    const existingNewlineFlag = tempOutputs.newline;
    const bundleString = bundleStrings(context, id, opIncoming.string);
    // null value of bundleString means incoming string does not end in a new line
    if (bundleString == null) {
      const tempStrType = handleSubStrings(opIncoming.string);
      if (tempStrType === 'tfLogString') return;
      if (tempStrType === 'string') {
        addKeyToOutput(context, id, 'string');
        handleIncompleteStr(context, id, opIncoming.string);
      }
    } else {
      strType = outputStringType(bundleString);
      addKeyToOutput(context, id, strType);
      if (strType === 'string' && !existingNewlineFlag) {
        handleIncompleteStr(context, id, opIncoming.string);
      } else {
        processIncomingString(context, id, strType, bundleString);
      }
    }
    return;
  }

  if (opIncoming.warning) {
    addKeyToOutput(context, id, 'warning');
    tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
    tempOutputs.warning = opIncoming.warning;
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    return;
  }
  if (opIncoming.error) {
    addKeyToOutput(context, id, 'error');
    tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
    tempOutputs.error = opIncoming.error;
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    context.$store.dispatch('misc/setBlockRunStatus', { id: context.outputInputMap[id], status: 'error' });
    return;
  }
  if (opIncoming.image) {
    addKeyToOutput(context, id, 'image');
    tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
    tempOutputs.image = opIncoming.image;
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    return;
  }
  if (!isObjectNullOrEmpty(opIncoming.data)) {
    addKeyToOutput(context, id, 'data');
    tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
    aggregateDataOutput(context, id, opIncoming);
    return;
  }
  if (opIncoming.status === 'restarting') {
    addKeyToOutput(context, id, 'error');
    tempOutputs = cloneDeep(context.pageObject(id).properties.outputs);
    tempOutputs.error = {
      ename: 'Disconnected',
      evalue: 'Client lost connection to kernel, try re-running.',
    };
    context.$store.dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempOutputs, isInApp: context.isInApp });
    context.$store.dispatch('misc/setBlockRunStatus', { id: context.outputInputMap[id], status: 'error' });
  }
};

export const addEmptyTable = async (context, helperContext) => {
  const { id } = helperContext;
  const codeSecond = '';
  const componentId = await context.$store.dispatch('modernPages/createPage', {
    parentId: context.pageId,
    pageType: 'output',
    pageSubtype: 'table',
    properties: {
      code: '',
      fromDolphynComponent: true,
      outputs: {
        keys: ['data'],
        newline: true,
        tempStr: '',
        data: { view: 'table', isDisplayOnly: false },
        status: 'idle',
      },
    },
  });

  await context.$store.dispatch('modernPages/updateOutputs', {
    pageId: componentId,
    outputs: {
      data: { view: 'table', id: componentId, isDisplayOnly: false },
    },
    isInApp: context.isInApp,
  });

  const dataObj = {
    id: componentId,
    parentId: context.pageId,
    dataArray: [],
    codeForTable: '',
    rawString: '',
    headerType: [],
    totalRows: 0,
    origin: {
      source: 'dolphyn',
    },
  };

  await context.$store.dispatch('modernTables/updateOutputAsTable', dataObj);

  let codeSecondId = null;
  // add the second code (it's an empty component) only if we are at the end
  if (componentHandlers.nearTheEnd(context, id) && componentHandlers.allowEmptyCodeIfNearTheEnd()) {
    codeSecondId = await context.createEmptyRichTextPage({ parentId: context.pageId });
  }

  componentHandlers.addNewComponent(context, { codeFirst: context.codeForPageAggregate(id), codeFirstId: id, codeSecondId, componentId, deleteCodeFirst: true });
  await nextTick();
  // await sleep(100);
  mouseHandlers.handleScroll(context, context.blocks.indexOf(componentId));
  return componentId;
};

export const addFullTable = async (context, { dataArray = [], codeForTable = '', headerType = [], dfName = '', totalRows = 0, origin = { source: 'dolphyn' }, composite, query, idAbove }) => {
  const codeSecond = '';
  const componentId = await context.$store.dispatch('modernPages/createPage', {
    parentId: context.pageId,
    pageType: 'output',
    pageSubtype: 'table',
    properties: {
      code: codeForTable,
      fromDolphynComponent: true,
      outputs: {
        keys: ['data'],
        newline: true,
        tempStr: '',
        data: { view: 'table', isDisplayOnly: false },
        status: 'idle',
      },
    },
  });

  await context.$store.dispatch('modernPages/updateOutputs', {
    pageId: componentId,
    outputs: {
      data: { view: 'table', id: componentId, isDisplayOnly: false },
      composite,
      query,
    },
    isInApp: context.isInApp,
  });

  const dataObj = {
    id: componentId,
    parentId: context.pageId,
    dataArray,
    codeForTable,
    rawString: '',
    headerType,
    totalRows,
    origin,
    dfName,
  };

  await context.$store.dispatch('modernTables/updateOutputAsTable', dataObj);

  let codeSecondId = null;
  // add the second code (it's an empty component) only if we are at the end
  if (componentHandlers.nearTheEnd(context, idAbove) && componentHandlers.allowEmptyCodeIfNearTheEnd()) {
    codeSecondId = await context.createEmptyRichTextPage({ parentId: context.pageId });
  }

  componentHandlers.addNewComponent(context, { codeFirst: context.codeForPageAggregate(idAbove), codeFirstId: idAbove, codeSecondId, componentId, deleteCodeFirst: true });
  await nextTick();
  await sleep(100);
  const element = document.querySelector(`*[data-block-id="${componentId}"]`);
  mouseHandlers.handleScrollForElement(context, element);
  return componentId;
};

export const updateTableWithNewDataOld = async (context, { tableId, composite, query, codeForTable, totalRows }) => {
  await context.$store.dispatch('modernTables/resetTable', { id: tableId, userId: context.userData.userId });
  const views = context.views(tableId);
  const headersForTable = context.headersFromTableDock(tableId);
  Object.keys(views).forEach((v) => {
    if (v == null) return;
    context.$store.dispatch('modernTables/resetView', { id: tableId, viewId: v, headersForTable });
  });

  // console.log(context.pageObject(tableId));

  const compositeWrapped = {};
  const columnIdFirst = context.headerIDsFromTableDock(tableId)[composite.index ?? 1];
  if (columnIdFirst != null) {
    compositeWrapped[columnIdFirst] = composite;
  }
  // console.log(`adding composite for column ${columnIdFirst}`);
  await context.$store.dispatch('modernPages/updateOutputs', {
    pageId: tableId,
    outputs: {
      composite: compositeWrapped,
      query,
    },
    isInApp: context.isInApp,
  });

  // console.log(context.pageObject(tableId)?.properties?.outputs);

  await context.$store.dispatch('modernTables/setPropertyForTable', { id: tableId, name: 'codeForTable', value: codeForTable });

  await context.$store.dispatch('modernTables/setPropertyForView', { id: tableId, name: 'totalRows', value: totalRows });

  // console.log(context.pageObject(tableId)?.properties?.outputs?.tableInfo?.codeForTable);

  await context.$store.dispatch('modernTables/saveTableStateInDB', { id: tableId });
  await context.$store.dispatch('modernTables/getNewBatchData', { id: tableId, level: 'table' });

  await nextTick();
  await sleep(100);
  const element = document.querySelector(`*[data-block-id="${tableId}"]`);
  mouseHandlers.handleScrollForElement(context, element);
  return tableId;
};

export const updateTableWithNewData = async (context, { tableId, composite, query, codeForTable, totalRows, hasCompositeColumns }) => {
  const compositeWrapped = {};

  if (hasCompositeColumns) {
    const columnIdFirst = context.headerIDsFromTableDock(tableId)[composite.index ?? 1];
    if (columnIdFirst != null) {
      compositeWrapped[columnIdFirst] = composite;
    }
  }

  // console.log(`adding composite for column ${columnIdFirst}`);
  await context.$store.dispatch('modernPages/updateOutputs', {
    pageId: tableId,
    outputs: {
      composite: compositeWrapped,
      query,
    },
    isInApp: context.isInApp,
  });

  // console.log(context.pageObject(tableId)?.properties?.outputs);

  await context.$store.dispatch('modernTables/setPropertyForTable', { id: tableId, name: 'codeForTable', value: codeForTable });
  await context.$store.dispatch('modernTables/setPropertyForView', { id: tableId, name: 'totalRows', value: totalRows });

  // console.log(context.pageObject(tableId)?.properties?.outputs?.tableInfo?.codeForTable);
  await context.$store.dispatch('modernTables/updateCodeForTableDynamic', { id: tableId });
  await context.$store.dispatch('modernTables/saveTableStateInDB', { id: tableId });
  await context.$store.dispatch('modernTables/getNewBatchData', { id: tableId, level: 'table' });

  await nextTick();
  await sleep(100);
  const element = document.querySelector(`*[data-block-id="${tableId}"]`);
  mouseHandlers.handleScrollForElement(context, element);
  return tableId;
};

export const addEmptyChart = async (context, helperContext) => {
  const { id } = helperContext;
  const codeSecond = '';
  const componentId = await context.$store.dispatch('modernPages/createPage', {
    parentId: context.pageId,
    pageType: 'output',
    pageSubtype: 'chart',
    properties: {
      code: '',
      fromDolphynComponent: true,
      outputs: {
        keys: ['data'],
        newline: true,
        tempStr: '',
        data: { view: 'chart', isDisplayOnly: false },
        status: 'idle',
      },
    },
  });

  await context.$store.dispatch('modernPages/updateOutputs', {
    pageId: componentId,
    outputs: {
      data: { view: 'chart', id: componentId, isDisplayOnly: false },
    },
    isInApp: context.isInApp,
  });

  const dataObj = {
    id: componentId,
    parentId: context.pageId,
    dataArray: [],
    codeForTable: '',
    rawString: '',
    headerType: [],
    totalRows: 0,
    origin: {
      source: 'dolphyn',
    },
  };

  await context.$store.dispatch('modernTables/updateOutputAsTable', dataObj);

  let codeSecondId = null;
  // add the second code (it's an empty component) only if we are at the end
  if (componentHandlers.nearTheEnd(context, id) && componentHandlers.allowEmptyCodeIfNearTheEnd()) {
    codeSecondId = await context.createEmptyRichTextPage({ parentId: context.pageId });
  }

  context.$store.dispatch('modernTables/updateDataIdForChart', { id: componentId, name: '', parentId: context.pageId });

  componentHandlers.addNewComponent(context, { codeFirst: context.codeForPageAggregate(id), codeFirstId: id, codeSecondId, componentId, deleteCodeFirst: true });
  await nextTick();
  // await sleep(100);
  mouseHandlers.handleScroll(context, context.blocks.indexOf(componentId));
  return componentId;
};
