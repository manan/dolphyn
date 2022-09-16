/* eslint-disable */
import snowflakeLogo from '@/assets/logos/snowflake.svg';

const parameters = {
  alt: {
    isRequired: false,
    title: 'Alt',
    id: 'alt',
    help: 'Data format for the response.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'json',
        text: 'Json',
        value: 'json'
      }
    ]
  },
  fields: {
    isRequired: false,
    title: 'Fields',
    id: 'fields',
    help: 'Selector specifying which fields to include in a partial response.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  key: {
    isRequired: false,
    title: 'Key',
    id: 'key',
    help: 'API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  oauthToken: {
    isRequired: false,
    title: 'Oauth Token',
    id: 'oauth_token',
    help: 'OAuth 2.0 token for the current user.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  prettyPrint: {
    isRequired: false,
    title: 'Pretty Print',
    id: 'prettyPrint',
    help: 'Returns response with indentations and line breaks.',
    type: 'boolean',
    value: null,
    isQueryParameter: true
  },
  quotaUser: {
    isRequired: false,
    title: 'Quota User',
    id: 'quotaUser',
    help: 'An opaque string that represents a user for quota purposes. Must not exceed 40 characters.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  userIp: {
    isRequired: false,
    title: 'User Ip',
    id: 'userIp',
    help: 'Deprecated. Please use quotaUser instead.',
    type: 'text',
    value: null,
    isQueryParameter: true
  }
};

