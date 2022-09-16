/* eslint-disable */
import notionLogo from '@/assets/logos/notion.svg';

const parameters = {};

export const actions = [
  {
    title: 'Retrieve a user',
    subtitle: 'Retrieve a user object using the ID specified in the request path.',
    icon: notionLogo,
    id: 'retrieveAUserVUsersId',
    backButtonId: 'notion',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/users/${id}`,
    keys: []
  },
  {
    title: 'List all users',
    subtitle: 'Returns a paginated list of user objects for a workspace',
    icon: notionLogo,
    id: 'listAllUsersVUsers',
    backButtonId: 'notion',
    hasConfig: true,
    children: [],
    queryFunction: () => `/v1/users`,
    keys: []
  },
  {
    title: 'Retrieve bot\'s user info',
    subtitle: null,
    icon: notionLogo,
    id: 'retrieveBotSUserInfoVUsersMe',
    backButtonId: 'notion',
    hasConfig: true,
    children: [],
    queryFunction: () => `/v1/users/me`,
    keys: []
  },
  {
    title: 'Retrieve a database',
    subtitle: 'Retrieves a database object using the ID specified in the request path. ',
    icon: notionLogo,
    id: 'retrieveADatabaseVDatabasesId',
    backButtonId: 'notion',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/databases/${id}`,
    keys: []
  },
  {
    title: 'Retrieve a Page',
    subtitle: 'Retrieves a Page object using the ID in the request path. This endpoint exposes page properties, not page content. ',
    icon: notionLogo,
    id: 'retrieveAPageVPagesId',
    backButtonId: 'notion',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/pages/${id}`,
    keys: []
  },
  {
    title: 'Retrieve a block',
    subtitle: null,
    icon: notionLogo,
    id: 'retrieveABlockVBlocksId',
    backButtonId: 'notion',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/blocks/${id}`,
    keys: []
  },
  {
    title: 'Retrieve a Page Property Item',
    subtitle: null,
    icon: notionLogo,
    id: 'retrieveAPagePropertyItemVPagesPageIdPropertiesPropertyId',
    backButtonId: 'notion',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Page Id',
        id: 'page_id',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Id',
        id: 'property_id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (pageId,propertyId) => `/v1/pages/${pageId}/properties/${propertyId}`,
    keys: []
  },
  {
    title: 'Retrieve block children',
    subtitle: null,
    icon: notionLogo,
    id: 'retrieveBlockChildrenVBlocksIdChildren',
    backButtonId: 'notion',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/blocks/${id}/children`,
    keys: []
  }
];

export const insert = {
  title: 'Notion',
  subtitle: 'Find blocks, pages, databases and more.',
  icon: notionLogo,
  id: 'notion',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
