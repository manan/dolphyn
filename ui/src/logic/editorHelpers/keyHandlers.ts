/* eslint-disable no-console */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-return */

import { cloneDeep } from 'lodash';

import * as helpers from '@/helpers/commonFunctions';
import * as logger from '@/utilities/logger';

import * as componentHandlers from './componentHandlers';
import * as commandHandlers from './commandHandlers';
import * as selection from './selection';
import * as mouseHandlers from './mouseHandlers';
import type { componentSlotObject } from './editor';

export const handleSlash = (vueContext, request) => {
  if (!vueContext.permissions.code.edit) return;
  let { coords } = request;
  const { context } = request;

  coords = helpers.cursorRectInWindow(coords);
  context.coords = coords; // persist new coords in context of slash helper - this will help when showing context list

  if (vueContext.showingSlashHelper) return;

  vueContext.emitter.emit('show-command-window', coords);
  vueContext.showingSlashHelper = true;
  vueContext.slashHelperContext = context;
  return;
};

// used for merging cells
export const handleCmdM = async (vueContext, request) => {
  if (!vueContext.permissions.code.edit) return;
  const idx = componentHandlers.getIndexForBlock(vueContext, request.componentId);
  const componentObject = vueContext.pageObject(request.componentId);

  // if component is not Code.vue return
  if (componentObject.pageType !== 'code') return;

  if (!vueContext.blockSelections[idx]) return;

  const selectedBlocks = vueContext.blocks.filter((x, i) => vueContext.blockSelections[i]);
  await componentHandlers.mergeMultipleComponents(vueContext, selectedBlocks);
  return;
};

// used for copying text
export const handleCmdC = (vueContext, request) => {
  const { context } = request;
  const idx = componentHandlers.getIndexForBlock(vueContext, request.componentId);
  // const componentObject = vueContext.pageObject(request.componentId);
  let { codeSelected } = context;
  if (vueContext.blockSelections[idx]) {
    // select the whole
    // codeSelected = vueContext.pageObject(request.componentId)?.properties?.code ?? '';
    codeSelected = vueContext.codeForPageAggregate(vueContext.blocks[idx]) ?? '';
  }
  navigator.clipboard.writeText(codeSelected).then(() => {
    logger.log('Async: Copying to clipboard was successful!');
  }, () => {
    logger.log('Async: Could not copy text: ');
  });
  return;
};

// used for selecting all text
export const handleCmdA = (vueContext, request) => {
  const idx = componentHandlers.getIndexForBlock(vueContext, request.componentId);
  const componentObject = vueContext.pageObject(request.componentId);

  // if inside json component - do not continue
  if (componentObject.pageType === 'embed' && componentObject.pageSubtype === 'json') return;

  // if inside sql component do not continue
  if (componentObject.pageType === 'embed' && componentObject.pageSubtype === 'sql') return;

  // if inside api component do not continue
  if (componentObject.pageType === 'api') return;
  vueContext.$store.dispatch('editor/setBlockSelections', Object.fromEntries(vueContext.nestedBlocks.map((blockId) => [blockId, true])));
  return;
};

