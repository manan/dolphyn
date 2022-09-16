/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-destructuring */

// import * as logger from '@/utilities/logger';
import * as constants from '@/utilities/constants';
import * as helpers from '@/helpers/commonFunctions';

import * as commandWindow from '@/utilities/commandWindow';
import * as blocks from '@/utilities/blocks';

const orgColor = 'rgba(45, 170, 219, 0.3)';
const newColor = 'rgba(45, 170, 219, 0.6)';
// const newColor = 'rgb(29, 209, 161, 0.5)';

const orgShadow = '0 0 0 1px rgb(45 170 219 / 30%)';
const newShadow = '0 0 0 1px rgb(45 170 219 / 60%)';
// const newShadow = '0 0 0 3px rgb(29 209 161 / 50%)';

const compare = (a, b) => {
  if (a.location.line < b.location.line) return -1;
  if (a.location.line > b.location.line) return 1;
  if (a.location.ch < b.location.ch) return -1;
  if (a.location.ch > b.location.ch) return 1;
  return 0;
};

export const removeRowFromCodeBlockPageConfig = (context, id) => {
  context.$store.dispatch('modernPages/removePageConfigRow', { pageId: context.currPage.pageId, configId: id });
};

export const updateRowInCodeBlockPageConfig = (context, oldName, oldId, newName, newId) => {
  const oldConfigObject = {
    key: {
      icon: 'icon-type-text',
      name: oldName,
      id: oldId,
    },
  };
  const newConfigObject = {
    key: {
      icon: 'icon-type-text',
      name: newName,
      id: newId,
    },
  };
  context.$store.dispatch('modernPages/renameKeyInPageConfigRow', { pageId: context.currPage.pageId, oldConfigObject, newConfigObject });
};

export const getNumLinesInBlockByBlockId = (context, blockId) => {
  const code = context.pageObject(blockId).properties.code;
  if (code == null) return 0;
  return code.split('\n').length;
};

export const getBlockIDStartLineForGivenLine = (context, lineIndex) => {
  const blockId = context.blockPositionArray[lineIndex];
  if (blockId !== '') return { blockId, line: lineIndex };

  // creating an array of all lines in the editor with array describing if they are part of a block and start index
  const numLines = context.blockPositionArray.length;
  const coverageArray = new Array(numLines);
  let lastBlockIndex = -1;
  let lastBlockNumLines = 0;
  let lastBlockId = '';
  for (let i = 0; i < numLines; i += 1) {
    // check if current index is the start of a new block
    if (context.blockPositionArray[i] !== '') {
      lastBlockId = context.blockPositionArray[i];
      lastBlockIndex = i;
      lastBlockNumLines = getNumLinesInBlockByBlockId(context, lastBlockId);
      coverageArray[i] = {
        blockId: lastBlockId,
        line: lastBlockIndex,
      };
    } else if (i <= lastBlockIndex + lastBlockNumLines - 1) {
      // check if current index is inside the range of the last known block
      coverageArray[i] = {
        blockId: lastBlockId,
        line: lastBlockIndex,
      };
    } else {
      coverageArray[i] = {
        blockId: '',
        line: -1,
      };
    }
  }

  return coverageArray[lineIndex];
};

export const showComponentForDocs = (context, anchor, componentData) => {
  context.hidePopup();
  const component = {
    name: 'BlockDocs',
    props: componentData,
  };

  context.showPopup(component, anchor, 400);
};

export const showBlockDocs = (context, anchor, blockId) => {
  // Passing the block & block config
  // May not need block long term
  const block = context.getCodeBlockByID(blockId);
  const blockConfig = context.configArray(blockId);
  const componentData = {
    block,
    blockConfig,
  };
  showComponentForDocs(context, anchor, componentData);
};

export const showBlockDocsForGivenParam = (context, anchor, lineIndex, paramName) => {
  // Passing the block & block config
  // May not need block long term
  const { blockId } = getBlockIDStartLineForGivenLine(context, lineIndex);
  // console.log({ blockId });
  if (blockId === '') return;
  const block = context.getCodeBlockByID(blockId);
  let blockConfig = context.configArray(blockId);
  blockConfig = blockConfig.filter((x) => x.key.name === paramName);
  const componentData = {
    block,
    blockConfig,
  };
  // console.log(componentData);
  showComponentForDocs(context, anchor, componentData);
};

export const getAllBookmarks = (context) => {
  const allBookmarks: any[] = [];
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const text = x.replacedWith.innerText;
    const { line, ch } = x.find();
    allBookmarks.push({ text, location: { line, ch } });
  });
  allBookmarks.sort(compare);
  return allBookmarks;
};

