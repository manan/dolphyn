/* eslint-disable no-unused-vars */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */

export const state = {
  autoCompleteList: [],
  autoCompleteCode: '',
  autoCompleteIsFile: false,
  autoCompleteFileId: '',
  isActive: false,
  hasFocus: false,
  inModal: true,
  outputHeightMap: {},
  showingLineNumbers: false,
  editorSmallText: false,
  showingCodeBorder: true,
  markedTextRemovalID: '',
  markedTextAdditionID: '',
  commentChanged: false,
  showingInlineCommentHouse: false,
  autoCompleteListFromJupyter: [],
  isShowingParamDocs: false,
  selectedDropIns: [],
  wordList: {},
  focusDirection: 'top',
  focusByUserId: {},
  dragBlockId: null,
  dropBlockId: null,
  dropDirection: '',
  dragStatus: null,
  hoverBlockId: null,
  blockIdActive: null,
  blockSelections: {},
  tableSelections: {},
};

export const getters = {
  autoCompleteList: (statex) => statex.autoCompleteList,
  autoCompleteCode: (statex) => statex.autoCompleteCode,
  editorIsActive: (statex) => statex.isActive,
  editorHasFocus: (statex) => statex.hasFocus,
  editorInModal: (statex) => statex.inModal,
  outputHeightMap: (statex) => statex.outputHeightMap,
  autoCompleteIsFile: (statex) => statex.autoCompleteIsFile,
  autoCompleteFileId: (statex) => statex.autoCompleteFileId,
  showingLineNumbers: (statex) => statex.showingLineNumbers,
  showingCodeBorder: (statex) => statex.showingCodeBorder,
  editorSmallText: (statex) => statex.editorSmallText,
  markedTextRemovalID: (statex) => statex.markedTextRemovalID,
  markedTextAdditionID: (statex) => statex.markedTextAdditionID,
  commentChanged: (statex) => statex.commentChanged,
  showingInlineCommentHouse: (statex) => statex.showingInlineCommentHouse,
  autoCompleteListFromJupyter: (statex) => statex.autoCompleteListFromJupyter,
  isShowingParamDocs: (statex) => statex.isShowingParamDocs,
  selectedDropIns: (statex) => statex.selectedDropIns,
  wordList: (statex) => ((id) => statex.wordList[id] ?? []),
  focusDirection: (statex) => statex.focusDirection,
  focusIdForBlocks: (statex) => {
    const focusUserIds = {};
    Object.entries(statex.focusByUserId).forEach(([userId, blockId]) => {
      if (!focusUserIds[blockId as string]) {
        focusUserIds[blockId as string] = [];
      }
      focusUserIds[blockId as string].push(userId);
    });
    return focusUserIds;
  },
  lockUserId: (statex) => ((id) => statex.focusState[id].lockUserId),
  dragBlockId: (statex) => statex.dragBlockId,
  dropBlockId: (statex) => statex.dropBlockId,
  dropDirection: (statex) => statex.dropDirection,
  dragStatus: (statex) => statex.dragStatus,
  hoverBlockId: (statex) => statex.hoverBlockId,
  blockIdActive: (statex) => statex.blockIdActive,
  blockSelections: (statex) => statex.blockSelections,
  blockDeletions: (statex) => statex.blockDeletions,
  tableSelectionsForId: (statex) => ((id) => statex.tableSelections[id]),
  selectedTableCell: (statex, gettersx) => ((id) => {
    const select = gettersx.tableSelectionsForId(id);
    if (select == null) return {};
    return { from: select.from, to: select.to };
  }),
  selectedTableCellValue: (statex, gettersx) => ((id) => {
    const { from, to } = gettersx.selectedTableCell(id);
    if (from == null) return '';
    return from?.value ?? '';
  }),
};

