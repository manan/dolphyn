/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
/* eslint-disable import/prefer-default-export */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */

import * as helpers from '@/helpers/commonFunctions';

import * as cm6BasicFunctions from './cm6BasicFunctions';

export const emitCursorEvent = (cm, vueContext) => {
  let startSelection = cm6BasicFunctions.getMinPosForSelection(cm);
  startSelection = cm6BasicFunctions.getLineObjectByPos(cm, startSelection).from;
  let endSelection = cm6BasicFunctions.getMaxPosForSelection(cm);
  endSelection = cm6BasicFunctions.getLineObjectByPos(cm, endSelection).to;

  // Note: this is where we capture the coords that will be used for the selection context menu
  let coords = cm6BasicFunctions.coordsAtPos(cm, cm.state.selection.main.from);
  if (!vueContext.cursorState.isSelected) {
    coords = vueContext.$el.getBoundingClientRect(); // if no selection, send coordinates of the full component instead
  }

  // const element = vueContext.$el.parentElement;
  // console.log(`for id ${vueContext.componentId}, top gbcr is ${element.getBoundingClientRect().top}, bottom gbcr is ${element.getBoundingClientRect().bottom}, offsetTop is ${element.offsetTop}`);

  vueContext.emitter.emit('cursor-activity', {
    cursorState: vueContext.cursorState,
    id: vueContext.pageId,
    parentId: vueContext.parentId,
    isParentSynced: vueContext.isParentSynced,
    componentId: vueContext.componentId,
    context: {
      selectedBlockId: vueContext.isParentSynced ? vueContext.parentId : vueContext.pageId,
      parentId: vueContext.parentId,
      isParentSynced: vueContext.isParentSynced,
      id: vueContext.pageId,
      from: cm.state.selection.main.from,
      to: cm.state.selection.main.to,
      coords,
      // element,
      // coordsBlock: element.getBoundingClientRect(),
      coordsBlock: coords,
      // coordsBlock: cm6BasicFunctions.coordsAtPos(cm, 0),
      codeSelected: cm6BasicFunctions.getRange(cm, { from: startSelection, to: endSelection }),
      codeFirst: cm6BasicFunctions.getRange(cm, { from: 0, to: startSelection - 1 }),
      codeSecond: cm6BasicFunctions.getRange(cm, { from: endSelection + 1, to: cm6BasicFunctions.getPosCount(cm) }),
    },
  });
  // console.log('emitted cursor activity');
  // console.log(cm6BasicFunctions.getRange(cm, { from: startSelection, to: endSelection }));
};
