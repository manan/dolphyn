/* eslint-disable no-param-reassign */
/* eslint-disable max-len */

import * as pagesAPI from '@/apis/pages';
import * as helpers from '@/helpers/commonFunctions';
// import * as logger from '@/utilities/logger';
// import * as dataFunctions from '@/helpers/dataFunctions';
// import * as constants from '@/utilities/constants';

export const state = {
  dataIdToImport: null,
};

export const getters = {
  allDataList: (statex, gettersx, rootState, rootGetters) => {
    const dataList = rootGetters['modernPages/allComponents']('data');
    dataList.sort(helpers.sortByName);
    return dataList;
  },
  dataIdToImport: (statex) => statex.dataIdToImport,
  pandasCodeForMaxRowsColumns: () => ((maxRows, maxColumns) => `import pandas as pd\npd.set_option('display.max_rows', ${maxRows})\npd.set_option('display.max_columns', ${maxColumns})`),
};

export const actions = {
  async fetchAllDataList({ dispatch, rootState, rootGetters }) {
    const userObj = rootState.user.userData;
    const { pageId, pageSubtype } = rootGetters['modernPages/rootPageByType']('data');
    const parentObj = {
      parentId: pageId,
      parentPageSubtype: pageSubtype,
    };
    const allDataList = await pagesAPI.getAllPagesFromDB(userObj, parentObj);
    if (allDataList !== null) {
      allDataList.forEach((page) => {
        dispatch('modernPages/addPageToVuex', { page }, { root: true });
      });
    }
  },
  setDataIdToImport({ commit }, id) {
    commit('SET_DATA_ID_TO_IMPORT', id);
  },
};

export const mutations = {
  SET_DATA_ID_TO_IMPORT(statex, id) {
    statex.dataIdToImport = id;
  },
};

export const namespaced = true;
