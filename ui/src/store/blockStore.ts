/* eslint-disable arrow-body-style */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */
import { defineStore } from 'pinia';
import * as helpers from '@/helpers/commonFunctions';
import type { BlockObject, BlockObjects } from '@/types/blocks';

const getDefaultWidth = () => {
  return {
    units: 2,
    display: 'desktop',
    density: 'normal',
  };
};

const getDefaultHeight = () => {
  return {
    units: 2,
    display: 'desktop',
    density: 'normal',
  };
};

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
        parentId: '95b8886187154b89a0829830a86f4ac0',
        isDeleted: false,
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
        parentId: '95b8886187154b89a0829830a86f4ac0',
        isDeleted: false,
      },
      ghi: {
        id: 'ghi',
        width: {
          units: 40,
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
          y: 0,
        },
        title: 'Faces',
        parentId: '95b8886187154b89a0829830a86f4ac0',
        isDeleted: false,
      },
    } as BlockObjects,
    currentDraggingElementPosition: {
      x: 0,
      y: 0,
    },
    dragBlockId: null as string | null,
    resizeBlockId: null as string | null,
  }),
  getters: {
    translate: (state) => ((id) => state.blockData[id]?.translate ?? { x: 0, y: 0 }),
    width: (state) => ((id) => state.blockData[id]?.width),
    height: (state) => ((id) => state.blockData[id]?.height),
    allBlocks: (state) => Object.keys(state.blockData).filter((k) => !state.blockData[k]?.isDeleted),
    title: (state) => ((id) => state.blockData[id]?.title ?? ''),
    isAnyBlockDragging: (state) => state.dragBlockId != null,
    isAnyBlockResizing: (state) => state.resizeBlockId != null,
    isResizing: (state) => ((id) => state.resizeBlockId === id),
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
    updateTranslateValues(id: string, { x, y }) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['translate'], value: { x, y } });
    },
    setDragBlockId(id: string) {
      this.dragBlockId = id;
    },
    setResizeBlockId(id: string) {
      this.resizeBlockId = id;
    },
    updateCurrentDraggingElementPosition(pos) {
      this.currentDraggingElementPosition = {
        ...this.currentDraggingElementPosition,
        ...pos,
      };
    },
    updateWidth(id, { units, display, density }) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['width'], value: { units, display, density } });
    },
    updateHeight(id, { units, display, density }) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['height'], value: { units, display, density } });
    },
    async createPage({ id = null, parentId, pageType, pageSubtype = null, title = '' }: { id: string | null, parentId: string | null, pageType: string, pageSubtype: string | null, title: string }) {
      if (id == null) id = helpers.guid();
      const object: BlockObject = { id, parentId, pageType, pageSubtype, title, isDeleted: false, translate: { x: 0, y: 0 }, width: getDefaultWidth(), height: getDefaultHeight() };
      this.blockData[id] = { ...object };
      await helpers.sleep(100);
      return id;
    },
    async deletePage(id: string) {
      if (this.blockData[id] == null) return;
      await helpers.sleep(100);
      this.blockData[id].isDeleted = true;
    },
  },
});
