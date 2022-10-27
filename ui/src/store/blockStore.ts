/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */

import { defineStore } from 'pinia';
import * as helpers from '@/helpers/commonFunctions';
import type { BlockObject, BlockObjects, BlockConfig } from '@/types/blocks';
import { isActionButton } from '@/logic/definitions/components';
import blockConfig from '@/global/blockConfig';

const getDefaultPosition = ({ x = 0, y = 0, display = 'desktop', density = 'normal', blockType = 'actionButton' }) => {
  const defaultDict = {
    x,
    y,
    density: 'normal',
    setByUser: false,
  };

  const result = {
    mobile: { ...defaultDict, ...blockConfig.state.configs[blockType].defaultDimensions.mobile.normal },
    tablet: { ...defaultDict, ...blockConfig.state.configs[blockType].defaultDimensions.tablet.normal },
    laptop: { ...defaultDict, ...blockConfig.state.configs[blockType].defaultDimensions.laptop.normal },
    desktop: { ...defaultDict, ...blockConfig.state.configs[blockType].defaultDimensions.desktop.normal },
  };

  result[display] = {
    ...(blockConfig.state.configs[blockType].defaultDimensions[display][density]),
    x,
    y,
    density,
    setByUser: true,
  };

  return result;
};

const getDefaultConfig = (blockType = 'actionButton'): BlockConfig => {
  return blockConfig.state.configs[blockType].defaultConfig ?? {};
};

export const useBlockStore = defineStore('blockStore', {
  state: () => ({
    blockData: {
      abc: {
        id: 'abc',
        pageType: 'embed',
        pageSubtype: 'list',
        title: 'list1',
        parentId: '95b8886187154b89a0829830a86f4ac0',
        isDeleted: false,
        config: {
          ...(JSON.parse(JSON.stringify(getDefaultConfig('list')))),
          borderRadius: { id: 'borderRadius', selectedId: 'playful' },
        },
        position: {
          mobile: {
            width: 0,
            height: 0,
            x: 0,
            y: 0,
            density: 'normal',
            setByUser: false,
          },
          tablet: {
            width: 0,
            height: 0,
            x: 0,
            y: 0,
            density: 'normal',
            setByUser: false,
          },
          laptop: {
            width: 0,
            height: 0,
            x: 0,
            y: 0,
            density: 'normal',
            setByUser: false,
          },
          desktop: {
            width: 10,
            height: 10,
            x: 2,
            y: 5,
            density: 'normal',
            setByUser: true,
          },
        },
      },
      // abcd: {
      //   id: 'abcd',
      //   pageType: 'embed',
      //   pageSubtype: 'checkbox',
      //   title: 'checkbox1',
      //   parentId: '95b8886187154b89a0829830a86f4ac0',
      //   isDeleted: false,
      //   config: {
      //     ...(JSON.parse(JSON.stringify(getDefaultConfig('checkbox')))),
      //     borderRadius: { id: 'borderRadius', selectedId: 'playful' },
      //   },
      //   position: {
      //     mobile: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     tablet: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     laptop: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     desktop: {
      //       width: 10,
      //       height: 10,
      //       x: 20,
      //       y: 5,
      //       density: 'normal',
      //       setByUser: true,
      //     },
      //   },
      // },
      // def: {
      //   id: 'def',
      //   pageType: 'embed',
      //   pageSubtype: 'card',
      //   title: 'card1',
      //   parentId: '95b8886187154b89a0829830a86f4ac0',
      //   isDeleted: false,
      //   config: {
      //     ...(JSON.parse(JSON.stringify(getDefaultConfig('card')))),
      //     content: { id: 'content', value: 'your block' },
      //   },
      //   position: {
      //     mobile: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     tablet: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     laptop: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     desktop: {
      //       width: 10,
      //       height: 10,
      //       x: 10,
      //       y: 15,
      //       density: 'normal',
      //       setByUser: true,
      //     },
      //   },
      // },
      // ghi: {
      //   id: 'ghi',
      //   pageType: 'embed',
      //   pageSubtype: 'actionButton',
      //   title: 'button3',
      //   parentId: '95b8886187154b89a0829830a86f4ac0',
      //   isDeleted: false,
      //   config: {
      //     ...(JSON.parse(JSON.stringify(getDefaultConfig()))),
      //     content: { id: 'content', value: 'whose block' },
      //   },
      //   position: {
      //     mobile: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     tablet: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     laptop: {
      //       width: 0,
      //       height: 0,
      //       x: 0,
      //       y: 0,
      //       density: 'normal',
      //       setByUser: false,
      //     },
      //     desktop: {
      //       width: 6,
      //       height: 2,
      //       x: 20,
      //       y: 15,
      //       density: 'normal',
      //       setByUser: true,
      //     },
      //   },
      // },
    } as BlockObjects,
    dragBlockId: null as string | null,
    resizeBlockId: null as string | null,
  }),
  getters: {
    allBlocks: (state) => Object.keys(state.blockData).filter((k) => !state.blockData[k]?.isDeleted),
    allBlockPages: (state) => Object.values(state.blockData).filter((k) => !k?.isDeleted),
    title: (state) => ((id) => state.blockData[id]?.title ?? ''),
    isAnyBlockDragging: (state) => state.dragBlockId != null,
    isAnyBlockResizing: (state) => state.resizeBlockId != null,
    isResizing: (state) => ((id) => state.resizeBlockId === id),
    page: (state) => ((id) => state.blockData[id] ?? {}),
    pageType: (state) => ((id) => state.blockData[id]?.pageType),
    pageSubtype: (state) => ((id) => state.blockData[id]?.pageSubtype),
    config: (state) => ((id) => state.blockData[id]?.config),
    position: (state) => ((id) => state.blockData[id]?.position),
    positionByDisplay: (state) => ((id, display) => (state.blockData[id]?.position ?? {})[display] ?? {}),
    allButtons: (state) => Object.values(state.blockData).filter((obj) => isActionButton(obj) && !obj.isDeleted),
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
    setDragBlockId(id: string) {
      this.dragBlockId = id;
    },
    setResizeBlockId(id: string) {
      this.resizeBlockId = id;
    },
    updatePosition(id, { positionObject, display, density, setByUser = true }) {
      const blockStorage = useBlockStore();
      const value = { ...positionObject, density, setByUser };
      blockStorage.updateProps(id, { keyPath: ['position', display], value });
    },
    updateTitle(id, title) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['title'], value: title });
    },
    updatePageSubtype(id, type) {
      const blockStorage = useBlockStore();
      blockStorage.updateProps(id, { keyPath: ['pageSubtype'], value: type });
      blockStorage.updateProps(id, { keyPath: ['config'], value: { ...getDefaultConfig(type), ...blockStorage.config(id) } });
    },
    async createPage({ id = null, parentId, pageType = 'embed', pageSubtype = 'actionButton', title = '', display = 'desktop', density = 'normal' }: { id: string | null, parentId: string | null, pageType: string | null, pageSubtype: string | undefined, title: string, display: string, density: string }) {
      if (id == null) id = helpers.guid();
      if (title === '' || title == null) {
        title = `button${this.allButtons.length + 1}`;
      }
      const object: BlockObject = { id, parentId, pageType, pageSubtype, title, isDeleted: false, position: getDefaultPosition({ blockType: pageSubtype, display, density }), config: JSON.parse(JSON.stringify(getDefaultConfig())) };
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
