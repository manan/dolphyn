/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */

const state = {
  searchTermInContextList: '',
  searchTermInCommandPopup: '',
  outputView: '',
  showingMentionList: false,
  showingContextList: false,
  showingNotification: false,
  contextListContext: null,
  currModalId: null,
  blockRunStatus: {},
  insertResponse: {},
  queryData: null,
};

const getters = {
  searchTermInContextList: (statex) => statex.searchTermInContextList,
  searchTermInCommandPopup: (statex) => statex.searchTermInCommandPopup,
  outputView: (statex) => statex.outputView,
  showingMentionList: (statex) => statex.showingMentionList,
  currModalId: (statex) => statex.currModalId,
  showingContextList: (statex) => statex.showingContextList,
  contextListContext: (statex) => statex.contextListContext,
  isModalWide: (statex, gettersx, rootState, rootGetters) => gettersx.isModalShowing && gettersx.isStickyMenuShowing,
  isStickyMenuShowing: (statex, gettersx, rootState, rootGetters) => {
    if (rootGetters['modernPages/pageType'](statex.currModalId) !== 'file') return false;
    if (rootGetters['modernPages/stickyMenus'].length === 0) return false;
    return true;
  },
  isModalShowing: (statex, gettersx, rootState, rootGetters) => statex.currModalId != null,
  blockRunStatus: (statex) => statex.blockRunStatus,
  showingNotification: (statex) => statex.showingNotification,
  insertResponse: (statex) => ((id) => statex.insertResponse[id]),
  queryData: (statex) => statex.queryData,
};

const actions = {
  pushValue(
    { dispatch, commit },
    {
      context,
      value,
      sTitle,
      pageId,
    },
  ) {
    if (context === 'AutoComplete') {
      if (sTitle === 'Files') {
        dispatch('editor/setAutoCompleteFileId', pageId, { root: true });
        dispatch('editor/setAutoCompleteIsFile', true, { root: true });
      }
      dispatch('editor/setAutoCompleteCode', value, { root: true });
      return;
    }
    if (context === 'ImportBlock') {
      dispatch('blocks/setBlockIdToPaste', value, { root: true });
      return;
    }
    if (context === 'DataFrame') {
      commit('SET_OUTPUT_VIEW', 'table');
      dispatch('data/setDataIdToImport', value, { root: true });
    }
    if (context === 'Chart') {
      commit('SET_OUTPUT_VIEW', 'chart');
      dispatch('data/setDataIdToImport', value, { root: true });
    }
    if (context === 'ConnectData') {
      dispatch('data/setDataIdToImport', value, { root: true });
    }
  },
  setSearchTerm({ commit }, val) {
    commit('SET_SEARCH_TERM', val);
  },
  setSearchTermCommandPopup({ commit }, val) {
    commit('SET_SEARCH_TERM_COMMAND_POPUP', val);
  },
  setOutputView({ commit }, val) {
    commit('SET_OUTPUT_VIEW', val);
  },
  setShowingMentionList({ commit }, val) {
    commit('SET_SHOWING_MENTION_LIST', val);
  },
  setCurrModalId({ commit }, id) {
    commit('SET_CURR_MODAL_ID', id);
  },
  setShowingContextList({ commit }, { showing, context }) {
    commit('SET_CONTEXT_LIST_CONTEXT', context);
    commit('SET_SHOWING_CONTEXT_LIST', showing);
  },
  setBlockRunStatus({ commit }, { id, status }) {
    if (id == null) return;
    commit('SET_BLOCK_RUN_STATUS', { id, status });
  },
  setShowingNotification({ commit }, val) {
    commit('SET_SHOWING_NOTIFICATION', val);
  },
  setInsertResponse({ commit }, { id, value }) {
    commit('SET_INSERT_RESPONSE', { id, value });
  },
  setQueryData({ commit }, queryData) {
    commit('SET_QUERY_DATA', queryData);
  },
};

const mutations = {
  SET_SEARCH_TERM(statex, val) {
    statex.searchTermInContextList = val;
  },
  SET_SEARCH_TERM_COMMAND_POPUP(statex, val) {
    statex.searchTermInCommandPopup = val;
  },
  SET_OUTPUT_VIEW(statex, val) {
    statex.outputView = val;
  },
  SET_SHOWING_MENTION_LIST(statex, val) {
    statex.showingMentionList = val;
  },
  SET_CURR_MODAL_ID(statex, id) {
    statex.currModalId = id;
  },
  SET_SHOWING_CONTEXT_LIST(statex, showing) {
    statex.showingContextList = showing;
  },
  SET_CONTEXT_LIST_CONTEXT(statex, context) {
    statex.contextListContext = context;
  },
  SET_BLOCK_RUN_STATUS(statex, { id, status }) {
    const newDict = {};
    newDict[id] = status;
    statex.blockRunStatus = {
      ...statex.blockRunStatus,
      ...newDict,
    };
  },
  SET_SHOWING_NOTIFICATION(statex, val) {
    statex.showingNotification = val;
  },
  SET_INSERT_RESPONSE(statex, { id, value }) {
    const newDict = {};
    newDict[id] = value;
    statex.insertResponse = {
      ...statex.insertResponse,
      ...newDict,
    };
  },
  SET_QUERY_DATA(statex, queryData) {
    statex.queryData = queryData;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