export const addBookmark = (context, text, from) => {
  const param = document.createElement('span');
  param.classList.add('dolphyn-block-parameter');
  param.textContent = text;
  param.style.borderRadius = '1px';
  param.style.background = 'rgba(45, 170, 219, 0.3)';
  param.style.boxShadow = '0 0 0 1px rgb(45 170 219 / 30%)';
  param.style.margin = '0 2px';

  context.editor.doc.setBookmark(from, {
    widget: param,
    insertLeft: true,
  });
};

export const addBookmarkForMatchedString = (context, selection, from) => {
  const lineCount = context.editor.lineCount();
  const lineArray = Array.from(Array(lineCount).keys());
  lineArray.forEach((line) => {
    let tempTokens = context.editor.getLineTokens(line).filter((x) => x.string === selection);
    if (tempTokens.length === 0) return;
    while (tempTokens.length > 0) {
      const t = tempTokens[0];
      if (from.ch !== t.start || from.line !== line) {
        context.editor.replaceRange('', { line, ch: t.start }, { line, ch: t.end });
        addBookmark(context, selection, { line, ch: t.start });
      }
      tempTokens = context.editor.getLineTokens(line).filter((x) => x.string === selection);
    }
  });
};

export const removeBookmark = (context, from, replaceString) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  let foundBookmark = false;
  allBookmarksComplex.forEach((x) => {
    if (foundBookmark) return;
    if (x.type !== 'bookmark') return;
    const text = replaceString == null ? x.replacedWith.innerText : replaceString;

    const { line, ch } = x.find();
    if (line === from.line && ch === from.ch) {
      x.clear();
      context.editor.replaceRange(text, { line, ch });
      foundBookmark = true;
    }
  });
};

export const removeBookmarkForMatchedString = (context, selection) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const text = x.replacedWith.innerText;
    const { line, ch } = x.find();
    if (text === selection) {
      x.clear();
      context.editor.replaceRange(text, { line, ch });
    }
  });
  removeRowFromCodeBlockPageConfig(context, selection);
};

export const removeAllBookmarks = (context) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const text = x.replacedWith.innerText;
    const { line, ch } = x.find();
    x.clear();
    context.editor.replaceRange(text, { line, ch });
  });
};

export const renameBookmarkForMatchedString = (context, newVal, oldVal) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const text = x.replacedWith.innerText;
    if (text === oldVal) {
      x.replacedWith.innerText = newVal;
    }
  });
  updateRowInCodeBlockPageConfig(context, oldVal, oldVal, newVal, newVal);
};

export const fillInBookmarkForMatchedStringValue = (context, newVal, oldVal) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const text = x.replacedWith.innerText;
    const { line, ch } = x.find();
    if (text === oldVal) {
      x.clear();
      context.editor.replaceRange(newVal, { line, ch });
    }
  });
};

export const clickOnBookmark = (context, from) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const { line, ch } = x.find();
    if (line === from.line && ch === from.ch) {
      x.replacedWith.click();
    }
  });
};

export const setFocusOnBookmark = (context, from) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  let focusedMark;
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const { line, ch } = x.find();
    if (line === from.line && ch === from.ch) {
      focusedMark = x;
      x.replacedWith.style.background = newColor;
      x.replacedWith.style.boxShadow = newShadow;
    } else {
      x.replacedWith.style.background = orgColor;
      x.replacedWith.style.boxShadow = orgShadow;
    }
  });

  // Show block docs for the focused bookmark (focusedMark.replacedWith)
  const { line } = focusedMark.find();
  const focusedBookmark = focusedMark.replacedWith;
  const anchor = focusedBookmark.getBoundingClientRect();

  const paramName = focusedBookmark.innerText;
  showBlockDocsForGivenParam(context, anchor, line, paramName);

  context.editor.focus();
  context.editor.setCursor(from);
};

export const removeFocusOnAllBookmarks = (context) => {
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    x.replacedWith.style.background = orgColor;
    x.replacedWith.style.boxShadow = orgShadow;
  });
};

export const recreateBookmarks = (context, allBookmarks, from) => {
  const { line, ch } = from;
  allBookmarks.forEach((x) => {
    const tempLine = line + x.location.line;
    let tempCh;
    if (x.location.line === 0) {
      tempCh = ch + x.location.ch;
    } else {
      tempCh = x.location.ch;
    }
    addBookmark(context, x.text, { line: tempLine, ch: tempCh });
  });
};

