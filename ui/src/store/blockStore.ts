/* eslint-disable max-len */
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
        width: {
          units: 4,
          display: 'desktop',
          density: 'normal',
        },
        height: {
          units: 2,
          display: 'desktop',
          density: 'normal',
        },
        translate: {
          x: 60,
          y: 200,
        },
        title: 'Dolphyn',
        isDragging: false,
      },
      def: {
        id: 'def',
        width: {
          units: 6,
          display: 'desktop',
          density: 'normal',
        },
        height: {
          units: 2,
          display: 'desktop',
          density: 'normal',
        },
        translate: {
          x: 200,
          y: 400,
        },
        title: 'Barrel Through',
        isDragging: false,
      },
      ghi: {
        id: 'ghi',
        width: {
          units: 4,
          display: 'desktop',
          density: 'normal',
        },
        height: {
          units: 2,
          display: 'desktop',
          density: 'normal',
        },
        translate: {
          x: 400,
          y: 200,
        },
        title: 'Faces',
        isDragging: false,
      },
    } as BlockObjects,
    currentDraggingElementPosition: {
      x: 0,
      y: 0,
    },
  }),
  getters: {
    translate: (state) => ((id) => state.blockData[id]?.translate ?? { x: 0, y: 0 }),
    width: (state) => ((id) => state.blockData[id]?.width),
    height: (state) => ((id) => state.blockData[id]?.height),
    allBlocks: (state) => Object.keys(state.blockData),
    title: (state) => ((id) => state.blockData[id]?.title ?? ''),
    isAnyBlockDragging: (state) => Object.keys(state.blockData).some((id) => state.blockData[id]?.isDragging),
    currentDraggingElementPositionGetter: (state) => state.currentDraggingElementPosition,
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
    updateIsDragging(id: string, { isDragging = false }) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['isDragging'], value: isDragging });
    },
    updateCurrentDraggingElementPosition(pos) {
      this.currentDraggingElementPosition = {
        ...this.currentDraggingElementPosition,
        ...pos,
      };
    },
  },
});
