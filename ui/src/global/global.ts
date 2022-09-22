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
  corePageRendered: false,
  showingPopup: false,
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

const setCorePageRendered = (val) => {
  state.corePageRendered = val;
};

const setShowingPopup = (val) => {
  state.showingPopup = val;
};

const setGlobalProperty = (name, val) => {
  state[name] = val;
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
  setCorePageRendered,
  goRouteChange,
  setShowingPopup,
  setGlobalProperty,
};
