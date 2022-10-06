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

const getDefaultX = () => {
  return {
    units: 0,
    display: 'desktop',
    density: 'normal',
  };
};

const getDefaultY = () => {
  return {
    units: 0,
    display: 'desktop',
    density: 'normal',
  };
};

export const useBlockStore = defineStore('blockStore', {
  state: () => ({
    blockData: {
      abc: {
        id: 'abc',
        pageType: 'embed',
        pageSubtype: 'actionButton',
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
        x: {
          units: 2,
          display: 'desktop',
          density: 'normal',
        },
        y: {
          units: 5,
          display: 'desktop',
          density: 'normal',
        },
        title: 'Dolphyn',
        parentId: '95b8886187154b89a0829830a86f4ac0',
        isDeleted: false,
        config: {
          iconObject: {
            icon: 'icon-moon.svg',
            slot: 'start',
          },
          title: 'Dolphyn',
          fill: 'solid',
        },
        position: {
          mobile: {
            width: 2,
            height: 2,
            x: 2,
            y: 2,
            density: 'normal',
            setByUser: false,
          },
          tablet: {
            width: 2,
            height: 2,
            x: 2,
            y: 2,
            density: 'normal',
            setByUser: false,
          },
          laptop: {
            width: 2,
            height: 2,
            x: 2,
            y: 2,
            density: 'normal',
            setByUser: false,
          },
          desktop: {
            width: 6,
            height: 2,
            x: 2,
            y: 5,
            density: 'normal',
            setByUser: false,
          },
        },
      },
      def: {
        id: 'def',
        pageType: 'embed',
        pageSubtype: 'actionButton',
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
        x: {
          units: 5,
          display: 'desktop',
          density: 'normal',
        },
        y: {
          units: 10,
          display: 'desktop',
          density: 'normal',
        },
        title: 'Barrel Through',
        parentId: '95b8886187154b89a0829830a86f4ac0',
        isDeleted: true,
        config: {
          // iconObject: {
          //   icon: 'icon-plus.svg',
          //   slot: 'icon-only',
          // },
          title: 'Barrel Through',
          fill: 'outline',
        },
      },
      ghi: {
        id: 'ghi',
        pageType: 'embed',
        pageSubtype: 'actionButton',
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
        x: {
          units: 10,
          display: 'desktop',
          density: 'normal',
        },
        y: {
          units: 0,
          display: 'desktop',
          density: 'normal',
        },
        title: 'Faces',
        parentId: '95b8886187154b89a0829830a86f4ac0',
        isDeleted: true,
        config: {
          iconObject: {
            icon: 'icon-plus.svg',
            slot: 'start',
          },
          title: 'Faces',
          fill: 'clear',
        },
      },
    } as BlockObjects,
    dragBlockId: null as string | null,
    resizeBlockId: null as string | null,
  }),
  getters: {
    x: (state) => ((id) => state.blockData[id]?.x),
    y: (state) => ((id) => state.blockData[id]?.y),
    width: (state) => ((id) => state.blockData[id]?.width),
    height: (state) => ((id) => state.blockData[id]?.height),
    allBlocks: (state) => Object.keys(state.blockData).filter((k) => !state.blockData[k]?.isDeleted),
    title: (state) => ((id) => state.blockData[id]?.title ?? ''),
    isAnyBlockDragging: (state) => state.dragBlockId != null,
    isAnyBlockResizing: (state) => state.resizeBlockId != null,
    isResizing: (state) => ((id) => state.resizeBlockId === id),
    page: (state) => ((id) => state.blockData[id] ?? {}),
    pageType: (state) => ((id) => state.blockData[id]?.pageType),
    pageSubtype: (state) => ((id) => state.blockData[id]?.pageSubtype),
    config: (state) => ((id) => state.blockData[id]?.config),
    position: (state) => ((id) => state.blockData[id]?.position),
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
      blockStorage.updateProps(id, { keyPath: ['x'], value: x });
      blockStorage.updateProps(id, { keyPath: ['y'], value: y });
    },
    setDragBlockId(id: string) {
      this.dragBlockId = id;
    },
    setResizeBlockId(id: string) {
      this.resizeBlockId = id;
    },
    updateWidth(id, { units, display, density }) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['width'], value: { units, display, density } });
    },
    updateHeight(id, { units, display, density }) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['height'], value: { units, display, density } });
    },
    updateX(id, value) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['x'], value });
    },
    updateY(id, value) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['y'], value });
    },
    async createPage({ id = null, parentId, pageType, pageSubtype = null, title = '' }: { id: string | null, parentId: string | null, pageType: string, pageSubtype: string | null, title: string }) {
      if (id == null) id = helpers.guid();
      const object: BlockObject = { id, parentId, pageType, pageSubtype, title, isDeleted: false, x: getDefaultX(), y: getDefaultY(), width: getDefaultWidth(), height: getDefaultHeight() };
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
