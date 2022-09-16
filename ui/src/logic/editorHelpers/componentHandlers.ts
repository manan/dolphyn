/* eslint-disable arrow-body-style */
/* eslint-disable no-console */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-return */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-continue */
/* eslint-disable no-restricted-syntax */

import { nextTick } from 'vue';
import { cloneDeep, isEqual, sum, uniq } from 'lodash';
import * as helpers from '@/helpers/commonFunctions';

import * as codeBlockFunctions from './codeBlockFunctions';
import type { codeObject, outputObject, scrollOptionsType } from './editor';

export const handleScroll = (context, idx, scrollOptions: scrollOptionsType = { block: 'center', behavior: 'smooth' }) => {
  if (idx === -1) return;
  const el = context.itemRefs[idx]?.$el;
  if (el == null) return;
  // console.log(idx);
  // console.log(context.itemRefs.map((x) => x?.$el));
  // console.log(el);
  // console.log(el.tagName);
  try {
    const elDims = el.getBoundingClientRect();
    const modernEditorDims = context.$refs.modernEditor.parentElement.getBoundingClientRect();
    if (elDims.bottom >= modernEditorDims.bottom || elDims.top <= modernEditorDims.top) {
      // console.log('newly added element is out of scroll view - needs to be scrolled in');
      // el.scrollIntoView({ block: 'center' });
      el.scrollIntoView(scrollOptions);
    }
  } catch (err) {
    console.log(err);
  }
};

export const getIndexForBlock = (context, componentId) => {
  if (context.blocks.indexOf(componentId) === -1) return -1;
  const indexList: number[] = [];
  context.blocks.forEach((x, i) => {
    if (x === componentId) {
      indexList.push(i);
    }
  });
  return indexList[0];
};

export const getComponentHeights = (context) => {
  const children = Array.from(context.$refs.modernEditor.children);
  // const children = context.$refs.modernEditor.children[0].children;
  const result: number[] = [];
  children.forEach((c: any) => {
    result.push(c.offsetHeight ?? 0);
  });
  return result;
};

export const getComponentOffsets = (context) => {
  let children = Array.from(context.$refs.modernEditor.children);
  if (context.tag === 'editor') {
    children = Array.from(context.$refs.modernEditor.children[0].children);
  }
  const result: number[] = [];
  children.forEach((c: any) => {
    result.push(c.offsetTop ?? 0);
  });
  return result;
};

export const getComponentThatMapsToClickUsingHeights = (context, dist) => {
  const heights = getComponentHeights(context);
  // console.log(heights);

  const offsets = getComponentOffsets(context);
  // console.log(offsets);

  let total = 0;
  let index = 0;
  while (total < dist && index < heights.length) {
    total += heights[index];
    index += 1;
  }
  let effectiveIndex = index - 1;
  if (dist === 0) {
    effectiveIndex = 0;
  }
  if (total < dist) {
    effectiveIndex = heights.length - 1;
  }
  // console.log({ effectiveIndex });
  return {
    index: effectiveIndex,
    blockId: context.blocks[effectiveIndex],
    dist,
    startY: sum(heights.slice(0, effectiveIndex)),
    endY: sum(heights.slice(0, effectiveIndex + 1)),
  };
};

// uses offsets - more accurate - becaue margin is handled naturally
export const getComponentThatMapsToClick = (context, dist) => {
  const offsets = getComponentOffsets(context);
  // console.log(offsets);
  let index = 0;
  while (index < offsets.length) {
    if (dist <= offsets[index]) break;
    index += 1;
  }

  if (index >= 1) {
    index -= 1;
  }

  return {
    index,
    blockId: context.blocks[index],
    dist,
    startY: offsets[index],
    endY: offsets[index + 1],
  };
};

export const doesBlockHaveCode = (context, id) => {
  const contains = context.contains(id) ?? [];
  let flag = false;
  contains.forEach((c) => {
    if (context.pageObject(c).pageType === 'code') {
      flag = true;
    }
  });
  return flag;
};

