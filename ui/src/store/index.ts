/* eslint import/namespace: ['error', { allowComputed: true }] */
/* eslint-disable no-param-reassign */

import { createStore } from 'vuex';
import * as user from './modules/user';
import * as editor from './modules/editor';
import * as data from './modules/data';
import * as codeEnv from './modules/codeEnv';

import misc from './modules/misc';
import integrations from './modules/integrations';
import * as env from './modules/env';
import * as notifications from './modules/notifications';
import * as modernPages from './modules/modernPages';
import * as undoManager from './modules/undoManager';
import modernTables from './modules/modernTables';

export default createStore({
  plugins: [],
  strict: false,
  state: {
  },
  mutations: {
  },
  actions: {
  },
  getters: {
  },
  modules: {
    user,
    editor,
    data,
    codeEnv,
    misc,
    env,
    notifications,
    modernPages,
    modernTables,
    integrations,
    undoManager,
  },
});
