/* eslint-disable max-len */
/* eslint-disable no-param-reassign */

// set code
export const insertCode = (cm, text, from) => {
  cm.dispatch({
    changes: { from, insert: text },
  });
};

// to in non inclusive
export const replaceRange = (cm, text, { from, to = -1 }) => {
  if (to === -1) {
    to = cm.state.doc.length;
  }
  cm.dispatch({
    changes: { from, to, insert: text },
  });
};

export const setCode = (cm, code, { from = 0, to = -1 }) => {
  if (to === -1) {
    to = cm.state.doc.length;
  }
  cm.dispatch({
    changes: { from, to, insert: code },
  });
};

// get code
export const getCode = (cm) => cm.state.doc.toString();

export const getLineCount = (cm) => cm.state.doc.lines;

export const getPosCount = (cm) => cm.state.doc.length;

// cursor
export const getCursor = (cm) => cm?.state?.selection?.main?.head;

export const getMaxPosForSelection = (cm) => Math.max(cm.state.selection.main.head, cm.state.selection.main.anchor);

export const getMinPosForSelection = (cm) => Math.min(cm.state.selection.main.head, cm.state.selection.main.anchor);

export const setCursor = (cm, pos) => {
  cm.dispatch({ selection: { anchor: pos } });
};

export const setSelection = (cm, anchor, head) => {
  cm.dispatch({ selection: { anchor, head } });
};

export const correctCursor = (cm) => {
  const cursor = getCursor(cm);
  insertCode(cm, ' ', cursor);
  replaceRange(cm, '', { from: cursor, to: cursor + 1 });
};

// index starts from 1
export const getLineContent = (cm, index) => cm.state.doc.line(index).text;

// index starts from 1
export const getLineIndex = (cm, pos) => cm.state.doc.lineAt(pos)?.number ?? 0;

export const getRange = (cm, { from, to }) => cm.state.sliceDoc(from, to);

export const getLineObjectByPos = (cm, pos) => cm.state.doc.lineAt(pos);

export const getLineObjectByIndex = (cm, index) => cm.state.doc.line(index);

export const getContentOfActiveLine = (cm) => getLineObjectByPos(cm, getCursor(cm)).text;

export const getStartPosOfActiveLine = (cm) => getLineObjectByPos(cm, getCursor(cm)).from;

// focus
// export const addFocus = (cm) => cm.focus();

export const addFocus = (cm) => {
  cm.focus();
  cm.contentDOM.focus();
};

export const hasFocus = (cm) => cm?.hasFocus ?? false;

// destroy
export const destroy = (cm) => cm.destroy();

// positions
export const posToOffset = (cm, pos) => cm.state.doc.line(pos.line + 1).from + pos.ch;

export const offsetToPos = (cm, offset) => {
  const line = cm.state.doc.lineAt(offset);
  return { line: line.number - 1, ch: offset - line.from };
};

export const coordsAtPos = (cm, pos) => cm.coordsAtPos(pos);

export const posAtCoords = (cm, coords) => cm.posAtCoords(coords);

// selection
export const getSelection = (cm) => cm.state.sliceDoc(cm.state.selection.main.from, cm.state.selection.main.to);

export const isSomethingSelected = (cm) => cm.state.selection.ranges.some((r) => !r.empty);