export const isWritableComponent = (context, id, type, subtype) => {
  if (type === 'embed' && subtype === 'md') return true;
  if (type === 'embed' && subtype === 'sql') {
    if ((context.outputs(id)?.sql?.sourceId ?? '') === '') return false;
    return true;
  }
  const isCodeOrAPI = ['code', 'api'].includes(type);
  if (isCodeOrAPI) return true;
  if (type === 'block' && doesBlockHaveCode(context, id)) return true;
  return false;
};

export const getIdForNextCodeComponent = (context, currentId, position = 'next') => {
  const allCodeComponentIds = context.blocks.filter((id) => isWritableComponent(context, id, context.pageObject(id).pageType, context.pageObject(id).pageSubtype));

  const allIndices = allCodeComponentIds.map((e, i) => (e === currentId ? i : '')).filter((f) => f !== '');
  if (allIndices.length === 0) return { newId: null };

  const idx = allIndices[0];
  if (idx == null) return { newId: null };

  if (position === 'previous') {
    if (idx === 0) return { newId: null };
    return { newId: allCodeComponentIds[idx - 1] };
  }

  if (position === 'next') {
    if (idx === allCodeComponentIds.length - 1) return { newId: null };
    return { newId: allCodeComponentIds[idx + 1] };
  }
  return { newId: null };
};

// position previous means check if previous id is of given page type
// position next means check if next id is of given page type
export const checkIfNextIdIsOfGivenType = (context, currentId, pageType, position = 'next') => {
  const idx = context.blocks.indexOf(currentId);
  if (idx === -1) return false;
  if (position === 'next') {
    if (idx === context.blocks.length - 1) return false;
    return context.pageObject(context.blocks[idx + 1]).pageType === pageType;
  }
  if (position === 'previous') {
    if (idx === 0) return false;
    return context.pageObject(context.blocks[idx - 1]).pageType === pageType;
  }
  return false;
};

export const isElementOutViewport = (el) => {
  const rect = el.getBoundingClientRect();
  // console.log(rect);
  return rect.bottom < 0 || rect.right < 0 || rect.left > window.innerWidth || rect.top > window.innerHeight;
};

export const isMarkdownComponent = (context, id) => context.pageObject(id).pageType === 'embed' && context.pageObject(id).pageSubtype === 'md';

export const isCodeComponent = (context, id) => context.pageObject(id).pageType === 'code';

export const isBlockComponent = (context, id) => context.pageObject(id).pageType === 'block';

export const isPureOutputComponent = (context, id) => context.pageObject(id).pageType === 'output' && (context.pageObject(id)?.properties?.outputs ?? {})?.data?.view == null;

export const isTableDisplayOnly = (context, id) => context.pageObject(id).pageType === 'output' && ((context.pageObject(id)?.properties?.outputs ?? {})?.data?.isDisplayOnly ?? false);

export const setOutputId = (context, reprId, outputId) => {
  const blockType = context.pageObject(reprId).pageType ?? '';
  if (blockType !== 'code' && blockType !== 'block') return;

  if (blockType === 'code') {
    if (context.configObject(reprId)?.outputId === outputId) return;
    context.$store.dispatch('modernPages/updateConfig', {
      pageId: reprId,
      config: {
        outputId,
      },
      isInApp: context.isInApp,
    });
    return;
  }

  const outputMap = context.configObject(reprId)?.outputMap ?? {};
  if (outputMap[context.pageId] === outputId) return;
  outputMap[context.pageId] = outputId;

  if (blockType === 'block') {
    context.$store.dispatch('modernPages/updateConfig', {
      pageId: reprId,
      config: {
        outputMap,
      },
      isInApp: context.isInApp,
    });
  }
};

// this function sets the inputId (codeId that led to the output) for a given outputId
export const setInputId = (context, outputId, inputId) => {
  context.$store.dispatch('modernPages/updateConfig', {
    pageId: outputId,
    config: {
      inputId,
    },
    isInApp: context.isInApp,
  });
};

export const getOutputId = (context, reprId) => {
  const blockType = context.pageObject(reprId).pageType ?? '';
  if (blockType !== 'code' && blockType !== 'block') return null;
  if (blockType === 'code') return context.configObject(reprId)?.outputId;
  if (blockType === 'block') return (context.configObject(reprId)?.outputMap ?? {})[context.pageId];
  return null;
};

