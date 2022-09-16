/* eslint-disable no-empty-pattern */
/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */

import * as usersAPI from '@/apis/users';
import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';
import { lookupEmail } from '../../apis/users';

export const state = {
  userData: {},
  allUsers: [],
};

export const mutations = {
  UPDATE_USER_OBJECT(statex, val) {
    statex.userData = val;
  },
  UPDATE_ALL_USERS(statex, val) {
    statex.allUsers = val;
  },
};

export const actions = {
  updateUserObject({ commit }, userObj) {
    logger.log('updating user');
    commit('UPDATE_USER_OBJECT', userObj);
  },
  async getUserData({ commit }, userId) {
    if (userId == null || userId === 'null') return;
    const userObj = await usersAPI.getUserObj(userId);
    if (userObj) {
      commit('UPDATE_USER_OBJECT', userObj);
    }
  },
  async getUserDataPassThrough({ commit }, userId) {
    if (userId == null || userId === 'null') return;
    const userObj = await usersAPI.getUserObjPassThrough(userId);
    if (userObj) {
      commit('UPDATE_USER_OBJECT', userObj);
    }
  },
  async setupUserBackend({ rootState }) {
    const result = usersAPI.setupUserBackend(rootState.user.userData);
    return result;
  },
  async getAllUsers({ commit }, userId) {
    if (userId == null) return;
    const allUsers = await usersAPI.getAllUsers(userId);
    if (allUsers != null) {
      commit('UPDATE_ALL_USERS', allUsers);
    }
  },
  async inviteUser({ state: statex }, inviteDict) {
    if (helpers.isObjectNullOrEmpty(statex.userData)) return null;
    const id = await usersAPI.inviteUser(inviteDict, statex.userData);
    return id;
  },
  async removeUser({ state: statex }, email) {
    if (helpers.isObjectNullOrEmpty(statex.userData)) return;
    const result = await usersAPI.removeUser(email, statex.userData);
    // console.log(result);
  },
  async getOrgData({}, orgId) {
    if (orgId == null || orgId.length !== 32) return null;
    const orgData = await usersAPI.getOrgData(orgId);
    return orgData;
  },
  async lookupEmail({}, email) {
    const flag = await usersAPI.lookupEmail(email);
    return flag;
  },
};

export const getters = {
  userName: (statex) => `${statex.userData.fname} ${statex.userData.lname}`,
  userData: (statex) => statex.userData,
  allUsers: (statex) => statex.allUsers,
  getUserFromId: (statex) => ((id) => statex.allUsers.filter((user) => user.userId === id)[0]),
  isDolphynUser: (statex) => ['d17aff33814747458a5c15a11c597a27', 'c767de2f9cb24cc9a3e1bcc433269664', 'd9315b9998b54e31a5623e1819d6d99b', 'a2713d33d58742e78ecab628e0d17af1'].includes(statex.userData?.orgId),
};

export const namespaced = true;
