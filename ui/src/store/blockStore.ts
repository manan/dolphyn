/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */
import { defineStore } from 'pinia';
// import * as helpers from '@/helpers/commonFunctions';
import type { BlockObjects } from '@/types/blocks';

export const useBlockStore = defineStore('blockStore', {
  state: () => ({
    blockData: {
      abc: {
        id: 'abc',
        width: 100,
        height: 40,
        translate: {
          x: 60,
          y: 300,
        },
        title: 'Dolphyn',
      },
      def: {
        id: 'def',
        width: 100,
        height: 60,
        translate: {
          x: 200,
          y: 300,
        },
        title: 'Barrel Through',
      },
      ghi: {
        id: 'ghi',
        width: 100,
        height: 40,
        translate: {
          x: 400,
          y: 300,
        },
        title: 'Faces',
      },
    } as BlockObjects,
  }),
  getters: {
    translate: (state) => ((id) => state.blockData[id]?.translate ?? { x: 0, y: 0 }),
    width: (state) => ((id) => state.blockData[id]?.width ?? 0),
    height: (state) => ((id) => state.blockData[id]?.height ?? 0),
    allBlocks: (state) => Object.keys(state.blockData),
    title: (state) => ((id) => state.blockData[id]?.title ?? ''),
  },
  actions: {
    updateProps(id: string, { keyPath = [], value } : { keyPath: string[], value: any }) {
      if (this.blockData[id] == null) return;
      try {
        let toUpdate = this.blockData[id];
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
    updateTranslateValues(id: string, { translateX = 0, translateY = 0 }) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['translate', 'x'], value: translateX });
      blockStorage.updateProps(id, { keyPath: ['translate', 'y'], value: translateY });
    },
  },
});
