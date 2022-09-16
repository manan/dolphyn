/* eslint-disable no-param-reassign */
import type { AxiosError } from 'axios';

import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';
import * as mockBackendDB from '@/mockBackend/db/data';

import axiosConfig from './axiosConfig';
import type { ModifiedAxiosResponse } from './apis';
import { useMockBackend } from './controller';

export const createPageInDB = async (pageObj, userObj) => {
  try {
    const config = {};
    const data = {
      ...pageObj,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.pageId;
  } catch (err) {
    // console.log(err);
    return null;
  }
};

export const getAllPagesFromDBForRoot = async (userObj) => {
  // logger.log('inside pages for root query');
  try {
    const config = {
      params: {
        userId: userObj.userId,
        orgId: userObj.orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/list/root`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    const allWorkspacePages = response.data.workspace;
    allWorkspacePages.forEach((page) => {
      page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
      page.timestamps = helpers.updateTimestampsInObject(page.timestamps);
      if (useMockBackend) {
        mockBackendDB.pages[page.pageId] = page;
      }
    });
    const allPrivatePages = response.data.private;
    allPrivatePages.forEach((page) => {
      page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
      page.timestamps = helpers.updateTimestampsInObject(page.timestamps);
      if (useMockBackend) {
        mockBackendDB.pages[page.pageId] = page;
      }
    });
    return { workspace: allWorkspacePages, private: allPrivatePages };
  } catch (err) {
    return null;
  }
};

export const getAllPagesFromDB = async (userObj, parentObj) => {
  try {
    const config = {
      params: {
        userId: userObj.userId,
        orgId: userObj.orgId,
        parentId: parentObj.parentId,
        parentPageSubtype: parentObj.parentPageSubtype,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/list`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    const allPages = response.data.results;
    allPages.forEach((page) => {
      page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
      page.timestamps = helpers.updateTimestampsInObject(page.timestamps);

      if (useMockBackend) {
        mockBackendDB.pages[page.pageId] = page;
      }
    });
    // logger.log(allPages);
    return allPages;
  } catch (err) {
    return null;
  }
};

export const getPageList = async (userObj, requestObj) => {
  try {
    const config = {
      params: {
        userId: userObj.userId,
        orgId: userObj.orgId,
        ...requestObj,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/list`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    const allPages = response.data.results;
    allPages.forEach((page) => {
      page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
      page.timestamps = helpers.updateTimestampsInObject(page.timestamps);

      if (useMockBackend) {
        mockBackendDB.pages[page.pageId] = page;
      }
    });
    return allPages;
  } catch (err) {
    return null;
  }
};

export const getPageFromDB = async (pageId, userObj, depth = 'basic') => {
  if (useMockBackend) {
    console.log(`using mock backend for ${pageId}`);
    const page = mockBackendDB.pages[pageId];
    if (page == null) {
      return { page: null, status: 400 };
    }
    page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
    page.timestamps = helpers.updateTimestampsInObject(page.timestamps);

    if (page.breadcrumbs != null) {
      page.breadcrumbs.forEach((b) => {
        b.icon = helpers.getIconForTypeAndSubType(b.pageType, b.pageSubtype);
      });
    }
    return { page, status: 200 };
  }

  try {
    const config = {
      params: {
        pageId,
        userId: userObj.userId,
        orgId: userObj.orgId,
        depth,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    const page = response.data;
    if (page == null) {
      logger.log('page is null');
      return { page: null, status: 400 };
    }
    page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
    page.timestamps = helpers.updateTimestampsInObject(page.timestamps);

    if (page.breadcrumbs != null) {
      page.breadcrumbs.forEach((b) => {
        b.icon = helpers.getIconForTypeAndSubType(b.pageType, b.pageSubtype);
      });
    }
    return { page, status: response.status };
  } catch (error) {
    const err = error as AxiosError;
    logger.log(err);
    if (err.response) {
      return { page: null, status: err.response.status };
    }
    return { page: null, status: 401 };
  }
};

export const getPageContentFromDB = async (pageId, userObj) => {
  try {
    const config = {
      params: {
        pageId,
        userId: userObj.userId,
        orgId: userObj.orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/content`;
    const response = await axiosConfig.get(url, config);
    return response.data.content;
  } catch (err) {
    logger.log(err);
    return null;
  }
};

export const getPageOutputsFromDB = async (pageId, userObj) => {
  try {
    const config = {
      params: {
        pageId,
        userId: userObj.userId,
        orgId: userObj.orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/outputs`;
    const response = await axiosConfig.get(url, config);
    return response.data.outputs;
  } catch (err) {
    logger.log(err);
    return null;
  }
};

export const getPageAccessFromDB = async (pageId, parentId, userObj) => {
  try {
    const config = {
      params: {
        pageId,
        parentId,
        userId: userObj.userId,
        orgId: userObj.orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/access/inherited`;
    const response = await axiosConfig.get(url, config);
    return response.data.result;
  } catch (err) {
    logger.log(err);
    return null;
  }
};

export const updatePageInDB = async (pageId, action, actionData, userObj) => {
  try {
    const config = {};
    const data = {
      pageId,
      action,
      user: userObj,
      ...actionData,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages`;
    const response = await axiosConfig.put(url, data, config);
    return response.data.success;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const deletePageInDB = async (pageId, userObj) => {
  try {
    const config = {};
    const data = {
      pageId,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/delete`;
    const response = await axiosConfig.post(url, data, config);
    return response.data.success;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const deletePageInDBNotAsync = (pageId, userObj) => {
  try {
    const config = {};
    const data = {
      pageId,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/delete`;
    axiosConfig.post(url, data, config);
    return true;
  } catch (err) {
    logger.log(err);
    return false;
  }
};

export const getAllPageMetaSchemas = async (userObj) => {
  try {
    const config = {
      params: {
        userId: userObj.userId,
        orgId: userObj.orgId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/schemas`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    return response.data;
  } catch (err) {
    return null;
  }
};

export const getPageListForDemo = async () => {
  try {
    const config = {
      params: {
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/demos/search`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    const allPages = response.data.results;
    allPages.forEach((page) => {
      page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
      page.timestamps = helpers.updateTimestampsInObject(page.timestamps);
    });
    // logger.log(allPages);
    return allPages;
  } catch (err) {
    return null;
  }
};

export const schedulePage = async (pageId, schedule, userObj) => {
  try {
    const config = {};
    const data = {
      pageId,
      schedule,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/schedule`;
    const response = await axiosConfig.post(url, data, config);
    return response.data;
  } catch (err) {
    // console.log(err);
    return null;
  }
};

export const deSchedulePage = async (pageId, userObj) => {
  try {
    const config = {};
    const data = {
      pageId,
      user: userObj,
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/deschedule`;
    const response = await axiosConfig.post(url, data, config);
    return response.data;
  } catch (err) {
    // console.log(err);
    return null;
  }
};

export const getScheduledRuns = async (pageId) => {
  try {
    const config = {
      params: {
        pageId,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/schedule/logs`;
    const response = await axiosConfig.get(url, config);
    const allRuns = response.data.results;
    allRuns.forEach((page) => {
      page.createdAt *= 1000;
      page.updatedAt *= 1000;
    });
    return allRuns;
  } catch (err) {
    return null;
  }
};

export const getPageForScheduledRunFromDB = async (pageId, runId, userObj, depth = 'basic') => {
  try {
    const config = {
      params: {
        pageId,
        runId,
        userId: userObj.userId,
        orgId: userObj.orgId,
        depth,
      },
    };
    const url = `${import.meta.env.VITE_BACKEND_URL_HTTPS}/v1/pages/secondary`;
    let response: ModifiedAxiosResponse = await axiosConfig.get(url, config);
    if (response.jwtAction === 'retry') {
      logger.log('retrying');
      response = await axiosConfig.get(url, config);
    }
    const page = response.data;
    if (page == null) {
      logger.log('page is null');
      return { page: null, status: 400 };
    }
    page.iconPath = helpers.getIconForTypeAndSubType(page.pageType, page.pageSubtype);
    page.timestamps = helpers.updateTimestampsInObject(page.timestamps);

    if (page.breadcrumbs != null) {
      page.breadcrumbs.forEach((b) => {
        b.icon = helpers.getIconForTypeAndSubType(b.pageType, b.pageSubtype);
      });
    }
    return { page, status: response.status };
  } catch (error) {
    const err = error as AxiosError;
    logger.log(err);
    if (err.response) {
      return { page: null, status: err.response.status };
    }
    return { page: null, status: 401 };
  }
};
