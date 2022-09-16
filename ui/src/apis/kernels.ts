/* eslint-disable no-param-reassign */
import * as logger from '@/utilities/logger';
import type { ModifiedAxiosResponse } from './apis';
import axiosConfig from './axiosConfig';

export const setKernelForPageInDB = async (pageId, kernelId, userObj) => {
  try {
    const config = {};
    const data = {
      pageId,
      kernelId,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/kernels`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.success;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const createKernel = async (pageId, baseUrl) => {
  // console.log('createkernel in apis');
  try {
    const config = {};
    const data = {
      pageId,
      baseUrl,
    };
    const url = `${import.meta.env.VITE_CODE_SERVER_URL_HTTPS}/v1/kernels`;
    // console.log(url);
    const response = await axiosConfig.post(url, data, config);
    // console.log(response.data);
    return response.data.kernelId;
  } catch (err) {
    logger.log(err);
    return null;
  }
};

export const getKernelForPageFromDB = async (pageId, userObj) => {
  try {
    const config = {
      params: {
        userId: userObj.userId,
        orgId: userObj.orgId,
        pageId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/kernels`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    return response.data.kernelId;
  } catch (err) {
    return null;
  }
};

export const restartUserPod = async (userObj) => {
  try {
    const config = {};
    const data = {
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pods/restart`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.result;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const shutdownUserPod = async (userObj) => {
  try {
    const config = {};
    const data = {
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pods/shutdown`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.result;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const startUserPod = async (userObj) => {
  try {
    const config = {};
    const data = {
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pods/start`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.result;
  } catch (err) {
    logger.log(err);
    return false;
  }
};
