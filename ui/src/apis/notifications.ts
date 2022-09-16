/* eslint-disable no-param-reassign */
import * as logger from '@/utilities/logger';
import type { ModifiedAxiosResponse } from './apis';
// import * as helpers from '@/helpers/commonFunctions';
import axiosConfig from './axiosConfig';

export const emptyFunction = () => 0;

export const getAllNotificationsForUser = async (userId, orgId) => {
  try {
    const config = {
      params: {
        userId,
        orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/notifications`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }

    const all = response.data.results;
    all.forEach((note) => {
      note.timestamp = new Date(note.timestamp * 1000);
    });
    // logger.log(allFiles);
    return all;
  } catch (err) {
    return null;
  }
};
