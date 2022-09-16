/* eslint-disable no-param-reassign */
import type { AxiosError } from 'axios';

import * as logger from '@/utilities/logger';
import * as mockBackendDB from '@/mockBackend/db/data';

import type { ModifiedAxiosResponse } from './apis';
import axiosConfig from './axiosConfig';
import { useMockBackend } from './controller';

const isPasswordValid = (password) => password !== '';

const isEmailValid = (email) => email !== '';

const isOrgValid = (org) => org !== '';

export const validateSignupData = (userObj) => {
  const response = {
    valid: false,
    message: '',
    status: 422,
    data: null,
  };
  if (!isEmailValid(userObj.email)) {
    response.message = 'Email is invalid';
    return response;
  }
  if (!isPasswordValid(userObj.password)) {
    response.message = 'Password is invalid';
    return response;
  }
  if (!isOrgValid(userObj.org)) {
    response.message = 'Organization is invalid';
    return response;
  }
  response.valid = true;
  return response;
};

export const signupUser = async (userObj) => {
  try {
    const config = {};
    const data = userObj;
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/users/signup`;
    const response = await axiosConfig.post(url, data, config);
    return response;
  } catch (error) {
    const err = error as AxiosError;
    return err.response;
  }
};

export const waitlistUser = async (email) => {
  try {
    const config = {};
    const data = { email };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/users/waitlist`;
    const response = await axiosConfig.post(url, data, config);
    return response;
  } catch (error) {
    const err = error as AxiosError;
    return err.response;
  }
};

export const deleteUser = async () => null;

export const getUserObj = async (userId) => {
  if (useMockBackend) {
    return mockBackendDB.users[userId];
  }

  try {
    const config = {
      params: {
        userId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/users`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying in userobject');
      response = await axiosConfig.get(url, config);
    }
    return response.data;
  } catch (err) {
    return null;
  }
};

export const getUserObjPassThrough = async (userId) => {
  if (useMockBackend) {
    return mockBackendDB.users[userId];
  }

  try {
    const config = {
      params: {
        userId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/users/passthrough`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    logger.log(response);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    return response.data;
  } catch (err) {
    return null;
  }
};

export const setupUserBackend = async (userObj) => {
  try {
    const config = {};
    const data = {
      user: userObj,
    };
    const urlSetup = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/setup/user_onboard/manual`;
    let response: ModifiedAxiosResponse = await axiosConfig.post(urlSetup, data, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.post(urlSetup, data, config);
    }
    return response;
  } catch (error) {
    const err = error as AxiosError;
    return err.response;
  }
};

export const getAllUsers = async (userId) => {
  if (useMockBackend) {
    return Object.values(mockBackendDB.users);
  }

  try {
    const config = {
      params: {
        userId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/users/all`;
    const response = await axiosConfig.get(url, config);
    logger.log(response);
    if (response.data == null || response.data.result == null) return [];
    return response.data.result;
  } catch (err) {
    return [];
  }
};

export const inviteUser = async (inviteDict, userObj) => {
  try {
    const config = {};
    const data = {
      ...inviteDict,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/users/invite`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.id;
  } catch (err) {
    return null;
  }
};

export const getOrgData = async (orgId) => {
  logger.log('calling org object api');
  try {
    const config = {
      params: {
        orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/orgs`;
    const response = await axiosConfig.get(url, config);
    logger.log(response);
    return response.data;
  } catch (err) {
    return null;
  }
};

export const removeUser = async (email, userObj) => {
  try {
    // const config = {};
    const data = {
      email,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/users/invite`;
    const response = await axiosConfig.delete(url, { data });
    // console.log(response);
    return response;
  } catch (error) {
    const err = error as AxiosError;
    return err.response;
  }
};

export const lookupEmail = async (email) => {
  try {
    const config = {
      params: {
        email,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/email/lookup`;
    const response = await axiosConfig.get(url, config);
    return response.data.exists;
  } catch (err) {
    return false;
  }
};
