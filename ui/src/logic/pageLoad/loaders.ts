import * as helpers from '@/helpers/commonFunctions';
import store from '@/store/index';
import global from '@/global/global';
import router from '@/router';
import socketEditor from '@/global/socketEditor';

export const isInAppPublic = (path) => path.startsWith('/public/apps');

export const isInAppView = (path) => path.startsWith('/apps/view') || isInAppPublic(path);

export const isInAppEdit = (path) => path.startsWith('/appps/edit');

export const setupForLoggedInUser = async ({ userData, pageMetaSchemasForTeam }) => {
  if (helpers.isObjectNullOrEmpty(userData)) {
    await store.dispatch('user/getUserData', window.localStorage.getItem('d_user_id'));
  }

  await store.dispatch('user/getAllUsers', userData.userId);

  // this is to avoid rendering a page without page meta pulled in at least omce
  if (helpers.isObjectNullOrEmpty(pageMetaSchemasForTeam)) {
    // await store.dispatch('modernPages/fetchAllPageMetaSchemas');
  }
};

export const getPageObject = async (pageId: string) => {
  const res = await store.dispatch('modernPages/getPageObjectSmart', pageId);
  return res;
};

export const handlePageDoesNotExist = (context) => {
  if (context.respStatus === 401) {
    global.setBadPath(false);
    return;
  }

  if (!context.isLoggedIn && context.respStatus === 403) {
    router.replace({
      path: '/login',
      query: { redirect: context.pageId },
    });
    return;
  }

  context.error = 'This page does not exist';
  if (context.respStatus === 403) {
    context.error = 'Not allowed to access';
  }

  global.setBadPath(true);
  store.dispatch('modernPages/setCurrAnchor', context.pageObj);
  store.dispatch('modernPages/clearCurrPage');
};

export const handleAnonymousUser = async (context) => {
  await store.dispatch('user/getAllUsers', context.pageObj.ownerId);
  await store.dispatch('modernPages/fetchAllPagesForRootAnonymous', {
    userId: context.pageObj.ownerId,
    orgId: context.pageObj.orgId,
  });
  await store.dispatch('modernPages/fetchAllPageMetaSchemasAnonymous', {
    userId: context.pageObj.ownerId,
    orgId: context.pageObj.orgId,
  });
};

export const joinSocketRooms = ({ pageId, userData }) => {
  socketEditor.joinRoom(pageId, userData);
  const room = `org-${userData.orgId}`;
  socketEditor.joinRoom(room, userData);
};

export const routineForListPage = async (context, { userData, pageMetaSchemasForTeam, pageId }) => {
  await setupForLoggedInUser({ userData, pageMetaSchemasForTeam });
  if (pageId == null || pageId === '') return;

  const res = await getPageObject(pageId);
  // context.pageObj = res.page;
  context.respStatus = res.status;
  global.setCorePageRendered(true);

  // if page object is null, handle it immediately and return
  if (res.page == null) {
    handlePageDoesNotExist(context);
    return;
  }

  // if page is not public and user is not logged in - do not continue
  if (!res.page?.access?.public?.isPublic && !context.isLoggedIn) {
    router.replace({
      path: '/login',
      query: { redirect: pageId },
    });
    return;
  }

  global.setBadPath(false);
  store.dispatch('modernPages/setCurrAnchor', res.page);

  store.dispatch('modernPages/clearCurrPage');

  if (helpers.isObjectNullOrEmpty(userData)) {
    await handleAnonymousUser(context);
  }

  store.dispatch('modernPages/constructPageMetaData', { pageId: context.pageId });

  if (!helpers.isObjectNullOrEmpty(userData)) {
    joinSocketRooms({ pageId, userData });
  }
};

export const dummy = null;
