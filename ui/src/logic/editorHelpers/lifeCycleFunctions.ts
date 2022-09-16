/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable no-useless-return */
/* eslint-disable no-unused-vars */

import * as helpers from '@/helpers/commonFunctions';
import * as selection from './selection';
import * as routerFunctions from './routerFunctions';
import type { parentMiniObject } from './editor';

export const setupSocketsAndCode = async (context) => {
  context.socketEditor.joinRoom(context.room, context.userData);
  // listen for all children
  context.blocks.forEach((c) => {
    context.socketEditor.listenRoom(c, context.userData);
  });
};

export const handleCodeOnEscape = (context) => {
  if (context.currPage == null) return;

  if (context.contentChanged) {
    // context.socketEditor.sendEditorData({});
    return;
  }
  if (context.$route.query.v) {
    context.$store.dispatch('modernPages/clearCurrPage');
  }
};

export const saveFileFrequently = (context) => {
  // if (!context.permissions?.code?.edit) return;
  // if (context.currPage == null) return;
};

export const cleanupInternalsBeforeExiting = (context) => {
  if (context.showingSelectionMenu) {
    selection.hideSelectionMenu(context);
  } else if (context.showingSlashHelper) {
    context.hideSlashHelper();
    context.analytics.track('Hide Slash Helper', { Escape: false });
  } else {
    handleCodeOnEscape(context);
  }
  context.socketEditor.leaveRoom(context.room, context.userData);
};

export const cleanupRouteAndCurrPageBeforeExiting = async (context) => {
  if (context.$route.query.v == null) {
    context.$store.dispatch('modernPages/clearCurrPage');
    return;
  }

  routerFunctions.removePageIdFromRoute(context);
  context.$store.dispatch('modernPages/clearCurrPage');
};

export const mountEditor = async (context) => {
  context.$store.dispatch('editor/setIsActive', true);

  const { page } = await context.$store.dispatch('modernPages/getPageObjectSmart', context.pageId);

  // if (!helpers.isObjectNullOrEmpty(context.userData)) {
  //   await context.$store.dispatch('modernPages/constructPageMetaData', { pageId: context.pageId });
  // }

  if (page == null) {
    await context.$store.dispatch('modernPages/getPageAccessFromDB', { pageId: context.pageId, parentId: context.currPage?.parentId });
  }

  context.outputSetupInPogress = true;
  await setupSocketsAndCode(context);
  context.outputSetupInPogress = false;
  context.codeChanged = false;
};

export const postMountWork = async (context) => {
  if (helpers.isObjectNullOrEmpty(context.userData)) return;
  await Promise.all([
    context.$store.dispatch('modernPages/fetchAllDataList'),
  ]);
};

export const beforeUnmountEditor = async (context) => {
  if (context.intervalId != null) {
    clearInterval(context.intervalId);
  }
  context.$store.dispatch('editor/setIsActive', false);
  if (context.exitInProgress) {
    return;
  }
  context.exitInProgress = true;
  cleanupInternalsBeforeExiting(context);
  await cleanupRouteAndCurrPageBeforeExiting(context);
};

export const beforeUnmountLayout = async (context) => {
  if (context.intervalId != null) {
    clearInterval(context.intervalId);
  }
  cleanupInternalsBeforeExiting(context);
};
