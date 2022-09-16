import * as constants from '@/utilities/constants';

export const PAGE_CONFIG_DEFAULT = (type) => {
  switch (type) {
    case 'data':
      return JSON.parse(JSON.stringify(constants.DATA_CONFIG_DEFAULT));
    case 'model':
      return JSON.parse(JSON.stringify(constants.MODEL_CONFIG_DEFAULT));
    case 'api':
      return JSON.parse(JSON.stringify(constants.API_CONFIG_DEFAULT));
    case 'block':
      return JSON.parse(JSON.stringify(constants.BLOCK_CONFIG_DEFAULT));
    default:
      return [];
  }
};

export const handleAPIStatus = (currStatus, incomingStatus, override) => {
  if (currStatus === constants.API_STATUS_SETTING_UP) {
    if (override || incomingStatus === constants.API_STATUS_BUILDING) return incomingStatus;
    return currStatus;
  }

  if (currStatus === constants.API_STATUS_TERMINATING) {
    if (override || incomingStatus === constants.API_STATUS_DEACTIVATED) return incomingStatus;
    return currStatus;
  }

  if (currStatus === constants.API_STATUS_RUNNING) {
    if (override) return incomingStatus;
    return currStatus;
  }

  return incomingStatus;
};

export const handleAPIUrl = (newStatus, incomingUrl) => {
  if (newStatus === constants.API_STATUS_RUNNING
    || newStatus === constants.API_STATUS_BUILDING
    || newStatus === constants.API_STATUS_DEPLOYING) return incomingUrl;
  return constants.API_URL_DEFAULT;
};
