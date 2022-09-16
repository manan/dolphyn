// FILE and ICON PATHS
export const VITE_FILE_ICON_LIST = 'icon-file';
export const VITE_FILE_ICON_SIDEBAR = 'sidebar-icon-files';
export const VITE_BLOCK_ICON_LIST = 'icon-styledblock';
export const VITE_BLOCK_ICON_SIDEBAR = 'sidebar-icon-blocks';
export const VITE_DATA_ICON_LIST = 'icon-data';
export const VITE_DATA_ICON_SIDEBAR = 'sidebar-icon-data';
export const VITE_MODEL_ICON_LIST = 'icon-model';
export const VITE_MODEL_ICON_SIDEBAR = 'sidebar-icon-models';
export const VITE_API_ICON_LIST = 'icon-api';
export const VITE_API_ICON_SIDEBAR = 'sidebar-icon-apis';

export const EVENT_OPEN_PAGE = 'EVENT_OPEN_PAGE';
export const EVENT_EXIT_PAGE = 'EVENT_EXIT_PAGE';

// Property Types
export const PROPERTY_TYPE_TEXT = 'Text';
export const PROPERTY_TYPE_NUMBER = 'Number';
export const PROPERTY_TYPE_SELECT = 'Select';
export const PROPERTY_TYPE_MULTI_SELECT = 'MultiSelect';
export const PROPERTY_TYPE_PERSON = 'Person';
export const PROPERTY_TYPE_URL = 'Url';
export const PROPERTY_TYPE_PAGE = 'Page';
export const PROPERTY_TYPE_CREATED_TIME = 'CreatedTime';
export const PROPERTY_TYPE_CREATED_BY = 'CreatedBy';
export const PROPERTY_TYPE_LAST_EDITED_TIME = 'LastEditedTime';
export const PROPERTY_TYPE_LAST_EDITED_BY = 'LastEditedBy';

// permission strings
export const PERMISSION_FULL = 'Full access';
export const PERMISSION_EDIT = 'Can edit';
export const PERMISSION_COMMENT = 'Can comment';
export const PERMISSION_VIEW = 'Can view';
export const PERMISSION_NO = 'No access';

export const PERMISSION_ADMIN = 'Admin';
export const PERMISSION_MEMBER = 'Member';
export const PERMISSION_REMOVE = 'Remove from team';

// Workspace permissions
export const WORKSPACE_PERMISSIONS = [
  {
    title: PERMISSION_ADMIN,
    description: 'Can change workspace settings and invite new members to the workspace',
    selected: false,
  },
  {
    title: PERMISSION_REMOVE,
    isHarmful: true,
    selected: false,
  },
];

// Page permissions
export const PAGE_PERMISSIONS = [
  {
    title: PERMISSION_FULL,
    description: 'Can edit and share with others',
    selected: false,
  },
  {
    title: PERMISSION_EDIT,
    description: 'Can edit, but not share with others',
    selected: false,
  },
  {
    title: PERMISSION_COMMENT,
    description: 'Can view and comment, but not edit',
    selected: false,
  },
  {
    title: PERMISSION_VIEW,
    description: 'Cannot edit or share with others',
    selected: false,
  },
  {
    title: PERMISSION_NO,
    isHarmful: true,
    selected: false,
  },
];

export const PAGE_PERMISSIONS_MAPPING = {
  fullAccess: PERMISSION_FULL,
  editAccess: PERMISSION_EDIT,
  commentAccess: PERMISSION_COMMENT,
  viewAccess: PERMISSION_VIEW,
  noAccess: PERMISSION_NO,
};

// Data Config Types
export const DATA_CONFIG_TYPE_DATASOURCE = 'DatasourceType';
export const DATA_CONFIG_TYPE_TEXT = 'TextType';
export const DATA_CONFIG_TYPE_PASSWORD = 'PasswordType';
export const DATA_CONFIG_TYPE_FILE_UPLOAD = 'FileUploadType';

export const DATA_CONFIG_MONGODB = 'Mongo DB';

export const DATA_CONFIG_POSTGRES = 'Postgres';
export const DATA_CONFIG_SNOWFLAKE = 'Snowflake';
export const DATA_CONFIG_BIGQUERY = 'BigQuery';
export const DATA_CONFIG_REDSHIFT = 'Redshift';
export const DATA_CONFIG_DATADOG = 'datadog';
export const DATA_CONFIG_ZENDESK = 'zendesk';