export const isCursorAtBookmark = (context) => {
  const current = context.editor.getCursor();
  const allBookmarksComplex = context.editor.doc.getAllMarks();
  let flag = false;
  allBookmarksComplex.forEach((x) => {
    if (x.type !== 'bookmark') return;
    const { line, ch } = x.find();
    if (current.line === line && current.ch === ch) {
      flag = true;
    }
  });
  return flag;
};

export const addRowToCodeBlockPageConfig = (context, paramName, id) => {
  const configObject = {
    key: {
      icon: 'icon-type-text',
      name: paramName,
      id,
    },
    value: null,
    options: null,
    type: constants.BLOCK_CONFIG_TYPE_TEXT,
    isEditable: true,
  };
  context.$store.dispatch('modernPages/updatePageConfigRow', { pageId: context.currPage.pageId, configObject });
};

export const setFocusOnFirstBookmark = (context, firstBookmark, line, chBegin) => {
  const firstBookmarkLocation = firstBookmark.location;
  const tempLine = line + firstBookmarkLocation.line;
  let tempCh;
  if (firstBookmarkLocation.line === 0) {
    tempCh = chBegin + firstBookmarkLocation.ch;
  } else {
    tempCh = firstBookmarkLocation.ch;
  }

  context.editor.setCursor({ line: tempLine, ch: tempCh });
  setFocusOnBookmark(context, { line: tempLine, ch: tempCh });
  context.paramMode = true;
  context.paramOriginalText = firstBookmark.text;
};

export const insertCodeBlockAsRawCode = async (context, newVal, allBookmarks, line, chBegin) => {
  const codeBlock = context.getCodeBlockByID(newVal).content;
  await helpers.sleep(200);
  // recreating bookmarks
  if (allBookmarks != null) {
    recreateBookmarks(context, allBookmarks, { line, ch: chBegin });
  }
  // adding the codeblockId to blockPositionArray state
  context.blockPositionArray[line] = newVal;
  // resetting the cursor to be at the first bookmarked param if any params are available in this code block
  if (allBookmarks != null && allBookmarks.length > 0) {
    setFocusOnFirstBookmark(context, allBookmarks[0], line, chBegin);
  }
};

export const highlightCodeBlock = (context, fromLine) => {
  // Get the block
  const blockId = context.blockPositionArray[fromLine];
  const block = context.getCodeBlockByID(blockId);

  // Get the trimmed block (there might be new line characters at start or end)
  // const trimmedContent = block.content.trim();
  const trimmedContent = block.content;
  const numLines = trimmedContent.split('\n').length;

  // add the line class to indicate a highlight
  for (let i = fromLine; i < fromLine + numLines; i += 1) {
    context.editor.addLineClass(i, 'wrap', 'block-line');
  }
};

export const removeAllHighlights = (context) => {
  // Gets the doc object and force removes the highlight class for all lines
  // Might want to make this more refined eventually
  const doc = context.editor.getDoc();

  for (let i = 0; i < doc.size; i += 1) {
    doc.removeLineClass(i, 'wrap', 'block-line');
  }
};

export const duplicateCodeBlock = async (context, blockId, lineIndex) => {
  const numLines = getNumLinesInBlockByBlockId(context, blockId);

  let allBookmarks;
  if (commandWindow.seedBlockCommands.includes(blockId)) {
    allBookmarks = blocks.seedCodeBlocks[blockId].bookmarks;
  } else {
    const outputs = context.outputs(blockId);

    // Recreate bookmarks (params)
    allBookmarks = outputs.allBookmarks;
  }

  // add a new line so that we can clear the space for the new block
  context.editor.replaceRange('\n', { line: lineIndex + numLines, ch: 0 });
  await helpers.sleep(100);

  // Retrieve the code bock object and insert into the editor
  await insertCodeBlockAsRawCode(context, blockId, allBookmarks, lineIndex + numLines + 1, 0);
};

export const getCodeForCodeBlock = async (context, blockId) => {
  if (helpers.isObjectNullOrEmpty(context.pageObject(blockId))) return '';
  const { contains } = context.pageObject(blockId);
  if (contains == null || contains.length === 0) return '';
  if (helpers.isObjectNullOrEmpty(context.pageObject(contains[0]))) {
    await context.$store.dispatch('modernPages/getPageObject', { pageId: blockId, depth: 'advanced' });
  }
  return context.pageObject(contains[0]).properties?.code ?? '';
};
