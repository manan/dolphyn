/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */

import * as helpers from '@/helpers/commonFunctions';

export const hideSelectionMenu = (context) => {
  context.emitter.emit('hide-selection-menu');
  context.showingSelectionMenu = false;
  context.showingSyncedBlockMenu = false;
  context.$store.dispatch('editor/resetBlockSelections');
};

export const addInlineAnnotationToVuex = (context, id, from, to, text, artifactId = null) => {
  const anno = {
    id,
    isResolved: false,
    isInline: true,
    from,
    to,
    text,
    artifactId,
    comments: [
      {
        date: Date.now(),
        message: '',
        ownerId: context.userData.userId,
      },
    ],
  };
  // context.annotations[id] = anno;
  context.$store.dispatch('modernPages/addAnnotation', { pageId: context.currPage.pageId, annotationId: id, value: anno });
  return id;
};

export const annotate = (context, from = null, to = null) => {
  const id = helpers.guid();

  if (from == null) {
    from = context.editor.getCursor('from');
  }

  if (to == null) {
    to = context.editor.getCursor('to');
  }

  const options = {
    className: 'has-comment',
    // addToHistory: true,
    attributes: {
      id,
    },
  };

  context.editor.getDoc().markText(from, to, options);

  // add annotation to vuex
  const text = context.editor.getRange(from, to);
  const annotationId = addInlineAnnotationToVuex(context, id, from, to, text);

  // Show the new comment popup
  const component = {
    name: 'NewOrEditComment',
    props: {
      wantsFocus: true,
      index: 0,
      annotationId,
    },
  };

  const startRect = helpers.cursorRectInWindow(context.editor.cursorCoords(true, 'window'));
  const endRect = helpers.cursorRectInWindow(context.editor.cursorCoords(false, 'window'));

  const rect = {
    ...startRect,
    width: endRect.left - startRect.left,
  };

  context.showPopup2(component, rect, 470);
};

export const displayInlineCommentHouse = (context, rect, line) => {
  const componentData = {
    wantsFocus: true,
    pageId: context.currPage.pageId,
    line,
  };

  const component = {
    name: 'InlineCommentHouse',
    props: componentData,
  };

  context.showPopup(component, rect, 480);
};

export const showInlineCommentHouseForArtifact = (context, lineIndex) => {
  const lines = document.querySelectorAll('.CodeMirror-line');
  const rect = lines[lineIndex - 0.5].getBoundingClientRect();

  displayInlineCommentHouse(context, rect, lineIndex);
};

export const showInlineCommentHouseForLine = (context, lineIndex) => {
  const lines = document.querySelectorAll('.CodeMirror-line');
  const rect = lines[lineIndex].getBoundingClientRect();

  displayInlineCommentHouse(context, rect, lineIndex);
};

export const showInlineCommentHouse = (context, event) => {
  const rect = event.target.getBoundingClientRect();
  const lineIndex = context.editor.getCursor().line;
  displayInlineCommentHouse(context, rect, lineIndex);
};

export const annotateOnArtifact = (context, from, to, artifactId) => {
  const id = helpers.guid();

  // add annotation to vuex
  const annotationId = addInlineAnnotationToVuex(context, id, from, to, '', artifactId);

  // Show the new comment popup
  const component = {
    name: 'NewOrEditComment',
    props: {
      wantsFocus: true,
      index: 0,
      annotationId,
    },
  };

  const lines = document.querySelectorAll('.CodeMirror-line');
  const rect = lines[from.line - 0.5].getBoundingClientRect();

  context.showPopup2(component, rect, 470);
};
