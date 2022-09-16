import * as constants from '@/utilities/constants';
import snowflakeLogo from '@/assets/logos/snowflake.svg';
import postgresLogo from '@/assets/logos/postgres.svg';
import bigqueryLogo from '@/assets/logos/bigquery.svg';
import redshiftLogo from '@/assets/logos/redshift.svg';
import datadogLogo from '@/assets/logos/datadog.svg';
import zendeskLogo from '@/assets/logos/zendesk.svg';
import customAPILogo from '@/assets/logos/rest.svg';

const genericFields = {
  displayName: {
    id: 'displayName',
    title: 'Display Name',
    isRequired: true,
    type: 'text',
    placeholder: 'Production database',
    value: '',
  },
  username: {
    id: 'username',
    title: 'Username',
    isRequired: true,
    type: 'text',
    placeholder: 'admin',
    value: '',
  },
  password: {
    id: 'password',
    title: 'Password',
    isRequired: true,
    type: 'password',
    placeholder: 'password',
    value: '',
  },
  dbName: {
    id: 'dbName',
    title: 'Database Name',
    isRequired: true,
    type: 'text',
    placeholder: 'Flowers',
    value: '',
  },
};

const postgres = [
  genericFields.displayName,
  genericFields.username,
  genericFields.password,
  {
    id: 'host',
    title: 'Host',
    isRequired: true,
    type: 'text',
    placeholder: '10.10.10.10',
    value: '',
  },
  {
    id: 'port',
    title: 'Port',
    isRequired: true,
    type: 'text',
    placeholder: '5000',
    value: '5432',
  },
  genericFields.dbName,
];

const snowflake = [
  {
    ...genericFields.displayName,
    placeholder: 'Customer Data Warehouse',
  },
  {
    id: 'account',
    title: 'Account',
    isRequired: true,
    type: 'text',
    placeholder: '<account_locator>.<cloud_region_id>',
    value: '',
  },
  genericFields.dbName,
  {
    id: 'warehouse',
    title: 'Warehouse',
    isRequired: true,
    type: 'text',
    placeholder: 'DOLPHYN',
    value: '',
  },
  {
    id: 'schema',
    title: 'Schema',
    isRequired: false,
    type: 'text',
    placeholder: 'PUBLIC',
    value: '',
  },
  genericFields.username,
  genericFields.password,

];

const bigQuery = [
  {
    ...genericFields.displayName,
    placeholder: 'Production Warehouse',
  },
  {
    id: 'project',
    title: 'Project',
    isRequired: true,
    type: 'text',
    placeholder: 'MAIN_PROJECT',
    value: '',
  },
  {
    id: 'dataset',
    title: 'Dataset',
    isRequired: true,
    type: 'text',
    placeholder: 'MAIN_DATASET',
    value: '',
  },
  {
    id: 'serviceAccount',
    title: 'Service Account (Private Key)',
    isRequired: true,
    type: 'json',
    value: '',
    placeholder: `{
    "type": "service_account",
    "project_id": "project_id",
    "private_key_id": "key-id",
    "private_key": "-----BEGIN PRIVATE KEY-----\n-----END PRIVATE KEY-----\n",
    "client_email": "service-account-email",
    "client_id": "client id",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/service-account-email"
  }`,
  },
];

const redshift = [
  genericFields.displayName,
  genericFields.username,
  genericFields.password,
  {
    id: 'host',
    title: 'Host',
    isRequired: true,
    type: 'text',
    placeholder: '10.10.10.10',
    value: '',
  },
  {
    id: 'port',
    title: 'Port',
    isRequired: true,
    type: 'text',
    placeholder: '5000',
    value: '',
  },
  genericFields.dbName,

];

const datadog = [
  {
    ...genericFields.displayName,
    title: 'Name',
    placeholder: 'Datadog integration',
    value: '',
  },
  {
    id: 'apiKey',
    title: 'API Key',
    isRequired: true,
    type: 'password',
    placeholder: 'Key of length 32',
    value: '',
  },
  {
    id: 'applicationKey',
    title: 'Application Key',
    isRequired: true,
    type: 'password',
    placeholder: 'Key of length 40',
    value: '',
  },
];

const zendesk = [
  {
    ...genericFields.displayName,
    title: 'Subdomain',
    placeholder: 'My subdomain',
    value: '',
    description: '*.zendesk.com',
    trailingText: '.zendesk.com',
  },
];

const customAPI = {
  name: {
    ...genericFields.displayName,
    placeholder: 'My Custom API',
  },
  endpoint: {
    id: 'endpoint',
    title: 'Endpoint Url',
    isRequired: true,
    type: 'text',
    placeholder: 'https://myapi.com/v1/path',
    value: '',
  },
  headers: [
    {
      id: 'header1',
      title: 'Header 1',
      isRequired: false,
      type: 'header',
      placeholder: '',
      key: '',
      value: '',
      description: '',
    },
  ],
  params: [
    {
      id: 'param1',
      title: 'Param 1',
      isRequired: false,
      type: 'param',
      placeholder: '',
      key: '',
      value: '',
      description: '',
    },
  ],
};

const ups = [
  {
    ...genericFields.displayName,
    placeholder: 'My UPS',
  },
  {
    id: 'AccessLicenseNumber',
    title: 'Access Key',
    isRequired: true,
    type: 'password',
    placeholder: 'Key of length 16',
    value: '',
  },
];

const schemas = {
  postgres,
  snowflake,
  redshift,
  bigQuery,
  datadog,
  zendesk,
  customAPI,
  ups,
};

const subTypeFromSchemaID = {
  postgres: constants.DATA_CONFIG_POSTGRES,
  snowflake: constants.DATA_CONFIG_SNOWFLAKE,
  bigQuery: constants.DATA_CONFIG_BIGQUERY,
  redshift: constants.DATA_CONFIG_REDSHIFT,
  datadog: constants.DATA_CONFIG_DATADOG,
  zendesk: constants.DATA_CONFIG_ZENDESK,
  customAPI: 'customAPI',
  ups: 'ups',
};

const logoFromSchemaID = {
  postgres: postgresLogo,
  snowflake: snowflakeLogo,
  bigQuery: bigqueryLogo,
  redshift: redshiftLogo,
  datadog: datadogLogo,
  zendesk: zendeskLogo,
  customAPI: customAPILogo, // TODO - change this
};

export default {
  schemas,
  subTypeFromSchemaID,
  logoFromSchemaID,
};
