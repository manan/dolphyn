/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
import type { AxiosError } from 'axios';

import * as helpers from '@/helpers/commonFunctions';

import * as logger from '@/utilities/logger';
// import * as logger from '@/utilities/logger';
import socketEditor from '../global/socketEditor';
import axiosConfig from './axiosConfig';
import type { ModifiedAxiosResponse } from './apis';

export const saveStateForInsert = async ({ state, userId }) => {
  try {
    const config = {};
    const data = {
      state,
      userId,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/auth/state`;
    const response = await axiosConfig.post(url, data, config);
    return response;
  } catch (error) {
    const err = error as AxiosError;
    return err.response;
  }
};

export const getAuthorizeUrlForService = async ({ service, state, userId, ...other }) => {
  try {
    const config = {};
    const data = {
      state,
      userId,
      ...other,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/${service}/authorize`;
    const response = await axiosConfig.post(url, data, config);
    return response;
  } catch (error) {
    const err = error as AxiosError;
    return err.response;
  }
};

export const queryForInsertsDirect = async ({ service, query, optional, unpaginate = false, userId, ...other }) => {
  try {
    const config = {};
    const data = {
      service,
      query,
      optional,
      userId,
      unpaginate,
      ...other,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/inserts`;
    const response = await axiosConfig.post(url, data, config);
    // console.log(response);
    return response.data;
  } catch (error) {
    const err = error as AxiosError;
    // console.log(err.response.data);
    return err?.response?.data;
  }
};

export const queryForInserts = async ({ service, query, optional, unpaginate = false, userId, ...other }) => {
  /*eslint-disable*/
  // return queryForInsertsDirect({ service, query, optional, unpaginate, userId, other });
  try {
    const config = {};
    const data = {
      service,
      query,
      optional,
      userId,
      queryId: helpers.guid(),
      unpaginate,
      ...other,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/inserts/queue`;
    await axiosConfig.post(url, data, config);
    await helpers.waitFor(socketEditor.getHasQueryDataArrived, data.queryId);
    return socketEditor.getQueryData()[data.queryId];
  } catch (error) {
    const err = error as AxiosError;
    // console.log(err.response);
    return err?.response?.data;
  }
};

export const getAuthorizedServices = async (userObj) => {
  try {
    const config = {
      params: {
        userId: userObj.userId,
        orgId: userObj.orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/auth/connections`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    return response.data?.result ?? [];
  } catch (err) {
    return [];
  }
};

export const deleteState = async () => null;
