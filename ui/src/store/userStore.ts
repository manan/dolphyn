/* eslint-disable prefer-object-spread */
/* eslint-disable import/prefer-default-export */
import { defineStore } from 'pinia';
import * as usersAPI from '@/apis/users';
import * as helpers from '@/helpers/commonFunctions';

import type { userObject } from '@/types/main';

export const useUserStore = defineStore('userStore', {
  state: () => ({ userData: {} as userObject, allUsers: [] as userObject[] }),
  persist: true,
  getters: {
    userName: (state) => `${state.userData.fname} ${state.userData.lname}`,
    getUserFromId: (state) => ((id) => state.allUsers.filter((user) => user.userId === id)[0]),
    isDolphynUser: (state) => ['d17aff33814747458a5c15a11c597a27', 'c767de2f9cb24cc9a3e1bcc433269664', 'd9315b9998b54e31a5623e1819d6d99b', 'a2713d33d58742e78ecab628e0d17af1'].includes(state.userData?.orgId),
  },
  actions: {
    updateUserObject(userData) {
      this.userData = Object.assign({}, userData);
    },
    async getUserData(userId) {
      if (userId == null || userId === 'null') return;
      const userObj = await usersAPI.getUserObj(userId);
      if (userObj) {
        this.updateUserObject(userObj);
      }
    },
    async setupUserBackend() {
      const result = usersAPI.setupUserBackend(this.userData);
      return result;
    },
    async getAllUsers(userId) {
      if (userId == null) return;
      const allUsers = await usersAPI.getAllUsers(userId);
      if (allUsers != null) {
        this.allUsers = allUsers;
      }
    },
    async inviteUser(inviteDict) {
      if (helpers.isObjectNullOrEmpty(this.userData)) return null;
      const id = await usersAPI.inviteUser(inviteDict, this.userData);
      return id;
    },
    async removeUser(email) {
      if (helpers.isObjectNullOrEmpty(this.userData)) return;
      await usersAPI.removeUser(email, this.userData);
    },
    async getOrgData(orgId) {
      if (orgId == null || orgId.length !== 32) return null;
      const orgData = await usersAPI.getOrgData(orgId);
      return orgData;
    },
    async lookupEmail(email) {
      const flag = await usersAPI.lookupEmail(email);
      return flag;
    },
  },
});
