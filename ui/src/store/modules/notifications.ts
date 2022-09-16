/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */

import * as helpers from '@/helpers/commonFunctions';
import socketEditor from '@/global/socketEditor';
import * as notificationsAPI from '@/apis/notifications';

export const state = {
  all: {},
};

export const getters = {
  updates: (statex, _, rootState) => {
    const result = Object.values(statex.all).filter(
      (x: any) => x.recipientId === rootState.user.userData.userId,
    );
    result.sort(helpers.sortByTimestamp);
    return result;
  },
  archivedUpdates: (_, gettersx) => gettersx.updates.filter((x) => x.isArchived),
  unArchivedUpdates: (_, gettersx) => gettersx.updates.filter((x) => !x.isArchived),
  unSeenUpdates: (_, gettersx) => gettersx.unArchivedUpdates.filter((x) => !x.isSeen),
  unSeenUpdateCount: (_, gettersx) => gettersx.unSeenUpdates.length,
};

export const actions = {
  addNotification({ commit, dispatch }, note) {
    commit('ADD_NOTIFICATION', note);
    const newDict = {};
    newDict[note.id] = note;
    dispatch('sendNotificationToBackend', { notifications: newDict, addNew: true });
  },
  createNotification({ dispatch }, { authorId, recipientId, orgId, action, pageId }) {
    const note = {
      id: helpers.guid(),
      timestamp: Date.now(),
      authorId,
      recipientId,
      orgId,
      action,
      context: {
        page: {
          id: pageId,
        },
      },
      isArchived: false,
      isSeen: false,
    };
    dispatch('addNotification', note);
  },
  archiveNotification({ commit, dispatch, state: statex }, id) {
    commit('ARCHIVE_NOTIFICATION', id);
    const newDict = {};
    newDict[id] = statex.all[id];
    dispatch('sendNotificationToBackend', { notifications: newDict });
  },
  seenNotification({ commit, dispatch, state: statex }, id) {
    commit('SEEN_NOTIFICATION', id);
    const newDict = {};
    newDict[id] = statex.all[id];
    dispatch('sendNotificationToBackend', { notifications: newDict });
  },
  openedPage({ commit, state: statex, getters: gettersx, dispatch }, pageId) {
    const newDict = {};
    gettersx.unSeenUpdates.forEach((x) => {
      if (x.context.page.id === pageId) {
        commit('SEEN_NOTIFICATION', x.id);
        newDict[x.id] = statex.all[x.id];
      }
    });
    dispatch('sendNotificationToBackend', { notifications: newDict });
  },
  archiveAll({ commit, state: statex, getters: gettersx, dispatch }) {
    const newDict = {};
    gettersx.unArchivedUpdates.forEach((x) => {
      commit('ARCHIVE_NOTIFICATION', x.id);
      newDict[x.id] = statex.all[x.id];
    });
    dispatch('sendNotificationToBackend', { notifications: newDict });
  },
  seenAll({ commit, state: statex, getters: gettersx, dispatch }) {
    const newDict = {};
    gettersx.unArchivedUpdates.forEach((x) => {
      commit('SEEN_NOTIFICATION', x.id);
      newDict[x.id] = statex.all[x.id];
    });
    dispatch('sendNotificationToBackend', { notifications: newDict });
  },
  sendNotificationToBackend({ rootState }, { notifications, addNew = false }) {
    socketEditor.sendNotificationData(
      {
        addNew,
        notifications,
        room: `org-${rootState.user.userData.orgId}`,
        user: rootState.user.userData,
      },
    );
  },
  async loadNotificationsFromAPI({ commit, rootState }) {
    const { userId, orgId } = rootState.user.userData;
    const notificationsArray = await notificationsAPI.getAllNotificationsForUser(userId, orgId);
    // console.log(notificationsArray);
    if (notificationsArray == null) return;
    notificationsArray.forEach((note) => {
      commit('ADD_NOTIFICATION', note);
    });
  },
  loadNotificationsFromWebSocket({ commit }, notificationsArray) {
    notificationsArray.forEach((note) => {
      commit('ADD_NOTIFICATION', note);
    });
  },
};

export const mutations = {
  ADD_NOTIFICATION(statex, note) {
    const newDict = {};
    newDict[note.id] = note;
    statex.all = {
      ...statex.all,
      ...newDict,
    };
  },
  ARCHIVE_NOTIFICATION(statex, id) {
    if (helpers.isObjectNullOrEmpty(statex.all[id])) return;
    const newDict = {};
    newDict[id] = statex.all[id];
    newDict[id] = {
      ...newDict[id],
      isArchived: true,
    };
    statex.all = {
      ...statex.all,
      ...newDict,
    };
  },
  SEEN_NOTIFICATION(statex, id) {
    if (helpers.isObjectNullOrEmpty(statex.all[id])) return;
    const newDict = {};
    newDict[id] = statex.all[id];

    newDict[id] = {
      ...newDict[id],
      isSeen: true,
    };

    statex.all = {
      ...statex.all,
      ...newDict,
    };
  },
};

export const namespaced = true;
