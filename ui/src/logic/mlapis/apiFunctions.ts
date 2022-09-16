/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
import * as constants from '@/utilities/constants';
// import * as modelFunctions from '@/helpers/modelFunctions';

export const increaseAPIVersion = (context) => {
  const currVersion = context.apiVersion;
  const lastString = currVersion.split('.').slice(-1)[0];
  const preStringArray = currVersion.split('.').slice(0, 2);

  const currNum = parseInt(lastString, 10);
  const newVersion = [...preStringArray, (currNum + 1).toString()].join('.');
  return newVersion;
};

export const deployApi = async (context) => {
  context.isDeployed = true;
  const newVersion = increaseAPIVersion(context);

  context.configForAPIObj.apiVersion = newVersion;
  context.configForAPIObj.isDeployed = true;
  context.configForAPIObj.authToken = context.authToken;
  context.configForAPIObj.requirements = context.requirements;
  context.$store.dispatch('modernPages/setPageConfigForAPI', { pageId: context.pageId, forAPI: context.configForAPIObj });

  const codeObj = {
    imp: '',
    pre: '',
    post: '',
    predict: context.predictCode,
  };
  const newObj = {
    apiId: context.pageId,
    apiVersion: newVersion,
    fileName: context.modelFileName,
    modelType: context.modelType,
    modelId: context.modelId,
    code: codeObj,
    authToken: context.authToken,
    requirements: context.requirements,
  };
  // console.log(newObj);
  const originalStatus = context.apiStatus;
  context.$store.dispatch('modernPages/updateAPIData', {
    pageId: context.pageId,
    data: {
      status: constants.API_STATUS_SETTING_UP,
      url: constants.API_URL_DEFAULT,
    },
    override: true,
  });

  window.setTimeout(() => {
    context.$store.dispatch('modernPages/updateAPIData', {
      pageId: context.pageId,
      data: {
        status: constants.API_STATUS_BUILDING,
        url: `${context.pageId}-apis.dolphyn.io/predict`,
      },
      override: true,
    });
  }, 3000);

  window.setTimeout(() => {
    context.$store.dispatch('modernPages/updateAPIData', {
      pageId: context.pageId,
      data: {
        status: constants.API_STATUS_RUNNING,
        url: `${context.pageId}-apis.dolphyn.io/predict`,
      },
      override: true,
    });
  }, 9000);

  const res = await context.$store.dispatch('apiStore/startNewApi', newObj);
  // console.log(res);
  if (!res.success) {
    context.isDeployed = false;
    context.$store.dispatch('modernPages/updateAPIData', {
      pageId: context.pageId,
      data: {
        status: originalStatus,
        url: constants.API_URL_DEFAULT,
      },
      override: true,
    });
  }
};

export const deactivateApi = async (context) => {
  context.isDeployed = false;
  context.configForAPIObj.isDeployed = false;
  context.configForAPIObj.apiVersion = context.apiVersion;
  context.$store.dispatch('modernPages/setPageConfigForAPI', { pageId: context.pageId, forAPI: context.configForAPIObj });
  const newObj = {
    apiId: context.pageId,
    apiVersion: context.configForAPIObj.apiVersion,
    fileName: context.modelFileName,
    modelType: context.modelType,
    modelId: context.modelId,
  };

  const originalStatus = context.apiStatus;
  context.$store.dispatch('modernPages/updateAPIData', {
    pageId: context.pageId,
    data: {
      status: constants.API_STATUS_TERMINATING,
      url: constants.API_URL_DEFAULT,
    },
    override: true,
  });
  const res = await context.$store.dispatch('apiStore/deactivateAPI', newObj);

  if (!res) {
    context.$store.dispatch('modernPages/updateAPIData', {
      pageId: context.pageId,
      data: {
        status: originalStatus,
        url: constants.API_URL_DEFAULT,
      },
      override: true,
    });
  }
};
