/* eslint-disable */
import datadogLogo from '@/assets/logos/datadog.svg';

const parameters = {};

export const actions = [
  {
    title: 'Get a list of Audit Logs events',
    subtitle: 'See your latest Audit Logs events.',
    icon: datadogLogo,
    id: 'getAListOfAuditLogsEventsApiVAuditEvents',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Query]',
        id: 'filter[query]',
        help: 'Search query following Audit Logs syntax.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[From]',
        id: 'filter[from]',
        help: 'Minimum timestamp for requested events.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[To]',
        id: 'filter[to]',
        help: 'Maximum timestamp for requested events.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Order of events in results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Cursor]',
        id: 'page[cursor]',
        help: 'List following results with a cursor provided in the previous query.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Limit]',
        id: 'page[limit]',
        help: 'Maximum number of events in the response.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/audit/events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search Audit Logs events',
    subtitle: 'Returns Audit Logs events that match an Audit search query.',
    icon: datadogLogo,
    id: 'searchAuditLogsEventsApiVAuditEventsSearch',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.From',
        id: 'from',
        help: 'Supports date, math, and regular timestamps (in milliseconds).',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime',
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.Query',
        id: 'query',
        help: 'Example: *',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.To',
        id: 'to',
        help: 'Supports date, math, and regular timestamps (in milliseconds).',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime',
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Options.Time Offset',
        id: 'time_offset',
        help: 'Type: <long>',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'options'
        ]
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Options.Timezone',
        id: 'timezone',
        help: 'Example: UTC',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'options'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Cursor',
        id: 'cursor',
        help: 'Type: <string>',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Limit',
        id: 'limit',
        help: 'Maximum number of events in the response.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'requestBody',
        keyPath: [],
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/audit/events/search`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List all AuthN Mappings',
    subtitle: 'List all AuthN Mappings in the org.',
    icon: datadogLogo,
    id: 'listAllAuthnMappingsApiVAuthnMappings',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort AuthN Mappings depending on the given field.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: 'createdAtDescending',
            text: 'Created At (Descending)',
            value: '-created_at'
          },
          {
            id: 'roleId',
            text: 'Role Id',
            value: 'role_id'
          },
          {
            id: 'roleIdDescending',
            text: 'Role Id (Descending)',
            value: '-role_id'
          },
          {
            id: 'samlAssertionAttributeId',
            text: 'Saml Assertion Attribute Id',
            value: 'saml_assertion_attribute_id'
          },
          {
            id: 'samlAssertionAttributeIdDescending',
            text: 'Saml Assertion Attribute Id (Descending)',
            value: '-saml_assertion_attribute_id'
          },
          {
            id: 'role.name',
            text: 'Role.Name',
            value: 'role.name'
          },
          {
            id: 'roleNameDescending',
            text: 'Role.Name (Descending)',
            value: '-role.name'
          },
          {
            id: 'samlAssertionAttributeAttributeKey',
            text: 'Saml Assertion Attribute.Attribute Key',
            value: 'saml_assertion_attribute.attribute_key'
          },
          {
            id: 'samlAssertionAttributeAttributeKeyDescending',
            text: 'Saml Assertion Attribute.Attribute Key (Descending)',
            value: '-saml_assertion_attribute.attribute_key'
          },
          {
            id: 'samlAssertionAttributeAttributeValue',
            text: 'Saml Assertion Attribute.Attribute Value',
            value: 'saml_assertion_attribute.attribute_value'
          },
          {
            id: 'samlAssertionAttributeAttributeValueDescending',
            text: 'Saml Assertion Attribute.Attribute Value (Descending)',
            value: '-saml_assertion_attribute.attribute_value'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Include additional information in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter all mappings by the given string.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/authn_mappings`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an AuthN Mapping by UUID',
    subtitle: 'Get an AuthN Mapping specified by the AuthN Mapping UUID.',
    icon: datadogLogo,
    id: 'getAnAuthnMappingByUuidApiVAuthnMappingsAuthnMappingId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Authn Mapping Id',
        id: 'authn_mapping_id',
        help: 'The UUID of the AuthN Mapping.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (authnMappingId) => `/api/v2/authn_mappings/${authnMappingId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all AWS integrations',
    subtitle: 'List all Datadog-AWS integrations available in your Datadog organization.',
    icon: datadogLogo,
    id: 'listAllAwsIntegrationsApiVIntegrationAws',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Account Id',
        id: 'account_id',
        help: 'Only return AWS accounts that match this `account_id`.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Role Name',
        id: 'role_name',
        help: 'Only return AWS accounts that match this role_name.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Access Key Id',
        id: 'access_key_id',
        help: 'Only return AWS accounts that match this `access_key_id`.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/integration/aws`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List namespace rules',
    subtitle: 'List all namespace rules for a given Datadog-AWS integration. This endpoint takes no arguments.',
    icon: datadogLogo,
    id: 'listNamespaceRulesApiVIntegrationAwsAvailableNamespaceRules',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/integration/aws/available_namespace_rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all AWS tag filters',
    subtitle: 'Get all AWS tag filters.',
    icon: datadogLogo,
    id: 'getAllAwsTagFiltersApiVIntegrationAwsFiltering',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Account Id',
        id: 'account_id',
        help: 'Only return AWS filters that match this `account_id`.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/integration/aws/filtering`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all AWS Logs integrations',
    subtitle: 'List all Datadog-AWS Logs integrations configured in your Datadog account.',
    icon: datadogLogo,
    id: 'listAllAwsLogsIntegrationsApiVIntegrationAwsLogs',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/integration/aws/logs`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Check that an AWS Lambda Function exists',
    subtitle: 'Test if permissions are present to add a log-forwarding triggers for the given services and AWS account.',
    icon: datadogLogo,
    id: 'checkThatAnAwsLambdaFunctionExistsApiVIntegrationAwsLogsCheckAsync',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Account Id',
        id: 'account_id',
        help: 'Your AWS Account ID without dashes. Example: 1234567',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Lambda Arn',
        id: 'lambda_arn',
        help: 'Example: arn:aws:lambda:us-east-1:1234567:function:LogsCollectionAPITest',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: () => `/api/v1/integration/aws/logs/check_async`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get list of AWS log ready services',
    subtitle: 'Get the list of current AWS services that Datadog offers automatic log collection. Use returned service IDs with the services parameter for the Enable an AWS service log collection API endpoint.',
    icon: datadogLogo,
    id: 'getListOfAwsLogReadyServicesApiVIntegrationAwsLogsServices',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/integration/aws/logs/services`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Check permissions for log services',
    subtitle: 'Test if permissions are present to add log-forwarding triggers for the\ngiven services and AWS account.',
    icon: datadogLogo,
    id: 'checkPermissionsForLogServicesApiVIntegrationAwsLogsServicesAsync',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Account Id',
        id: 'account_id',
        help: 'Your AWS Account ID without dashes.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Services',
        id: 'services',
        help: 'Example: [\'s3\', \'elb\', \'elbv2\', \'cloudfront\', \'redshift\', \'lambda\']',
        type: 'multiSelect',
        value: null,
        in: 'requestBody',
        keyPath: [],
        options: [
          {
            id: 's3',
            text: 'S3',
            value: 's3'
          },
          {
            id: 'elb',
            text: 'Elb',
            value: 'elb'
          },
          {
            id: 'elbv2',
            text: 'Elbv2',
            value: 'elbv2'
          },
          {
            id: 'cloudfront',
            text: 'Cloudfront',
            value: 'cloudfront'
          },
          {
            id: 'redshift',
            text: 'Redshift',
            value: 'redshift'
          },
          {
            id: 'lambda',
            text: 'Lambda',
            value: 'lambda'
          }
        ],
        constraints: {
          format: 'array'
        }
      }
    ],
    queryFunction: () => `/api/v1/integration/aws/logs/services_async`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Validate API key',
    subtitle: 'Check if the API key (not the APP key) is valid. If invalid, a 403 is returned.',
    icon: datadogLogo,
    id: 'validateApiKeyApiVValidate',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/validate`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all Azure integrations',
    subtitle: 'List all Datadog-Azure integrations configured in your Datadog account.',
    icon: datadogLogo,
    id: 'listAllAzureIntegrationsApiVIntegrationAzure',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/integration/azure`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the latest Cloud Workload Security policy',
    subtitle: 'The download endpoint generates a Cloud Workload Security policy file from your currently active\nCloud Workload Security rules, and downloads them as a .policy file. This file can then be deployed to\nyour agents to update the policy running in your environment.',
    icon: datadogLogo,
    id: 'getTheLatestCloudWorkloadSecurityPolicyApiVSecurityCloudWorkloadPolicyDownload',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/security/cloud_workload/policy/download`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all Cloud Workload Security Agent rules',
    subtitle: 'Get the list of Agent rules.',
    icon: datadogLogo,
    id: 'getAllCloudWorkloadSecurityAgentRulesApiVSecurityMonitoringCloudWorkloadSecurityAgentRules',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/security_monitoring/cloud_workload_security/agent_rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a Cloud Workload Security Agent rule',
    subtitle: 'Get the details of a specific Agent rule.',
    icon: datadogLogo,
    id: 'getACloudWorkloadSecurityAgentRuleApiVSecurityMonitoringCloudWorkloadSecurityAgentRulesAgentRuleId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Agent Rule Id',
        id: 'agent_rule_id',
        help: 'The ID of the Agent rule.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (agentRuleId) => `/api/v2/security_monitoring/cloud_workload_security/agent_rules/${agentRuleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all dashboard lists',
    subtitle: 'Fetch all of your existing dashboard list definitions.',
    icon: datadogLogo,
    id: 'getAllDashboardListsApiVDashboardListsManual',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/dashboard/lists/manual`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a dashboard list',
    subtitle: 'Fetch an existing dashboard list\'s definition.',
    icon: datadogLogo,
    id: 'getADashboardListApiVDashboardListsManualListId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'List Id',
        id: 'list_id',
        help: 'ID of the dashboard list to fetch.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (listId) => `/api/v1/dashboard/lists/manual/${listId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get items of a Dashboard List',
    subtitle: 'Fetch the dashboard list\u2019s dashboard definitions.',
    icon: datadogLogo,
    id: 'getItemsOfADashboardListApiVDashboardListsManualDashboardListIdDashboards',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Dashboard List Id',
        id: 'dashboard_list_id',
        help: 'ID of the dashboard list to get items from.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (dashboardListId) => `/api/v2/dashboard/lists/manual/${dashboardListId}/dashboards`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all dashboards',
    subtitle: 'Get all dashboards.\n\n**Note**: This query will only return custom created or cloned dashboards.\nThis query will not return preset dashboards.',
    icon: datadogLogo,
    id: 'getAllDashboardsApiVDashboard',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Shared]',
        id: 'filter[shared]',
        help: 'When `true`, this query only returns shared custom created\nor cloned dashboards.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Deleted]',
        id: 'filter[deleted]',
        help: 'When `true`, this query returns only deleted custom-created\nor cloned dashboards. This parameter is incompatible with `filter[shared]`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/dashboard`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a shared dashboard',
    subtitle: 'Fetch an existing shared dashboard\'s sharing metadata associated with the specified token.',
    icon: datadogLogo,
    id: 'getASharedDashboardApiVDashboardPublicToken',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'The token of the shared dashboard. Generated when a dashboard is shared.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (token) => `/api/v1/dashboard/public/${token}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all invitations for a shared dashboard',
    subtitle: 'Describe the invitations that exist for the given shared dashboard.',
    icon: datadogLogo,
    id: 'getAllInvitationsForASharedDashboardApiVDashboardPublicTokenInvitation',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        help: 'The number of records to return in a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page Number',
        id: 'page_number',
        help: 'The page to access (base 0).',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Token of the shared dashboard for which to fetch invitations.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (token) => `/api/v1/dashboard/public/${token}/invitation`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a dashboard',
    subtitle: 'Get a dashboard using the specified ID.',
    icon: datadogLogo,
    id: 'getADashboardApiVDashboardDashboardId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Dashboard Id',
        id: 'dashboard_id',
        help: 'The ID of the dashboard.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (dashboardId) => `/api/v1/dashboard/${dashboardId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all downtimes',
    subtitle: 'Get all scheduled downtimes.',
    icon: datadogLogo,
    id: 'getAllDowntimesApiVDowntime',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Current Only',
        id: 'current_only',
        help: 'Only return downtimes that are active when the request is made.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/downtime`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a downtime',
    subtitle: 'Get downtime detail by `downtime_id`.',
    icon: datadogLogo,
    id: 'getADowntimeApiVDowntimeDowntimeId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Downtime Id',
        id: 'downtime_id',
        help: 'ID of the downtime to fetch.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (downtimeId) => `/api/v1/downtime/${downtimeId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all downtimes for a monitor',
    subtitle: 'Get all active downtimes for the specified monitor.',
    icon: datadogLogo,
    id: 'getAllDowntimesForAMonitorApiVMonitorMonitorIdDowntimes',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Monitor Id',
        id: 'monitor_id',
        help: 'The id of the monitor',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (monitorId) => `/api/v1/monitor/${monitorId}/downtimes`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all embeds',
    subtitle: 'Gets a list of previously created embeddable graphs.',
    icon: datadogLogo,
    id: 'getAllEmbedsApiVGraphEmbed',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/graph/embed`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get specific embed',
    subtitle: 'Get the HTML fragment for a previously generated embed with `embed_id`.',
    icon: datadogLogo,
    id: 'getSpecificEmbedApiVGraphEmbedEmbedId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Embed Id',
        id: 'embed_id',
        help: 'Token of the embed.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (embedId) => `/api/v1/graph/embed/${embedId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Enable embed',
    subtitle: 'Enable a specified embed.',
    icon: datadogLogo,
    id: 'enableEmbedApiVGraphEmbedEmbedIdEnable',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Embed Id',
        id: 'embed_id',
        help: 'ID of the embed.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (embedId) => `/api/v1/graph/embed/${embedId}/enable`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Revoke embed',
    subtitle: 'Revoke a specified embed.',
    icon: datadogLogo,
    id: 'revokeEmbedApiVGraphEmbedEmbedIdRevoke',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Embed Id',
        id: 'embed_id',
        help: 'ID of the embed.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (embedId) => `/api/v1/graph/embed/${embedId}/revoke`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Query the event stream',
    subtitle: 'The event stream can be queried and filtered by time, priority, sources and tags.',
    icon: datadogLogo,
    id: 'queryTheEventStreamApiVEvents',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        help: 'POSIX timestamp.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End',
        id: 'end',
        help: 'POSIX timestamp.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Priority',
        id: 'priority',
        help: 'Priority of your events.',
        type: 'select',
        value: 'normal',
        in: 'query',
        options: [
          {
            id: 'low',
            text: 'Low',
            value: 'low'
          },
          {
            id: 'normal',
            text: 'Normal',
            value: 'normal'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sources',
        id: 'sources',
        help: 'A comma separated string of sources.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tags',
        id: 'tags',
        help: 'A comma separated list indicating what tags, if any, should be used to filter the list of monitors by scope.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Unaggregated',
        id: 'unaggregated',
        help: 'Set unaggregated to `true` to return all events within the specified [`start`,`end`] timeframe.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Exclude Aggregate',
        id: 'exclude_aggregate',
        help: 'Set `exclude_aggregate` to `true` to only return unaggregated events where `is_aggregate=false` in the response.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'By default 1000 results are returned per request. Set page to the number of the page to return with `0` being the first page. The page parameter can only be used\nwhen either unaggregated or exclude_aggregate is set to `true.`',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an event',
    subtitle: 'This endpoint allows you to query for event details.',
    icon: datadogLogo,
    id: 'getAnEventApiVEventsEventId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Event Id',
        id: 'event_id',
        help: 'The ID of the event.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (eventId) => `/api/v1/events/${eventId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all GCP integrations',
    subtitle: 'List all Datadog-GCP integrations configured in your Datadog account.',
    icon: datadogLogo,
    id: 'listAllGcpIntegrationsApiVIntegrationGcp',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/integration/gcp`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all hosts for your organization',
    subtitle: 'This endpoint allows searching for hosts by name, alias, or tag.\nHosts live within the past 3 hours are included by default.\nRetention is 7 days.',
    icon: datadogLogo,
    id: 'getAllHostsForYourOrganizationApiVHosts',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'String to filter search results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Field',
        id: 'sort_field',
        help: 'Sort hosts by this field.',
        type: 'text',
        value: null,
        in: 'query',
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Direction',
        id: 'sort_dir',
        help: 'Direction of sort. Options include `asc` and `desc`.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'asc',
            text: 'Ascending',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Descending',
            value: 'desc'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        help: 'Host result to start search from.',
        type: 'number',
        value: null,
        in: 'query',
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Count',
        id: 'count',
        help: 'Number of hosts to return.',
        type: 'text',
        value: 1000,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'From',
        id: 'from',
        help: 'Number of seconds since UNIX epoch from which you want to search your hosts.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Muted Hosts Data',
        id: 'include_muted_hosts_data',
        help: 'Include information on the muted status of hosts and when the mute expires.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Hosts Metadata',
        id: 'include_hosts_metadata',
        help: 'Include additional metadata about the hosts (agent_version, machine, platform, processor, etc.).',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/hosts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the total number of active hosts',
    subtitle: 'This endpoint returns the total number of active and up hosts in your Datadog account.\nActive means the host has reported in the past hour, and up means it has reported in the past two hours.',
    icon: datadogLogo,
    id: 'getTheTotalNumberOfActiveHostsApiVHostsTotals',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'From',
        id: 'from',
        help: 'Number of seconds from which you want to get total number of active hosts.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      }
    ],
    queryFunction: () => `/api/v1/hosts/totals`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a list of incidents',
    subtitle: 'Get all incidents for the user\'s organization.',
    icon: datadogLogo,
    id: 'getAListOfIncidentsApiVIncidents',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Specifies which types of related objects should be included in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Offset]',
        id: 'page[offset]',
        help: 'Specific offset to use as the beginning of the returned page.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/incidents`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the details of an incident',
    subtitle: 'Get the details of an incident by `incident_id`.',
    icon: datadogLogo,
    id: 'getTheDetailsOfAnIncidentApiVIncidentsIncidentId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Incident Id',
        id: 'incident_id',
        help: 'The UUID of the incident.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Specifies which types of related objects should be included in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
    ],
    queryFunction: (incidentId) => `/api/v2/incidents/${incidentId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a list of all incident services',
    subtitle: 'Get all incident services uploaded for the requesting user\'s organization.',
    icon: datadogLogo,
    id: 'getAListOfAllIncidentServicesApiVServices',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Specifies which types of related objects should be included in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Offset]',
        id: 'page[offset]',
        help: 'Specific offset to use as the beginning of the returned page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'A search query that filters services by name.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/services`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get details of an incident service',
    subtitle: 'Get details of an incident service.',
    icon: datadogLogo,
    id: 'getDetailsOfAnIncidentServiceApiVServicesServiceId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Service Id',
        id: 'service_id',
        help: 'The ID of the incident service.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Specifies which types of related objects should be included in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
    ],
    queryFunction: (serviceId) => `/api/v2/services/${serviceId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a list of all incident teams',
    subtitle: 'Get all incident teams for the requesting user\'s organization.',
    icon: datadogLogo,
    id: 'getAListOfAllIncidentTeamsApiVTeams',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Specifies which types of related objects should be included in the response.',
        type: 'text',
        value: 'users',
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Offset]',
        id: 'page[offset]',
        help: 'Specific offset to use as the beginning of the returned page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'A search query that filters teams by name.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/teams`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get details of an incident team',
    subtitle: 'Get details of an incident team.',
    icon: datadogLogo,
    id: 'getDetailsOfAnIncidentTeamApiVTeamsTeamId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Team Id',
        id: 'team_id',
        help: 'The ID of the incident team.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Specifies which types of related objects should be included in the response.',
        type: 'text',
        value: 'users',
        in: 'query'
      },
    ],
    queryFunction: (teamId) => `/api/v2/teams/${teamId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all API keys',
    subtitle: 'List all API keys available for your account.',
    icon: datadogLogo,
    id: 'getAllApiKeysApiVApiKeys',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'API key attribute used to sort results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: '-createdAt',
            text: 'Created At (Descending)',
            value: '-created_at'
          },
          {
            id: 'last4',
            text: 'Last 4',
            value: 'last4'
          },
          {
            id: '-last4',
            text: 'Last 4 (Descending)',
            value: '-last4'
          },
          {
            id: 'modifiedAt',
            text: 'Modified At',
            value: 'modified_at'
          },
          {
            id: '-modifiedAt',
            text: 'Modified At (Descending)',
            value: '-modified_at'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: '-name',
            text: 'Name (Descending)',
            value: '-name'
          },
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter API keys by the specified string.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][Start]',
        id: 'filter[created_at][start]',
        help: 'Only include API keys created on or after the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][End]',
        id: 'filter[created_at][end]',
        help: 'Only include API keys created on or before the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Modified At][Start]',
        id: 'filter[modified_at][start]',
        help: 'Only include API keys modified on or after the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Modified At][End]',
        id: 'filter[modified_at][end]',
        help: 'Only include API keys modified on or before the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Comma separated list of resource paths for related resources to include in the response. Supported resource paths are `created_by` and `modified_by`.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/api_keys`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get API key',
    subtitle: 'Get an API key.',
    icon: datadogLogo,
    id: 'getApiKeyApiVApiKeysApiKeyId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Api Key Id',
        id: 'api_key_id',
        help: 'The ID of the API key.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Comma separated list of resource paths for related resources to include in the response. Supported resource paths are `created_by` and `modified_by`.',
        type: 'text',
        value: null,
        in: 'query'
      },
    ],
    queryFunction: (apiKeyId) => `/api/v2/api_keys/${apiKeyId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all application keys',
    subtitle: 'List all application keys available for your org',
    icon: datadogLogo,
    id: 'getAllApplicationKeysApiVApplicationKeys',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Application key attribute used to sort results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: '-createdAt',
            text: 'Created At (Descending)',
            value: '-created_at'
          },
          {
            id: 'last4',
            text: 'Last 4',
            value: 'last4'
          },
          {
            id: '-last4',
            text: 'Last 4 (Descending)',
            value: '-last4'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: '-name',
            text: 'Name (Descending)',
            value: '-name'
          },
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter application keys by the specified string.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][Start]',
        id: 'filter[created_at][start]',
        help: 'Only include application keys created on or after the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][End]',
        id: 'filter[created_at][end]',
        help: 'Only include application keys created on or before the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      }
    ],
    queryFunction: () => `/api/v2/application_keys`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an application key',
    subtitle: 'Get an application key for your org.',
    icon: datadogLogo,
    id: 'getAnApplicationKeyApiVApplicationKeysAppKeyId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Key Id',
        id: 'app_key_id',
        help: 'The ID of the application key.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include',
        id: 'include',
        help: 'Resource path for related resources to include in the response. Only `owned_by` is supported.',
        type: 'text',
        value: null,
        in: 'query'
      },
    ],
    queryFunction: (appKeyId) => `/api/v2/application_keys/${appKeyId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all application keys owned by current user',
    subtitle: 'List all application keys available for current user',
    icon: datadogLogo,
    id: 'getAllApplicationKeysOwnedByCurrentUserApiVCurrentUserApplicationKeys',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Application key attribute used to sort results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: '-createdAt',
            text: 'Created At (Descending)',
            value: '-created_at'
          },
          {
            id: 'last4',
            text: 'Last 4',
            value: 'last4'
          },
          {
            id: '-last4',
            text: 'Last 4 (Descending)',
            value: '-last4'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: '-name',
            text: 'Name (Descending)',
            value: '-name'
          },
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter application keys by the specified string.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][Start]',
        id: 'filter[created_at][start]',
        help: 'Only include application keys created on or after the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][End]',
        id: 'filter[created_at][end]',
        help: 'Only include application keys created on or before the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      }
    ],
    queryFunction: () => `/api/v2/current_user/application_keys`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get one application key owned by current user',
    subtitle: 'Get an application key owned by current user.',
    icon: datadogLogo,
    id: 'getOneApplicationKeyOwnedByCurrentUserApiVCurrentUserApplicationKeysAppKeyId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Key Id',
        id: 'app_key_id',
        help: 'The ID of the application key.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appKeyId) => `/api/v2/current_user/application_keys/${appKeyId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a list of logs',
    subtitle: 'See your latest logs.',
    icon: datadogLogo,
    id: 'getAListOfLogsApiVLogsEvents',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Query]',
        id: 'filter[query]',
        help: 'Search query following logs syntax.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Index]',
        id: 'filter[index]',
        help: 'For customers with multiple indexes, the indexes to search\nDefaults to \'*\' which means all indexes',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[From]',
        id: 'filter[from]',
        help: 'Minimum timestamp for requested logs.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[To]',
        id: 'filter[to]',
        help: 'Maximum timestamp for requested logs.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Order of logs in results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Cursor]',
        id: 'page[cursor]',
        help: 'List following results with a cursor provided in the previous query.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Limit]',
        id: 'page[limit]',
        help: 'Maximum number of logs in the response.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/logs/events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search logs',
    subtitle: 'Returns logs that match a log search query.',
    icon: datadogLogo,
    id: 'searchLogsApiVLogsEventsSearch',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.From',
        id: 'from',
        help: 'Supports date math and regular timestamps (milliseconds).',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Filter.Indexes',
        id: 'indexes',
        help: 'Example: [\'*\']',
        type: 'multiSelect',
        value: '[*]',
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'array'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.Query',
        id: 'query',
        help: 'Example: *',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.To',
        id: 'to',
        help: 'Supports date math and regular timestamps (milliseconds).',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Options.Time Offset',
        id: 'timeOffset',
        help: 'Type: <long>',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'options'
        ]
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Options.Timezone',
        id: 'timezone',
        help: 'Example: UTC',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'options'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Cursor',
        id: 'cursor',
        help: 'Type: <string>',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Limit',
        id: 'limit',
        help: 'Example: 10',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'requestBody',
        keyPath: [],
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/logs/events/search`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get archive order',
    subtitle: 'Get the current order of your archives.',
    icon: datadogLogo,
    id: 'getArchiveOrderApiVLogsConfigArchiveOrder',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/logs/config/archive-order`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all archives',
    subtitle: 'Get the list of configured logs archives with their definitions.',
    icon: datadogLogo,
    id: 'getAllArchivesApiVLogsConfigArchives',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/logs/config/archives`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an archive',
    subtitle: 'Get a specific archive from your organization.',
    icon: datadogLogo,
    id: 'getAnArchiveApiVLogsConfigArchivesArchiveId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Archive Id',
        id: 'archive_id',
        help: 'The ID of the archive.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (archiveId) => `/api/v2/logs/config/archives/${archiveId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List read roles for an archive',
    subtitle: 'Returns all read roles a given archive is restricted to.',
    icon: datadogLogo,
    id: 'listReadRolesForAnArchiveApiVLogsConfigArchivesArchiveIdReaders',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Archive Id',
        id: 'archive_id',
        help: 'The ID of the archive.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (archiveId) => `/api/v2/logs/config/archives/${archiveId}/readers`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all log-based metrics',
    subtitle: 'Get the list of configured log-based metrics with their definitions.',
    icon: datadogLogo,
    id: 'getAllLogBasedMetricsApiVLogsConfigMetrics',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/logs/config/metrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a log-based metric',
    subtitle: 'Get a specific log-based metric from your organization.',
    icon: datadogLogo,
    id: 'getALogBasedMetricApiVLogsConfigMetricsMetricId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Metric Id',
        id: 'metric_id',
        help: 'The name of the log-based metric.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (metricId) => `/api/v2/logs/config/metrics/${metricId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get indexes order',
    subtitle: 'Get the current order of your log indexes.',
    icon: datadogLogo,
    id: 'getIndexesOrderApiVLogsConfigIndexOrder',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/logs/config/index-order`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all indexes',
    subtitle: 'The Index object describes the configuration of a log index.\nThis endpoint returns an array of the `LogIndex` objects of your organization.',
    icon: datadogLogo,
    id: 'getAllIndexesApiVLogsConfigIndexes',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/logs/config/indexes`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an index',
    subtitle: 'Get one log index from your organization.',
    icon: datadogLogo,
    id: 'getAnIndexApiVLogsConfigIndexesName',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'Name of the log index.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (name) => `/api/v1/logs/config/indexes/${name}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get pipeline order',
    subtitle: 'Get the current order of your pipelines.',
    icon: datadogLogo,
    id: 'getPipelineOrderApiVLogsConfigPipelineOrder',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/logs/config/pipeline-order`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all pipelines',
    subtitle: 'Get all pipelines from your organization.',
    icon: datadogLogo,
    id: 'getAllPipelinesApiVLogsConfigPipelines',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/logs/config/pipelines`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a pipeline',
    subtitle: 'Get a specific pipeline from your organization.',
    icon: datadogLogo,
    id: 'getAPipelineApiVLogsConfigPipelinesPipelineId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Id',
        id: 'pipeline_id',
        help: 'ID of the pipeline to get.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (pipelineId) => `/api/v1/logs/config/pipelines/${pipelineId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List restriction queries',
    subtitle: 'Returns all restriction queries, including their names and IDs.',
    icon: datadogLogo,
    id: 'listRestrictionQueriesApiVLogsConfigRestrictionQueries',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/logs/config/restriction_queries`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get restriction query for a given role',
    subtitle: 'Get restriction query for a given role.',
    icon: datadogLogo,
    id: 'getRestrictionQueryForAGivenRoleApiVLogsConfigRestrictionQueriesRoleRoleId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Role Id',
        id: 'role_id',
        help: 'The ID of the role.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (roleId) => `/api/v2/logs/config/restriction_queries/role/${roleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all restriction queries for a given user',
    subtitle: 'Get all restriction queries for a given user.',
    icon: datadogLogo,
    id: 'getAllRestrictionQueriesForAGivenUserApiVLogsConfigRestrictionQueriesUserUserId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/logs/config/restriction_queries/user/${userId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a restriction query',
    subtitle: 'Get a restriction query in the organization specified by the restriction query\'s `restriction_query_id`.',
    icon: datadogLogo,
    id: 'getARestrictionQueryApiVLogsConfigRestrictionQueriesRestrictionQueryId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Restriction Query Id',
        id: 'restriction_query_id',
        help: 'The ID of the restriction query.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (restrictionQueryId) => `/api/v2/logs/config/restriction_queries/${restrictionQueryId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List roles for a restriction query',
    subtitle: 'Returns all roles that have a given restriction query.',
    icon: datadogLogo,
    id: 'listRolesForARestrictionQueryApiVLogsConfigRestrictionQueriesRestrictionQueryIdRoles',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Restriction Query Id',
        id: 'restriction_query_id',
        help: 'The ID of the restriction query.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (restrictionQueryId) => `/api/v2/logs/config/restriction_queries/${restrictionQueryId}/roles`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get active metrics list',
    subtitle: 'Get the list of actively reporting metrics from a given time until now.',
    icon: datadogLogo,
    id: 'getActiveMetricsListApiVMetrics',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'From',
        id: 'from',
        help: 'Seconds since the Unix epoch.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Host',
        id: 'host',
        help: 'Hostname for filtering the list of metrics returned.\nIf set, metrics retrieved are those with the corresponding hostname tag.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag Filter',
        id: 'tag_filter',
        help: 'Filter metrics that have been submitted with the given tags. Supports boolean and wildcard expressions.\nCannot be combined with other filters.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/metrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get metric metadata',
    subtitle: 'Get metadata about a specific metric.',
    icon: datadogLogo,
    id: 'getMetricMetadataApiVMetricsMetricName',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Metric Name',
        id: 'metric_name',
        help: 'Name of the metric for which to get metadata.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (metricName) => `/api/v1/metrics/${metricName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Query timeseries points',
    subtitle: 'Query timeseries points.',
    icon: datadogLogo,
    id: 'queryTimeseriesPointsApiVQuery',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'From',
        id: 'from',
        help: 'Start of the queried time period, seconds since the Unix epoch.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'To',
        id: 'to',
        help: 'End of the queried time period, seconds since the Unix epoch.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Query string.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/query`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search metrics',
    subtitle: 'Search for metrics from the last 24 hours in Datadog.',
    icon: datadogLogo,
    id: 'searchMetricsApiVSearch',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'Query string to search metrics upon. Can optionally be prefixed with `metrics:`.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/search`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List tag configurations',
    subtitle: 'Returns all configured count/gauge/rate/distribution metric names\n(with additional filters if specified).',
    icon: datadogLogo,
    id: 'listTagConfigurationsApiVMetrics',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Configured]',
        id: 'filter[configured]',
        help: 'Filter metrics that have configured tags.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Tags Configured]',
        id: 'filter[tags_configured]',
        help: 'Filter tag configurations by configured tags.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Metric Type]',
        id: 'filter[metric_type]',
        help: 'Filter tag configurations by metric type.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'gauge',
            text: 'Gauge',
            value: 'gauge',
          },
          {
            id: 'count',
            text: 'Count',
            value: 'count',
          },
          {
            id: 'rate',
            text: 'Rate',
            value: 'rate',
          },
          {
            id: 'distribution',
            text: 'Distribution',
            value: 'distribution',
          },
        ],
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Include Percentiles]',
        id: 'filter[include_percentiles]',
        help: 'Filter distributions with additional percentile\naggregations enabled or disabled.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Tags]',
        id: 'filter[tags]',
        help: 'Filter metrics that have been submitted with the given tags. Supports boolean and wildcard expressions.\nCannot be combined with other filters.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Window[Seconds]',
        id: 'window[seconds]',
        help: 'The number of seconds of look back (from now) to apply to a filter[tag] query. Maximum value is 172,800 (2 days).',
        type: 'text',
        value: 3600,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/metrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List tags by metric name',
    subtitle: 'View indexed tag key-value pairs for a given metric name.',
    icon: datadogLogo,
    id: 'listTagsByMetricNameApiVMetricsMetricNameAllTags',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Metric Name',
        id: 'metric_name',
        help: 'The name of the metric.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (metricName) => `/api/v2/metrics/${metricName}/all-tags`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List tag configuration by name',
    subtitle: 'Returns the tag configuration for the given metric name.',
    icon: datadogLogo,
    id: 'listTagConfigurationByNameApiVMetricsMetricNameTags',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Metric Name',
        id: 'metric_name',
        help: 'The name of the metric.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (metricName) => `/api/v2/metrics/${metricName}/tags`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List distinct metric volumes by metric name',
    subtitle: 'View distinct metrics volumes for the given metric name.\n\nCustom distribution metrics will return both ingested and indexed custom metric volumes.\nFor Metrics without Limits&trade; beta customers, all metrics will return both ingested/indexed volumes.\nCustom metrics generated in-app from other products will return `null` for ingested volumes.',
    icon: datadogLogo,
    id: 'listDistinctMetricVolumesByMetricNameApiVMetricsMetricNameVolumes',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Metric Name',
        id: 'metric_name',
        help: 'The name of the metric.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (metricName) => `/api/v2/metrics/${metricName}/volumes`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all monitor details',
    subtitle: 'Get details about the specified monitor from your organization.',
    icon: datadogLogo,
    id: 'getAllMonitorDetailsApiVMonitor',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Group States',
        id: 'group_states',
        help: 'When specified, shows additional information about the group states.',
        type: 'multiSelect',
        value: null,
        in: 'query',
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'alert',
            text: 'Alert',
            value: 'alert'
          },
          {
            id: 'warn',
            text: 'Warn',
            value: 'warn'
          },
          {
            id: 'nodata',
            text: 'No Data',
            value: 'no data'
          },
        ],
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Name',
        id: 'name',
        help: 'A string to filter monitors by name.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tags',
        id: 'tags',
        help: 'A comma separated list indicating what tags, if any, should be used to filter the list of monitors by scope.\nFor example, `host:host0`.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Monitor Tags',
        id: 'monitor_tags',
        help: 'A comma separated list indicating what service and/or custom tags, if any, should be used to filter the list of monitors.\nTags created in the Datadog UI automatically have the service key prepended. For example, `service:my-app`.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'With Downtimes',
        id: 'with_downtimes',
        help: 'If this argument is set to true, then the returned data includes all current active downtimes for each monitor.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Offset',
        id: 'id_offset',
        help: 'Use this parameter for paginating through large sets of monitors. Start with a value of zero, make a request, set the value to the last ID of result set, and then repeat until the response is empty.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'The page to start paginating from. If this argument is not specified, the request returns all monitors without pagination.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        help: 'The number of monitors to return per page. If the page argument is not specified, the default behavior returns all monitors without a `page_size` limit. However, if page is specified and `page_size` is not, the argument defaults to 100.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/monitor`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Check if a monitor can be deleted',
    subtitle: 'Check if the given monitors can be deleted.',
    icon: datadogLogo,
    id: 'checkIfAMonitorCanBeDeletedApiVMonitorCanDelete',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Monitor Ids',
        id: 'monitor_ids',
        help: 'The IDs of the monitor to check, comma-separated.',
        type: 'text',
        value: null,
        in: 'query',
        constraints: {
          format: 'array'
        }
      }
    ],
    queryFunction: () => `/api/v1/monitor/can_delete`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Monitors group search',
    subtitle: 'Search and filter your monitor groups details.',
    icon: datadogLogo,
    id: 'monitorsGroupSearchApiVMonitorGroupsSearch',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'After entering a search query in your [Manage Monitor page] use the query parameter value in the URL of the page as value for this parameter. The query can contain any number of space-separated monitor attributes, eg `query=\'type:metric status:alert\'`.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Page to start paginating from.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of monitors to return per page.',
        type: 'number',
        value: 1000,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'name,asc',
            text: 'Name',
            value: 'name,asc'
          },
          {
            id: 'name,desc',
            text: 'Name (Descending)',
            value: 'name,desc'
          },
          {
            id: 'status,asc',
            text: 'Status',
            value: 'status,asc'
          },
          {
            id: 'status,desc',
            text: 'Status (Descending)',
            value: 'status,desc'
          },
          {
            id: 'tags,asc',
            text: 'Tags',
            value: 'tags,asc'
          },
          {
            id: 'tags,desc',
            text: 'Tags (Descending)',
            value: 'tags,desc'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v1/monitor/groups/search`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Monitors search',
    subtitle: 'Search and filter your monitors details.',
    icon: datadogLogo,
    id: 'monitorsSearchApiVMonitorSearch',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'After entering a search query in your [Manage Monitor page], use the query parameter value in the URL of the page as value for this parameter. The query can contain any number of space-separated monitor attributes, eg `query=\'type:metric status:alert\'`.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Page to start paginating from.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of monitors to return per page.',
        type: 'number',
        value: 1000,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'name,asc',
            text: 'Name',
            value: 'name,asc'
          },
          {
            id: 'name,desc',
            text: 'Name (Descending)',
            value: 'name,desc'
          },
          {
            id: 'status,asc',
            text: 'Status',
            value: 'status,asc'
          },
          {
            id: 'status,desc',
            text: 'Status (Descending)',
            value: 'status,desc'
          },
          {
            id: 'tags,asc',
            text: 'Tags',
            value: 'tags,asc'
          },
          {
            id: 'tags,desc',
            text: 'Tags (Descending)',
            value: 'tags,desc'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v1/monitor/search`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a monitor\'s details',
    subtitle: 'Get details about the specified monitor from your organization.',
    icon: datadogLogo,
    id: 'getAMonitorSDetailsApiVMonitorMonitorId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Monitor Id',
        id: 'monitor_id',
        help: 'The ID of the monitor',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Group States',
        id: 'group_states',
        help: 'When specified, shows additional information about the group states. Choose one or more from `all`, `alert`, `warn`, and `no data`.',
        type: 'multiSelect',
        value: null,
        in: 'query',
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'alert',
            text: 'Alert',
            value: 'alert'
          },
          {
            id: 'warn',
            text: 'Warn',
            value: 'warn'
          },
          {
            id: 'nodata',
            text: 'No Data',
            value: 'no data'
          },
        ],
      },
    ],
    queryFunction: (monitorId) => `/api/v1/monitor/${monitorId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all notebooks',
    subtitle: 'Get all notebooks. This can also be used to search for notebooks with a particular `query` in the notebook\n`name` or author `handle`.',
    icon: datadogLogo,
    id: 'getAllNotebooksApiVNotebooks',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Author Handle',
        id: 'author_handle',
        help: 'Return notebooks created by the given `author_handle`.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Exclude Author Handle',
        id: 'exclude_author_handle',
        help: 'Return notebooks not created by the given `author_handle`.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        help: 'The index of the first notebook you want returned.',
        type: 'number',
        value: null,
        in: 'query',
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Count',
        id: 'count',
        help: 'The number of notebooks to be returned.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Field',
        id: 'sort_field',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'modified',
            text: 'Modified',
            value: 'modified'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Direction',
        id: 'sort_dir',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'asc',
            text: 'Ascending',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Descending',
            value: 'desc'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Return only notebooks with `query` string in notebook name or author handle.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Cells',
        id: 'include_cells',
        help: 'Value of `false` excludes the `cells` and global `time` for each notebook.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Is Template',
        id: 'is_template',
        help: 'True value returns only template notebooks. Default is false (returns only non-template notebooks).',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'If type is provided, returns only notebooks with that metadata type.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/notebooks`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a notebook',
    subtitle: 'Get a notebook using the specified notebook ID.',
    icon: datadogLogo,
    id: 'getANotebookApiVNotebooksNotebookId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Notebook Id',
        id: 'notebook_id',
        help: 'Unique ID, assigned when you create the notebook.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (notebookId) => `/api/v1/notebooks/${notebookId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List your managed organizations',
    subtitle: 'List your managed organizations.',
    icon: datadogLogo,
    id: 'listYourManagedOrganizationsApiVOrg',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/org`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get organization information',
    subtitle: 'Get organization information.',
    icon: datadogLogo,
    id: 'getOrganizationInformationApiVOrgPublicId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The `public_id` of the organization you are operating within.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (publicId) => `/api/v1/org/${publicId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a single service object',
    subtitle: 'Get service name in the Datadog-PagerDuty integration.',
    icon: datadogLogo,
    id: 'getASingleServiceObjectApiVIntegrationPagerdutyConfigurationServicesServiceName',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Service Name',
        id: 'service_name',
        help: 'The service name.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (serviceName) => `/api/v1/integration/pagerduty/configuration/services/${serviceName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all processes',
    subtitle: 'Get all processes for your organization.',
    icon: datadogLogo,
    id: 'getAllProcessesApiVProcesses',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'String to search processes by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tags',
        id: 'tags',
        help: 'Comma-separated list of tags to filter processes by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'From',
        id: 'from',
        help: 'If not provided, the start of the query window will be 15 minutes before the `to` timestamp. If neither\n`from` nor `to` are provided, the query window will be `[now - 15m, now]`.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'To',
        id: 'to',
        help: 'If not provided, the end of the query window will be 15 minutes after the `from` timestamp. If neither\n`from` nor `to` are provided, the query window will be `[now - 15m, now]`.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Limit]',
        id: 'page[limit]',
        help: 'Maximum number of results returned.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Cursor]',
        id: 'page[cursor]',
        help: 'String to query the next page of results.\nThis key is provided with each valid response from the API in `meta.page.after`.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/processes`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List permissions',
    subtitle: 'Returns a list of all permissions, including name, description, and ID.',
    icon: datadogLogo,
    id: 'listPermissionsApiVPermissions',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/permissions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List roles',
    subtitle: 'Returns all roles, including their names and their unique identifiers.',
    icon: datadogLogo,
    id: 'listRolesApiVRoles',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'nameDescending',
            text: 'Name (Descending)',
            value: '-name'
          },
          {
            id: 'modifiedAt',
            text: 'Modified At',
            value: 'modified_at'
          },
          {
            id: 'modifiedAtDescending',
            text: 'Modified At (Descending)',
            value: '-modified_at'
          },
          {
            id: 'userCount',
            text: 'User Count',
            value: 'user_count'
          },
          {
            id: 'userCountDescending',
            text: 'User Count (Descending)',
            value: '-user_count'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter all roles by the given string.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/roles`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a role',
    subtitle: 'Get a role in the organization specified by the role\u2019s `role_id`.',
    icon: datadogLogo,
    id: 'getARoleApiVRolesRoleId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Role Id',
        id: 'role_id',
        help: 'The unique identifier of the role.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (roleId) => `/api/v2/roles/${roleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List permissions for a role',
    subtitle: 'Returns a list of all permissions for a single role.',
    icon: datadogLogo,
    id: 'listPermissionsForARoleApiVRolesRoleIdPermissions',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Role Id',
        id: 'role_id',
        help: 'The unique identifier of the role.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (roleId) => `/api/v2/roles/${roleId}/permissions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all users of a role',
    subtitle: 'Gets all users of a role.',
    icon: datadogLogo,
    id: 'getAllUsersOfARoleApiVRolesRoleIdUsers',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'nameDescending',
            text: 'Name (Descending)',
            value: '-name'
          },
          {
            id: 'email',
            text: 'Email',
            value: 'email'
          },
          {
            id: 'emailDescending',
            text: 'Email (Descending)',
            value: '-email'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'statusDescending',
            text: 'Status (Descending)',
            value: '-status'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter all users by the given string. Defaults to no filtering.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Role Id',
        id: 'role_id',
        help: 'The unique identifier of the role.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (roleId) => `/api/v2/roles/${roleId}/users`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a list of RUM events',
    subtitle: 'Returns events that match a RUM search query. Use this endpoint to see your latest RUM events.',
    icon: datadogLogo,
    id: 'getAListOfRumEventsApiVRumEvents',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Query]',
        id: 'filter[query]',
        help: 'Search query following RUM syntax.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[From]',
        id: 'filter[from]',
        help: 'Minimum timestamp for requested events.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[To]',
        id: 'filter[to]',
        help: 'Maximum timestamp for requested events.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Order of events in results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Cursor]',
        id: 'page[cursor]',
        help: 'List following results with a cursor provided in the previous query.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Limit]',
        id: 'page[limit]',
        help: 'Maximum number of events in the response.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/rum/events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search RUM events',
    subtitle: 'List endpoint returns RUM events that match a RUM search query. Use this endpoint to build complex RUM events filtering and search.',
    icon: datadogLogo,
    id: 'searchRumEventsApiVRumEventsSearch',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.From',
        id: 'from',
        help: 'Example: now-15m',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime',
        },
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.Query',
        id: 'query',
        help: 'Example: *',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.To',
        id: 'to',
        help: 'Example: now',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime',
        },
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Options.Time Offset',
        id: 'time_offset',
        help: 'Type: <long>',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'options'
        ]
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Options.Timezone',
        id: 'timezone',
        help: 'Example: UTC',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'options'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Cursor',
        id: 'cursor',
        help: 'Type: <string>',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Limit',
        id: 'limit',
        help: 'Example: 10',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'requestBody',
        keyPath: [],
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/rum/events/search`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get all security filters',
    subtitle: 'Get the list of configured security filters with their definitions.',
    icon: datadogLogo,
    id: 'getAllSecurityFiltersApiVSecurityMonitoringConfigurationSecurityFilters',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/security_monitoring/configuration/security_filters`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a security filter',
    subtitle: 'Get the details of a specific security filter.\n\nSee the [security filter guide](https://docs.datadoghq.com/security_platform/guide/how-to-setup-security-filters-using-security-monitoring-api/)\nfor more examples.',
    icon: datadogLogo,
    id: 'getASecurityFilterApiVSecurityMonitoringConfigurationSecurityFiltersSecurityFilterId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Security Filter Id',
        id: 'security_filter_id',
        help: 'The ID of the security filter.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (securityFilterId) => `/api/v2/security_monitoring/configuration/security_filters/${securityFilterId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List rules',
    subtitle: 'List rules.',
    icon: datadogLogo,
    id: 'listRulesApiVSecurityMonitoringRules',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/security_monitoring/rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a rule\'s details',
    subtitle: 'Get a rule\'s details.',
    icon: datadogLogo,
    id: 'getARuleSDetailsApiVSecurityMonitoringRulesRuleId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Rule Id',
        id: 'rule_id',
        help: 'The ID of the rule.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (ruleId) => `/api/v2/security_monitoring/rules/${ruleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a quick list of security signals',
    subtitle: 'The list endpoint returns security signals that match a search query.\nBoth this endpoint and the POST endpoint can be used interchangeably when listing\nsecurity signals.',
    icon: datadogLogo,
    id: 'getAQuickListOfSecuritySignalsApiVSecurityMonitoringSignals',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Query]',
        id: 'filter[query]',
        help: 'The search query for security signals.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[From]',
        id: 'filter[from]',
        help: 'The minimum timestamp for requested security signals.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[To]',
        id: 'filter[to]',
        help: 'The maximum timestamp for requested security signals.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The order of the security signals in results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Cursor]',
        id: 'page[cursor]',
        help: 'A list of results using the cursor provided in the previous query.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Limit]',
        id: 'page[limit]',
        help: 'The maximum number of security signals in the response.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/security_monitoring/signals`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a list of security signals',
    subtitle: 'Returns security signals that match a search query.\nBoth this endpoint and the GET endpoint can be used interchangeably for listing\nsecurity signals.',
    icon: datadogLogo,
    id: 'getAListOfSecuritySignalsApiVSecurityMonitoringSignalsSearch',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.From',
        id: 'from',
        help: '',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.Query',
        id: 'query',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter.To',
        id: 'to',
        help: '',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filter'
        ],
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Cursor',
        id: 'cursor',
        help: 'Type: <string>',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Page.Limit',
        id: 'limit',
        help: 'Example: 10',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'page'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'requestBody',
        keyPath: [],
        options: [
          {
            id: 'timestamp',
            text: 'Timestamp',
            value: 'timestamp'
          },
          {
            id: 'timestampDescending',
            text: 'Timestamp (Descending)',
            value: '-timestamp'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/security_monitoring/signals/search`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List application keys for this service account',
    subtitle: 'List all application keys available for this service account.',
    icon: datadogLogo,
    id: 'listApplicationKeysForThisServiceAccountApiVServiceAccountsServiceAccountIdApplicationKeys',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Service Account Id',
        id: 'service_account_id',
        help: 'The ID of the service account.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Application key attribute used to sort results.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: 'createdAtDescending',
            text: 'Created At (Descending)',
            value: '-created_at'
          },
          {
            id: 'last4',
            text: 'Last 4',
            value: 'last4'
          },
          {
            id: 'lastDescending',
            text: 'Last 4 (Descending)',
            value: '-last4'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'nameDescending',
            text: 'Name (Descending)',
            value: '-name'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter application keys by the specified string.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][Start]',
        id: 'filter[created_at][start]',
        help: 'Only include application keys created on or after the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Created At][End]',
        id: 'filter[created_at][end]',
        help: 'Only include application keys created on or before the specified date.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
    ],
    queryFunction: (serviceAccountId) => `/api/v2/service_accounts/${serviceAccountId}/application_keys`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get one application key for this service account',
    subtitle: 'Get an application key owned by this service account.',
    icon: datadogLogo,
    id: 'getOneApplicationKeyForThisServiceAccountApiVServiceAccountsServiceAccountIdApplicationKeysAppKeyId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Service Account Id',
        id: 'service_account_id',
        help: 'The ID of the service account.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Key Id',
        id: 'app_key_id',
        help: 'The ID of the application key.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (serviceAccountId,appKeyId) => `/api/v2/service_accounts/${serviceAccountId}/application_keys/${appKeyId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all APM service dependencies',
    subtitle: 'Get a list of services from APM and their dependencies. The services retrieved are filtered by environment and a\nprimary tag, if one is defined.',
    icon: datadogLogo,
    id: 'getAllApmServiceDependenciesApiVServiceDependencies',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Env',
        id: 'env',
        help: 'Specify what APM environment to query service dependencies by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Primary Tag',
        id: 'primary_tag',
        help: 'Specify what primary tag to query service dependencies by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        help: 'Defaults to 1 hour before end parameter.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End',
        id: 'end',
        help: 'Defaults to current time.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      }
    ],
    queryFunction: () => `/api/v1/service_dependencies`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get one APM service\'s dependencies',
    subtitle: 'Get a specific service\'s immediate upstream and downstream services.\nThe services retrieved are filtered by environment and a primary tag, if one is defined.',
    icon: datadogLogo,
    id: 'getOneApmServiceSDependenciesApiVServiceDependenciesService',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Service',
        id: 'service',
        help: 'The name of the service go get dependencies for.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Env',
        id: 'env',
        help: 'Specify what APM environment to query service dependencies by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Primary Tag',
        id: 'primary_tag',
        help: 'Specify what primary tag to query service dependencies by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        help: 'Defaults to 1 hour before the end parameter.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End',
        id: 'end',
        help: 'Defaults to current time',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
    ],
    queryFunction: (service) => `/api/v1/service_dependencies/${service}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all SLO corrections',
    subtitle: 'Get all Service Level Objective corrections.',
    icon: datadogLogo,
    id: 'getAllSloCorrectionsApiVSloCorrection',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/slo/correction`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an SLO correction for an SLO',
    subtitle: 'Get an SLO correction.',
    icon: datadogLogo,
    id: 'getAnSloCorrectionForAnSloApiVSloCorrectionSloCorrectionId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Slo Correction Id',
        id: 'slo_correction_id',
        help: 'The ID of the SLO correction object.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (sloCorrectionId) => `/api/v1/slo/correction/${sloCorrectionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all SLOs',
    subtitle: 'Get a list of service level objective objects for your organization.',
    icon: datadogLogo,
    id: 'getAllSlosApiVSlo',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        help: 'A comma separated list of the IDs of the service level objectives objects.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'The query string to filter results based on SLO names.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tags Query',
        id: 'tags_query',
        help: 'The query string to filter results based on a single SLO tag.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Metrics Query',
        id: 'metrics_query',
        help: 'The query string to filter results based on SLO numerator and denominator.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The number of SLOs to return in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Offset',
        id: 'offset',
        help: 'The specific offset to use as the beginning of the returned response.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/slo`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Check if SLOs can be safely deleted',
    subtitle: 'Check if an SLO can be safely deleted. For example,\nassure an SLO can be deleted without disrupting a dashboard.',
    icon: datadogLogo,
    id: 'checkIfSlosCanBeSafelyDeletedApiVSloCanDelete',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        help: 'A comma separated list of the IDs of the service level objectives objects.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/slo/can_delete`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an SLO\'s details',
    subtitle: 'Get a service level objective object.',
    icon: datadogLogo,
    id: 'getAnSloSDetailsApiVSloSloId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Slo Id',
        id: 'slo_id',
        help: 'The ID of the service level objective object.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'With Configured Alert Ids',
        id: 'with_configured_alert_ids',
        help: 'Get the IDs of SLO monitors that reference this SLO.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
    ],
    queryFunction: (sloId) => `/api/v1/slo/${sloId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Corrections For an SLO',
    subtitle: 'Get corrections applied to an SLO',
    icon: datadogLogo,
    id: 'getCorrectionsForAnSloApiVSloSloIdCorrections',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Slo Id',
        id: 'slo_id',
        help: 'The ID of the service level objective object.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (sloId) => `/api/v1/slo/${sloId}/corrections`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an SLO\'s history',
    subtitle: 'Get a specific SLO\u2019s history, regardless of its SLO type. The detailed history data is structured according to the source data type. For example, metric data is included for event SLOs that use the metric source, and monitor SLO types include the monitor transition history. There are different response formats for event based and time based SLOs.',
    icon: datadogLogo,
    id: 'getAnSloSHistoryApiVSloSloIdHistory',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Slo Id',
        id: 'slo_id',
        help: 'The ID of the service level objective object.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'From Ts',
        id: 'from_ts',
        help: 'The `from` timestamp for the query window in epoch seconds.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Ts',
        id: 'to_ts',
        help: 'The `to` timestamp for the query window in epoch seconds.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Target',
        id: 'target',
        help: 'The SLO target. If specified, the response will include the remaining error budget and a timeframe value of `custom`.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Apply Correction',
        id: 'apply_correction',
        help: 'Defaults to true. If any SLO corrections are applied and this parameter is set to `false`,\nthen the corrections will not be applied and the SLI values will not be affected.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
    ],
    queryFunction: (sloId) => `/api/v1/slo/${sloId}/history`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get info about a Slack integration',
    subtitle: 'Get all information about your Datadog-Slack integration.',
    icon: datadogLogo,
    id: 'getInfoAboutASlackIntegrationApiVIntegrationSlack',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/integration/slack`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all channels in a Slack integration',
    subtitle: 'Get a list of all channels configured for your Datadog-Slack integration.',
    icon: datadogLogo,
    id: 'getAllChannelsInASlackIntegrationApiVIntegrationSlackConfigurationAccountsAccountNameChannels',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Account Name',
        id: 'account_name',
        help: 'Your Slack account name.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (accountName) => `/api/v1/integration/slack/configuration/accounts/${accountName}/channels`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a Slack integration channel',
    subtitle: 'Get a channel configured for your Datadog-Slack integration.',
    icon: datadogLogo,
    id: 'getASlackIntegrationChannelApiVIntegrationSlackConfigurationAccountsAccountNameChannelsChannelName',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Account Name',
        id: 'account_name',
        help: 'Your Slack account name.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Channel Name',
        id: 'channel_name',
        help: 'The name of the Slack channel being operated on.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (accountName,channelName) => `/api/v1/integration/slack/configuration/accounts/${accountName}/channels/${channelName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get details of batch',
    subtitle: 'Get a batch\'s updated details.',
    icon: datadogLogo,
    id: 'getDetailsOfBatchApiVSyntheticsCiBatchBatchId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Id',
        id: 'batch_id',
        help: 'The ID of the batch.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (batchId) => `/api/v1/synthetics/ci/batch/${batchId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all locations (public and private)',
    subtitle: 'Get the list of public and private locations available for Synthetic\ntests.',
    icon: datadogLogo,
    id: 'getAllLocationsPublicAndPrivateApiVSyntheticsLocations',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/synthetics/locations`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a private location',
    subtitle: 'Get a Synthetics private location.',
    icon: datadogLogo,
    id: 'getAPrivateLocationApiVSyntheticsPrivateLocationsLocationId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Location Id',
        id: 'location_id',
        help: 'The ID of the private location.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (locationId) => `/api/v1/synthetics/private-locations/${locationId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the list of all tests',
    subtitle: 'Get the list of all Synthetic tests.',
    icon: datadogLogo,
    id: 'getTheListOfAllTestsApiVSyntheticsTests',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/synthetics/tests`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an API test',
    subtitle: 'Get the detailed configuration associated with\na Synthetic API test.',
    icon: datadogLogo,
    id: 'getAnApiTestApiVSyntheticsTestsApiPublicId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The public ID of the test to get details from.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (publicId) => `/api/v1/synthetics/tests/api/${publicId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a browser test',
    subtitle: 'Get the detailed configuration (including steps) associated with\na Synthetic browser test.',
    icon: datadogLogo,
    id: 'getABrowserTestApiVSyntheticsTestsBrowserPublicId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The public ID of the test to get details from.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (publicId) => `/api/v1/synthetics/tests/browser/${publicId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a browser test\'s latest results summaries',
    subtitle: 'Get the last 50 test results summaries for a given Synthetics Browser test.',
    icon: datadogLogo,
    id: 'getABrowserTestSLatestResultsSummariesApiVSyntheticsTestsBrowserPublicIdResults',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The public ID of the browser test for which to search results\nfor.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'From Ts',
        id: 'from_ts',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'To Ts',
        id: 'to_ts',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Probe Dc',
        id: 'probe_dc',
        help: 'Locations for which to query results.',
        type: 'text',
        value: null,
        in: 'query',
        constraints: {
          format: 'array'
        },
      },
    ],
    queryFunction: (publicId) => `/api/v1/synthetics/tests/browser/${publicId}/results`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a browser test result',
    subtitle: 'Get a specific full result from a given (browser) Synthetic test.',
    icon: datadogLogo,
    id: 'getABrowserTestResultApiVSyntheticsTestsBrowserPublicIdResultsResultId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The public ID of the browser test to which the target result\nbelongs.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Result Id',
        id: 'result_id',
        help: 'The ID of the result to get.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (publicId,resultId) => `/api/v1/synthetics/tests/browser/${publicId}/results/${resultId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a test configuration',
    subtitle: 'Get the detailed configuration associated with a Synthetics test.',
    icon: datadogLogo,
    id: 'getATestConfigurationApiVSyntheticsTestsPublicId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The public ID of the test to get details from.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (publicId) => `/api/v1/synthetics/tests/${publicId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an API test\'s latest results summaries',
    subtitle: 'Get the last 50 test results summaries for a given Synthetics API test.',
    icon: datadogLogo,
    id: 'getAnApiTestSLatestResultsSummariesApiVSyntheticsTestsPublicIdResults',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The public ID of the test for which to search results for.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'From Ts',
        id: 'from_ts',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'To Ts',
        id: 'to_ts',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'unixTime'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Probe Dc',
        id: 'probe_dc',
        help: 'Locations for which to query results.',
        type: 'text',
        value: null,
        in: 'query',
        constraints: {
          format: 'array',
        },
      },
    ],
    queryFunction: (publicId) => `/api/v1/synthetics/tests/${publicId}/results`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an API test result',
    subtitle: 'Get a specific full result from a given (API) Synthetic test.',
    icon: datadogLogo,
    id: 'getAnApiTestResultApiVSyntheticsTestsPublicIdResultsResultId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Id',
        id: 'public_id',
        help: 'The public ID of the API test to which the target result belongs.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Result Id',
        id: 'result_id',
        help: 'The ID of the result to get.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (publicId,resultId) => `/api/v1/synthetics/tests/${publicId}/results/${resultId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all global variables',
    subtitle: 'Get the list of all Synthetics global variables.',
    icon: datadogLogo,
    id: 'getAllGlobalVariablesApiVSyntheticsVariables',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v1/synthetics/variables`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a global variable',
    subtitle: 'Get the detailed configuration of a global variable.',
    icon: datadogLogo,
    id: 'getAGlobalVariableApiVSyntheticsVariablesVariableId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Variable Id',
        id: 'variable_id',
        help: 'The ID of the global variable.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (variableId) => `/api/v1/synthetics/variables/${variableId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Tags',
    subtitle: 'Return a mapping of tags to hosts for your whole infrastructure.',
    icon: datadogLogo,
    id: 'getTagsApiVTagsHosts',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Source',
        id: 'source',
        help: 'When specified, filters host list to those tags with the specified source.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/tags/hosts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get host tags',
    subtitle: 'Return the list of tags that apply to a given host.',
    icon: datadogLogo,
    id: 'getHostTagsApiVTagsHostsHostName',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Host Name',
        id: 'host_name',
        help: 'Filters list of tags to those tags with the specified source.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Source',
        id: 'source',
        help: 'Source to filter.',
        type: 'text',
        value: null,
        in: 'query'
      },
    ],
    queryFunction: (hostName) => `/api/v1/tags/hosts/${hostName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for analyzed logs',
    subtitle: 'Get hourly usage for analyzed logs (Security Monitoring).',
    icon: datadogLogo,
    id: 'getHourlyUsageForAnalyzedLogsApiVUsageAnalyzedLogs',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/analyzed_logs`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for audit logs',
    subtitle: 'Get hourly usage for audit logs.',
    icon: datadogLogo,
    id: 'getHourlyUsageForAuditLogsApiVUsageAuditLogs',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/audit_logs`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Lambda',
    subtitle: 'Get hourly usage for lambda.',
    icon: datadogLogo,
    id: 'getHourlyUsageForLambdaApiVUsageAwsLambda',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/aws_lambda`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get billable usage across your account',
    subtitle: 'Get billable usage across your account.',
    icon: datadogLogo,
    id: 'getBillableUsageAcrossYourAccountApiVUsageBillableSummary',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Month',
        id: 'month',
        help: 'Precise to month, for usage starting this month.',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/billable-summary`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for CI Visibility',
    subtitle: 'Get hourly usage for CI Visibility (Tests, Pipeline, Combo, and Spans).',
    icon: datadogLogo,
    id: 'getHourlyUsageForCiVisibilityApiVUsageCiApp',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/ci-app`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for CSPM',
    subtitle: 'Get hourly usage for Cloud Security Posture Management (CSPM).',
    icon: datadogLogo,
    id: 'getHourlyUsageForCspmApiVUsageCspm',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/cspm`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Cloud Workload Security',
    subtitle: 'Get hourly usage for Cloud Workload Security.',
    icon: datadogLogo,
    id: 'getHourlyUsageForCloudWorkloadSecurityApiVUsageCws',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/cws`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Database Monitoring',
    subtitle: 'Get hourly usage for Database Monitoring',
    icon: datadogLogo,
    id: 'getHourlyUsageForDatabaseMonitoringApiVUsageDbm',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/dbm`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Fargate',
    subtitle: 'Get hourly usage for [Fargate](https://docs.datadoghq.com/integrations/ecs_fargate/).',
    icon: datadogLogo,
    id: 'getHourlyUsageForFargateApiVUsageFargate',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/fargate`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for hosts and containers',
    subtitle: 'Get hourly usage for hosts and containers.',
    icon: datadogLogo,
    id: 'getHourlyUsageForHostsAndContainersApiVUsageHosts',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/hosts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Hourly Usage Attribution',
    subtitle: 'Get Hourly Usage Attribution.\n\nThis API endpoint is paginated. To make sure you receive all records, check if the value of `next_record_id` is\nset in the response. If it is, make another request and pass `next_record_id` as a parameter.\nPseudo code example:\n\n```\nresponse := GetHourlyUsageAttribution(start_month)\ncursor := response.metadata.pagination.next_record_id\nWHILE cursor != null BEGIN\n  sleep(5 seconds)  # Avoid running into rate limit\n  response := GetHourlyUsageAttribution(start_month, next_record_id=cursor)\n  cursor := response.metadata.pagination.next_record_id\nEND\n```',
    icon: datadogLogo,
    id: 'getHourlyUsageAttributionApiVUsageHourlyAttribution',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Usage Type',
        id: 'usage_type',
        help: 'Usage type to retrieve.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Next Record Id',
        id: 'next_record_id',
        help: 'List following results with a next_record_id provided in the previous query.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag Breakdown Keys',
        id: 'tag_breakdown_keys',
        help: 'Comma separated list of tags used to group usage. To see which tags are available, look for the value of `tag_config_source` in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Descendants',
        id: 'include_descendants',
        help: 'Include child org usage in the response. Defaults to `true`. ',
        type: 'boolean',
        value: true,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/usage/hourly-attribution`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for incident management',
    subtitle: 'Get hourly usage for incident management.',
    icon: datadogLogo,
    id: 'getHourlyUsageForIncidentManagementApiVUsageIncidentManagement',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/incident-management`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for indexed spans',
    subtitle: 'Get hourly usage for indexed spans.',
    icon: datadogLogo,
    id: 'getHourlyUsageForIndexedSpansApiVUsageIndexedSpans',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/indexed-spans`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for ingested spans',
    subtitle: 'Get hourly usage for ingested spans.',
    icon: datadogLogo,
    id: 'getHourlyUsageForIngestedSpansApiVUsageIngestedSpans',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/ingested-spans`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for IoT',
    subtitle: 'Get hourly usage for IoT.',
    icon: datadogLogo,
    id: 'getHourlyUsageForIotApiVUsageIot',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/iot`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Logs',
    subtitle: 'Get hourly usage for logs.',
    icon: datadogLogo,
    id: 'getHourlyUsageForLogsApiVUsageLogs',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/logs`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly logs usage by retention',
    subtitle: 'Get hourly usage for indexed logs by retention period.',
    icon: datadogLogo,
    id: 'getHourlyLogsUsageByRetentionApiVUsageLogsByRetention',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/logs-by-retention`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Logs by Index',
    subtitle: 'Get hourly usage for logs by index.',
    icon: datadogLogo,
    id: 'getHourlyUsageForLogsByIndexApiVUsageLogsByIndex',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Index Name',
        id: 'index_name',
        help: 'Comma-separated list of log index names.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/usage/logs_by_index`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Monthly Usage Attribution',
    subtitle: 'Get Monthly Usage Attribution.\n\nThis API endpoint is paginated. To make sure you receive all records, check if the value of `next_record_id` is\nset in the response. If it is, make another request and pass `next_record_id` as a parameter.\nPseudo code example:\n\n```\nresponse := GetMonthlyUsageAttribution(start_month)\ncursor := response.metadata.pagination.next_record_id\nWHILE cursor != null BEGIN\n  sleep(5 seconds)  # Avoid running into rate limit\n  response := GetMonthlyUsageAttribution(start_month, next_record_id=cursor)\n  cursor := response.metadata.pagination.next_record_id\nEND\n```',
    icon: datadogLogo,
    id: 'getMonthlyUsageAttributionApiVUsageMonthlyAttribution',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Fields',
        id: 'fields',
        help: 'Select usage types, or `*` for all.',
        type: 'multiSelect',
        value: null,
        in: 'query',
        options: [
          {
            id: 'star',
            text: '*',
            value: '*',
          },
          {
            id: 'api_usage',
            text: 'API Usage',
            value: 'api_usage',
          },
          {
            id: 'api_percentage',
            text: 'API Percentage',
            value: 'api_percentage',
          },
          {
            id: 'apm_host_usage',
            text: 'APM Host Usage',
            value: 'apm_host_usage',
          },
          {
            id: 'apm_host_percentage',
            text: 'APM Host Percentage',
            value: 'apm_host_percentage',
          },
          {
            id: 'appsec_usage',
            text: 'Appsec Usage',
            value: 'appsec_usage',
          },
          {
            id: 'appsec_percentage',
            text: 'Appsec Percentage',
            value: 'appsec_percentage',
          },
          {
            id: 'browser_usage',
            text: 'Browser Usage',
            value: 'browser_usage',
          },
          {
            id: 'browser_percentage',
            text: 'Browser Percentage',
            value: 'browser_percentage',
          },
          {
            id: 'container_usage',
            text: 'Container Usage',
            value: 'container_usage',
          },
          {
            id: 'container_percentage',
            text: 'Container Percentage',
            value: 'container_percentage',
          },
          {
            id: 'cspm_containers_usage',
            text: 'CSPM Containers Usage',
            value: 'cspm_containers_usage',
          },
          {
            id: 'cspm_containers_percentage',
            text: 'CSPM Containers Percentage',
            value: 'cspm_containers_percentage',
          },
          {
            id: 'cspm_hosts_usage',
            text: 'CSPM Hosts Usage',
            value: 'cspm_hosts_usage',
          },
          {
            id: 'cspm_hosts_percentage',
            text: 'CSPM Hosts Percentage',
            value: 'cspm_hosts_percentage',
          },
          {
            id: 'custom_timeseries_usage',
            text: 'Custom Timeseries Usage',
            value: 'custom_timeseries_usage',
          },
          {
            id: 'custom_timeseries_percentage',
            text: 'Custom Timeseries Percentage',
            value: 'custom_timeseries_percentage',
          },
          {
            id: 'cws_containers_usage',
            text: 'CWS Containers Usage',
            value: 'cws_containers_usage',
          },
          {
            id: 'cws_containers_percentage',
            text: 'CWS Containers Percentage',
            value: 'cws_containers_percentage',
          },
          {
            id: 'cws_hosts_usage',
            text: 'CWS Hosts Usage',
            value: 'cws_hosts_usage',
          },
          {
            id: 'cws_hosts_percentage',
            text: 'CWS Hosts Percentage',
            value: 'cws_hosts_percentage',
          },
          {
            id: 'dbm_hosts_usage',
            text: 'DBM Hosts Usage',
            value: 'dbm_hosts_usage',
          },
          {
            id: 'dbm_hosts_percentage',
            text: 'DBM Hosts Percentage',
            value: 'dbm_hosts_percentage',
          },
          {
            id: 'dbm_queries_usage',
            text: 'DBM Queries Usage',
            value: 'dbm_queries_usage',
          },
          {
            id: 'dbm_queries_percentage',
            text: 'DBM Queries Percentage',
            value: 'dbm_queries_percentage',
          },
          {
            id: 'estimated_indexed_logs_usage',
            text: 'Estimated Indexed Logs Usage',
            value: 'estimated_indexed_logs_usage',
          },
          {
            id: 'estimated_indexed_logs_percentage',
            text: 'Estimated Indexed Logs Percentage',
            value: 'estimated_indexed_logs_percentage',
          },
          {
            id: 'estimated_indexed_spans_usage',
            text: 'Estimated Indexed Spans Usage',
            value: 'estimated_indexed_spans_usage',
          },
          {
            id: 'estimated_indexed_spans_percentage',
            text: 'Estimated Indexed Spans Percentage',
            value: 'estimated_indexed_spans_percentage',
          },
          {
            id: 'estimated_ingested_spans_usage',
            text: 'Estimated Ingested Spans Usage',
            value: 'estimated_ingested_spans_usage',
          },
          {
            id: 'estimated_ingested_spans_percentage',
            text: 'Estimated Ingested Spans Percentage',
            value: 'estimated_ingested_spans_percentage',
          },
          {
            id: 'fargate_usage',
            text: 'Fargate Usage',
            value: 'fargate_usage',
          },
          {
            id: 'fargate_percentage',
            text: 'Fargate Percentage',
            value: 'fargate_percentage',
          },
          {
            id: 'functions_usage',
            text: 'Functions Usage',
            value: 'functions_usage',
          },
          {
            id: 'functions_percentage',
            text: 'Functions Percentage',
            value: 'functions_percentage',
          },
          {
            id: 'indexed_logs_usage',
            text: 'Indexed Logs Usage',
            value: 'indexed_logs_usage',
          },
          {
            id: 'indexed_logs_percentage',
            text: 'Indexed Logs Percentage',
            value: 'indexed_logs_percentage',
          },
          {
            id: 'infra_host_usage',
            text: 'Infra Host Usage',
            value: 'infra_host_usage',
          },
          {
            id: 'infra_host_percentage',
            text: 'Infra Host Percentage',
            value: 'infra_host_percentage',
          },
          {
            id: 'invocations_usage',
            text: 'Invocations Usage',
            value: 'invocations_usage',
          },
          {
            id: 'invocations_percentage',
            text: 'Invocations Percentage',
            value: 'invocations_percentage',
          },
          {
            id: 'npm_host_usage',
            text: 'NPM Host Usage',
            value: 'npm_host_usage',
          },
          {
            id: 'npm_host_percentage',
            text: 'NPM Host Percentage',
            value: 'npm_host_percentage',
          },
          {
            id: 'profiled_container_usage',
            text: 'Profiled Container Usage',
            value: 'profiled_container_usage',
          },
          {
            id: 'profiled_container_percentage',
            text: 'Profiled Container Percentage',
            value: 'profiled_container_percentage',
          },
          {
            id: 'profiled_host_usage',
            text: 'Profiled Host Usage',
            value: 'profiled_host_usage',
          },
          {
            id: 'profiled_host_percentage',
            text: 'Profiled Host Percentage',
            value: 'profiled_host_percentage',
          },
          {
            id: 'snmp_usage',
            text: 'SNMP Usage',
            value: 'snmp_usage',
          },
          {
            id: 'snmp_percentage',
            text: 'SNMP Percentage',
            value: 'snmp_percentage',
          },
        ],
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Start Month',
        id: 'start_month',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Month',
        id: 'end_month',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Direction',
        id: 'sort_direction',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'desc',
            text: 'Descending',
            value: 'desc'
          },
          {
            id: 'asc',
            text: 'Ascending',
            value: 'asc'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Name',
        id: 'sort_name',
        help: 'The field to sort by.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'api_usage',
            text: 'API Usage',
            value: 'api_usage',
          },
          {
            id: 'api_percentage',
            text: 'API Percentage',
            value: 'api_percentage',
          },
          {
            id: 'apm_host_usage',
            text: 'APM Host Usage',
            value: 'apm_host_usage',
          },
          {
            id: 'apm_host_percentage',
            text: 'APM Host Percentage',
            value: 'apm_host_percentage',
          },
          {
            id: 'appsec_usage',
            text: 'Appsec Usage',
            value: 'appsec_usage',
          },
          {
            id: 'appsec_percentage',
            text: 'Appsec Percentage',
            value: 'appsec_percentage',
          },
          {
            id: 'browser_usage',
            text: 'Browser Usage',
            value: 'browser_usage',
          },
          {
            id: 'browser_percentage',
            text: 'Browser Percentage',
            value: 'browser_percentage',
          },
          {
            id: 'container_usage',
            text: 'Container Usage',
            value: 'container_usage',
          },
          {
            id: 'container_percentage',
            text: 'Container Percentage',
            value: 'container_percentage',
          },
          {
            id: 'cspm_containers_usage',
            text: 'CSPM Containers Usage',
            value: 'cspm_containers_usage',
          },
          {
            id: 'cspm_containers_percentage',
            text: 'CSPM Containers Percentage',
            value: 'cspm_containers_percentage',
          },
          {
            id: 'cspm_hosts_usage',
            text: 'CSPM Hosts Usage',
            value: 'cspm_hosts_usage',
          },
          {
            id: 'cspm_hosts_percentage',
            text: 'CSPM Hosts Percentage',
            value: 'cspm_hosts_percentage',
          },
          {
            id: 'custom_timeseries_usage',
            text: 'Custom Timeseries Usage',
            value: 'custom_timeseries_usage',
          },
          {
            id: 'custom_timeseries_percentage',
            text: 'Custom Timeseries Percentage',
            value: 'custom_timeseries_percentage',
          },
          {
            id: 'cws_containers_usage',
            text: 'CWS Containers Usage',
            value: 'cws_containers_usage',
          },
          {
            id: 'cws_containers_percentage',
            text: 'CWS Containers Percentage',
            value: 'cws_containers_percentage',
          },
          {
            id: 'cws_hosts_usage',
            text: 'CWS Hosts Usage',
            value: 'cws_hosts_usage',
          },
          {
            id: 'cws_hosts_percentage',
            text: 'CWS Hosts Percentage',
            value: 'cws_hosts_percentage',
          },
          {
            id: 'dbm_hosts_usage',
            text: 'DBM Hosts Usage',
            value: 'dbm_hosts_usage',
          },
          {
            id: 'dbm_hosts_percentage',
            text: 'DBM Hosts Percentage',
            value: 'dbm_hosts_percentage',
          },
          {
            id: 'dbm_queries_usage',
            text: 'DBM Queries Usage',
            value: 'dbm_queries_usage',
          },
          {
            id: 'dbm_queries_percentage',
            text: 'DBM Queries Percentage',
            value: 'dbm_queries_percentage',
          },
          {
            id: 'estimated_indexed_logs_usage',
            text: 'Estimated Indexed Logs Usage',
            value: 'estimated_indexed_logs_usage',
          },
          {
            id: 'estimated_indexed_logs_percentage',
            text: 'Estimated Indexed Logs Percentage',
            value: 'estimated_indexed_logs_percentage',
          },
          {
            id: 'estimated_indexed_spans_usage',
            text: 'Estimated Indexed Spans Usage',
            value: 'estimated_indexed_spans_usage',
          },
          {
            id: 'estimated_indexed_spans_percentage',
            text: 'Estimated Indexed Spans Percentage',
            value: 'estimated_indexed_spans_percentage',
          },
          {
            id: 'estimated_ingested_spans_usage',
            text: 'Estimated Ingested Spans Usage',
            value: 'estimated_ingested_spans_usage',
          },
          {
            id: 'estimated_ingested_spans_percentage',
            text: 'Estimated Ingested Spans Percentage',
            value: 'estimated_ingested_spans_percentage',
          },
          {
            id: 'fargate_usage',
            text: 'Fargate Usage',
            value: 'fargate_usage',
          },
          {
            id: 'fargate_percentage',
            text: 'Fargate Percentage',
            value: 'fargate_percentage',
          },
          {
            id: 'functions_usage',
            text: 'Functions Usage',
            value: 'functions_usage',
          },
          {
            id: 'functions_percentage',
            text: 'Functions Percentage',
            value: 'functions_percentage',
          },
          {
            id: 'indexed_logs_usage',
            text: 'Indexed Logs Usage',
            value: 'indexed_logs_usage',
          },
          {
            id: 'indexed_logs_percentage',
            text: 'Indexed Logs Percentage',
            value: 'indexed_logs_percentage',
          },
          {
            id: 'infra_host_usage',
            text: 'Infra Host Usage',
            value: 'infra_host_usage',
          },
          {
            id: 'infra_host_percentage',
            text: 'Infra Host Percentage',
            value: 'infra_host_percentage',
          },
          {
            id: 'invocations_usage',
            text: 'Invocations Usage',
            value: 'invocations_usage',
          },
          {
            id: 'invocations_percentage',
            text: 'Invocations Percentage',
            value: 'invocations_percentage',
          },
          {
            id: 'npm_host_usage',
            text: 'NPM Host Usage',
            value: 'npm_host_usage',
          },
          {
            id: 'npm_host_percentage',
            text: 'NPM Host Percentage',
            value: 'npm_host_percentage',
          },
          {
            id: 'profiled_container_usage',
            text: 'Profiled Container Usage',
            value: 'profiled_container_usage',
          },
          {
            id: 'profiled_container_percentage',
            text: 'Profiled Container Percentage',
            value: 'profiled_container_percentage',
          },
          {
            id: 'profiled_host_usage',
            text: 'Profiled Host Usage',
            value: 'profiled_host_usage',
          },
          {
            id: 'profiled_host_percentage',
            text: 'Profiled Host Percentage',
            value: 'profiled_host_percentage',
          },
          {
            id: 'snmp_usage',
            text: 'SNMP Usage',
            value: 'snmp_usage',
          },
          {
            id: 'snmp_percentage',
            text: 'SNMP Percentage',
            value: 'snmp_percentage',
          },
          {
            id: 'star',
            text: '*',
            value: '*',
          },
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag Breakdown Keys',
        id: 'tag_breakdown_keys',
        help: 'Comma separated list of tag keys used to group usage. To see which tags are available, look for the value of `tag_config_source` in the response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Next Record Id',
        id: 'next_record_id',
        help: 'List following results with a next_record_id provided in the previous query.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Descendants',
        id: 'include_descendants',
        help: 'Include child org usage in the response. Defaults to `true`. ',
        type: 'boolean',
        value: true,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/usage/monthly-attribution`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Network Flows',
    subtitle: 'Get hourly usage for network flows.',
    icon: datadogLogo,
    id: 'getHourlyUsageForNetworkFlowsApiVUsageNetworkFlows',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/network_flows`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Network Hosts',
    subtitle: 'Get hourly usage for network hosts.',
    icon: datadogLogo,
    id: 'getHourlyUsageForNetworkHostsApiVUsageNetworkHosts',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/network_hosts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Online Archive',
    subtitle: 'Get hourly usage for Online Archive.',
    icon: datadogLogo,
    id: 'getHourlyUsageForOnlineArchiveApiVUsageOnlineArchive',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/online-archive`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for profiled hosts',
    subtitle: 'Get hourly usage for profiled hosts.',
    icon: datadogLogo,
    id: 'getHourlyUsageForProfiledHostsApiVUsageProfiling',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/profiling`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for RUM Units',
    subtitle: 'Get hourly usage for [RUM](https://docs.datadoghq.com/real_user_monitoring/) Units.',
    icon: datadogLogo,
    id: 'getHourlyUsageForRumUnitsApiVUsageRum',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/rum`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for RUM Sessions',
    subtitle: 'Get hourly usage for [RUM](https://docs.datadoghq.com/real_user_monitoring/) Sessions.',
    icon: datadogLogo,
    id: 'getHourlyUsageForRumSessionsApiVUsageRumSessions',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'RUM type',
        type: 'select',
        value: 'browser',
        in: 'query',
        options: [
          {
            id: 'browser',
            text: 'Browser',
            value: 'browser',
          },
          {
            id: 'mobile',
            text: 'Mobile',
            value: 'mobile',
          },
        ],
      }
    ],
    queryFunction: () => `/api/v1/usage/rum_sessions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Sensitive Data Scanner',
    subtitle: 'Get hourly usage for Sensitive Data Scanner.',
    icon: datadogLogo,
    id: 'getHourlyUsageForSensitiveDataScannerApiVUsageSds',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/sds`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for SNMP devices',
    subtitle: 'Get hourly usage for SNMP devices.',
    icon: datadogLogo,
    id: 'getHourlyUsageForSnmpDevicesApiVUsageSnmp',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/snmp`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get usage across your multi-org account',
    subtitle: 'Get usage across your multi-org account. You must have the multi-org feature enabled.',
    icon: datadogLogo,
    id: 'getUsageAcrossYourMultiOrgAccountApiVUsageSummary',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Month',
        id: 'start_month',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Month',
        id: 'end_month',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Org Details',
        id: 'include_org_details',
        help: 'Include usage summaries for each sub-org.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/usage/summary`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Synthetics Checks',
    subtitle: 'Get hourly usage for [Synthetics checks](https://docs.datadoghq.com/synthetics/).',
    icon: datadogLogo,
    id: 'getHourlyUsageForSyntheticsChecksApiVUsageSynthetics',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/synthetics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Synthetics API Checks',
    subtitle: 'Get hourly usage for [synthetics API checks](https://docs.datadoghq.com/synthetics/).',
    icon: datadogLogo,
    id: 'getHourlyUsageForSyntheticsApiChecksApiVUsageSyntheticsApi',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/synthetics_api`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Synthetics Browser Checks',
    subtitle: 'Get hourly usage for synthetics browser checks.',
    icon: datadogLogo,
    id: 'getHourlyUsageForSyntheticsBrowserChecksApiVUsageSyntheticsBrowser',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/synthetics_browser`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for custom metrics',
    subtitle: 'Get hourly usage for [custom metrics](https://docs.datadoghq.com/developers/metrics/custom_metrics/).',
    icon: datadogLogo,
    id: 'getHourlyUsageForCustomMetricsApiVUsageTimeseries',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v1/usage/timeseries`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all custom metrics by hourly average',
    subtitle: 'Get all [custom metrics](https://docs.datadoghq.com/developers/metrics/custom_metrics/) by hourly average. Use the month parameter to get a month-to-date data resolution or use the day parameter to get a daily resolution. One of the two is required, and only one of the two is allowed.',
    icon: datadogLogo,
    id: 'getAllCustomMetricsByHourlyAverageApiVUsageTopAvgMetrics',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Month',
        id: 'month',
        help: 'Either month or day should be specified, but not both',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Day',
        id: 'day',
        help: 'Either month or day should be specified, but not both',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DD'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Names',
        id: 'names',
        help: 'Comma-separated list of metric names.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: '',
        type: 'number',
        value: 5000,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Next Record Id',
        id: 'next_record_id',
        help: 'List following results with a next_record_id provided in the previous query.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v1/usage/top_avg_metrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get hourly usage for Observability Pipelines',
    subtitle: 'Get hourly usage for Observability Pipelines.',
    icon: datadogLogo,
    id: 'getHourlyUsageForObservabilityPipelinesApiVUsageObservabilityPipelines',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Start Hr',
        id: 'start_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End Hr',
        id: 'end_hr',
        help: '',
        type: 'date',
        value: null,
        in: 'query',
        constraints: {
          format: 'YYYY-MM-DDThh'
        }
      }
    ],
    queryFunction: () => `/api/v2/usage/observability_pipelines`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a user invitation',
    subtitle: 'Returns a single user invitation by its UUID.',
    icon: datadogLogo,
    id: 'getAUserInvitationApiVUserInvitationsUserInvitationUuid',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Invitation Uuid',
        id: 'user_invitation_uuid',
        help: 'The UUID of the user invitation.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (userInvitationUuid) => `/api/v2/user_invitations/${userInvitationUuid}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all users',
    subtitle: 'Get the list of all users in the organization. This list includes\nall users even if they are deactivated or unverified.',
    icon: datadogLogo,
    id: 'listAllUsersApiVUsers',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter all users by the given string. Defaults to no filtering.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filter[Status]',
        id: 'filter[status]',
        help: '',
        type: 'multiSelect',
        value: null,
        in: 'query',
        options: [
          {
            id: 'active',
            text: 'Active',
            value: 'active',
          },
          {
            id: 'pending',
            text: 'Pending',
            value: 'pending',
          },
          {
            id: 'disabled',
            text: 'Disabled',
            value: 'disabled',
          },
        ],
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Size for a given page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Number]',
        id: 'page[number]',
        help: 'Specific page number to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'nameDescending',
            text: 'Name (Descending)',
            value: '-name'
          },
          {
            id: 'modifiedAt',
            text: 'Modified At',
            value: 'modified_at'
          },
          {
            id: 'modifiedAtDescending',
            text: 'Modified At (Descending)',
            value: '-modified_at'
          },
          {
            id: 'userCount',
            text: 'User Count',
            value: 'user_count'
          },
          {
            id: 'userCountDescending',
            text: 'User Count (Descending)',
            value: '-user_count'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Direction',
        id: 'sort_dir',
        help: '',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'asc',
            text: 'Ascending',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Descending',
            value: 'desc'
          }
        ]
      },
    ],
    queryFunction: () => `/api/v2/users`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get user details',
    subtitle: 'Get a user in the organization specified by the user\u2019s `user_id`.',
    icon: datadogLogo,
    id: 'getUserDetailsApiVUsersUserId',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a user organization',
    subtitle: 'Get a user organization. Returns the user information and all organizations\njoined by this user.',
    icon: datadogLogo,
    id: 'getAUserOrganizationApiVUsersUserIdOrgs',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/orgs`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a user permissions',
    subtitle: 'Get a user permission set. Returns a list of the user\u2019s permissions\ngranted by the associated user\'s roles.',
    icon: datadogLogo,
    id: 'getAUserPermissionsApiVUsersUserIdPermissions',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/permissions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a custom variable',
    subtitle: 'Shows the content of the custom variable with the name `<CUSTOM_VARIABLE_NAME>`.\n\nIf the custom variable is secret, the value does not return.',
    icon: datadogLogo,
    id: 'getACustomVariableApiVIntegrationWebhooksConfigurationCustomVariablesCustomVariableName',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Custom Variable Name',
        id: 'custom_variable_name',
        help: 'The name of the custom variable.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (customVariableName) => `/api/v1/integration/webhooks/configuration/custom-variables/${customVariableName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a webhook integration',
    subtitle: 'Gets the content of the webhook by name.',
    icon: datadogLogo,
    id: 'getAWebhookIntegrationApiVIntegrationWebhooksConfigurationWebhooksWebhookName',
    backButtonId: 'datadog',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Webhook Name',
        id: 'webhook_name',
        help: 'The name of the webhook.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (webhookName) => `/api/v1/integration/webhooks/configuration/webhooks/${webhookName}`,
    keys: [],
    method: 'get'
  }
];

export const insert = {
  title: 'Datadog',
  subtitle: 'Access logs and other observability metrics.',
  icon: datadogLogo,
  id: 'datadog',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
