/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */

import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';

import personIcon from '@/assets/icons/icon-person.svg';
import peopleIcon from '@/assets/icons/icon-people.svg';
import clockIcon from '@/assets/icons/icon-clock.svg';
import textIcon from '@/assets/icons/icon-text.svg';
import numberIcon from '@/assets/icons/icon-type-number.svg';
import urlIcon from '@/assets/icons/icon-link.svg';
import listIcon from '@/assets/icons/icon-type-list.svg';
import selectIcon from '@/assets/icons/icon-type-select.svg';

import { cloneDeep } from 'lodash';

export const getIconForPageMetaType = (type) => {
  switch (type) {
    case constants.PROPERTY_TYPE_TEXT:
      return textIcon;
    case constants.PROPERTY_TYPE_NUMBER:
      return numberIcon;
    case constants.PROPERTY_TYPE_SELECT:
      return selectIcon;
    case constants.PROPERTY_TYPE_MULTI_SELECT:
      return listIcon;
    case constants.PROPERTY_TYPE_URL:
      return urlIcon;
    case constants.PROPERTY_TYPE_PERSON:
      return peopleIcon;
    case constants.PROPERTY_TYPE_PAGE:
      return textIcon;
    case constants.PROPERTY_TYPE_CREATED_TIME:
      return clockIcon;
    case constants.PROPERTY_TYPE_LAST_EDITED_TIME:
      return clockIcon;
    case constants.PROPERTY_TYPE_CREATED_BY:
      return personIcon;
    case constants.PROPERTY_TYPE_LAST_EDITED_BY:
      return personIcon;
    default:
      return textIcon;
  }
};

export const getTitleForPageMetaType = (type) => {
  switch (type) {
    case constants.PROPERTY_TYPE_TEXT:
      return 'Text';
    case constants.PROPERTY_TYPE_NUMBER:
      return 'Number';
    case constants.PROPERTY_TYPE_SELECT:
      return 'Select';
    case constants.PROPERTY_TYPE_MULTI_SELECT:
      return 'Multi-select';
    case constants.PROPERTY_TYPE_URL:
      return 'Url';
    case constants.PROPERTY_TYPE_PERSON:
      return 'Person';
    case constants.PROPERTY_TYPE_PAGE:
      return 'Page';
    case constants.PROPERTY_TYPE_CREATED_TIME:
      return 'Created at';
    case constants.PROPERTY_TYPE_LAST_EDITED_TIME:
      return 'Last edited at';
    case constants.PROPERTY_TYPE_CREATED_BY:
      return 'Created by';
    case constants.PROPERTY_TYPE_LAST_EDITED_BY:
      return 'Last edited by';
    default:
      return 'Text';
  }
};

export const getUserObjectFromAllUsers = (allUsers, userId) => {
  const result = allUsers.filter((x) => x.userId === userId);
  if (result.length > 0) return result[0];
  return {
    fname: 'Unknown',
    lname: 'User',
    color: '#000',
  };
};

export const updateExistingProp = (props, idx, x, pageObj, allUsers) => {
  if (x == null) return cloneDeep(props[idx]);
  const tempProp = cloneDeep(props[idx]);
  if (tempProp.type === x.type) {
    tempProp.key.name = x.key.name;
    if ('options' in x) {
      tempProp.options = x.options;
    } else {
      delete tempProp.options;
    }
    if (helpers.isTagTypeInPageMeta(tempProp.type) && !!tempProp.options) {
      // update value array if it has inconsistent info
      const optionsIds = tempProp.options.map((o) => o.id);
      const valueArray = tempProp.value;
      valueArray.forEach((v, vIdx) => {
        if (optionsIds.indexOf(v.id) >= 0) {
          tempProp.value[vIdx] = tempProp.options[optionsIds.indexOf(v.id)];
        } else {
          tempProp.value.splice(vIdx, 1);
        }
      });
    } else if (tempProp.type === constants.PROPERTY_TYPE_CREATED_TIME) {
      tempProp.value = null;
    } else if (tempProp.type === constants.PROPERTY_TYPE_LAST_EDITED_TIME) {
      tempProp.value = null;
    } else if (tempProp.type === constants.PROPERTY_TYPE_CREATED_BY) {
      tempProp.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
    } else if (tempProp.type === constants.PROPERTY_TYPE_LAST_EDITED_BY) {
      tempProp.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
    } else {
      //
    }
  } else {
    tempProp.type = x.type;
    if (helpers.isTextTypeInPageMeta(tempProp.type)) {
      tempProp.value = null;
    } else if (tempProp.type === constants.PROPERTY_TYPE_CREATED_TIME) {
      tempProp.value = null;
    } else if (tempProp.type === constants.PROPERTY_TYPE_LAST_EDITED_TIME) {
      tempProp.value = null;
    } else if (tempProp.type === constants.PROPERTY_TYPE_CREATED_BY) {
      tempProp.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
    } else if (tempProp.type === constants.PROPERTY_TYPE_LAST_EDITED_BY) {
      tempProp.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
    } else {
      tempProp.value = [];
      if ('options' in x) {
        tempProp.options = x.options;
      } else {
        delete tempProp.options;
      }
    }
  }
  return tempProp;
};

export const addNewProp = (x, pageObj, allUsers) => {
  const newTempProp = cloneDeep(x);
  if (helpers.isTextTypeInPageMeta(newTempProp.type)) {
    newTempProp.value = null;
  } else if (newTempProp.type === constants.PROPERTY_TYPE_CREATED_TIME) {
    newTempProp.value = null;
  } else if (newTempProp.type === constants.PROPERTY_TYPE_LAST_EDITED_TIME) {
    newTempProp.value = null;
  } else if (newTempProp.type === constants.PROPERTY_TYPE_CREATED_BY) {
    newTempProp.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
  } else if (newTempProp.type === constants.PROPERTY_TYPE_LAST_EDITED_BY) {
    newTempProp.value = [getUserObjectFromAllUsers(allUsers, pageObj.ownerId)];
  } else {
    newTempProp.value = [];
  }
  return newTempProp;
};

// if setTime is false, value for time props is null, otherwise it is current time
export const updatePageMetaRowWithEmptyValues = (row, allUsers, ownerId, setTime = false) => {
  if (row.type === constants.PROPERTY_TYPE_CREATED_TIME) {
    if (setTime) {
      row.value = new Date().getTime();
      return row;
    }
    row.value = null;
    return row;
  }
  if (row.type === constants.PROPERTY_TYPE_LAST_EDITED_TIME) {
    if (setTime) {
      row.value = new Date().getTime();
      return row;
    }
    row.value = null;
    return row;
  }
  if (helpers.isTextTypeInPageMeta(row.type)) {
    row.value = null;
    return row;
  }
  if (row.type === constants.PROPERTY_TYPE_CREATED_BY || row.type === constants.PROPERTY_TYPE_LAST_EDITED_BY) {
    row.value = [getUserObjectFromAllUsers(allUsers, ownerId)];
    return row;
  }
  row.value = [];
  return row;
};