// used to run code
export const handleShiftEnter = async (vueContext, request) => {
  if (!vueContext.permissions.code.edit) return;

  const { keyCode, context, reprId, id } = request;

  const { codeFirst, codeSecond, codeSelected, direction } = context;

  // check if direction of shift enter is up
  // it means run this cell and all above
  if (direction === 'up') {
    const idx = vueContext.blocks.indexOf(request.componentId);
    if (idx === -1) return;
    const selectedComponents = cloneDeep(vueContext.blocks.filter((x, i) => (i <= idx)));
    await commandHandlers.runMultipleBlocks(vueContext, selectedComponents);
    return;
  }

  // check if direction of shift enter is down
  // it means run this cell and all below
  if (direction === 'down') {
    const idx = vueContext.blocks.indexOf(request.componentId);
    if (idx === -1) return;
    const selectedComponents = cloneDeep(vueContext.blocks.filter((x, i) => (i >= idx)));
    await commandHandlers.runMultipleBlocks(vueContext, selectedComponents);
    return;
  }

  // otherwise this is a regular shift enter
  let codeToUse = codeFirst;
  if (vueContext.showingSelectionMenu) {
    codeToUse = codeSelected;
  }
  if (codeToUse.trim() === '' && !vueContext.blockSelections.some((x) => x)) {
    vueContext.showNotification({
      text: 'Can\'t run empty code',
      hangTime: 2000,
    });
    return;
  }

  // check if components are selected - if yes, just call the routine that runs selected components
  if (vueContext.blockSelections.some((x) => x)) {
    const selectedComponents: string[] = [];
    vueContext.blockSelections.forEach((c, i) => {
      if (c) {
        selectedComponents.push(vueContext.blocks[i]);
      }
    });
    await commandHandlers.runMultipleBlocks(vueContext, selectedComponents);
    return;
  }

  await componentHandlers.runComponent(vueContext, reprId, { codeFirst, codeSecond, codeToUse });
};

// escape is handled in many ways
export const handleEscape = async (vueContext, request) => {
  if (vueContext.showingSlashHelper) {
    vueContext.hideSlashHelper();
    return;
  }
  if (vueContext.showingSelectionMenu || vueContext.showingSyncedBlockMenu) {
    selection.hideSelectionMenu(vueContext);
    return;
  }
  if (vueContext.showingContextList) {
    vueContext.hidePopup();
    return;
  }
  if (vueContext.blockSelections.some((x) => x)) {
    // vueContext.blockSelections = vueContext.blocks.map((x) => false);
    vueContext.mousePressBeganAt = -1;
    return;
  }
  // bring focus back to modern editor - ideally it should escape on next escape key - but ends up escaping immediately
  // small DEBT
  if (vueContext.inModal) {
    vueContext.setBlockIdActive(null);
    await helpers.sleep(10);
    vueContext.$refs.modernEditor.focus();
  }
  return;
};

// arrow up key had many different edge cases
export const handleArrowUp = (vueContext, request) => {
  const { keyCode, context, reprId, id } = request;

  if (vueContext.showingSlashHelper) {
    vueContext.emitter.emit('editor-key-up', { code: keyCode });
    return;
  }
  if (vueContext.showingSelectionMenu) {
    selection.hideSelectionMenu(vueContext);
    return;
  }
  if (vueContext.showingContextList) {
    vueContext.emitter.emit('editor-key-up', { code: keyCode });
    return;
  }
  if (context.atBoundary) {
    const { newId } = componentHandlers.getIdForNextCodeComponent(vueContext, reprId, 'previous');
    if (newId == null) return;
    vueContext.setBlockIdActive(newId, 'bottom');
    mouseHandlers.handleScroll(vueContext, vueContext.blocks.indexOf(newId));
    return;
  }
};

// arrow down key has many different edge cases as well
export const handleArrowDown = (vueContext, request) => {
  const { keyCode, context, reprId, id } = request;

  if (vueContext.showingSlashHelper) {
    vueContext.emitter.emit('editor-key-up', { code: keyCode });
    return;
  }
  if (vueContext.showingSelectionMenu) {
    selection.hideSelectionMenu(vueContext);
    return;
  }
  if (vueContext.showingContextList) {
    vueContext.emitter.emit('editor-key-up', { code: keyCode });
    return;
  }
  if (context.atBoundary) {
    const { newId } = componentHandlers.getIdForNextCodeComponent(vueContext, reprId, 'next');
    // if (newId == null) return;
    // if user presses downkey from the boundary of a rich text or sql or synced block component
    // instead of returning, we see if we can cleanly add an empty code component
    if (newId == null) {
      return;
    }
    vueContext.setBlockIdActive(newId, 'top');
    mouseHandlers.handleScroll(vueContext, vueContext.blocks.indexOf(newId));
  }
};