export const actions = {
  async setAutoCompleteList({ commit }, autoCompleteList) {
    commit('SET_AUTOCOMPLETE_LIST', autoCompleteList);
  },
  setAutoCompleteCode({ commit }, code) {
    commit('SET_AUTOCOMPLETE_CODE', code);
  },
  setIsActive({ commit }, isActive) {
    commit('SET_IS_ACTIVE', isActive);
  },
  setHasFocus({ commit }, hasFocus) {
    commit('SET_HAS_FOCUS', hasFocus);
  },
  setInModal({ commit }, inModal) {
    commit('SET_IN_MODAL', inModal);
  },
  setOutputHeight({ commit }, { id, height }) {
    commit('SET_OUTPUT_HEIGHT', { id, height });
  },
  setAutoCompleteIsFile({ commit }, isFile) {
    commit('SET_AUTOCOMPLETE_IS_FILE', isFile);
  },
  setAutoCompleteFileId({ commit }, fileId) {
    commit('SET_AUTOCOMPLETE_FILE_ID', fileId);
  },
  setShowingLineNumbers({ commit }, showingLineNumbers) {
    commit('SET_SHOWING_LINE_NUMBERS', showingLineNumbers);
  },
  setShowingCodeBorder({ commit }, showingCodeBorder) {
    commit('SET_SHOWING_CODE_BORDER', showingCodeBorder);
  },
  setSmallText({ commit }, smallText) {
    commit('SET_SMALL_TEXT', smallText);
  },
  setMarkedTextRemovalID({ commit }, id) {
    commit('SET_MARKED_TEXT_REMOVAL_ID', id);
  },
  setMarkedTextAdditionID({ commit }, id) {
    commit('SET_MARKED_TEXT_ADDITION_ID', id);
  },
  setCommentChanged({ commit }, val) {
    commit('SET_COMMENT_CHANGED', val);
  },
  setShowingInlineCommentHouse({ commit }, val) {
    commit('SET_SHOWING_INLINE_COMMENT_HOUSE', val);
  },
  setAutoCompleteListFromJupyter({ commit }, val) {
    commit('SET_AUTOCOMPLETE_LIST_FROM_JUPYTER', val);
  },
  setIsShowingParamDocs({ commit }, val) {
    commit('SET_IS_SHOWING_PARAM_DOCS', val);
  },
  setCurrentSelectedDropIns({ commit }, val) {
    commit('SET_CURRENT_SELECTED_DROP_INS', val);
  },
  setWordList({ commit }, { id, value }) {
    commit('SET_WORD_LIST', { id, value });
  },
  setFocusDirection({ commit }, val) {
    commit('SET_FOCUS_DIRECTION', val);
  },
  setFocusState({ commit }, { pageId, userId }) {
    commit('SET_FOCUS_STATE', { pageId, userId });
  },
  removeFocusState({ commit }, { pageId, userId }) {
    commit('REMOVE_FOCUS_STATE', { pageId, userId });
  },
  setLock({ commit }, { pageId, userId }) {
    commit('SET_LOCK', { pageId, userId });
  },
  setDragBlockId({ commit }, id) {
    commit('SET_DRAG_BLOCK_ID', id);
  },
  setDropBlockId({ commit }, id) {
    commit('SET_DROP_BLOCK_ID', id);
  },
  setDropDirection({ commit }, direction) {
    commit('SET_DROP_DIRECTION', direction);
  },
  setDragStatus({ commit }, status) {
    commit('SET_DRAG_STATUS', status);
  },
  resetDrag({ dispatch }) {
    dispatch('setDropBlockId', null);
    dispatch('setDragBlockId', null);
    dispatch('setDropDirection', '');
    dispatch('setDragStatus', null);
  },
  setHoverBlockId({ commit }, status) {
    commit('SET_HOVER_BLOCK_ID', status);
  },
  setBlockIdActive({ commit }, status) {
    commit('SET_BLOCK_ID_ACTIVE', status);
  },
  setBlockSelections({ commit }, blockSelections) {
    commit('SET_BLOCK_SELECTIONS', blockSelections);
  },
  resetBlockSelections({ commit }) {
    commit('RESET_BLOCK_SELECTIONS');
  },
  setBlockDeletions({ commit }, blockDeletions) {
    commit('SET_BLOCK_DELETIONS', blockDeletions);
  },
  updateTableSelection({ state: statex, getters: gettersx, commit }, { id, selection }) {
    let tableSelections = statex.tableSelections;
    const newDict = {};
    newDict[id] = selection;
    tableSelections = {
      ...tableSelections,
      ...newDict,
    };
    commit('SET_TABLE_SELECTIONS', tableSelections);
  },
  removeTableSelection({ state: statex, getters: gettersx, commit }, { id }) {
    const tableSelections = statex.tableSelections;
    if (id in tableSelections) {
      delete tableSelections[id];
    }
    commit('SET_TABLE_SELECTIONS', tableSelections);
  },
};