export const getInputId = (context, reprId) => context.configObject(reprId)?.inputId;

export const doesCodeHaveOutput = (context, id) => getOutputId(context, id) != null;

// check if component with id is at the end of the document
export const nearTheEnd = (context, id) => {
  const isLastComponent = context.blocks.indexOf(id) === context.blocks.length - 1;
  const isComponentListEmpty = context.blocks.length === 0;
  return isLastComponent || isComponentListEmpty;
};

export const allowEmptyCodeIfNearTheEnd = () => false;

export const isComponentEligibleForDelete = (context, { componentId, editorId }) => {
  if (context.pageObject(componentId).parentId === editorId) return true;
  return false;
};

export const deepDelete = (context, { componentId }) => {
  const children = cloneDeep(context.contains(componentId) ?? []);
  // context.$store.dispatch('modernPages/deletePage', componentId);
  context.$store.dispatch('modernPages/deletePageInDBNotAsync', componentId);
  children.forEach((c) => {
    // check if child's parent is componentId
    if (context.pageObject(c).parentId === componentId) {
      deepDelete(context, { componentId: c });
    }
  });
};

export const deleteComponentsByIndex = (context, request) => {
  if (request.pageId !== context.pageId) return;
  const { indices } = request;
  if (indices == null || indices.length === 0) return;
  const tempBlocks = cloneDeep(context.blocks);
  const tempBlocksWanted = tempBlocks.filter((x, idx) => !indices.includes(idx));
  const tempBlocksUnwanted = tempBlocks.filter((x, idx) => indices.includes(idx));

  // console.log(JSON.stringify(tempBlocks));
  // console.log(JSON.stringify(tempBlocksWanted));
  // console.log(JSON.stringify(tempBlocksUnwanted));

  // update contains
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocksWanted });

  tempBlocksUnwanted.forEach((id) => {
    if (isComponentEligibleForDelete(context, { componentId: id, editorId: context.currPageId })) {
      deepDelete(context, { componentId: id });
    }
  });

  if (tempBlocksWanted.length === 0 && !request.overrideEmpty) {
    context.addNewCodeComponentAfter(-1);
  }
  if (context.widths) {
    for (const id of tempBlocksUnwanted) {
      delete context.widths[id];
    }
    context.$store.dispatch('modernPages/updateConfig', { pageId: context.pageId, config: { widths: context.widths } });
    helpers.normalize(context.widths);
  }
  // console.log(JSON.stringify(context.blocks));
};

export const deleteCodeComponent = (context, { componentId }) => {
  context.emitter.emit('replace-code', { id: componentId, code: '', from: 0, to: -1 });
};

export const deleteComponent = async (context, { componentId }) => {
  const idx = getIndexForBlock(context, componentId);
  // if index not found
  if (idx === -1) return;
  // if it's a code component - just empty it
  if (context.pageObject(componentId).pageType === 'code') {
    deleteCodeComponent(context, { componentId });
    return;
  }
  const tempBlocks = cloneDeep(context.blocks);
  tempBlocks.splice(idx, 1);
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });

  // delete page
  if (isComponentEligibleForDelete(context, { componentId, editorId: context.currPageId })) {
    deepDelete(context, { componentId });
  }
};

export const deleteMultipleComponents = async (context, selectedComponents) => {
  if (selectedComponents == null) return;
  if (selectedComponents.length === 0) return;
  if (selectedComponents.length === 1) {
    await deleteComponent(context, selectedComponents[0]);
    return;
  }
  const tempBlocks = cloneDeep(context.blocks);
  let minIndex = selectedComponents[0].index;
  const maxIndex = selectedComponents.slice(-1)[0].index;
  if (minIndex === 0 && maxIndex === context.blocks.length - 1) {
    minIndex = 1;
    tempBlocks.splice(minIndex, maxIndex - minIndex + 1);
    // update contains
    context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
    context.emitter.emit('replace-code', { id: selectedComponents[0].componentId, code: '', from: 0, to: -1 });
    return;
  }
  const blocksToBeDeleted = tempBlocks.splice(minIndex, maxIndex - minIndex + 1);
  // update contains
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });

  // in the removed blocks array, delete all components that are eligible for deltion
  blocksToBeDeleted.forEach((id) => {
    // if (context.pageObject(id).pageType !== 'block') {
    //   deepDelete(context, { componentId: id });
    // }
    if (isComponentEligibleForDelete(context, { componentId: id, editorId: context.currPageId })) {
      deepDelete(context, { componentId: id });
    }
  });
};

