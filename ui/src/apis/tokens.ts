/* eslint-disable no-param-reassign */
import axios from 'axios';
import * as logger from '@/utilities/logger';

const addUrl = import.meta.env.VITE_BACKEND_URL_HTTPS;
// const addUrl = '';

const TokenService = {

  async getTokenOnLogin(email, password) {
    try {
      const config = {
      };
      const data = {
        email,
        password,
      };
      const url = `${addUrl}/v1/login`;
      // console.log(url);
      const response = await axios.post(url, data, config);
      // console.log(response.headers);
      const accessToken = response.data.access_token;
      const accessTokenExpTime = response.data.exp_time;
      return {
        accessToken,
        accessTokenExpTime,
        status: response.status,
        userData: response.data.userData,
      };
    } catch (err) {
      logger.log(err);
      return {
        accessToken: null,
        accessTokenExpTime: null,
        status: 401,
        userData: null,
      };
    }
  },
  async getTokenOnMagic(payload) {
    try {
      const config = {
      };
      const data = {
        ...payload,
      };
      const url = `${addUrl}/v1/auth/magic`;
      // console.log(url);
      const response = await axios.post(url, data, config);
      // console.log(response.headers);
      const accessToken = response.data.access_token;
      const accessTokenExpTime = response.data.exp_time;
      // console.log(response.data);
      return {
        accessToken,
        accessTokenExpTime,
        status: response.status,
        userData: response.data.userData,
        duplicateSignup: response.data.duplicateSignup,
        fromInvite: response.data.fromInvite,
      };
    } catch (err) {
      logger.log(err);
      return {
        accessToken: null,
        accessTokenExpTime: null,
        status: 401,
        userData: null,
        duplicateSignup: false,
        fromInvite: false,
      };
    }
  },
  async getTokenOnSilentRefresh() {
    // console.log('inside get token on silent refresh');
    try {
      const config = {
        withCredentials: true,
      };
      const url = `${addUrl}/v1/refresh_token`;
      // console.log(url);
      const response = await axios.post(url, {}, config);
      // console.log(response.headers);
      const accessToken = response.data.access_token;
      const accessTokenExpTime = response.data.exp_time;
      // console.log(accessToken);
      if (accessToken == null) {
        return { accessToken: null, accessTokenExpTime: null };
      }
      return { accessToken, accessTokenExpTime };
    } catch (err) {
      // console.log('token on silen refresh failed');
      // console.log(err);
      return { accessToken: null, accessTokenExpTime: null };
    }
  },
  async logOut() {
    try {
      const config = {
        withCredentials: true,
      };
      const url = `${addUrl}/v1/logout`;
      const response = await axios.post(url, {}, config);
      // console.log(response.headers);
      return response.status === 200;
    } catch (err) {
      logger.log(err);
      return false;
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
      // console.log(response.headers);
      return response.status === 200;
    } catch (err) {
      logger.log(err);
      return false;
    }
  },
};

export default {
  TokenService,
};
