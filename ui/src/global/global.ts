/* eslint-disable no-unneeded-ternary */
/* eslint-disable func-names */
import { reactive, readonly } from 'vue';
// import * as logger from '@/utilities/logger';
import router from '../router';

const state = reactive({
  userName: 'Dolphyn',
  editorCommand: '',
  editorOutputCommand: {
    command: '',
    id: '',
  },
  breadcrumbs: [],
  outputContextMenuShowing: false,
  highlightedOutput: {
    id: '',
    isHighlighting: false,
  },
  openAsPage: false,
  openAsPageNextPath: '/',
  badPath: false,
  notAllowed: false,
  optionForSelectComponent: {},
  tableMenuShowing: false,
  sidebar: {
    hovering: false,
    isClosed: false,
    width: (localStorage.getItem('d_sidebar_width') ?? '280') === 'null' ? '280' : (localStorage.getItem('d_sidebar_width') ?? '280'),
  },
  stickyMenu: {
    width: (localStorage.getItem('d_stickyMenu_width') ?? '385') === 'null' ? '385' : (localStorage.getItem('d_stickyMenu_width') ?? '385'),
  },
  corePageRendered: false,
  showingPopup: false,
  isWideScreen: (localStorage.getItem('d_is_wide_screen') ?? false) === 'true',
});

const set = function (val) {
  state.userName = val;
};

const setCommand = function (val) {
  state.editorCommand = val;
};

const setOutputCommand = function (val) {
  state.editorOutputCommand = val;
};

const setBreadcrumbs = function (val) {
  state.breadcrumbs = val;
};

const setOutputContextMenuShowing = function (val) {
  state.outputContextMenuShowing = val;
};

const highlightInputsForOutput = function (id, isHighlighting) {
  state.highlightedOutput = {
    id,
    isHighlighting,
  };
};

const setOpenAsPage = function (val) {
  state.openAsPage = val;
};

const setOpenAsPageNextPath = function (val) {
  state.openAsPageNextPath = val;
};

const setBadPath = function (val) {
  // logger.log(`Setting bad path to ${val}`);
  state.badPath = val;
};

const setNotAllowed = function (val) {
  state.notAllowed = val;
};

const setSelectedOption = function (sId, val) {
  const newDict = {};
  newDict[sId] = val;
  state.optionForSelectComponent = {
    ...state.optionForSelectComponent,
    ...newDict,
  };
};

const setTableMenuShowing = function (val) {
  state.tableMenuShowing = val;
};

const forceRouteChange = function (val) {
  router.push({ path: val });
};

const goRouteChange = (val) => {
  router.go(val);
};

const hoveringOverSidebar = (isHovering) => {
  state.sidebar.hovering = isHovering;
};

const setSidebarIsClosed = (isClosed) => {
  state.sidebar.isClosed = isClosed;
};

const setCorePageRendered = (val) => {
  state.corePageRendered = val;
};

const setShowingPopup = (val) => {
  state.showingPopup = val;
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

export default {
  state: readonly(state),
  set,
  setCommand,
  setOutputCommand,
  setBreadcrumbs,
  setOutputContextMenuShowing,
  highlightInputsForOutput,
  setOpenAsPage,
  setOpenAsPageNextPath,
  setBadPath,
  setNotAllowed,
  setSelectedOption,
  setTableMenuShowing,
  forceRouteChange,
  hoveringOverSidebar,
  setSidebarIsClosed,
  setCorePageRendered,
  goRouteChange,
  setShowingPopup,
  updateSidebarWidth,
  setGlobalProperty,
};
