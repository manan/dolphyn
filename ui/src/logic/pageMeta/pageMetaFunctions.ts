import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';

export const getIconForPageMetaType = (type) => {
  switch (type) {
    case constants.PROPERTY_TYPE_TEXT:
      return 'icon-type-text';
    case constants.PROPERTY_TYPE_NUMBER:
      return 'icon-type-number';
    case constants.PROPERTY_TYPE_SELECT:
      return 'icon-type-select';
    case constants.PROPERTY_TYPE_MULTI_SELECT:
      return 'icon-type-multi-select';
    case constants.PROPERTY_TYPE_URL:
      return 'icon-type-url';
    case constants.PROPERTY_TYPE_PERSON:
      return 'icon-type-person';
    case constants.PROPERTY_TYPE_PAGE:
      return 'icon-type-text';
    case constants.PROPERTY_TYPE_CREATED_TIME:
      return 'icon-type-time';
    case constants.PROPERTY_TYPE_LAST_EDITED_TIME:
      return 'icon-type-time';
    case constants.PROPERTY_TYPE_CREATED_BY:
      return 'icon-type-person';
    case constants.PROPERTY_TYPE_LAST_EDITED_BY:
      return 'icon-type-person';
    default:
      return 'icon-type-text';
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

export const metaObjectForText = (id, type, name) => ({
  type,
  isEditable: true,
  isProtected: false,
  isHidden: false,
  key: {
    id,
    name,
  },
  value: null,
});

export const metaObjectForNumber = (id, type, name) => ({
  type,
  isEditable: true,
  isProtected: false,
  isHidden: false,
  key: {
    id,
    name,
  },
  value: null,
});

export const metaObjectForSelect = (id, type, name) => ({
  type,
  isEditable: true,
  isProtected: false,
  isHidden: false,
  key: {
    id,
    name,
  },
  value: [],
  options: [],
});

export const metaObjectForMultiSelect = (id, type, name) => ({
  type,
  isEditable: true,
  isProtected: false,
  isHidden: false,
  key: {
    id,
    name,
  },
  value: [],
  options: [],
});

export const metaObjectForUrl = (id, type, name) => ({
  type,
  isEditable: true,
  isProtected: false,
  isHidden: false,
  key: {
    id,
    name,
  },
  value: null,
});

export const metaObjectForPerson = (id, type, name) => ({
  type,
  isEditable: true,
  isProtected: false,
  isHidden: false,
  key: {
    id,
    name,
  },
  value: [],
  options: [],
});

export const metaObjectForPage = (id, type, name) => ({
  type,
  isEditable: true,
  isProtected: false,
  isHidden: false,
  key: {
    id,
    name,
  },
  value: [],
  options: [],
});

export const getNewPageMetaObject = (context, type, name) => {
  const idList = context.metaIdArray(context.pageId);
  let id = helpers.guid();
  while (idList.includes(id)) {
    id = helpers.guid();
  }

  switch (type) {
    case 'Text':
      return metaObjectForText(id, type, name);
    case 'Number':
      return metaObjectForNumber(id, type, name);
    case 'Select':
      return metaObjectForSelect(id, type, name);
    case 'MultiSelect':
      return metaObjectForMultiSelect(id, type, name);
    case 'Url':
      return metaObjectForUrl(id, type, name);
    case 'Person':
      return metaObjectForPerson(id, type, name);
    case 'Page':
      return metaObjectForPage(id, type, name);
    default:
      return metaObjectForText(id, type, name);
  }
};