export const mutations = {
  SET_AUTOCOMPLETE_LIST(statex, autoCompleteList) {
    statex.autoCompleteList = autoCompleteList;
  },
  SET_AUTOCOMPLETE_CODE(statex, code) {
    statex.autoCompleteCode = code;
  },
  SET_IS_ACTIVE(statex, val) {
    statex.isActive = val;
  },
  SET_HAS_FOCUS(statex, val) {
    statex.hasFocus = val;
  },
  SET_IN_MODAL(statex, val) {
    statex.inModal = val;
  },
  SET_OUTPUT_HEIGHT(statex, { id, height }) {
    const newDict = {};
    newDict[id] = height;
    statex.outputHeightMap = {
      ...statex.outputHeightMap,
      ...newDict,
    };
  },
  SET_AUTOCOMPLETE_IS_FILE(statex, isFile) {
    statex.autoCompleteIsFile = isFile;
  },
  SET_AUTOCOMPLETE_FILE_ID(statex, fileId) {
    statex.autoCompleteFileId = fileId;
  },
  SET_SHOWING_LINE_NUMBERS(statex, showingLineNumbers) {
    statex.showingLineNumbers = showingLineNumbers;
  },
  SET_SHOWING_CODE_BORDER(statex, showingCodeBorder) {
    statex.showingCodeBorder = showingCodeBorder;
  },
  SET_SMALL_TEXT(statex, smallText) {
    statex.editorSmallText = smallText;
  },
  SET_MARKED_TEXT_REMOVAL_ID(statex, id) {
    statex.markedTextRemovalID = id;
  },
  SET_MARKED_TEXT_ADDITION_ID(statex, id) {
    statex.markTextAdditionID = id;
  },
  SET_COMMENT_CHANGED(statex, val) {
    statex.commentChanged = val;
  },
  SET_SHOWING_INLINE_COMMENT_HOUSE(statex, val) {
    statex.showingInlineCommentHouse = val;
  },
  SET_AUTOCOMPLETE_LIST_FROM_JUPYTER(statex, val) {
    statex.autoCompleteListFromJupyter = val;
  },
  SET_IS_SHOWING_PARAM_DOCS(statex, val) {
    statex.isShowingParamDocs = val;
  },
  SET_CURRENT_SELECTED_DROP_INS(statex, val) {
    statex.selectedDropIns = val;
  },
  SET_WORD_LIST(statex, { id, value }) {
    statex.wordList[id] = [...value];
  },
  SET_FOCUS_DIRECTION(statex, val) {
    statex.focusDirection = val;
  },
  SET_FOCUS_STATE(statex, { pageId, userId }) {
    statex.focusByUserId[userId] = pageId;
  },
  REMOVE_FOCUS_STATE(statex, { pageId, userId }) {
    if (statex.focusByUserId[userId] === pageId || pageId === null) {
      statex.focusByUserId[userId] = null;
    }
  },
  SET_DRAG_BLOCK_ID(statex, id) {
    statex.dragBlockId = id;
  },
  SET_DROP_BLOCK_ID(statex, id) {
    statex.dropBlockId = id;
  },
  SET_DROP_DIRECTION(statex, direction) {
    statex.dropDirection = direction;
  },
  SET_DRAG_STATUS(statex, status) {
    statex.dragStatus = status;
  },
  SET_HOVER_BLOCK_ID(statex, id) {
    statex.hoverBlockId = id;
  },
  SET_BLOCK_ID_ACTIVE(statex, id) {
    statex.blockIdActive = id;
  },
  SET_BLOCK_SELECTIONS(statex, blockSelections) {
    statex.blockSelections = blockSelections;
  },
  RESET_BLOCK_SELECTIONS(statex) {
    statex.blockSelections = {};
  },
  SET_BLOCK_DELETIONS(statex, blockDeletions) {
    statex.blockDeletions = blockDeletions;
  },
  SET_TABLE_SELECTIONS(statex, tableSelections) {
    statex.tableSelections = tableSelections;
  },
};

export const namespaced = true;
