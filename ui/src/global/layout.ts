/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unneeded-ternary */
/* eslint-disable func-names */
import { reactive, readonly } from 'vue';

const state = reactive({
  leftStickyMenu: {
    items: [],
    width: (localStorage.getItem('d_leftStickyMenu_width') ?? '385') === 'null' ? '385' : (localStorage.getItem('d_leftStickyMenu_width') ?? '385'),
  },
  stickyMenu: {
    items: [],
    width: (localStorage.getItem('d_stickyMenu_width') ?? '385') === 'null' ? '385' : (localStorage.getItem('d_stickyMenu_width') ?? '385'),
  },
  floatingPanes: false,
  rightSidePaneWidth: 290,
  stickyMenusKnowledge: {
    Environment: {
      name: 'Environment',
      displayName: 'Environment',
    },
    VariableExplorer: {
      name: 'VariableExplorer',
      displayName: 'Variable explorer',
    },
    CommentHouse: {
      name: 'CommentHouse',
      displayName: 'Comments',
    },
    InsertListMenu: {
      name: 'InsertListMenu',
      displayName: 'InsertListMenu',
    },
    InsertSchemaMenu: {
      name: 'InsertSchemaMenu',
      displayName: 'InsertSchemaMenu',
    },
    ConfigPane: {
      name: 'ConfigPane',
      displayName: '',
    },
    AppConfigPane: {
      name: 'AppConfigPane',
      displayName: '',
    },
    PageConfigPane: {
      name: 'PageConfigPane',
      displayName: '',
    },
  },
  isWideScreen: (localStorage.getItem('d_is_wide_screen') ?? false) === 'true',
  deviceCategoryConfig: {
    mobile: {
      breakpoint: 550,
      maxWidth: 390,
      defaultHeight: 844,
    },
    tablet: {
      breakpoint: 1100,
      maxWidth: 1024,
      defaultHeight: 768,
    },
    laptop: {
      breakpoint: 1500,
      maxWidth: 1200,
      defaultHeight: 900,
    },
    desktop: {
      breakpoint: 1900,
      maxWidth: 1500,
      defaultHeight: 1000,
    },
  },
  gridLevels: {
    sparse: {
      mobile: 6,
      tablet: 9,
      laptop: 24,
      desktop: 30,
    },
    normal: {
      mobile: 6,
      tablet: 17,
      laptop: 48,
      desktop: 60,
    },
    dense: {
      mobile: 12,
      tablet: 34,
      laptop: 96,
      desktop: 120,
    },
  },
  minUnits: {
    mobile: {
      sparse: { width: 1, height: 1 },
      normal: { width: 2, height: 1 },
      dense: { width: 2, height: 1 },
    },
    tablet: {
      sparse: { width: 1, height: 1 },
      normal: { width: 2, height: 1 },
      dense: { width: 2, height: 1 },
    },
    laptop: {
      sparse: { width: 2, height: 1 },
      normal: { width: 2, height: 2 },
      dense: { width: 3, height: 2 },
    },
    desktop: {
      sparse: { width: 2, height: 1 },
      normal: { width: 3, height: 2 },
      dense: { width: 3, height: 2 },
    },
  },
  mobile: {
    deviceConfig: {
      breakpoint: 0,
      maxWith: 0,
      defaultHeight: 0,
    },
    gridConfig: {
      sparse: 0,
      normal: 0,
      dense: 0,
    },
  },
});

const getMinUnits = (display, density) => state.minUnits[display][density];

const getStickyMenuKeyName = (side = 'right') => {
  let stickyMenuName = 'stickyMenu';
  if (side === 'left') {
    stickyMenuName = 'leftStickyMenu';
  }
  return stickyMenuName;
};

const isStickyMenuShowing = (side = 'right') => {
  const stickyMenuName = getStickyMenuKeyName(side);
  return state[stickyMenuName].items.length > 0;
};

const getStickyMenuWidth = (side = 'right') => {
  const stickyMenuName = getStickyMenuKeyName(side);
  let result = parseFloat(state[stickyMenuName].width);
  if (side === 'right') result = state.rightSidePaneWidth;
  return isStickyMenuShowing(side) ? result : 0;
};

const getTotalStickyMenuWidth = () => {
  if (state.floatingPanes) return 0;
  return getStickyMenuWidth('left') + getStickyMenuWidth('right');
};

const widthWithStickyPanes = () => `calc(100vw - ${getTotalStickyMenuWidth()}px)`;

const getStickyMenuItems = (side = 'right') => {
  const stickyMenuName = getStickyMenuKeyName(side);
  return state[stickyMenuName].items;
};

const updateSidebarWidth = (width, sidebarName) => {
  state[sidebarName].width = width.toString();
};

const setGlobalProperty = (name, val) => {
  state[name] = val;
  if (name === 'isWideScreen') {
    localStorage.setItem('d_is_wide_screen', val);
  }
};

const pushStickyMenu = (menu, side = 'right') => {
  const stickyMenuName = getStickyMenuKeyName(side);
  state[stickyMenuName].items = [menu];
  const itemNames = state[stickyMenuName].items.map((x) => x.name);
  window.localStorage.setItem('d_sticky_menus', itemNames);
};

const popStickyMenu = (side = 'right') => {
  pushStickyMenu({
    name: 'PageConfigPane',
    displayName: '',
    context: {
      hasCloseButton: false,
    },
  });
  // const stickyMenuName = getStickyMenuKeyName(side);
  // state[stickyMenuName].items = [];
  // const itemNames = state[stickyMenuName].items.map((x) => x.name);
  // window.localStorage.setItem('d_sticky_menus', itemNames);
};

const setStickyMenus = (menuNames, side = 'right') => {
  const stickyMenuName = getStickyMenuKeyName(side);
  let menuList = menuNames.map((x) => state.stickyMenusKnowledge[x]);
  menuList = menuList.filter((x) => x != null);
  state[stickyMenuName].items = menuList;
  window.localStorage.setItem('d_sticky_menus', menuNames);
};

export default {
  state: readonly(state),
  updateSidebarWidth,
  setGlobalProperty,
  pushStickyMenu,
  popStickyMenu,
  setStickyMenus,
  isStickyMenuShowing,
  getStickyMenuItems,
  widthWithStickyPanes,
  getTotalStickyMenuWidth,
  getStickyMenuWidth,
  getStickyMenuKeyName,
  getMinUnits,
};