export const handleEnter = (vueContext, request) => {
  const { keyCode } = request;
  if (!vueContext.permissions.code.edit) return;
  // need to handle this case as well
  if (vueContext.showingSlashHelper || vueContext.showingContextList) {
    vueContext.emitter.emit('editor-key-up', { code: keyCode });
    return;
  }
  return;
};

export const confirmDeleteActionForMultipleBlocks = (vueContext, allSelectedBlocks) => {
  const question = 'Deleting multiple blocks. Proceed?';
  const buttons = [
    {
      text: 'Cancel',
      event: 'cancel',
    },
    {
      text: 'Delete',
      isHarmful: true,
      event: 'delete',
    },
  ];

  const payload = {
    question,
    buttons,
    context: 'DeleteMultipleBlocks',
    allSelectedBlocks,
  };
  vueContext.showModal2('Confirmation', payload);
};

export const handleBackspace = async (vueContext, request) => {
  if (!vueContext.permissions.code.edit) return;

  const { keyCode, context, reprId, id } = request;

  // console.log('backspace emitted');
  const idx = componentHandlers.getIndexForBlock(vueContext, request.componentId);
  // console.log(vueContext.blockSelections);
  if (vueContext.blockSelections[idx]) {
    // only this block is selected
    const allButThisBlock = vueContext.blockSelections.filter((x, i) => i !== idx);
    if (allButThisBlock.every((x) => !x)) {
      // all other blocks are unselected
      vueContext.blockSelections[idx] = false;
      vueContext.emitter.emit('replace-code', { id, code: '', from: 0, to: -1 });
      return;
    }
    // multiple blocks are selected - clean them all appropriately
    // DEBT
    const allSelectedBlocks: componentSlotObject[] = [];
    vueContext.blockSelections.forEach((x, i) => {
      if (x) {
        allSelectedBlocks.push({
          componentId: cloneDeep(vueContext.blocks[i]),
          index: i,
        });
      }
    });
    // vueContext.blockSelections = vueContext.blocks.map((x) => false);
    vueContext.mousePressBeganAt = -1;
    if (allSelectedBlocks.length > 1) {
      confirmDeleteActionForMultipleBlocks(vueContext, allSelectedBlocks);
      return;
    }
    await componentHandlers.deleteMultipleComponents(vueContext, allSelectedBlocks);
    return;
  }
  if (vueContext.showingSlashHelper) {
    // console.log(context);
    // check if the final char is '/' and penultimate char is not '/'
    // then we know the lone / is about to be removed
    const isLastCharSlash = context.code.slice(-1)[0] === '/';
    const isSecondLastCharSlash = context.code.slice(-2)[0] === '/' && context.code.length >= 2;
    const isLoneSlash = isLastCharSlash && !isSecondLastCharSlash;
    if (isLoneSlash) {
      vueContext.hideSlashHelper();
      return;
    }
    // forward the Backspace to whoever is listening to editor-key-up
    vueContext.emitter.emit('editor-key-up', { code: keyCode });
    return;
  }
  if (vueContext.showingContextList) {
    // forward the Backspace to whoever is listening to editor-key-up
    vueContext.emitter.emit('editor-key-up', { code: keyCode });
    return;
  }
  // check if backspace has reached a boundayr
  if (context.atBoundary) {
    // backspace on rich text - at boundary - we will delete this component
    if (vueContext.blocks.length === 1) return;
    const { newId } = componentHandlers.getIdForNextCodeComponent(vueContext, reprId, 'previous');
    await componentHandlers.deleteComponent(vueContext, { componentId: reprId });
    if (newId == null) return;
    vueContext.setBlockIdActive(newId, 'bottom');
    mouseHandlers.handleScroll(vueContext, vueContext.blocks.indexOf(newId));
    return;
  }
};

export const handleSingleChar = (vueContext, request) => {
  const { keyCode } = request;
  if (vueContext.showingSlashHelper || vueContext.showingContextList) {
    // code is not exactly accurate - but it wont matter for now
    vueContext.emitter.emit('editor-key-up', { code: keyCode, key: keyCode });
  }
};
