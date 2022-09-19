/* eslint-disable no-useless-escape */
/* eslint-disable no-param-reassign */

import * as helpers from '@/helpers/commonFunctions';

import tableIcon from '@/assets/icons/icon-table.svg';
import inputTextIcon from '@/assets/icons/icon-command-input-text.svg';

const isDataFrame = (x) => x.type === 'DataFrame';

const isModel = (x) => {
  if (x.info.startsWith('<tensorflow')) {
    return true;
  }

  if (x.type === 'module') return false;

  if (x.info.startsWith(x.type)) {
    return true;
  }
  return false;
};

const getModelType = (x) => {
  if (x.info.startsWith('<tensorflow')) {
    return 'tensorflow';
  }
  if (x.info.startsWith(x.type)) {
    return 'sklearn'; // this is not perfect
  }
  return 'sklearn';
};

export const state = {
  varList: [],
  currentVarsFlag: false,
  codeEnvDoneFlag: false,
};

export const getters = {
  varList: (statex) => statex.varList,
  varModelList: (statex) => {
    const modelList = statex.varList.filter((x) => isModel(x));
    modelList.forEach((x) => {
      x.modelType = getModelType(x);
    });
    return modelList;
  },
  varDataFrameList: (statex) => {
    const dataFrameList = statex.varList.filter((x) => isDataFrame(x));
    return dataFrameList;
  },
  currentVarsFlag: (statex) => statex.currentVarsFlag,
  codeEnvDoneFlag: (statex) => statex.codeEnvDoneFlag,
  tablesInPage: (statex, gettersx, rootState, rootGetters) => {
    const blocks = rootGetters['modernPages/pageObject'](rootGetters['modernPages/currPageId'])?.properties?.contains ?? [];
    const tableIds = blocks.filter((id) => rootGetters['modernPages/pageObject'](id)?.pageSubtype === 'table');
    const tables = tableIds.map((id) => ({
      name: rootGetters['modernTables/dfName'](id),
      pageId: id,
      iconPath: tableIcon,
      type: 'DataFrame',
    })).filter((table) => table.name != null && table.name !== '');
    return tables;
  },
  variablesForTables: (statex, gettersx, rootState, rootGetters) => {
    const tables = gettersx.tablesInPage;
    let result: any[] = [];
    tables.forEach((table) => {
      const numRows = {
        name: `${table.name}.numRows`,
        info: rootGetters['modernTables/filteredRows'](table.pageId),
        type: 'int',
      };
      const totalRows = {
        name: `${table.name}.totalRows`,
        info: rootGetters['modernTables/totalRows'](table.pageId),
        type: 'int',
      };
      const numColumns = {
        name: `${table.name}.numColumns`,
        info: rootGetters['modernTables/headers'](table.pageId).length - 1,
        type: 'int',
      };
      const columnNames = {
        name: `${table.name}.columnNames`,
        info: rootGetters['modernTables/headerList'](table.pageId).slice(1).join(', '),
        type: 'str',
      };
      const selectedCell = {
        name: `${table.name}.selectedCell`,
        info: rootGetters['editor/selectedTableCellValue'](table.pageId),
        type: 'str',
      };
      result = [...result, numRows, totalRows, numColumns, columnNames, selectedCell];
    });
    return result;
  },
  listVariablesForTables: (statex, gettersx, rootState, rootGetters) => {
    const tables = gettersx.tablesInPage;
    let result: any[] = [];
    tables.forEach((table) => {
      const columnNames = {
        name: `${table.name}.columnNames`,
        info: rootGetters['modernTables/headerList'](table.pageId).slice(1),
        type: 'list',
      };
      const columnPointers: any[] = [];
      const columnNamesArray = columnNames.info;
      columnNamesArray.forEach((col, idx) => {
        const pointer = {
          name: `${table.name}.columns.${col}`,
          text: `${table.name}.columns.${col}`,
          info: rootGetters['modernTables/tableDataAllColumns'](table.pageId).slice(1).map((row) => row[idx + 1]).filter((val) => val != null && val !== ''),
          type: 'list',
          id: `${table.name}[\'${col}\']`,
        };
        const uniquePointer = {
          name: `${table.name}.columns.${col}.unique`,
          text: `${table.name}.columns.${col}.unique`,
          info: rootGetters['modernTables/tableDataAllColumns'](table.pageId).slice(1).map((row) => row[idx + 1]).filter((val) => val != null && val !== ''),
          type: 'list',
          id: `${table.name}[\'${col}\'].unique()`,
        };
        columnPointers.push(pointer);
        columnPointers.push(uniquePointer);
      });
      result = [...result, ...columnPointers];
    });
    return result;
  },
  inputsInPage: (statex, gettersx, rootState, rootGetters) => {
    const blocks = rootGetters['modernPages/nestedBlocks'](rootGetters['modernPages/currPageId']);
    const inputIds = blocks.filter((id) => rootGetters['modernPages/pageObject'](id)?.pageSubtype === 'inputParameter');
    const inputs = inputIds.map((id) => ({
      name: helpers.urlify(rootGetters['modernPages/pageObject'](id)?.properties?.title).toLowerCase(),
      pageId: id,
      iconPath: inputTextIcon,
      type: 'string', // TODO - figure out the right id and type for the input - info in InputParameterEmbed
    })).filter((input) => input.name != null && input.name !== '');
    return inputs;
  },
};

export const actions = {
  setCodeEnv({ commit }, varList) {
    commit('SET_CODE_ENV', varList);
  },
  setCurrentVarsFlag({ commit }, value) {
    if (value) {
      commit('SET_CURRENT_VARS_FLAG', false);
    }
    commit('SET_CURRENT_VARS_FLAG', value);
  },
  setCodeEnvDoneFlag({ commit }, value) {
    commit('SET_CODE_ENV_DONE_FLAG', value);
  },
};

export const mutations = {
  SET_CODE_ENV(statex, varList) {
    statex.varList = [...varList];
  },
  SET_CURRENT_VARS_FLAG(statex, value) {
    statex.currentVarsFlag = value;
  },
  SET_CODE_ENV_DONE_FLAG(statex, value) {
    statex.codeEnvDoneFlag = value;
  },
};

export const namespaced = true;
