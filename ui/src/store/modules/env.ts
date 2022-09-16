/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */
/* eslint-disable no-empty-pattern */

// import * as logger from '@/utilities/logger';

export const state = {
  libs: [],
  updateLibFlag: false,
  updateLibCommand: '',
  pipInProgressFlag: false,
  pipConsoleLog: '',
  fetchLibsComplete: false,
};

export const getters = {
  updateLibFlag: (statex) => statex.updateLibFlag,
  updateLibCommand: (statex) => statex.updateLibCommand,
  pipInProgressFlag: (statex) => statex.pipInProgressFlag,
  pipConsoleLog: (statex) => statex.pipConsoleLog,
  libs: (statex) => statex.libs,
  fetchLibsComplete: (statex) => statex.fetchLibsComplete,
};

export const actions = {
  markUpdateLibComplete({ commit }) {
    commit('SET_PROPERTY', { name: 'updateLibCommand', value: '' });
    commit('SET_PROPERTY', { name: 'updateLibFlag', value: false });
  },
  markPipComplete({ commit }) {
    // commit('SET_PROPERTY', { name: 'pipConsoleLog', value: '' });
    commit('SET_PROPERTY', { name: 'pipInProgressFlag', value: false });
  },
  setPipConsoleLog({ commit }, log) {
    commit('SET_PROPERTY', { name: 'pipConsoleLog', value: log });
  },
  startUpdateLib({ commit }, { library, action }) {
    let command = '';
    const { name, version } = library;
    switch (action) {
      case 'uninstall':
        command = `!pip uninstall -y ${name}`;
        break;
      case 'install':
        command = `!pip install ${name}==${version}`;
        break;
      case 'change':
        command = `!pip install --force-reinstall --no-deps ${name}==${version}`;
        break;
      default:
        break;
    }
    commit('SET_PROPERTY', { name: 'pipConsoleLog', value: '' });
    commit('SET_PROPERTY', { name: 'pipInProgressFlag', value: true });
    commit('SET_PROPERTY', { name: 'updateLibCommand', value: command });
    commit('SET_PROPERTY', { name: 'updateLibFlag', value: true });
  },
};

export const mutations = {
  SET_PROPERTY(statex, { name, value }) {
    statex[name] = value;
  },
};

export const namespaced = true;
