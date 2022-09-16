/* eslint-disable no-param-reassign */
import * as logger from '@/utilities/logger';
import axiosConfig from './axiosConfig';

export const emptyFunction = () => 0;

const uploadFileToGCS = (signedUrl, pageObj) => new Promise((resolve, reject) => {
  logger.log('inside uploadFileToGCS');
  const xhr = new XMLHttpRequest();
  xhr.open('PUT', signedUrl, true);
  xhr.onload = () => {
    const { status } = xhr;
    if (status === 200) {
      // TODO: Show notification
      resolve(status);
    } else {
      reject(status);
    }
  };
  xhr.onerror = (err) => {
    // reject(404);
    reject(err);
  };
  let contentType = pageObj.type;
  // if (contentType.length === 0) {
  //   contentType = 'application/octet-stream';
  // }
  contentType = 'application/octet-stream';
  xhr.setRequestHeader('Content-Type', contentType);
  xhr.send(pageObj);
});

export const pushToGCS = async (pageObj, user) => {
  try {
    let contentType = pageObj.type;
    if (contentType.length) {
      contentType = 'application/octet-stream';
    }
    const { name } = pageObj;
    const config = {};
    const data = {
      name,
      contentType,
      customContentType: true,
      user,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/upload/signed_url`;
    const response = await axiosConfig.post(url, data, config);
    const uploadUrl = response.data.result;
    const responseUploadStatus = await uploadFileToGCS(uploadUrl, pageObj);
    return responseUploadStatus === 200;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const downloadToPod = async (pageObj, user) => {
  try {
    const { name } = pageObj;
    const config = {};
    const data = {
      name,
      user,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/download`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.result;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const retriveContentFromFile = async (pageObj, user) => {
  try {
    const { name } = pageObj;
    const config = {};
    const data = {
      name,
      user,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/download/code`;
    const response = await axiosConfig.post(url, data, config);
    // let content;
    // let status;
    // if (response.data.result) {
    //   content = response.data.content;
    //   status = true;
    // } else {
    //   content = '';
    //   status = false;
    // }
    // if (content == null) {
    //   content = '';
    //   status = response.data.result;
    // }
    return { ...response.data, status: true };
  } catch (err) {
    logger.log(err);
    return { content: '', info: {}, status: false };
  }
};

export const downloadFileFromPod = async (pageObj, user) => {
  try {
    const { fileName, filePath, mimeType } = pageObj;
    const config = {};
    const data = {
      fileName,
      filePath,
      mimeType,
      user,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/download/file`;
    const response = await axiosConfig.post(url, data, config);
    console.log(response);
    return response?.data ?? '';
  } catch (err) {
    logger.log(err);
    return false;
  }
};
