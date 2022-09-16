/* eslint-disable no-param-reassign */
import axios from 'axios';
import * as logger from '@/utilities/logger';

const addUrl = import.meta.env.VITE_BACKEND_URL_HTTPS;

const AuthService = {
  async getTokenOnMagic(payload) {
    try {
      const config = {
      };
      const data = {
        ...payload,
      };
      const url = `${addUrl}/v1/auth/magic`;
      const response = await axios.post(url, data, config);
      return {
        status: response.status,
        userData: response.data.userData,
        duplicateSignup: response.data.duplicateSignup,
        fromInvite: response.data.fromInvite,
      };
    } catch (err) {
      logger.log(err);
      return {
        status: 401,
        userData: null,
        duplicateSignup: false,
        fromInvite: false,
      };
    }
  },
  async magicLogOutServer(payload) {
    try {
      const config = {
      };
      const data = {
        ...payload,
      };
      const url = `${addUrl}/v1/magic/logout`;
      const response = await axios.post(url, data, config);
      return response.status === 200;
    } catch (err) {
      logger.log(err);
      return false;
    }
  },
};

export default {
  AuthService,
};