export const actions = [
  {
    title: 'Lists all projects to which you have been granted any project role',
    subtitle: 'Lists all projects to which you have been granted any project role.',
    icon: snowflakeLogo,
    id: 'noneProjects',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'Maximum number of results to return',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, to request the next page of results',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/projects`,
    keys: []
  },
  {
    title: 'Lists all datasets in the specified project to which you have been granted the READER dataset role',
    subtitle: 'Lists all datasets in the specified project to which you have been granted the READER dataset role.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasets',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID of the datasets to be listed',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'All',
        id: 'all',
        help: 'Whether to list all datasets, including hidden ones',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'An expression for filtering the results of the request by label. The syntax is \'labels.<name>[:<value>]\'. Multiple filters can be ANDed together by connecting with a space. Example: \'labels.department:receiving labels.active\'. See Filtering datasets using labels for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of results to return',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, to request the next page of results',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId) => `/projects/${projectId}/datasets`,
    keys: []
  },
  {
    title: 'Returns the dataset specified by datasetID',
    subtitle: 'Returns the dataset specified by datasetID.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetid',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID of the requested dataset',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Dataset ID of the requested dataset',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectId,datasetId) => `/projects/${projectId}/datasets/${datasetId}`,
    keys: []
  },
  {
    title: 'Lists all models in the specified dataset',
    subtitle: 'Lists all models in the specified dataset. Requires the READER dataset role. After retrieving the list of models, you can get information about a particular model by calling the models.get method.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidModels',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Required. Project ID of the models to list.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Required. Dataset ID of the models to list.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of results to return in a single response page. Leverage the page tokens to iterate through the entire collection.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call to request the next page of results',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,datasetId) => `/projects/${projectId}/datasets/${datasetId}/models`,
    keys: []
  },
  {
    title: 'Gets the specified model resource by model ID',
    subtitle: 'Gets the specified model resource by model ID.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidModelsModelid',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Required. Project ID of the requested model.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Required. Dataset ID of the requested model.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Model Id',
        id: 'modelId',
        help: 'Required. Model ID of the requested model.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectId,datasetId,modelId) => `/projects/${projectId}/datasets/${datasetId}/models/${modelId}`,
    keys: []
  },
  {
    title: 'Lists all routines in the specified dataset',
    subtitle: 'Lists all routines in the specified dataset. Requires the READER dataset role.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidRoutines',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Required. Project ID of the routines to list',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Required. Dataset ID of the routines to list',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'If set, then only the Routines matching this filter are returned. The current supported form is either \'routine_type:\' or \'routineType:\', where is a RoutineType enum. Example: \'routineType:SCALAR_FUNCTION\'.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of results to return in a single response page. Leverage the page tokens to iterate through the entire collection.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, to request the next page of results',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Read Mask',
        id: 'readMask',
        help: 'If set, then only the Routine fields in the field mask, as well as project_id, dataset_id and routine_id, are returned in the response. If unset, then the following Routine fields are returned: etag, project_id, dataset_id, routine_id, routine_type, creation_time, last_modified_time, and language.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,datasetId) => `/projects/${projectId}/datasets/${datasetId}/routines`,
    keys: []
  },
  {
    title: 'Gets the specified routine resource by routine ID',
    subtitle: 'Gets the specified routine resource by routine ID.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidRoutinesRoutineid',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Required. Project ID of the requested routine',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Required. Dataset ID of the requested routine',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Routine Id',
        id: 'routineId',
        help: 'Required. Routine ID of the requested routine',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Read Mask',
        id: 'readMask',
        help: 'If set, only the Routine fields in the field mask are returned in the response. If unset, all Routine fields are returned.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,datasetId,routineId) => `/projects/${projectId}/datasets/${datasetId}/routines/${routineId}`,
    keys: []
  },
  {
    title: 'Lists all tables in the specified dataset',
    subtitle: 'Lists all tables in the specified dataset. Requires the READER dataset role.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidTables',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID of the tables to list',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Dataset ID of the tables to list',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'Maximum number of results to return',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, to request the next page of results',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,datasetId) => `/projects/${projectId}/datasets/${datasetId}/tables`,
    keys: []
  },
  {
    title: 'Gets the specified table resource by table ID',
    subtitle: 'Gets the specified table resource by table ID. This method does not return the data in the table, it only returns the table resource, which describes the structure of this table.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidTablesTableid',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID of the requested table',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Dataset ID of the requested table',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Table Id',
        id: 'tableId',
        help: 'Table ID of the requested table',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Selected Fields',
        id: 'selectedFields',
        help: 'List of fields to return (comma-separated). If unspecified, all fields are returned',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'View',
        id: 'view',
        help: 'Specifies the view that determines which table information is returned. By default, basic table information and storage statistics (STORAGE_STATS) are returned.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'bASIC',
            text: 'Basic',
            value: 'BASIC'
          },
          {
            id: 'fULL',
            text: 'Full',
            value: 'FULL'
          },
          {
            id: 'storageStats',
            text: 'Storage Stats',
            value: 'STORAGE_STATS'
          },
          {
            id: 'tableMetadataViewUnspecified',
            text: 'Table Metadata View Unspecified',
            value: 'TABLE_METADATA_VIEW_UNSPECIFIED'
          }
        ]
      }
    ],
    queryFunction: (projectId,datasetId,tableId) => `/projects/${projectId}/datasets/${datasetId}/tables/${tableId}`,
    keys: []
  },
  {
    title: 'Retrieves table data from a specified set of rows',
    subtitle: 'Retrieves table data from a specified set of rows. Requires the READER dataset role.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidTablesTableidData',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID of the table to read',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Dataset ID of the table to read',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Table Id',
        id: 'tableId',
        help: 'Table ID of the table to read',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'Maximum number of results to return',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, identifying the result set',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Selected Fields',
        id: 'selectedFields',
        help: 'List of fields to return (comma-separated). If unspecified, all fields are returned',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start Index',
        id: 'startIndex',
        help: 'Zero-based index of the starting row to read',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,datasetId,tableId) => `/projects/${projectId}/datasets/${datasetId}/tables/${tableId}/data`,
    keys: []
  },
  {
    title: 'Lists all row access policies on the specified table',
    subtitle: 'Lists all row access policies on the specified table.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidDatasetsDatasetidTablesTableidRowaccesspolicies',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Required. Project ID of the row access policies to list.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Dataset Id',
        id: 'datasetId',
        help: 'Required. Dataset ID of row access policies to list.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Table Id',
        id: 'tableId',
        help: 'Required. Table ID of the table to list row access policies.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page Size',
        id: 'pageSize',
        help: 'The maximum number of results to return in a single response page. Leverage the page tokens to iterate through the entire collection.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, to request the next page of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,datasetId,tableId) => `/projects/${projectId}/datasets/${datasetId}/tables/${tableId}/rowAccessPolicies`,
    keys: []
  },
  {
    title: 'Lists all jobs that you started in the specified project',
    subtitle: 'Lists all jobs that you started in the specified project. Job information is available for a six month period after creation. The job list is sorted in reverse chronological order, by job creation time. Requires the Can View project role, or the Is Owner project role if you set the allUsers property.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidJobs',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID of the jobs to list',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'All Users',
        id: 'allUsers',
        help: 'Whether to display jobs owned by all users in the project. Default false',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Creation Time',
        id: 'maxCreationTime',
        help: 'Max value for job creation time, in milliseconds since the POSIX epoch. If set, only jobs created before or at this timestamp are returned',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'Maximum number of results to return',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Min Creation Time',
        id: 'minCreationTime',
        help: 'Min value for job creation time, in milliseconds since the POSIX epoch. If set, only jobs created after or at this timestamp are returned',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, to request the next page of results',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Parent Job Id',
        id: 'parentJobId',
        help: 'If set, retrieves only jobs whose parent is this job. Otherwise, retrieves only jobs which have no parent',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Projection',
        id: 'projection',
        help: 'Restrict information returned to a set of selected fields',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'full',
            text: 'Full',
            value: 'full'
          },
          {
            id: 'minimal',
            text: 'Minimal',
            value: 'minimal'
          }
        ]
      },
      {
        isRequired: false,
        title: 'State Filter',
        id: 'stateFilter',
        help: 'Filter for job state',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'done',
            text: 'Done',
            value: 'done'
          },
          {
            id: 'pending',
            text: 'Pending',
            value: 'pending'
          },
          {
            id: 'running',
            text: 'Running',
            value: 'running'
          }
        ]
      }
    ],
    queryFunction: (projectId) => `/projects/${projectId}/jobs`,
    keys: []
  },
  {
    title: 'Returns information about a specific job',
    subtitle: 'Returns information about a specific job. Job information is available for a six month period after creation. Requires that you\'re the person who ran the job, or have the Is Owner project role.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidJobsJobid',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: '[Required] Project ID of the requested job',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Job Id',
        id: 'jobId',
        help: '[Required] Job ID of the requested job',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Location',
        id: 'location',
        help: 'The geographic location of the job. Required except for US and EU. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,jobId) => `/projects/${projectId}/jobs/${jobId}`,
    keys: []
  },
  {
    title: 'Retrieves the results of a query job',
    subtitle: 'Retrieves the results of a query job.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidQueriesJobid',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: '[Required] Project ID of the query job',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Job Id',
        id: 'jobId',
        help: '[Required] Job ID of the query job',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Location',
        id: 'location',
        help: 'The geographic location where the job should run. Required except for US and EU. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'Maximum number of results to read',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Token',
        id: 'pageToken',
        help: 'Page token, returned by a previous call, to request the next page of results',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start Index',
        id: 'startIndex',
        help: 'Zero-based index of the starting row',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Timeout Ms',
        id: 'timeoutMs',
        help: 'How long to wait for the query to complete, in milliseconds, before returning. Default is 10 seconds. If the timeout passes before the job completes, the \'jobComplete\' field in the response will be false',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectId,jobId) => `/projects/${projectId}/queries/${jobId}`,
    keys: []
  },
  {
    title: 'Returns the email address of the service account for your project used for interactions with Google Cloud KMS',
    subtitle: 'Returns the email address of the service account for your project used for interactions with Google Cloud KMS.',
    icon: snowflakeLogo,
    id: 'noneProjectsProjectidServiceaccount',
    backButtonId: 'bigquery',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID for which the service account is requested.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectId) => `/projects/${projectId}/serviceAccount`,
    keys: []
  }
];

export const insert = {
  title: 'Snowflake',
  subtitle: 'Query your data warehouse.',
  icon: snowflakeLogo,
  id: 'snowflake',
  backButtonId: 'insert',
  // children: actions
  hasConfig: true,
  children: [
    {
      isRequired: true,
      id: 'sql',
      type: 'sql',
      value: null,
      context: {},
    },
  ],
};

export const configs = [...actions.map((act) => act.children)];
