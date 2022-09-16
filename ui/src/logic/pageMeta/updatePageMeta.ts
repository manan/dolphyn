/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable no-case-declarations */

// import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';

export const getUserObjectFromAllUsers = (allUsers, userId) => {
  const result = allUsers.filter((x) => x.userId === userId);
  if (result.length > 0) return result[0];
  return {
    fname: 'Unknown',
    lname: 'User',
    color: '#000',
  };
};

export const onPropertyTypeChange = (metaObject, type, pageObj, allUsers) => {
  const currentType = metaObject.type;
  switch (type) {
    case constants.PROPERTY_TYPE_CREATED_TIME:
      metaObject.isEditable = false;
      metaObject.type = type;
      // metaObject.value = helpers.readableDate(pageObj.timestamps.createdAt);
      metaObject.value = null;
      metaObject.key.name = 'Created at';
      metaObject.options = null;
      break;
    case constants.PROPERTY_TYPE_LAST_EDITED_TIME:
      metaObject.isEditable = false;
      metaObject.type = type;
      // metaObject.value = helpers.readableDate(pageObj.timestamps.updatedAt);
      metaObject.value = null;
      metaObject.key.name = 'Last edited at';
      metaObject.options = null;
      break;
    case constants.PROPERTY_TYPE_CREATED_BY:
      metaObject.isEditable = false;
      metaObject.type = type;
      metaObject.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
      metaObject.options = [];
      metaObject.key.name = 'Created by';
      break;
    case constants.PROPERTY_TYPE_LAST_EDITED_BY:
      metaObject.isEditable = false;
      metaObject.type = type;
      metaObject.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
      metaObject.options = [];
      metaObject.key.name = 'Last edited by';
      break;
    case constants.PROPERTY_TYPE_SELECT:
      metaObject.isEditable = true;
      if (currentType === 'MultiSelect') {
        if (metaObject.value.length > 0) {
          const first = metaObject.value[0];
          metaObject.value = [first];
        }
      } else {
        metaObject.value = [];
        metaObject.options = [];
      }
      metaObject.type = type;
      break;
    case constants.PROPERTY_TYPE_MULTI_SELECT:
      metaObject.isEditable = true;
      if (currentType === 'Select') {
        // preserve value and options
      } else {
        metaObject.value = [];
        metaObject.options = [];
      }
      metaObject.type = type;
      break;
    case constants.PROPERTY_TYPE_PERSON:
      metaObject.isEditable = true;
      metaObject.type = type;
      metaObject.value = [];
      metaObject.options = [];
      break;
    case constants.PROPERTY_TYPE_PAGE:
      metaObject.isEditable = true;
      metaObject.type = type;
      metaObject.value = [];
      metaObject.options = [];
      break;
    case constants.PROPERTY_TYPE_TEXT:
      metaObject.isEditable = true;
      metaObject.type = type;
      metaObject.value = null;
      metaObject.options = null;
      break;
    case constants.PROPERTY_TYPE_NUMBER:
      metaObject.isEditable = true;
      metaObject.type = type;
      metaObject.value = null;
      metaObject.options = null;
      break;
    case constants.PROPERTY_TYPE_URL:
      metaObject.isEditable = true;
      metaObject.type = type;
      metaObject.value = null;
      metaObject.options = null;
      break;
    default:
      metaObject.type = type;
  }
  return metaObject;
};

export const onPropertyValueChange = (metaObject, newValue, newOptions) => {
  const { type } = metaObject;
  switch (type) {
    case constants.PROPERTY_TYPE_TEXT:
      metaObject.value = newValue;
      break;
    case constants.PROPERTY_TYPE_NUMBER:
      const parsed = parseInt(newValue, 10);
      if (!isNaN(parsed)) {
        metaObject.value = newValue;
      }
      break;
    case constants.PROPERTY_TYPE_URL:
      metaObject.value = newValue;
      break;
    case constants.PROPERTY_TYPE_SELECT:
      metaObject.value = newValue;
      if (newOptions != null) {
        metaObject.options = newOptions;
      }
      break;
    case constants.PROPERTY_TYPE_MULTI_SELECT:
      metaObject.value = newValue;
      if (newOptions != null) {
        metaObject.options = newOptions;
      }
      break;
    case constants.PROPERTY_TYPE_PERSON:
      metaObject.value = newValue;
      if (newOptions != null) {
        metaObject.options = newOptions;
      }
      break;
    case constants.PROPERTY_TYPE_PAGE:
      metaObject.value = newValue;
      if (newOptions != null) {
        metaObject.options = newOptions;
      }
      break;
    default:
      break;
  }
  return metaObject;
};