export const addNewComponent = (context, { codeFirst = null, codeFirstId, codeSecondId, componentId, addNext = false, deleteCodeFirst = false }) => {
  // only replace code if component is of type code? TODO
  if (context.pageObject(codeFirstId).pageType === 'code' && codeFirst != null) {
    context.emitter.emit('replace-code', { id: codeFirstId, code: codeFirst, from: 0, to: -1 });
  }

  const tempBlocks = cloneDeep(context.blocks);
  let idx = tempBlocks.indexOf(codeFirstId);
  if (idx === -1) {
    idx = tempBlocks.length - 1;
  }

  // decide how many indices to increment from code first
  // if addNext is true -> then incrementIndex is 1
  // if addNext is false and there is an output associated with codeFirst cell, then incrementIndex = 2
  const incrementIndex = 1;

  if (codeSecondId == null) {
    tempBlocks.splice(idx + incrementIndex, 0, componentId);
  } else {
    tempBlocks.splice(idx + incrementIndex, 0, componentId, codeSecondId);
  }

  if (deleteCodeFirst) {
    if (context.pageObject(codeFirstId).pageType === 'code'
      && (codeFirst === '' || codeFirst == null)
      && !doesCodeHaveOutput(context, codeFirstId)) {
      tempBlocks.splice(idx, 1);
      deepDelete(context, { componentId: codeFirstId });
    }
  }

  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
};

export const createOutput = async (context, { pageSubtype = null, fromDolphynComponent = false, code = '' }: outputObject) => {
  const componentId = await context.$store.dispatch('modernPages/createPage', {
    parentId: context.pageId,
    pageType: 'output',
    pageSubtype,
    properties: {
      code,
      fromDolphynComponent,
      outputs: {
        keys: [],
        newline: true,
        tempStr: '',
      },
    },
  });
  return componentId;
};

export const setCodeStatus = (context, reprId) => {
  const blockType = context.pageObject(reprId).pageType ?? '';
  if (blockType !== 'code') return;
  context.$store.dispatch('modernPages/updateConfig', {
    pageId: reprId,
    config: {
      codeStatus: 'completed',
    },
  });
};

export const runNonCodeComponent = async (context, reprId) => {
  const code = context.codeCalcForPage(reprId);
  const obj = context.pageObject(reprId);
  const { pageType, pageSubtype } = obj;
  const isOutput = pageType === 'output';
  const isTable = pageSubtype === 'table' && isOutput;
  const isChart = pageSubtype === 'chart' && isOutput;
  const isData = pageType === 'data';
  const isEmbed = pageType === 'embed';
  const isAPI = pageType === 'api';
  const isModel = pageType === 'model';
  const isModelEmbed = pageSubtype === 'model' && isEmbed;
  const isStatsBlock = pageSubtype === 'statsBlock';
  const isSQL = pageSubtype === 'sql';
  const isJSON = pageSubtype === 'json';
  const isRichText = pageSubtype === 'md';
  const isInput = pageSubtype === 'inputParameter';

  if (isRichText || isModel || isData || isAPI) return; // nothing to run really
  if (code === '') return;

  context.outputInputMap[reprId] = reprId;

  if (isTable) {
    // run code for table internally
    context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });
    // context.emitter.emit('run-code-for-dolphyn-process-result', {
    //   id: reprId,
    //   type: 'tableOps',
    //   pageId: context.pageId,
    //   code,
    //   context: {
    //     viewId: 'default',
    //   },
    // });
    await helpers.sleep(500);
    context.emitter.emit('refresh-table-dynamic', { id: reprId });
    return;
  }
  if (isChart) {
    // run code for chart internally
    context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });
    // const request = {
    //   code,
    //   id: reprId,
    //   pageId: context.pageId,
    //   type: 'chartOps',
    // };
    // context.emitter.emit('run-code-for-dolphyn-process-result', request);
    context.emitter.emit('run-block', { id: reprId });
    return;
  }
  if (isSQL) {
    // run code for sql internally
    context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });
    context.emitter.emit('run-block', { id: reprId });
    return;
  }
  if (isJSON) {
    // run code for json internally
    context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });
    context.emitter.emit('run-block', { id: reprId });
    return;
  }
  if (isModelEmbed) {
    // run code for model embed
    context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });
    context.emitter.emit('run-code-for-dolphyn-process-result', {
      code,
      pageId: context.pageId,
      id: reprId,
      type: 'saveModel',
    });
    return;
  }
  if (isStatsBlock) {
    // run code for stats block
    context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });
    context.emitter.emit('run-block', { id: reprId });
    return;
  }
  if (isInput) {
    context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });
    context.emitter.emit('run-code-for-dolphyn-process-result', {
      code,
      pageId: context.pageId,
      id: reprId,
      type: 'runInputParam',
    });
    return;
  }
};