export const DATA_CONFIG_DATAFRAME = 'Dataframe';

export const DATA_CONFIG_GCS = 'Google Cloud Storage';
export const DATA_CONFIG_S3 = 'Amazon S3';

export const DATA_CONFIG_REDIS = 'Redis';
export const DATA_CONFIG_DYNAMODB = 'DynamoDB';

export const DATA_CONFIG_FILE_UPLOAD = 'File Upload';

export const DATA_CONFIG_OPTIONS = [
  {
    icon: 'icon-ds-s3',
    name: DATA_CONFIG_S3,
    id: '2',
  },
  {
    icon: 'icon-ds-bigquery',
    name: DATA_CONFIG_BIGQUERY,
    id: '4',
  },
  {
    icon: 'icon-ds-dynamo',
    name: DATA_CONFIG_DYNAMODB,
    id: '8',
  },
  {
    icon: 'icon-ds-gcs',
    name: DATA_CONFIG_GCS,
    id: '6',
  },
  {
    icon: 'icon-ds-mongo',
    name: DATA_CONFIG_MONGODB,
    id: '3',
  },
  {
    icon: 'icon-ds-snowflake',
    name: DATA_CONFIG_SNOWFLAKE,
    id: '5',
  },
  {
    icon: 'icon-ds-postgres',
    name: DATA_CONFIG_POSTGRES,
    id: '1',
  },
  {
    icon: 'icon-ds-redis',
    name: DATA_CONFIG_REDIS,
    id: '7',
  },
  {
    icon: 'icon-ds-upload',
    name: DATA_CONFIG_FILE_UPLOAD,
    id: '9',
  },
];

export const DATA_CONFIG_DEFAULT = [
  {
    key: {
      icon: 'icon-type-source',
      name: 'Data Source',
      id: '0',
    },
    value: [],
    options: DATA_CONFIG_OPTIONS,
    type: DATA_CONFIG_TYPE_DATASOURCE,
  },
];

export const DATA_CONFIG_FOR_FILE_UPLOAD = [
  {
    key: {
      icon: 'icon-type-source',
      name: 'Data Source',
      id: '0',
    },
    value: [
      {
        icon: 'icon-ds-upload',
        name: DATA_CONFIG_FILE_UPLOAD,
        id: '9',
      },
    ],
    options: DATA_CONFIG_OPTIONS,
    type: DATA_CONFIG_TYPE_DATASOURCE,
  },
];

// MODEL CONFIG
export const MODEL_CONFIG_DEFAULT = [];

// API Config Types
export const API_CONFIG_TYPE_MODEL = 'ModelType';
export const API_CONFIG_TYPE_TEXT = 'TextType';
export const API_CONFIG_TYPE_INFO = 'InfoType';
export const API_CONFIG_TYPE_URL = 'UrlType';

export const API_STATUS_DEFAULT = 'Not Deployed';
export const API_STATUS_SETTING_UP = 'Setting up';
export const API_STATUS_BUILDING = 'Building';
export const API_STATUS_DEPLOYING = 'Deploying';
export const API_STATUS_RUNNING = 'Running';
export const API_STATUS_DEACTIVATED = 'Deactivated';
export const API_STATUS_DELETED = 'Deleted';
export const API_STATUS_TERMINATING = 'Terminating';

export const API_URL_DEFAULT = 'Not available';

export const API_CONFIG_DEFAULT = [
  {
    key: {
      icon: 'icon-type-model',
      name: 'Model',
      id: '0',
    },
    value: [],
    options: [], // will be the list of models, added dynamically
    type: API_CONFIG_TYPE_MODEL,
    isEditable: true,
  },
  {
    key: {
      icon: 'icon-type-status',
      name: 'Status',
      id: '1',
    },
    value: API_STATUS_DEFAULT,
    type: API_CONFIG_TYPE_INFO,
    isEditable: false,
  },
  {
    key: {
      icon: 'icon-type-url',
      name: 'URL',
      id: '2',
    },
    value: API_URL_DEFAULT,
    type: API_CONFIG_TYPE_URL,
    isEditable: false,
  },
];

// BLOCK CONFIG
export const BLOCK_CONFIG_TYPE_TEXT = 'TextType';
export const BLOCK_CONFIG_DEFAULT = [
  {
    key: {
      icon: 'icon-type-text',
      name: 'Description',
      id: '0',
    },
    value: null,
    options: null,
    type: BLOCK_CONFIG_TYPE_TEXT,
    isEditable: true,
  },
];
