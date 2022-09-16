/* eslint-disable no-param-reassign */
import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';
import type { ModifiedAxiosResponse } from './apis';
import axiosConfig from './axiosConfig';

export const emptyFunction = () => 0;

export const getAllFilesFromDB = async (userId) => {
  try {
    const config = {
      params: {
        userId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/files/list`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    const allFiles = response.data.results;
    allFiles.forEach((file) => {
      file.iconPath = helpers.getIconForTypeAndSubType('file', null);
      file.timestamps = helpers.updateTimestampsInObject(file.timestamps);
    });
    // logger.log(allFiles);
    return allFiles;
  } catch (err) {
    return null;
  }
};

export const testTemp = async () => {
  try {
    const config = {};
    const data = {
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/download/code/test`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.result;
  } catch (err) {
    logger.log(err);
    return [];
  }
};