// after a component is run, some cleanup may be required
// like where to send the focus of the editor, if we should add an extra code component below, etc
export const cleanupAfterRun = async (context, reprId) => {
  // if main page is presentation mode - do not cleanup
  if (context.page?.properties?.outputs?.presentationMode === true) return;
  await nextTick();
  const idx = context.blocks.indexOf(reprId);
  if (idx === context.blocks.length - 1 && !context.isInApp) {
    const codeSecondId = await context.createEmptyRichTextPage({ parentId: context.pageId });
    const tempBlocks = cloneDeep(context.blocks);
    tempBlocks.splice(idx + 1, 0, codeSecondId);
    context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks, sync: !context.isInApp });
    await nextTick();
    context.setBlockIdActive(context.blocks[idx + 1], 'top');
  } else {
    context.setBlockIdActive(context.blocks[idx + 1], 'bottom');
  }
  handleScroll(context, idx + 1);
};

export const runComponent = async (context, reprId, { codeFirst = null, codeToUse = null, codeSecond = null }: codeObject) => {
  const allBlocks = cloneDeep(context.blocks);
  if (allBlocks.indexOf(reprId) === -1) return;
  const obj = context.pageObject(reprId);
  const isCode = obj.pageType === 'code';
  const isBlock = obj.pageType === 'block';

  const isRunnableBlock = isCode || isBlock;
  if (!isRunnableBlock) {
    await runNonCodeComponent(context, reprId);
    return;
  }

  let code = obj.properties.code;
  if (isBlock) {
    code = await codeBlockFunctions.getCodeForCodeBlock(context, reprId);
  }

  if (code.trim() === '') return;

  codeFirst = codeFirst ?? code;
  codeSecond = codeSecond ?? '';
  codeToUse = codeToUse ?? code;

  setCodeStatus(context, reprId);
  context.$store.dispatch('misc/setBlockRunStatus', { id: reprId, status: 'inProgress' });

  // if code does not already have an output, create it
  if (!doesCodeHaveOutput(context, reprId)) {
    const componentId = await createOutput(context, { code: codeToUse });
    context.outputInputMap[componentId] = reprId;
    setOutputId(context, reprId, componentId);
    setInputId(context, componentId, reprId);
    await context.runCode(codeToUse, componentId);
    await cleanupAfterRun(context, reprId);
    return;
  }

  const componentId = getOutputId(context, reprId);
  context.outputInputMap[componentId] = reprId;
  context.$store.dispatch('modernPages/updateProperties', {
    pageId: componentId,
    properties: {
      code: codeToUse,
      fromDolphynComponent: false,
    },
    isInApp: context.isInApp,
  });
  context.$store.dispatch('modernPages/updateOutputs', {
    pageId: componentId,
    outputs: {
      keys: [],
      newline: true,
      tempStr: '',
    },
    replace: true,
    isInApp: context.isInApp,
  });

  setOutputId(context, reprId, componentId);
  setInputId(context, componentId, reprId);
  await context.runCode(codeToUse, componentId);
  await cleanupAfterRun(context, reprId);
  return;
};

