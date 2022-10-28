/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */
import { defineStore } from 'pinia';
import type { } from '@/types/main';

export const useAppStore = defineStore('appStore', {
  state: () => ({
    data: {
      '95b8886187154b89a0829830a86f4ac0': {
        id: '95b8886187154b89a0829830a86f4ac0',
        config: {
          background: {
            id: 'background',
            selectedId: 'neutral 0',
            value: null,
          },
          theme: {
            id: 'theme',
            selectedId: 'light1',
            value: null,
          },
          headerStyle: {
            id: 'headerStyle',
            selectedId: 'colored',
            value: null,
          },
        },
      },
    },
  }), // object of objects
  getters: {
    config: (state) => ((id) => state.data[id].config ?? {}),
  },
  actions: {
    updateProps(id: string, { keyPath = [], value } : { keyPath: string[], value: any }) {
      if (this.data[id] == null) return;
      try {
        let toUpdate = this.data[id];
        for (let i = 0; i < keyPath.length - 1; i += 1) {
          if (!toUpdate[keyPath[i]]) {
            toUpdate[keyPath[i]] = {};
          }
          toUpdate = toUpdate[keyPath[i]];
        }
        toUpdate[keyPath[keyPath.length - 1]] = value;
      } catch (e) {
        console.error(`${e}\nkeyPath = ${keyPath}`);
      }
    },
  },
});
