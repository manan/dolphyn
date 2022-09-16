/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */
import { defineStore } from 'pinia';
// import * as helpers from '@/helpers/commonFunctions';

import type { Settings, GlobalState } from '@/types/main';

export const useAppStore = defineStore('appStore', {
  state: () => ({ settings: {} as Settings, globalState: {} as GlobalState }), // object of objects
  getters: {
    settingsForApp: (state) => ((id) => state.settings[id] ?? {}),
    globalStateForApp: (state) => ((id) => state.globalState[id] ?? {}),
  },
  actions: {
    updateSettingsForApp(id: string, settings, replace = false) {
      const newDict = Object.assign({}, settings);
      if (replace) {
        this.settings[id] = newDict;
        return;
      }
      this.settings[id] = { ...this.settings[id], ...newDict };
    },
    updateGlobalStateForApp(id: string, globalState, replace = false) {
      const newDict = Object.assign({}, globalState);
      if (replace) {
        this.globalState[id] = newDict;
        return;
      }
      this.globalState[id] = { ...this.globalState[id], ...newDict };
    },
  },
});
