/* eslint-disable no-param-reassign */
import axios from 'axios';
import * as logger from '@/utilities/logger';
import jwtActions from '@/global/magicAuth';

const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL_HTTPS,
});

instance.defaults.headers.common.Accept = 'application/json';

// Add a request interceptor
instance.interceptors.request.use(
  (config) => {
    // const { accessToken } = jwtActions.state;
    const accessToken = jwtActions.getAccessToken();
    if (accessToken) {
      // logger.log('access Token available');
      if (!config.headers) {
        config.headers = {};
      }
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else {
      // logger.log('access Token not available');
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Add a response interceptor
instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Do something with request error
    if (error.response.status === 401) {
      // logger.log('need to refresh stuff');
      const refreshFlag = await jwtActions.getAccessTokenOnRefresh();
      if (refreshFlag) {
        return { jwtAction: 'retry' };
      }
      logger.log(error.response);
      // jwtActions.logOut();
      return { jwtAction: 'loggedout' };
    }
    return Promise.reject(error);
  },
);

export default instance;