export const mergeMultipleComponents = async (context, componentList) => {
  if (componentList.length === 0) return;

  // we will only merge under following conditions
  // - component list is made up of Code and Output components only
  // - it has more than one Code component
  // - it begins and ends with a Code component
  // - we will delete the Output components between them and merge all the Code components

  // is first component Code
  const isFirstCode = context.pageObject(componentList[0]).pageType === 'code';
  const isLastCode = context.pageObject(componentList[componentList.length - 1]).pageType === 'code';
  const numCodeComponents = componentList.filter((c) => context.pageObject(c).pageType === 'code').length;
  const moreThanOneCode = numCodeComponents > 1;
  const numOutputComponents = componentList.filter((c) => context.pageObject(c).pageType === 'output').length;
  const onlyCodeOrOutputs = componentList.length === (numCodeComponents + numOutputComponents);

  const continueMerging = isFirstCode && isLastCode && moreThanOneCode && onlyCodeOrOutputs;

  if (!continueMerging) {
    // if these conditions are not met - we show an notification to the user instead
    context.showNotification({
      text: 'Can\'t merge selection',
      // isError: true,
      hangTime: 2000,
    });
    return;
  }

  const codeComponents = componentList.filter((c) => context.pageObject(c).pageType === 'code');
  let allCode = '';
  codeComponents.forEach((c) => {
    const tempCode = context.pageObject(c)?.properties?.code;
    allCode = `${allCode}${tempCode}\n`;
  });
  // console.log(allCode);
  const idx1 = context.blocks.indexOf(codeComponents[0]);
  const idx2 = context.blocks.indexOf(codeComponents[codeComponents.length - 1]);
  const tempBlocks = cloneDeep(context.blocks);
  const blocksToBeDeleted = tempBlocks.splice(idx1 + 1, idx2 - idx1);
  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
  // await helpers.sleep(10);
  await nextTick();
  context.emitter.emit('replace-code', { id: codeComponents[0], code: allCode, from: 0, to: -1 });

  blocksToBeDeleted.forEach((id) => {
    // if (context.pageObject(id).pageType !== 'block') {
    //   deepDelete(context, { componentId: id });
    // }
    if (isComponentEligibleForDelete(context, { componentId: id, editorId: context.currPageId })) {
      deepDelete(context, { componentId: id });
    }
  });
  return;
};

export const duplicateComponents = async (context, idList, insertIndex = -1) => {
  idList = idList.filter((x) => context.blocks.indexOf(x) >= 0);
  if (idList.length === 0) return;

  const indexList = idList.map((x) => context.blocks.indexOf(x));
  const lastIndex = indexList.slice(-1)[0];

  if (insertIndex === -1) {
    insertIndex = lastIndex + 1;
  }

  const newIdList: string[] = [];

  for (let i = 0; i < idList.length; i += 1) {
    const newPageId = await context.$store.dispatch('modernPages/duplicatePage', { pageId: idList[i] });

    // if this page has an output, duplicate it as well - and update refs correctly as well
    const outputId = getOutputId(context, newPageId);
    if (outputId != null) {
      const newOutputId = await context.$store.dispatch('modernPages/duplicatePage', { pageId: outputId });
      setOutputId(context, newPageId, newOutputId);
      setInputId(context, newOutputId, newPageId);
    }
    newIdList.push(newPageId);
  }

  const tempBlocks = cloneDeep(context.blocks);
  tempBlocks.splice(insertIndex, 0, ...newIdList);

  context.$store.dispatch('modernPages/updateContains', { pageId: context.pageId, contains: tempBlocks });
};

export const switchRichTextType = (context, cellId) => {
  const page = context.pageObject(cellId);
  const isRichText = page?.pageType === 'embed' && page?.pageSubtype === 'md';
  if (!isRichText) return;
  const textType = page?.properties?.outputs?.textType;
  if (textType === 'callout') {
    context.$store.dispatch('modernPages/updateOutputs', {
      pageId: cellId,
      outputs: {
        ...page?.properties?.outputs,
        textType: 'text',
      },
    });
    return;
  }
  context.$store.dispatch('modernPages/updateOutputs', {
    pageId: cellId,
    outputs: {
      ...page?.properties?.outputs,
      textType: 'callout',
      bgColorId: page?.properties?.outputs?.bgColorId ?? 'blue',
    },
  });
};
