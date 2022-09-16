/* eslint-disable no-param-reassign */
/* eslint-disable max-len */

// import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';

export const updateAllAnnotationsLinesAdded = (context, index, newCount, oldCount) => {
  // index is the line of the cursor or the line to which we think change was first made
  // newCount is new number of lines
  // oldCount is old number of lines
  const annotations = context.annotations(context.currPage.pageId);
  if (helpers.isObjectNullOrEmpty(annotations)) return;

  const annotationIds = Object.keys(annotations);

  const diff = newCount - oldCount;

  const epiCenter = index - diff + 1;

  annotationIds.forEach((id) => {
    const { from, to } = annotations[id];
    let change = false;
    if (from.line >= epiCenter) {
      from.line += diff;
      change = true;
    }
    if (to.line >= epiCenter) {
      to.line += diff;
      change = true;
    }
    if (change) {
      context.$store.dispatch('modernPages/updateInlineAnnotationMarkers', {
        pageId: context.currPage.pageId,
        annotationId: id,
        from,
        to,
      });
    }
  });
};

export const updateAllAnnotationsLinesRemoved = (context, lineRemovedFrom, newCount, oldCount) => {
  // lineRemovedFrom is the position in the old document at which lineRemoval started
  // newCount is new number of lines
  // oldCount is old number of lines
  const annotations = context.annotations(context.currPage.pageId);
  if (helpers.isObjectNullOrEmpty(annotations)) return;

  const annotationIds = Object.keys(annotations);

  const diff = oldCount - newCount;
  const init = Array(diff).fill(lineRemovedFrom);
  const destructionZone = init.map((x, idx) => x + idx);

  const endLine = Math.max(...destructionZone);
  const startLine = lineRemovedFrom;

  annotationIds.forEach((id) => {
    const { from, to } = annotations[id];

    // console.log(from, to, startLine, endLine);

    if (to.line < startLine) return;

    if (from.line >= startLine && to.line <= endLine) {
      context.$store.dispatch('modernPages/removeAnnotation', { pageId: context.currPage.pageId, annotationId: id });
      return;
    }

    if (from.line > endLine) {
      from.line -= diff;
      to.line -= diff;
    } else if (from.line < startLine && to.line >= startLine && to.line <= endLine) {
      to.line = startLine - 1;
    } else if (from.line < startLine && to.line > endLine) {
      to.line -= diff;
    } else if (from.line >= startLine && to.line > endLine) {
      from.line = endLine + 1 - diff;
      to.line -= diff;
    }

    // console.log(from, to, startLine, endLine);

    if (from.line < 0 || from.line >= context.editor.lineCount() || to.line < 0 || to.line >= context.editor.lineCount()) {
      context.$store.dispatch('modernPages/removeAnnotation', { pageId: context.currPage.pageId, annotationId: id });
      return;
    }

    context.$store.dispatch('modernPages/updateInlineAnnotationMarkers', {
      pageId: context.currPage.pageId,
      annotationId: id,
      from,
      to,
    });
  });
};
