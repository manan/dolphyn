/* eslint-disable */
import pagerdutyLogo from '@/assets/logos/pagerduty.svg';

const parameters = {
  auditSince: {
    hidden: false,
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'The start of the date range over which you want to search. If not specified, defaults to `now() - 24 hours` (past 24 hours)',
    type: 'date',
    value: null,
    in: 'query'
  },
  auditUntil: {
    hidden: false,
    isRequired: false,
    title: 'Until',
    id: 'until',
    help: 'The end of the date range over which you want to search. If not specified, defaults to `now()`',
    type: 'date',
    value: null,
    in: 'query'
  },
  auditRootResourceTypes: {
    hidden: false,
    isRequired: false,
    title: 'Root Resource Types[]',
    id: 'root_resource_types[]',
    help: 'Resource type filter for the root_resource.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'users',
        text: 'Users',
        value: 'users'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'schedules',
        text: 'Schedules',
        value: 'schedules'
      },
      {
        id: 'escalationPolicies',
        text: 'Escalation Policies',
        value: 'escalation_policies'
      },
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      }
    ]
  },
  auditActorType: {
    hidden: false,
    isRequired: false,
    title: 'Actor Type',
    id: 'actor_type',
    help: 'Actor type filter.',
    type: 'text',
    value: null,
    in: 'query'
  },
  auditActorId: {
    hidden: false,
    isRequired: false,
    title: 'Actor Id',
    id: 'actor_id',
    help: 'Actor Id filter. Must be qualified by providing the `actor_type` param.',
    type: 'text',
    value: null,
    in: 'query'
  },
  auditMethodType: {
    hidden: false,
    isRequired: false,
    title: 'Method Type',
    id: 'method_type',
    help: 'Method type filter.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'browser',
        text: 'Browser',
        value: 'browser'
      },
      {
        id: 'oauth',
        text: 'Oauth',
        value: 'oauth'
      },
      {
        id: 'apiToken',
        text: 'Api Token',
        value: 'api_token'
      },
      {
        id: 'identityProvider',
        text: 'Identity Provider',
        value: 'identity_provider'
      },
      {
        id: 'other',
        text: 'Other',
        value: 'other'
      }
    ]
  },
  auditMethodTruncatedToken: {
    hidden: false,
    isRequired: false,
    title: 'Method Truncated Token',
    id: 'method_truncated_token',
    help: 'Method truncated_token filter. Must be qualified by providing the `method_type` param.',
    type: 'text',
    value: null,
    in: 'query'
  },
  auditActions: {
    hidden: false,
    isRequired: false,
    title: 'Actions[]',
    id: 'actions[]',
    help: 'Action filter',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'create',
        text: 'Create',
        value: 'create'
      },
      {
        id: 'update',
        text: 'Update',
        value: 'update'
      },
      {
        id: 'delete',
        text: 'Delete',
        value: 'delete'
      }
    ]
  },
  offsetLimit: {
    hidden: false,
    isRequired: false,
    title: 'Limit',
    id: 'limit',
    help: 'The number of results per page.',
    type: 'number',
    value: null,
    in: 'query'
  },
  offsetOffset: {
    hidden: false,
    isRequired: false,
    title: 'Offset',
    id: 'offset',
    help: 'Offset to start pagination search results.',
    type: 'number',
    value: null,
    in: 'query'
  },
  offsetTotal: {
    hidden: false,
    isRequired: false,
    title: 'Total',
    id: 'total',
    help: 'By default the `total` field in pagination responses is set to `null` to provide the fastest possible response times. Set `total` to `true` for this field to be populated.\n\nSee our [Pagination Docs](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for more information.\n',
    type: 'boolean',
    value: false,
    in: 'query'
  },
  pastIncidentsLimit: {
    hidden: false,
    isRequired: false,
    title: 'Limit',
    id: 'limit',
    help: 'The number of results to be returned in the response.',
    type: 'number',
    value: '5',
    in: 'query',
    constraints: {
      minimum: 1,
      maximum: 999
    }
  },
  pastIncidentsTotal: {
    hidden: false,
    isRequired: false,
    title: 'Total',
    id: 'total',
    help: 'By default the `total` field in the response body is set to `null` to provide the fastest possible response times. Set `total` to `true` for this field to be populated with the total number of Past Incidents.\n',
    type: 'boolean',
    value: false,
    in: 'query'
  },
  cursorLimit: {
    hidden: false,
    isRequired: false,
    title: 'Limit',
    id: 'limit',
    help: 'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
    type: 'number',
    value: null,
    in: 'query'
  },
  cursorCursor: {
    hidden: false,
    isRequired: false,
    title: 'Cursor',
    id: 'cursor',
    help: 'Optional parameter used to request the \'next\' set of results from an API.  The value provided here is most commonly obtained from the `next_cursor` field of the previous request.  When no value is provided, the request starts at the beginning of the result set.\n',
    type: 'text',
    value: null,
    in: 'query'
  },
  webhooksFilterType: {
    hidden: false,
    isRequired: false,
    title: 'Filter Type',
    id: 'filter_type',
    help: 'The type of resource to filter upon.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'service',
        text: 'Service',
        value: 'service'
      },
      {
        id: 'team',
        text: 'Team',
        value: 'team'
      }
    ]
  },
  webhooksFilterId: {
    hidden: false,
    isRequired: false,
    title: 'Filter Id',
    id: 'filter_id',
    help: 'The id of the resource to filter upon.',
    type: 'text',
    value: null,
    in: 'query'
  },
  id: {
    hidden: false,
    isRequired: true,
    title: 'Id',
    id: 'id',
    help: 'The ID of the resource.',
    type: 'text',
    value: null,
    in: 'path'
  },
  ids: {
    hidden: false,
    isRequired: false,
    title: 'Ids[]',
    id: 'ids[]',
    help: 'The IDs of the resources.',
    type: 'text',
    value: null,
    in: 'query'
  },
  entityType: {
    hidden: false,
    isRequired: true,
    title: 'Entity Type',
    id: 'entity_type',
    help: 'Type of entity related with the tag',
    type: 'select',
    value: null,
    in: 'path',
    options: [
      {
        id: 'users',
        text: 'Users',
        value: 'users'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'escalationPolicies',
        text: 'Escalation Policies',
        value: 'escalation_policies'
      }
    ]
  },
  businessServiceId: {
    hidden: false,
    isRequired: true,
    title: 'Business Service Id',
    id: 'business_service_id',
    help: 'The business service ID.',
    type: 'text',
    value: null,
    in: 'path'
  },
  teamUserId: {
    hidden: false,
    isRequired: true,
    title: 'User Id',
    id: 'user_id',
    help: 'The user ID on the team.',
    type: 'text',
    value: null,
    in: 'path'
  },
  teamEscalationPolicyId: {
    hidden: false,
    isRequired: true,
    title: 'Escalation Policy Id',
    id: 'escalation_policy_id',
    help: 'The escalation policy ID on the team.',
    type: 'text',
    value: null,
    in: 'path'
  },
  escalationPolicyEscalationRuleId: {
    hidden: false,
    isRequired: true,
    title: 'Escalation Rule Id',
    id: 'escalation_rule_id',
    help: 'The escalation rule ID on the escalation policy.',
    type: 'text',
    value: null,
    in: 'path'
  },
  impactsAdditionalFields: {
    hidden: false,
    isRequired: false,
    title: 'Additional Fields[]',
    id: 'additional_fields[]',
    help: 'Provides access to additional fields such as highest priority per business service and total impacted count',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'servicesHighestImpactingPriority',
        text: 'Services.Highest Impacting Priority',
        value: 'services.highest_impacting_priority'
      },
      {
        id: 'totalImpactedCount',
        text: 'Total Impacted Count',
        value: 'total_impacted_count'
      }
    ]
  },
  includeAddon: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional Models to include in response.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      }
    ]
  },
  includeEscalationPolicy: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional Models to include in response.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'targets',
        text: 'Targets',
        value: 'targets'
      }
    ]
  },
  includeLogEntry: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional Models to include in response.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'incidents',
        text: 'Incidents',
        value: 'incidents'
      },
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      },
      {
        id: 'channels',
        text: 'Channels',
        value: 'channels'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      }
    ]
  },
  includeUser: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional Models to include in response.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'contactMethods',
        text: 'Contact Methods',
        value: 'contact_methods'
      },
      {
        id: 'notificationRules',
        text: 'Notification Rules',
        value: 'notification_rules'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'subdomains',
        text: 'Subdomains',
        value: 'subdomains'
      }
    ]
  },
  includeMaintenanceWindow: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional Models to include in response.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      },
      {
        id: 'users',
        text: 'Users',
        value: 'users'
      }
    ]
  },
  includeTeams: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional Models to include in response.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'privileges',
        text: 'Privileges',
        value: 'privileges'
      }
    ]
  },
  includeTeamsMembers: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional Models to include in response.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'users',
        text: 'Users',
        value: 'users'
      }
    ]
  },
  sortByEscalationPolicy: {
    hidden: false,
    isRequired: false,
    title: 'Sort By',
    id: 'sort_by',
    help: 'Used to specify the field you wish to sort the results on.',
    type: 'select',
    value: 'name',
    in: 'query',
    options: [
      {
        id: 'name',
        text: 'Name',
        value: 'name'
      },
      {
        id: 'name:asc',
        text: 'Name:Asc',
        value: 'name:asc'
      },
      {
        id: 'name:desc',
        text: 'Name:Desc',
        value: 'name:desc'
      }
    ]
  },
  sortByService: {
    hidden: false,
    isRequired: false,
    title: 'Sort By',
    id: 'sort_by',
    help: 'Used to specify the field you wish to sort the results on.',
    type: 'select',
    value: 'name',
    in: 'query',
    options: [
      {
        id: 'name',
        text: 'Name',
        value: 'name'
      },
      {
        id: 'name:asc',
        text: 'Name:Asc',
        value: 'name:asc'
      },
      {
        id: 'name:desc',
        text: 'Name:Desc',
        value: 'name:desc'
      }
    ]
  },
  scheduleOverflow: {
    hidden: false,
    isRequired: false,
    title: 'Overflow',
    id: 'overflow',
    help: 'Any on-call schedule entries that pass the date range bounds will be truncated at the bounds, unless the parameter `overflow=true` is passed. This parameter defaults to false.\nFor instance, if your schedule is a rotation that changes daily at midnight UTC, and your date range is from `2011-06-01T10:00:00Z` to `2011-06-01T14:00:00Z`:\n\n\n- If you don\'t pass the `overflow=true` parameter, you will get one schedule entry returned with a start of `2011-06-01T10:00:00Z` and end of `2011-06-01T14:00:00Z`.\n- If you do pass the `overflow=true` parameter, you will get one schedule entry returned with a start of `2011-06-01T00:00:00Z` and end of `2011-06-02T00:00:00Z`.\n',
    type: 'boolean',
    value: false,
    in: 'query'
  },
  scheduleOverrideId: {
    hidden: false,
    isRequired: true,
    title: 'Override Id',
    id: 'override_id',
    help: 'The override ID on the schedule.',
    type: 'text',
    value: null,
    in: 'path'
  },
  teamIds: {
    hidden: false,
    isRequired: false,
    title: 'Team Ids[]',
    id: 'team_ids[]',
    help: 'An array of team IDs. Only results related to these teams will be returned. Account must have the `teams` ability to use this parameter.',
    type: 'text',
    value: null,
    in: 'query'
  },
  timeZone: {
    hidden: false,
    isRequired: false,
    title: 'Time Zone',
    id: 'time_zone',
    help: 'Time zone in which dates in the result will be rendered.',
    type: 'text',
    value: 'UTC',
    in: 'query'
  },
  services: {
    hidden: false,
    isRequired: false,
    title: 'Service Ids[]',
    id: 'service_ids[]',
    help: 'An array of service IDs. Only results related to these services will be returned.',
    type: 'text',
    value: null,
    in: 'query'
  },
  integrationId: {
    hidden: false,
    isRequired: true,
    title: 'Integration Id',
    id: 'integration_id',
    help: 'The integration ID on the service.',
    type: 'text',
    value: null,
    in: 'path'
  },
  integrationIds: {
    hidden: false,
    isRequired: false,
    title: 'Integration Ids[]',
    id: 'integration_ids[]',
    help: 'An array of integration IDs. Only results related to these integrations will be returned.',
    type: 'text',
    value: null,
    in: 'query'
  },
  logEntryIsOverview: {
    hidden: false,
    isRequired: false,
    title: 'Is Overview',
    id: 'is_overview',
    help: 'If `true`, will return a subset of log entries that show only the most important changes to the incident.',
    type: 'boolean',
    value: false,
    in: 'query'
  },
  since: {
    hidden: false,
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'The start of the date range over which you want to search.',
    type: 'date',
    value: null,
    in: 'query'
  },
  until: {
    hidden: false,
    isRequired: false,
    title: 'Until',
    id: 'until',
    help: 'The end of the date range over which you want to search.',
    type: 'date',
    value: null,
    in: 'query'
  },
  urlSlug: {
    hidden: false,
    isRequired: true,
    title: 'Url Slug',
    id: 'url_slug',
    help: 'The `url_slug` for a status dashboard',
    type: 'text',
    value: null,
    in: 'path'
  },
  dateRange: {
    hidden: false,
    isRequired: false,
    title: 'Date Range',
    id: 'date_range',
    help: 'When set to all, the since and until parameters and defaults are ignored.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'all',
        text: 'All',
        value: 'all'
      }
    ]
  },
  incidentKey: {
    hidden: false,
    isRequired: false,
    title: 'Incident Key',
    id: 'incident_key',
    help: 'Incident de-duplication key. Incidents with child alerts do not have an incident key; querying by incident key will return incidents whose alerts have alert_key matching the given incident key.',
    type: 'text',
    value: null,
    in: 'query'
  },
  incidentServices: {
    hidden: false,
    isRequired: false,
    title: 'Service Ids[]',
    id: 'service_ids[]',
    help: 'Returns only the incidents associated with the passed service(s). This expects one or more service IDs.',
    type: 'text',
    value: null,
    in: 'query'
  },
  incidentAssignedToUser: {
    hidden: false,
    isRequired: false,
    title: 'User Ids[]',
    id: 'user_ids[]',
    help: 'Returns only the incidents currently assigned to the passed user(s). This expects one or more user IDs. Note: When using the assigned_to_user filter, you will only receive incidents with statuses of triggered or acknowledged. This is because resolved incidents are not assigned to any user.',
    type: 'text',
    value: null,
    in: 'query'
  },
  incidentUrgencies: {
    hidden: false,
    isRequired: false,
    title: 'Urgencies[]',
    id: 'urgencies[]',
    help: 'Array of the urgencies of the incidents to be returned. Defaults to all urgencies. Account must have the `urgencies` ability to do this.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'high',
        text: 'High',
        value: 'high'
      },
      {
        id: 'low',
        text: 'Low',
        value: 'low'
      }
    ]
  },
  userContactMethodId: {
    hidden: false,
    isRequired: true,
    title: 'Contact Method Id',
    id: 'contact_method_id',
    help: 'The contact method ID on the user.',
    type: 'text',
    value: null,
    in: 'path'
  },
  userNotificationRuleId: {
    hidden: false,
    isRequired: true,
    title: 'Notification Rule Id',
    id: 'notification_rule_id',
    help: 'The notification rule ID on the user.',
    type: 'text',
    value: null,
    in: 'path'
  },
  userStatusUpdateNotificationRuleId: {
    hidden: false,
    isRequired: true,
    title: 'Status Update Notification Rule Id',
    id: 'status_update_notification_rule_id',
    help: 'The status update notification rule ID on the user.',
    type: 'text',
    value: null,
    in: 'path'
  },
  oncallHandoffNotificationRuleId: {
    hidden: false,
    isRequired: true,
    title: 'Oncall Handoff Notification Rule Id',
    id: 'oncall_handoff_notification_rule_id',
    help: 'The oncall handoff notification rule ID on the user.',
    type: 'text',
    value: null,
    in: 'path'
  },
  sessionId: {
    hidden: false,
    isRequired: true,
    title: 'Session Id',
    id: 'session_id',
    help: 'The session ID for the user.',
    type: 'text',
    value: null,
    in: 'path'
  },
  type: {
    hidden: false,
    isRequired: true,
    title: 'Type',
    id: 'type',
    help: 'The session type for the user session ID.',
    type: 'text',
    value: null,
    in: 'path'
  },
  alertKey: {
    hidden: false,
    isRequired: false,
    title: 'Alert Key',
    id: 'alert_key',
    help: 'Alert de-duplication key.',
    type: 'text',
    value: null,
    in: 'query'
  },
  responsePlayId: {
    hidden: false,
    isRequired: true,
    title: 'Response Play Id',
    id: 'response_play_id',
    help: 'The response play ID of the response play associated with the request.',
    type: 'text',
    value: null,
    in: 'path'
  },
  query: {
    hidden: false,
    isRequired: false,
    title: 'Query',
    id: 'query',
    help: 'Filters the result, showing only the tags whose labels match the query.',
    type: 'text',
    value: null,
    in: 'query'
  },
  addonServices: {
    hidden: false,
    isRequired: false,
    title: 'Service Ids[]',
    id: 'service_ids[]',
    help: 'Filters the results, showing only Add-ons for the given services',
    type: 'text',
    value: null,
    in: 'query'
  },
  addonFilter: {
    hidden: false,
    isRequired: false,
    title: 'Filter',
    id: 'filter',
    help: 'Filters the results, showing only Add-ons of the given type',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'fullPageAddon',
        text: 'Full Page Addon',
        value: 'full_page_addon'
      },
      {
        id: 'incidentShowAddon',
        text: 'Incident Show Addon',
        value: 'incident_show_addon'
      }
    ]
  },
  changeSince: {
    hidden: false,
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'The start of the date range over which you want to search, as a UTC ISO 8601 datetime string. Will return an HTTP 400 for non-UTC datetimes.',
    type: 'date',
    value: null,
    in: 'query'
  },
  changeUntil: {
    hidden: false,
    isRequired: false,
    title: 'Until',
    id: 'until',
    help: 'The end of the date range over which you want to search, as a UTC ISO 8601 datetime string. Will return an HTTP 400 for non-UTC datetimes.',
    type: 'date',
    value: null,
    in: 'query'
  },
  userIdsEscalationPolicies: {
    hidden: false,
    isRequired: false,
    title: 'User Ids[]',
    id: 'user_ids[]',
    help: 'Filters the results, showing only escalation policies on which any of the users is a target.',
    type: 'text',
    value: null,
    in: 'query'
  },
  extensionObjectId: {
    hidden: false,
    isRequired: false,
    title: 'Extension Object Id',
    id: 'extension_object_id',
    help: 'The id of the extension object you want to filter by.',
    type: 'text',
    value: null,
    in: 'query'
  },
  extensionSchemaId: {
    hidden: false,
    isRequired: false,
    title: 'Extension Schema Id',
    id: 'extension_schema_id',
    help: 'Filter the extensions by extension vendor id.',
    type: 'text',
    value: null,
    in: 'query'
  },
  includeExtensions: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'extensionObjects',
        text: 'Extension Objects',
        value: 'extension_objects'
      },
      {
        id: 'extensionSchemas',
        text: 'Extension Schemas',
        value: 'extension_schemas'
      }
    ]
  },
  includeExtensionsId: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'extensionSchemas',
        text: 'Extension Schemas',
        value: 'extension_schemas'
      },
      {
        id: 'extensionObjects',
        text: 'Extension Objects',
        value: 'extension_objects'
      },
      {
        id: 'temporarilyDisabled',
        text: 'Temporarily Disabled',
        value: 'temporarily_disabled'
      }
    ]
  },
  statusesIncidents: {
    hidden: false,
    isRequired: false,
    title: 'Statuses[]',
    id: 'statuses[]',
    help: 'Return only incidents with the given statuses. To query multiple statuses, pass `statuses[]` more than once, for example: `https://api.pagerduty.com/incidents?statuses[]=triggered&statuses[]=acknowledged`. (More status codes may be introduced in the future.)',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'triggered',
        text: 'Triggered',
        value: 'triggered'
      },
      {
        id: 'acknowledged',
        text: 'Acknowledged',
        value: 'acknowledged'
      },
      {
        id: 'resolved',
        text: 'Resolved',
        value: 'resolved'
      }
    ]
  },
  sortByIncidents: {
    hidden: false,
    isRequired: false,
    title: 'Sort By',
    id: 'sort_by',
    help: 'Used to specify both the field you wish to sort the results on (incident_number/created_at/resolved_at/urgency), as well as the direction (asc/desc) of the results. The sort_by field and direction should be separated by a colon. A maximum of two fields can be included, separated by a comma. Sort direction defaults to ascending. The account must have the `urgencies` ability to sort by the urgency.',
    type: 'text',
    value: null,
    in: 'query'
  },
  includeIncidents: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'users',
        text: 'Users',
        value: 'users'
      },
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      },
      {
        id: 'firstTriggerLogEntries',
        text: 'First Trigger Log Entries',
        value: 'first_trigger_log_entries'
      },
      {
        id: 'escalationPolicies',
        text: 'Escalation Policies',
        value: 'escalation_policies'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'assignees',
        text: 'Assignees',
        value: 'assignees'
      },
      {
        id: 'acknowledgers',
        text: 'Acknowledgers',
        value: 'acknowledgers'
      },
      {
        id: 'priorities',
        text: 'Priorities',
        value: 'priorities'
      },
      {
        id: 'conferenceBridge',
        text: 'Conference Bridge',
        value: 'conference_bridge'
      }
    ]
  },
  sinceIncidents: {
    hidden: false,
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'The start of the date range over which you want to search. Maximum range is 6 months and default is 1 month.',
    type: 'text',
    value: null,
    in: 'query'
  },
  untilIncidents: {
    hidden: false,
    isRequired: false,
    title: 'Until',
    id: 'until',
    help: 'The end of the date range over which you want to search. Maximum range is 6 months and default is 1 month.',
    type: 'text',
    value: null,
    in: 'query'
  },
  statusesIncidentAlerts: {
    hidden: false,
    isRequired: false,
    title: 'Statuses[]',
    id: 'statuses[]',
    help: 'Return only alerts with the given statuses. (More status codes may be introduced in the future.)',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'triggered',
        text: 'Triggered',
        value: 'triggered'
      },
      {
        id: 'resolved',
        text: 'Resolved',
        value: 'resolved'
      }
    ]
  },
  sortByIncidentAlerts: {
    hidden: false,
    isRequired: false,
    title: 'Sort By',
    id: 'sort_by',
    help: 'Used to specify both the field you wish to sort the results on (created_at/resolved_at), as well as the direction (asc/desc) of the results. The sort_by field and direction should be separated by a colon. A maximum of two fields can be included, separated by a comma. Sort direction defaults to ascending.',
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
        id: 'resolvedAt',
        text: 'Resolved At',
        value: 'resolved_at'
      },
      {
        id: 'createdAtAsc',
        text: 'Created At:Asc',
        value: 'created_at:asc'
      },
      {
        id: 'createdAtDesc',
        text: 'Created At:Desc',
        value: 'created_at:desc'
      },
      {
        id: 'resolvedAtAsc',
        text: 'Resolved At:Asc',
        value: 'resolved_at:asc'
      },
      {
        id: 'resolvedAtDesc',
        text: 'Resolved At:Desc',
        value: 'resolved_at:desc'
      }
    ]
  },
  includeIncidentAlerts: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      },
      {
        id: 'firstTriggerLogEntries',
        text: 'First Trigger Log Entries',
        value: 'first_trigger_log_entries'
      },
      {
        id: 'incidents',
        text: 'Incidents',
        value: 'incidents'
      }
    ]
  },
  alertId: {
    hidden: false,
    isRequired: true,
    title: 'Alert Id',
    id: 'alert_id',
    help: 'The id of the alert to retrieve.',
    type: 'text',
    value: null,
    in: 'path'
  },
  statusesIncidentCount: {
    hidden: false,
    isRequired: false,
    title: 'Statuses[]',
    id: 'statuses[]',
    help: 'Count only incidents with the requested statuses. `all` returns all statuses. If `any` is specified, there will be an additional `any` boolean field in the response that is true if there are any incidents matching the criteria in the request. If no statuses are provided, then only the total count of incidents is returned regardless of status. More status codes may be introduced in the future.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'triggered',
        text: 'Triggered',
        value: 'triggered'
      },
      {
        id: 'acknowledged',
        text: 'Acknowledged',
        value: 'acknowledged'
      },
      {
        id: 'resolved',
        text: 'Resolved',
        value: 'resolved'
      },
      {
        id: 'any',
        text: 'Any',
        value: 'any'
      },
      {
        id: 'all',
        text: 'All',
        value: 'all'
      }
    ]
  },
  filterMaintenanceWindows: {
    hidden: false,
    isRequired: false,
    title: 'Filter',
    id: 'filter',
    help: 'Only return maintenance windows in a given state.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'past',
        text: 'Past',
        value: 'past'
      },
      {
        id: 'future',
        text: 'Future',
        value: 'future'
      },
      {
        id: 'ongoing',
        text: 'Ongoing',
        value: 'ongoing'
      },
      {
        id: 'open',
        text: 'Open',
        value: 'open'
      },
      {
        id: 'all',
        text: 'All',
        value: 'all'
      }
    ]
  },
  sinceNotifications: {
    hidden: false,
    isRequired: true,
    title: 'Since',
    id: 'since',
    help: 'The start of the date range over which you want to search. The time element is optional.',
    type: 'date',
    value: null,
    in: 'query'
  },
  untilNotifications: {
    hidden: false,
    isRequired: true,
    title: 'Until',
    id: 'until',
    help: 'The end of the date range over which you want to search. This should be in the same format as since. The size of the date range must be less than 3 months.',
    type: 'date',
    value: null,
    in: 'query'
  },
  filterNotifications: {
    hidden: false,
    isRequired: false,
    title: 'Filter',
    id: 'filter',
    help: 'Return notification of this type only.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'smsNotification',
        text: 'Sms Notification',
        value: 'sms_notification'
      },
      {
        id: 'emailNotification',
        text: 'Email Notification',
        value: 'email_notification'
      },
      {
        id: 'phoneNotification',
        text: 'Phone Notification',
        value: 'phone_notification'
      },
      {
        id: 'pushNotification',
        text: 'Push Notification',
        value: 'push_notification'
      }
    ]
  },
  includeNotifications: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'users',
        text: 'Users',
        value: 'users'
      }
    ]
  },
  includeOncalls: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'escalationPolicies',
        text: 'Escalation Policies',
        value: 'escalation_policies'
      },
      {
        id: 'users',
        text: 'Users',
        value: 'users'
      },
      {
        id: 'schedules',
        text: 'Schedules',
        value: 'schedules'
      }
    ]
  },
  userIdsOncalls: {
    hidden: false,
    isRequired: false,
    title: 'User Ids[]',
    id: 'user_ids[]',
    help: 'Filters the results, showing only on-calls for the specified user IDs.',
    type: 'text',
    value: null,
    in: 'query'
  },
  escalationPolicyIdsOncalls: {
    hidden: false,
    isRequired: false,
    title: 'Escalation Policy Ids[]',
    id: 'escalation_policy_ids[]',
    help: 'Filters the results, showing only on-calls for the specified escalation policy IDs.',
    type: 'text',
    value: null,
    in: 'query'
  },
  scheduleIdsOncalls: {
    hidden: false,
    isRequired: false,
    title: 'Schedule Ids[]',
    id: 'schedule_ids[]',
    help: 'Filters the results, showing only on-calls for the specified schedule IDs. If `null` is provided in the array, it includes permanent on-calls due to direct user escalation targets.',
    type: 'text',
    value: null,
    in: 'query'
  },
  sinceOncalls: {
    hidden: false,
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'The start of the time range over which you want to search. If an on-call period overlaps with the range, it will be included in the result. Defaults to current time. The search range cannot exceed 3 months.',
    type: 'date',
    value: null,
    in: 'query'
  },
  untilOncalls: {
    hidden: false,
    isRequired: false,
    title: 'Until',
    id: 'until',
    help: 'The end of the time range over which you want to search. If an on-call period overlaps with the range, it will be included in the result. Defaults to current time. The search range cannot exceed 3 months, and the `until` time cannot be before the `since` time.',
    type: 'date',
    value: null,
    in: 'query'
  },
  earliestOncalls: {
    hidden: false,
    isRequired: false,
    title: 'Earliest',
    id: 'earliest',
    help: 'This will filter on-calls such that only the earliest on-call for each combination of escalation policy, escalation level, and user is returned. This is useful for determining when the \'next\' on-calls are for a given set of filters.',
    type: 'boolean',
    value: null,
    in: 'query'
  },
  filterForManualRun: {
    hidden: false,
    isRequired: false,
    title: 'Filter For Manual Run',
    id: 'filter_for_manual_run',
    help: 'When this parameter is present, only those Response Plays that can be run manually will be returned.',
    type: 'boolean',
    value: null,
    in: 'query'
  },
  ruleId: {
    hidden: false,
    isRequired: true,
    title: 'Rule Id',
    id: 'rule_id',
    help: 'The id of the Event Rule to retrieve.',
    type: 'text',
    value: null,
    in: 'path'
  },
  sinceSchedules: {
    hidden: false,
    isRequired: true,
    title: 'Since',
    id: 'since',
    help: 'The start of the date range over which you want to search.',
    type: 'date',
    value: null,
    in: 'query'
  },
  untilSchedules: {
    hidden: false,
    isRequired: true,
    title: 'Until',
    id: 'until',
    help: 'The end of the date range over which you want to search.',
    type: 'date',
    value: null,
    in: 'query'
  },
  editableSchedules: {
    hidden: false,
    isRequired: false,
    title: 'Editable',
    id: 'editable',
    help: 'When this parameter is present, only editable overrides will be returned. The result will only include the id of the override if this parameter is present. Only future overrides are editable.',
    type: 'boolean',
    value: null,
    in: 'query'
  },
  overflowSchedules: {
    hidden: false,
    isRequired: false,
    title: 'Overflow',
    id: 'overflow',
    help: 'Any on-call schedule entries that pass the date range bounds will be truncated at the bounds, unless the parameter overflow=true is passed. This parameter defaults to false.',
    type: 'boolean',
    value: null,
    in: 'query'
  },
  includeServices: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'escalationPolicies',
        text: 'Escalation Policies',
        value: 'escalation_policies'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'integrations',
        text: 'Integrations',
        value: 'integrations'
      },
      {
        id: 'autoPauseNotificationsParameters',
        text: 'Auto Pause Notifications Parameters',
        value: 'auto_pause_notifications_parameters'
      }
    ]
  },
  includeServicesId: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'escalationPolicies',
        text: 'Escalation Policies',
        value: 'escalation_policies'
      },
      {
        id: 'teams',
        text: 'Teams',
        value: 'teams'
      },
      {
        id: 'autoPauseNotificationsParameters',
        text: 'Auto Pause Notifications Parameters',
        value: 'auto_pause_notifications_parameters'
      },
      {
        id: 'integrations',
        text: 'Integrations',
        value: 'integrations'
      }
    ]
  },
  includeServicesIntegrations: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'services',
        text: 'Services',
        value: 'services'
      },
      {
        id: 'vendors',
        text: 'Vendors',
        value: 'vendors'
      }
    ]
  },
  reassignmentTeam: {
    hidden: false,
    isRequired: false,
    title: 'Reassignment Team',
    id: 'reassignment_team',
    help: 'Team to reassign unresolved incident to.\nIf an unresolved incident exists on both the reassignment team and\nthe team being deleted, a duplicate will not be made. If not supplied,\nunresolved incidents will be made account-level.\n',
    type: 'text',
    value: null,
    in: 'query'
  },
  includeNotificationRules: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'contactMethods',
        text: 'Contact Methods',
        value: 'contact_methods'
      }
    ]
  },
  additionalDetails: {
    hidden: false,
    isRequired: false,
    title: 'Additional Details[]',
    id: 'additional_details[]',
    help: 'Array of additional attributes to any of the returned incidents for related incidents.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'incident',
        text: 'Incident',
        value: 'incident'
      }
    ]
  },
  includeSchedules: {
    hidden: false,
    isRequired: false,
    title: 'Include[]',
    id: 'include[]',
    help: 'Array of additional details to include.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'scheduleLayers',
        text: 'Schedule Layers',
        value: 'schedule_layers'
      }
    ]
  },
  sortByEventOrchestration: {
    hidden: false,
    isRequired: false,
    title: 'Sort By',
    id: 'sort_by',
    help: 'Used to specify the field you wish to sort the results on.',
    type: 'select',
    value: 'name:asc',
    in: 'query',
    options: [
      {
        id: 'name:asc',
        text: 'Name:Asc',
        value: 'name:asc'
      },
      {
        id: 'name:desc',
        text: 'Name:Desc',
        value: 'name:desc'
      },
      {
        id: 'routes:asc',
        text: 'Routes:Asc',
        value: 'routes:asc'
      },
      {
        id: 'routes:desc',
        text: 'Routes:Desc',
        value: 'routes:desc'
      },
      {
        id: 'createdAtAsc',
        text: 'Created At:Asc',
        value: 'created_at:asc'
      },
      {
        id: 'createdAtDesc',
        text: 'Created At:Desc',
        value: 'created_at:desc'
      }
    ]
  },
  urgency: {
    hidden: false,
    isRequired: false,
    title: 'Urgency',
    id: 'urgency',
    help: 'The incident urgency for which the notification rules are applied. If not specified, defaults to `high`.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'high',
        text: 'High',
        value: 'high'
      },
      {
        id: 'low',
        text: 'Low',
        value: 'low'
      },
      {
        id: 'all',
        text: 'All',
        value: 'all'
      }
    ]
  },
  scheduleSince: {
    hidden: false,
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'The start of the date range over which you want to show schedule entries. Defaults to 2 weeks before until if an until is given.',
    type: 'date',
    value: null,
    in: 'query'
  },
  scheduleUntil: {
    hidden: false,
    isRequired: false,
    title: 'Until',
    id: 'until',
    help: 'The end of the date range over which you want to show schedule entries. Defaults to 2 weeks after since if a since is given.',
    type: 'date',
    value: null,
    in: 'query'
  },
  pausedIncidentReportsServiceId: {
    hidden: false,
    isRequired: false,
    title: 'Service Id',
    id: 'service_id',
    help: 'Specifies a filter to limit the scope of reporting to a particular service',
    type: 'text',
    value: null,
    in: 'query'
  },
  pausedIncidentReportsSuspendedBy: {
    hidden: false,
    isRequired: false,
    title: 'Suspended By',
    id: 'suspended_by',
    help: 'Specifies a filter to scope the response to either alerts suspended by Auto Pause or Event Rules.',
    type: 'select',
    value: null,
    in: 'query',
    options: [
      {
        id: 'autoPause',
        text: 'Auto Pause',
        value: 'auto_pause'
      },
      {
        id: 'rules',
        text: 'Rules',
        value: 'rules'
      }
    ]
  }
};

export const actions = [
  {
    title: 'Assign tags',
    subtitle: 'Assign existing or new tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#tags)\n',
    icon: pagerdutyLogo,
    id: 'assignTagsEntityTypeIdChangeTags',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Add',
        id: 'add',
        help: 'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Remove',
        id: 'remove',
        help: 'Array of tag references to remove from the entity.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (entityType,id) => `/${entityType}/${id}/change_tags`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get tags for entities',
    subtitle: 'Get related tags for Users, Teams or Escalation Policies.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#tags)\n',
    icon: pagerdutyLogo,
    id: 'getTagsForEntitiesEntityTypeIdTags',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.entityType,
      parameters.id
    ],
    queryFunction: (entityType,id) => `/${entityType}/${id}/tags`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List abilities',
    subtitle: 'List all of your account\'s abilities, by name.\n\n\'Abilities\' describes your account\'s capabilities by feature name. For example `\'teams\'`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#abilities)\n',
    icon: pagerdutyLogo,
    id: 'listAbilitiesAbilities',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: () => `/abilities`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Test an ability',
    subtitle: 'Test whether your account has a given ability.\n\n\'Abilities\' describes your account\'s capabilities by feature name. For example `\'teams\'`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#abilities)\n',
    icon: pagerdutyLogo,
    id: 'testAnAbilityAbilitiesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/abilities/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List installed Add-ons',
    subtitle: 'List all of the Add-ons installed on your account.\n\nAddon\'s are pieces of functionality that developers can write to insert new functionality into PagerDuty\'s UI.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#add-ons)\n',
    icon: pagerdutyLogo,
    id: 'listInstalledAddOnsAddons',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.includeAddon,
      parameters.addonServices,
      parameters.addonFilter
    ],
    queryFunction: () => `/addons`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Install an Add-on',
    subtitle: 'Install an Add-on for your account.\n\nAddon\'s are pieces of functionality that developers can write to insert new functionality into PagerDuty\'s UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that\'s available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#add-ons)\n',
    icon: pagerdutyLogo,
    id: 'installAnAddOnAddons',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Addon. Addon.Type',
        id: 'type',
        help: 'The type of Add-on.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Addon. Addon.Name',
        id: 'name',
        help: 'The name of the Add-on.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Addon. Addon.Src',
        id: 'src',
        help: 'The source URL to display in a frame in the PagerDuty UI. HTTPS is required.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Addon. Addon.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Addon. Addon.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Addon. Addon.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Addon. Addon.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Addon.Addon.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'addon',
          'Addon',
          '0'
        ]
      }
    ],
    queryFunction: () => `/addons`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get an Add-on',
    subtitle: 'Get details about an existing Add-on.\n\nAddon\'s are pieces of functionality that developers can write to insert new functionality into PagerDuty\'s UI.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#add-ons)\n',
    icon: pagerdutyLogo,
    id: 'getAnAddOnAddonsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/addons/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get aggregated incident data',
    subtitle: 'Provides aggregated enriched metrics for incidents.\n\nThe provided metrics are aggregated by day, week, month using the aggregate_unit parameter, or for the entire period if no aggregate_unit is provided.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Analytics data is updated once per day. It takes up to 24 hours before new incidents appear in the Analytics API.\n',
    icon: pagerdutyLogo,
    id: 'getAggregatedIncidentDataAnalyticsMetricsIncidentsAll',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Created At Start',
        id: 'created_at_start',
        help: 'Accepts an ISO8601 DateTime string.  Any incidents with a created_at less than this value will be omitted from the results.  The maximum supported time range in conjunction with created_at_end is one year.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Created At End',
        id: 'created_at_end',
        help: 'Accepts an ISO8601 DateTime string.  Any incidents with a created_at greater than or equal to this value will be omitted from the results.  The maximum supported time range in conjunction with created_at_start is one year.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analytics Model.Filters.Urgency',
        id: 'urgency',
        help: 'Any incidents whose urgency does not match the provided string will be omitted from the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analytics Model.Filters.Major',
        id: 'major',
        help: 'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Team Ids',
        id: 'team_ids',
        help: 'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Service Ids',
        id: 'service_ids',
        help: 'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Priority Ids',
        id: 'priority_ids',
        help: 'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Priority Names',
        id: 'priority_names',
        help: 'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Time Zone',
        id: 'time_zone',
        help: 'The time zone to use for the results and grouping.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Aggregate Unit',
        id: 'aggregate_unit',
        help: 'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel'
        ]
      }
    ],
    queryFunction: () => `/analytics/metrics/incidents/all`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get aggregated service data',
    subtitle: 'Provides aggregated metrics for incidents aggregated into units of time by service.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Some metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/pagerduty-analytics).\nData can be aggregated by day, week or month in addition to by service, or provided just as a collection of aggregates for each service in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a \'range_start\' timestamp.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Analytics data is updated once per day. It takes up to 24 hours before new incidents appear in the Analytics API.\n',
    icon: pagerdutyLogo,
    id: 'getAggregatedServiceDataAnalyticsMetricsIncidentsServices',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Created At Start',
        id: 'created_at_start',
        help: 'Accepts an ISO8601 DateTime string.  Any incidents with a created_at less than this value will be omitted from the results.  The maximum supported time range in conjunction with created_at_end is one year.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Created At End',
        id: 'created_at_end',
        help: 'Accepts an ISO8601 DateTime string.  Any incidents with a created_at greater than or equal to this value will be omitted from the results.  The maximum supported time range in conjunction with created_at_start is one year.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analytics Model.Filters.Urgency',
        id: 'urgency',
        help: 'Any incidents whose urgency does not match the provided string will be omitted from the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analytics Model.Filters.Major',
        id: 'major',
        help: 'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Team Ids',
        id: 'team_ids',
        help: 'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Service Ids',
        id: 'service_ids',
        help: 'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Priority Ids',
        id: 'priority_ids',
        help: 'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Priority Names',
        id: 'priority_names',
        help: 'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Time Zone',
        id: 'time_zone',
        help: 'The time zone to use for the results and grouping.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Aggregate Unit',
        id: 'aggregate_unit',
        help: 'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel'
        ]
      }
    ],
    queryFunction: () => `/analytics/metrics/incidents/services`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get aggregated team data',
    subtitle: 'Provides aggregated metrics for incidents aggregated into units of time by team.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Some metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/pagerduty-analytics).\nData can be aggregated by day, week or month in addition to by team, or provided just as a collection of aggregates for each team in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a \'range_start\' timestamp.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Analytics data is updated once per day. It takes up to 24 hours before new incidents appear in the Analytics API.\n',
    icon: pagerdutyLogo,
    id: 'getAggregatedTeamDataAnalyticsMetricsIncidentsTeams',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Created At Start',
        id: 'created_at_start',
        help: 'Accepts an ISO8601 DateTime string.  Any incidents with a created_at less than this value will be omitted from the results.  The maximum supported time range in conjunction with created_at_end is one year.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Created At End',
        id: 'created_at_end',
        help: 'Accepts an ISO8601 DateTime string.  Any incidents with a created_at greater than or equal to this value will be omitted from the results.  The maximum supported time range in conjunction with created_at_start is one year.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analytics Model.Filters.Urgency',
        id: 'urgency',
        help: 'Any incidents whose urgency does not match the provided string will be omitted from the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analytics Model.Filters.Major',
        id: 'major',
        help: 'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Team Ids',
        id: 'team_ids',
        help: 'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Service Ids',
        id: 'service_ids',
        help: 'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Priority Ids',
        id: 'priority_ids',
        help: 'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Filters.Priority Names',
        id: 'priority_names',
        help: 'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel',
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Time Zone',
        id: 'time_zone',
        help: 'The time zone to use for the results and grouping.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Analyticsmodel.Aggregate Unit',
        id: 'aggregate_unit',
        help: 'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AnalyticsModel'
        ]
      }
    ],
    queryFunction: () => `/analytics/metrics/incidents/teams`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get raw data - multiple incidents',
    subtitle: 'Provides enriched incident data and metrics for multiple incidents.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Some metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/pagerduty-analytics).\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Analytics data is updated once per day. It takes up to 24 hours before new incidents appear in the Analytics API.\n',
    icon: pagerdutyLogo,
    id: 'getRawDataMultipleIncidentsAnalyticsRawIncidents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Created At Start',
        id: 'created_at_start',
        help: 'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Created At End',
        id: 'created_at_end',
        help: 'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Urgency',
        id: 'urgency',
        help: 'Filters the result, showing only the incidents where urgency matches the filter value.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Major',
        id: 'major',
        help: 'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Team Ids',
        id: 'team_ids',
        help: 'An array of team IDs. Only results related to these teams will be returned. Account must have the teams ability to use this parameter.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Service Ids',
        id: 'service_ids',
        help: 'An array of service IDs. Only results related to these services will be returned.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Priority Ids',
        id: 'priority_ids',
        help: 'The priority_ids filter applied to the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Filters.Priority Names',
        id: 'priority_names',
        help: 'The priority_names filter applied to the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'filters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor to indicate the reference point that the results should follow',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor to indicate the reference point that the results should precede',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Order',
        id: 'order',
        help: 'The order the results;  asc for ascending, desc for descending. Defaults to \'desc\'.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'The column to use for ordering the results. Defaults to \'created_at\'.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Time Zone',
        id: 'time_zone',
        help: 'The time zone to use for the results.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: () => `/analytics/raw/incidents`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get raw data - single incident',
    subtitle: 'Provides enriched incident data and metrics for a single incident.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Some metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/pagerduty-analytics).\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n<!-- theme: info -->\n> **Note:** Analytics data is updated once per day. It takes up to 24 hours before new incidents appear in the Analytics API.\n',
    icon: pagerdutyLogo,
    id: 'getRawDataSingleIncidentAnalyticsRawIncidentsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/analytics/raw/incidents/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List audit records',
    subtitle: 'List audit trail records matching provided query params or default criteria.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nOnly admins, account owners, or global API tokens on PagerDuty account [pricing plans](https://www.pagerduty.com/pricing) with the \'Audit Trail\' feature can access this endpoint.\n\nFor other role based access to audit records by resource ID, see the resource\'s API documentation.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n',
    icon: pagerdutyLogo,
    id: 'listAuditRecordsAuditRecords',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.cursorLimit,
      parameters.cursorCursor,
      parameters.auditSince,
      parameters.auditUntil,
      parameters.auditRootResourceTypes,
      parameters.auditActorType,
      parameters.auditActorId,
      parameters.auditMethodType,
      parameters.auditMethodTruncatedToken,
      parameters.auditActions
    ],
    queryFunction: () => `/audit/records`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Business Services',
    subtitle: 'List existing Business Services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#business-services)\n',
    icon: pagerdutyLogo,
    id: 'listBusinessServicesBusinessServices',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal
    ],
    queryFunction: () => `/business_services`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a Business Service',
    subtitle: 'Create a new Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nThere is a limit of 5,000 business services per account. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#business-services)\n',
    icon: pagerdutyLogo,
    id: 'createABusinessServiceBusinessServices',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Business Service.Name',
        id: 'name',
        help: 'The name of the Business Service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'business_service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Business Service.Description',
        id: 'description',
        help: 'The description of the Business Service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'business_service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Business Service.Point Of Contact',
        id: 'point_of_contact',
        help: 'The owner of the Business Service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'business_service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Business Service.Team.Id',
        id: 'id',
        help: 'The Team ID',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'business_service',
          'team'
        ]
      }
    ],
    queryFunction: () => `/business_services`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a Business Service',
    subtitle: 'Get details about an existing Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#business-services)\n',
    icon: pagerdutyLogo,
    id: 'getABusinessServiceBusinessServicesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/business_services/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create Business Service Account Subscription',
    subtitle: 'Subscribe your Account to a Business Service.',
    icon: pagerdutyLogo,
    id: 'createBusinessServiceAccountSubscriptionBusinessServicesIdAccountSubscription',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/business_services/${id}/account_subscription`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List Business Service Subscribers',
    subtitle: 'Retrieve a list of Notification Subscribers on the Business Service.\n\n<!-- theme: warning -->\n> Users must be added through `POST /business_services/{id}/subscribers` to be returned from this endpoint.',
    icon: pagerdutyLogo,
    id: 'listBusinessServiceSubscribersBusinessServicesIdSubscribers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/business_services/${id}/subscribers`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create Business Service Subscribers',
    subtitle: 'Subscribe the given entities to the given Business Service.',
    icon: pagerdutyLogo,
    id: 'createBusinessServiceSubscribersBusinessServicesIdSubscribers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribers',
        id: 'subscribers',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/business_services/${id}/subscribers`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List the supporting Business Services for the given Business Service Id, sorted by impacted status.',
    subtitle: 'Retrieve of Business Services that support the given Business Service sorted by highest Impact with `status` included.\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'listTheSupportingBusinessServicesForTheGivenBusinessServiceIdSortedByImpactedStatusBusinessServicesIdSupportingServicesImpacts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.impactsAdditionalFields,
      parameters.ids
    ],
    queryFunction: (id) => `/business_services/${id}/supporting_services/impacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Remove Business Service Subscribers',
    subtitle: 'Unsubscribes the matching Subscribers from a Business Service.',
    icon: pagerdutyLogo,
    id: 'removeBusinessServiceSubscribersBusinessServicesIdUnsubscribe',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribers',
        id: 'subscribers',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/business_services/${id}/unsubscribe`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List Impactors affecting Business Services',
    subtitle: 'Retrieve a list of Impactors for the top-level Business Services on the account. Impactors are currently limited to Incidents.\n\nThis endpoint does not return an exhaustive list of Impactors but rather provides access to the highest priority Impactors for the Business Services in question up to the limit of 200.\n\nTo get Impactors for a specific set of Business Services, use the `ids[]` parameter.\n\nThe returned Impactors are sorted first by priority and secondarily by their creation date.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'listImpactorsAffectingBusinessServicesBusinessServicesImpactors',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.ids
    ],
    queryFunction: () => `/business_services/impactors`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Business Services sorted by impacted status',
    subtitle: 'Retrieve a list top-level Business Services sorted by highest Impact with `status` included.\nWhen called without the `ids[]` parameter, this endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'listBusinessServicesSortedByImpactedStatusBusinessServicesImpacts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.impactsAdditionalFields,
      parameters.ids
    ],
    queryFunction: () => `/business_services/impacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the global priority threshold for a Business Service to be considered impacted by an Incident',
    subtitle: 'Retrieves the priority threshold information for an account.  Currently, there is a `global_threshold` that can be set for the account.  Incidents that have a priority meeting or exceeding this threshold will be considered impacting on any Business Service that depends on the Service to which the Incident belongs.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'getTheGlobalPriorityThresholdForABusinessServiceToBeConsideredImpactedByAnIncidentBusinessServicesPriorityThresholds',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: () => `/business_services/priority_thresholds`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Change Events',
    subtitle: 'List all of the existing Change Events.\n',
    icon: pagerdutyLogo,
    id: 'listChangeEventsChangeEvents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.teamIds,
      parameters.integrationIds,
      parameters.changeSince,
      parameters.changeUntil
    ],
    queryFunction: () => `/change_events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a Change Event',
    subtitle: 'Sending Change Events is documented as part of the V2 Events API. See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api).\n',
    icon: pagerdutyLogo,
    id: 'createAChangeEventChangeEvents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: () => `/change_events`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a Change Event',
    subtitle: 'Get details about an existing Change Event.\n',
    icon: pagerdutyLogo,
    id: 'getAChangeEventChangeEventsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/change_events/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List escalation policies',
    subtitle: 'List all of the existing escalation policies.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#escalation-policies)\n',
    icon: pagerdutyLogo,
    id: 'listEscalationPoliciesEscalationPolicies',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.query,
      parameters.userIdsEscalationPolicies,
      parameters.teamIds,
      parameters.includeEscalationPolicy,
      parameters.sortByEscalationPolicy
    ],
    queryFunction: () => `/escalation_policies`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an escalation policy',
    subtitle: 'Creates a new escalation policy. At least one escalation rule must be provided.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#escalation-policies)\n',
    icon: pagerdutyLogo,
    id: 'createAnEscalationPolicyEscalationPolicies',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Escalation Policy.Escalationpolicy.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Escalation Policy.Escalationpolicy.Name',
        id: 'name',
        help: 'The name of the escalation policy.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Escalation Policy.Escalationpolicy.Escalation Rules',
        id: 'escalation_rules',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.Description',
        id: 'description',
        help: 'Escalation policy description.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.Num Loops',
        id: 'num_loops',
        help: 'The number of times the escalation policy will repeat after reaching the end of its escalation.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.On Call Handoff Notifications',
        id: 'on_call_handoff_notifications',
        help: 'Determines how on call handoff notifications will be sent for users on the escalation policy. Defaults to \'if_has_services\'.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.Services',
        id: 'services',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Escalation Policy.Escalationpolicy.Teams',
        id: 'teams',
        help: 'Teams associated with the policy. Account must have the `teams` ability to use this parameter.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'escalation_policy',
          'EscalationPolicy'
        ]
      }
    ],
    queryFunction: () => `/escalation_policies`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get an escalation policy',
    subtitle: 'Get information about an existing escalation policy and its rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#escalation-policies)\n',
    icon: pagerdutyLogo,
    id: 'getAnEscalationPolicyEscalationPoliciesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeEscalationPolicy
    ],
    queryFunction: (id) => `/escalation_policies/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List audit records for an escalation policy',
    subtitle: 'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n',
    icon: pagerdutyLogo,
    id: 'listAuditRecordsForAnEscalationPolicyEscalationPoliciesIdAuditRecords',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.cursorLimit,
      parameters.cursorCursor,
      parameters.auditSince,
      parameters.auditUntil
    ],
    queryFunction: (id) => `/escalation_policies/${id}/audit/records`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Event Orchestrations',
    subtitle: 'List all Global Event Orchestrations on an Account.\n\nGlobal Event Orchestrations allow you define a set of Event Rules, so that when you ingest events using the Orchestration\'s Routing Key your events will be routed to the correct Service, based on the event\'s content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#event-orchestrations)\n',
    icon: pagerdutyLogo,
    id: 'listEventOrchestrationsEventOrchestrations',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.sortByEventOrchestration
    ],
    queryFunction: () => `/event_orchestrations`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an Orchestration',
    subtitle: 'Get a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Event Rules, so that when you ingest events using the Orchestration\'s Routing Key your events will be routed to the correct Service, based on the event\'s content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#event-orchestrations)\n',
    icon: pagerdutyLogo,
    id: 'getAnOrchestrationEventOrchestrationsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/event_orchestrations/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an Orchestration',
    subtitle: 'Create a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Event Rules, so that when you ingest events using the Orchestration\'s Routing Key your events will be routed to the correct Service, based on the event\'s content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#event-orchestrations)\n',
    icon: pagerdutyLogo,
    id: 'createAnOrchestrationEventOrchestrationsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Id',
        id: 'id',
        help: 'ID of the Orchestration.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Self',
        id: 'self',
        help: 'The API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Name',
        id: 'name',
        help: 'Name of the Orchestration.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Description',
        id: 'description',
        help: 'A description of this Orchestration\'s purpose.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Team.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'team'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Team.Type',
        id: 'type',
        help: 'A string that determines the schema of the object',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'team'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Team.Self',
        id: 'self',
        help: 'The API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'team'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Integrations',
        id: 'integrations',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Routes',
        id: 'routes',
        help: 'Number of different Service Orchestration being routed to',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Created At',
        id: 'created_at',
        help: 'The date the Orchestration was created at.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Created By.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'created_by'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Created By.Type',
        id: 'type',
        help: 'A string that determines the schema of the object',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'created_by'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Created By.Self',
        id: 'self',
        help: 'The API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'created_by'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Updated At',
        id: 'updated_at',
        help: 'The date the Orchestration was last updated.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Updated By.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'updated_by'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Updated By.Type',
        id: 'type',
        help: 'A string that determines the schema of the object',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'updated_by'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration.Orchestration.Updated By.Self',
        id: 'self',
        help: 'The API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration',
          'updated_by'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Orchestration. Orchestration.Version',
        id: 'version',
        help: 'Version of the Orchestration.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'orchestration',
          'Orchestration'
        ]
      }
    ],
    queryFunction: (id) => `/event_orchestrations/${id}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get the Router for a Global Event Orchestration',
    subtitle: 'Get a Global Event Orchestration\'s Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn\'t match any rules, it\'ll be sent to service specified in as the `catch_all` or the \'Unrouted\' Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#event-orchestrations)\n',
    icon: pagerdutyLogo,
    id: 'getTheRouterForAGlobalEventOrchestrationEventOrchestrationsIdRouter',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/event_orchestrations/${id}/router`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the Unrouted Orchestration for a Global Event Orchestration',
    subtitle: 'Get a Global Event Orchestration\'s Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don\'t match any rules in the Orchestration\'s Router.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \'start\' set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#event-orchestrations)\n',
    icon: pagerdutyLogo,
    id: 'getTheUnroutedOrchestrationForAGlobalEventOrchestrationEventOrchestrationsIdUnrouted',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/event_orchestrations/${id}/unrouted`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the Service Orchestration for a Service',
    subtitle: 'Get a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the \'start\' set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#event-orchestrations)\n',
    icon: pagerdutyLogo,
    id: 'getTheServiceOrchestrationForAServiceEventOrchestrationsServicesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/event_orchestrations/services/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the Service Orchestration active status for a Service',
    subtitle: 'Get a Service Orchestration\'s active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#event-orchestrations)\n',
    icon: pagerdutyLogo,
    id: 'getTheServiceOrchestrationActiveStatusForAServiceEventOrchestrationsServicesIdActive',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/event_orchestrations/services/${id}/active`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List extension schemas',
    subtitle: 'List all extension schemas.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#extension-schemas)\n',
    icon: pagerdutyLogo,
    id: 'listExtensionSchemasExtensionSchemas',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal
    ],
    queryFunction: () => `/extension_schemas`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an extension vendor',
    subtitle: 'Get details about one specific extension vendor.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#extension-schemas)\n',
    icon: pagerdutyLogo,
    id: 'getAnExtensionVendorExtensionSchemasId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/extension_schemas/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List extensions',
    subtitle: 'List existing extensions.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#extensions)\n',
    icon: pagerdutyLogo,
    id: 'listExtensionsExtensions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.query,
      parameters.extensionObjectId,
      parameters.extensionSchemaId,
      parameters.includeExtensions
    ],
    queryFunction: () => `/extensions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an extension',
    subtitle: 'Create a new Extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#extensions)\n',
    icon: pagerdutyLogo,
    id: 'createAnExtensionExtensions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Extension. Extension.Name',
        id: 'name',
        help: 'The name of the extension.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Extension.Extension.Extension Objects',
        id: 'extension_objects',
        help: 'The objects for which the extension applies',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension. Extension.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension. Extension.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension. Extension.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension. Extension.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension. Extension.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Endpoint Url',
        id: 'endpoint_url',
        help: 'The url of the extension.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Extension Schema.Extensionschemareference.Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          'extension_schema',
          'ExtensionSchemaReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Extension Schema.Extensionschemareference.Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          'extension_schema',
          'ExtensionSchemaReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Extension Schema.Extensionschemareference.Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          'extension_schema',
          'ExtensionSchemaReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Extension Schema.Extensionschemareference.Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          'extension_schema',
          'ExtensionSchemaReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Extension Schema.Extensionschemareference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          'extension_schema',
          'ExtensionSchemaReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Extension Schema.Extensionschemareference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension',
          'extension_schema',
          'ExtensionSchemaReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension.Extension.Temporarily Disabled',
        id: 'temporarily_disabled',
        help: 'Whether or not this extension is temporarily disabled; for example, a webhook extension that is repeatedly rejected by the server.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'extension',
          'Extension'
        ]
      }
    ],
    queryFunction: () => `/extensions`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get an extension',
    subtitle: 'Get details about an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#extensions)\n',
    icon: pagerdutyLogo,
    id: 'getAnExtensionExtensionsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeExtensionsId
    ],
    queryFunction: (id) => `/extensions/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Enable an extension',
    subtitle: 'Enable an extension that is temporarily disabled. (This API does not require a request body.)\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#extensions)\n',
    icon: pagerdutyLogo,
    id: 'enableAnExtensionExtensionsIdEnable',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/extensions/${id}/enable`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List incidents',
    subtitle: 'List existing incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'listIncidentsIncidents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.dateRange,
      parameters.incidentKey,
      parameters.incidentServices,
      parameters.teamIds,
      parameters.incidentAssignedToUser,
      parameters.incidentUrgencies,
      parameters.timeZone,
      parameters.statusesIncidents,
      parameters.sortByIncidents,
      parameters.includeIncidents,
      parameters.sinceIncidents,
      parameters.untilIncidents
    ],
    queryFunction: () => `/incidents`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an Incident',
    subtitle: 'Create an incident synchronously without a corresponding event from a monitoring service.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'createAnIncidentIncidents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Incident.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Incident.Title',
        id: 'title',
        help: 'A succinct description of the nature, symptoms, cause, or effect of the incident.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Incident.Body. Incident Body.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'body',
          'IncidentBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Service. Service Reference. Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Service. Service Reference. Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Service. Service Reference. Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Service. Service Reference. Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Service.Servicereference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Service. Service Reference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'service',
          'ServiceReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Priority. Priority Reference. Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'priority',
          'PriorityReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Priority. Priority Reference. Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'priority',
          'PriorityReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Priority. Priority Reference. Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'priority',
          'PriorityReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Priority. Priority Reference. Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'priority',
          'PriorityReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Priority.Priorityreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'priority',
          'PriorityReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Priority. Priority Reference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'priority',
          'PriorityReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Urgency',
        id: 'urgency',
        help: 'The urgency of the incident',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Body. Incident Body.Details',
        id: 'details',
        help: 'Additional incident details.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'body',
          'IncidentBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Incident Key',
        id: 'incident_key',
        help: 'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Assignments',
        id: 'assignments',
        help: 'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Escalation Policy.Escalationpolicyreference.Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Escalation Policy.Escalationpolicyreference.Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Escalation Policy.Escalationpolicyreference.Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Escalation Policy.Escalationpolicyreference.Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Escalation Policy.Escalationpolicyreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Escalation Policy.Escalationpolicyreference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'escalation_policy',
          'EscalationPolicyReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Conference Bridge.Conferencebridge.Conference Number',
        id: 'conference_number',
        help: 'The phone number of the conference call for the conference bridge. Phone numbers should be formatted like +1 415-555-1212,,,,1234#, where a comma (,) represents a one-second wait and pound (#) completes access code input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'conference_bridge',
          'ConferenceBridge'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Conference Bridge.Conferencebridge.Conference Url',
        id: 'conference_url',
        help: 'An URL for the conference bridge. This could be a link to a web conference or Slack channel.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'conference_bridge',
          'ConferenceBridge'
        ]
      }
    ],
    queryFunction: () => `/incidents`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get an incident',
    subtitle: 'Show detailed information about an incident. Accepts either an incident id, or an incident number.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'getAnIncidentIncidentsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/incidents/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List alerts for an incident',
    subtitle: 'List alerts for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'listAlertsForAnIncidentIncidentsIdAlerts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.id,
      parameters.alertKey,
      parameters.statusesIncidentAlerts,
      parameters.sortByIncidentAlerts,
      parameters.includeIncidentAlerts
    ],
    queryFunction: (id) => `/incidents/${id}/alerts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an alert',
    subtitle: 'Show detailed information about an alert. Accepts an alert id.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'getAnAlertIncidentsIdAlertsAlertId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.alertId
    ],
    queryFunction: (id,alertId) => `/incidents/${id}/alerts/${alertId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Business Services impacted by the given Incident',
    subtitle: 'Retrieve a list of Business Services that are being impacted by the given Incident.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'listBusinessServicesImpactedByTheGivenIncidentIncidentsIdBusinessServicesImpacts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/incidents/${id}/business_services/impacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List log entries for an incident',
    subtitle: 'List log entries for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA Log Entry are a record of all events on your account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'listLogEntriesForAnIncidentIncidentsIdLogEntries',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.id,
      parameters.timeZone,
      parameters.since,
      parameters.until,
      parameters.logEntryIsOverview,
      parameters.includeLogEntry
    ],
    queryFunction: (id) => `/incidents/${id}/log_entries`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List notes for an incident',
    subtitle: 'List existing notes for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'listNotesForAnIncidentIncidentsIdNotes',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/incidents/${id}/notes`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a note on an incident',
    subtitle: 'Create a new note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 2000 notes can be added to an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'createANoteOnAnIncidentIncidentsIdNotes',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Note.Content',
        id: 'content',
        help: 'The note content',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'note'
        ]
      }
    ],
    queryFunction: (id) => `/incidents/${id}/notes`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Outlier Incident',
    subtitle: 'Gets Outlier Incident information for a given Incident on its Service.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#outlier-incident)\n',
    icon: pagerdutyLogo,
    id: 'getOutlierIncidentIncidentsIdOutlierIncident',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.since,
      parameters.additionalDetails
    ],
    queryFunction: (id) => `/incidents/${id}/outlier_incident`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Past Incidents',
    subtitle: 'Past Incidents returns Incidents within the past 6 months that have similar metadata and were generated on the same Service as the parent Incident. By default, 5 Past Incidents are returned. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#past_incidents)\n',
    icon: pagerdutyLogo,
    id: 'getPastIncidentsIncidentsIdPastIncidents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.pastIncidentsLimit,
      parameters.pastIncidentsTotal
    ],
    queryFunction: (id) => `/incidents/${id}/past_incidents`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List related Change Events for an Incident',
    subtitle: 'List related Change Events for an Incident, as well as the reason these changes are correlated with the incident.\n\nChange events represent service changes such as deploys, build completion, and configuration changes, providing information that is critical during incident triage or hypercare. For more information on change events, see [Change Events](https://support.pagerduty.com/docs/change-events).\n\nThe Change Correlation feature provides incident responders with recent change events that are most relevant to that incident. Change Correlation informs the responder why a particular change event was surfaced and correlated to an incident based on three key factors which include time, related service, or intelligence (machine learning).',
    icon: pagerdutyLogo,
    id: 'listRelatedChangeEventsForAnIncidentIncidentsIdRelatedChangeEvents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.offsetLimit
    ],
    queryFunction: (id) => `/incidents/${id}/related_change_events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Related Incidents',
    subtitle: 'Returns the 20 most recent Related Incidents that are impacting other Responders and Services. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#related_incidents)\n',
    icon: pagerdutyLogo,
    id: 'getRelatedIncidentsIncidentsIdRelatedIncidents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.additionalDetails
    ],
    queryFunction: (id) => `/incidents/${id}/related_incidents`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a responder request for an incident',
    subtitle: 'Send a new responder request for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'createAResponderRequestForAnIncidentIncidentsIdResponderRequests',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Requester Id',
        id: 'requester_id',
        help: 'The user id of the requester.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Message',
        id: 'message',
        help: 'The message sent with the responder request.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Responder Request Targets',
        id: 'responder_request_targets',
        help: 'The array of targets the responder request is sent to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/incidents/${id}/responder_requests`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Snooze an incident',
    subtitle: 'Snooze an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'snoozeAnIncidentIncidentsIdSnooze',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Duration',
        id: 'duration',
        help: 'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the \'triggered\' state.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/incidents/${id}/snooze`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a status update on an incident',
    subtitle: 'Create a new status update for the specified incident. Optionally pass `subject` and `html_message` properties in the request body to override the email notification that gets sent.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#incidents)\n',
    icon: pagerdutyLogo,
    id: 'createAStatusUpdateOnAnIncidentIncidentsIdStatusUpdates',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Message',
        id: 'message',
        help: 'The message to be posted as a status update.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Subject',
        id: 'subject',
        help: 'The subject to be sent for the custom html email status update. Required if sending custom html email.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Html Message',
        id: 'html_message',
        help: 'The html content to be sent for the custom html email status update. Required if sending custom html email.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/incidents/${id}/status_updates`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List Notification Subscribers',
    subtitle: 'Retrieve a list of Notification Subscribers on the Incident.\n\n<!-- theme: warning -->\n> Users must be added through `POST /incident/{id}/status_updates/subscribers` to be returned from this endpoint.',
    icon: pagerdutyLogo,
    id: 'listNotificationSubscribersIncidentsIdStatusUpdatesSubscribers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/incidents/${id}/status_updates/subscribers`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Add Notification Subscribers',
    subtitle: 'Subscribe the given entities to Incident Status Update Notifications.',
    icon: pagerdutyLogo,
    id: 'addNotificationSubscribersIncidentsIdStatusUpdatesSubscribers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribers',
        id: 'subscribers',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/incidents/${id}/status_updates/subscribers`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Remove Notification Subscriber',
    subtitle: 'Unsubscribes the matching Subscribers from Incident Status Update Notifications.',
    icon: pagerdutyLogo,
    id: 'removeNotificationSubscriberIncidentsIdStatusUpdatesUnsubscribe',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribers',
        id: 'subscribers',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/incidents/${id}/status_updates/unsubscribe`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List log entries',
    subtitle: 'List all of the incident log entries across the entire account.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#log-entries)\n',
    icon: pagerdutyLogo,
    id: 'listLogEntriesLogEntries',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.timeZone,
      parameters.since,
      parameters.until,
      parameters.logEntryIsOverview,
      parameters.includeLogEntry,
      parameters.teamIds
    ],
    queryFunction: () => `/log_entries`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a log entry',
    subtitle: 'Get details for a specific incident log entry. This method provides additional information you can use to get at raw event data.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#log-entries)\n',
    icon: pagerdutyLogo,
    id: 'getALogEntryLogEntriesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.timeZone,
      parameters.id,
      parameters.includeLogEntry
    ],
    queryFunction: (id) => `/log_entries/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List maintenance windows',
    subtitle: 'List existing maintenance windows, optionally filtered by service and/or team, or whether they are from the past, present or future.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#maintenance-windows)\n',
    icon: pagerdutyLogo,
    id: 'listMaintenanceWindowsMaintenanceWindows',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.query,
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.teamIds,
      parameters.services,
      parameters.includeMaintenanceWindow,
      parameters.filterMaintenanceWindows
    ],
    queryFunction: () => `/maintenance_windows`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a maintenance window',
    subtitle: 'Create a new maintenance window for the specified services. No new incidents will be created for a service that is in maintenance.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#maintenance-windows)\n',
    icon: pagerdutyLogo,
    id: 'createAMaintenanceWindowMaintenanceWindows',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Maintenance Window.Maintenancewindow.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Maintenance Window.Maintenancewindow.Start Time',
        id: 'start_time',
        help: 'This maintenance window\'s start time. This is when the services will stop creating incidents. If this date is in the past, it will be updated to be the current time.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Maintenance Window.Maintenancewindow.End Time',
        id: 'end_time',
        help: 'This maintenance window\'s end time. This is when the services will start creating incidents again. This date must be in the future and after the `start_time`.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Maintenance Window.Maintenancewindow.Services',
        id: 'services',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Sequence Number',
        id: 'sequence_number',
        help: 'The order in which the maintenance window was created.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Description',
        id: 'description',
        help: 'A description for this maintenance window.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Created By.Userreference.Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          'created_by',
          'UserReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Created By.Userreference.Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          'created_by',
          'UserReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Created By.Userreference.Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          'created_by',
          'UserReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Created By.Userreference.Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          'created_by',
          'UserReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Created By.Userreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          'created_by',
          'UserReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Created By.Userreference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow',
          'created_by',
          'UserReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Maintenance Window.Maintenancewindow.Teams',
        id: 'teams',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'maintenance_window',
          'MaintenanceWindow'
        ]
      }
    ],
    queryFunction: () => `/maintenance_windows`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a maintenance window',
    subtitle: 'Get an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#maintenance-windows)\n',
    icon: pagerdutyLogo,
    id: 'getAMaintenanceWindowMaintenanceWindowsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeMaintenanceWindow
    ],
    queryFunction: (id) => `/maintenance_windows/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List notifications',
    subtitle: 'List notifications for a given time range, optionally filtered by type (sms_notification, email_notification, phone_notification, or push_notification).\n\nA Notification is created when an Incident is triggered or escalated.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#notifications)\n',
    icon: pagerdutyLogo,
    id: 'listNotificationsNotifications',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.timeZone,
      parameters.sinceNotifications,
      parameters.untilNotifications,
      parameters.filterNotifications,
      parameters.includeNotifications
    ],
    queryFunction: () => `/notifications`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all of the on-calls',
    subtitle: 'List the on-call entries during a given time range.\n\nAn on-call represents a contiguous unit of time for which a User will be on call for a given Escalation Policy and Escalation Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#on-calls)\n',
    icon: pagerdutyLogo,
    id: 'listAllOfTheOnCallsOncalls',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.timeZone,
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.includeOncalls,
      parameters.userIdsOncalls,
      parameters.escalationPolicyIdsOncalls,
      parameters.scheduleIdsOncalls,
      parameters.sinceOncalls,
      parameters.untilOncalls,
      parameters.earliestOncalls
    ],
    queryFunction: () => `/oncalls`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Paused Incident Reporting on Alerts',
    subtitle: 'Returns the 5 most recent alerts that were triggered after being paused and the 5 most recent alerts that were resolved after being paused for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#paused-incident-reports)\n',
    icon: pagerdutyLogo,
    id: 'getPausedIncidentReportingOnAlertsPausedIncidentReportsAlerts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.since,
      parameters.until,
      parameters.pausedIncidentReportsServiceId,
      parameters.pausedIncidentReportsSuspendedBy
    ],
    queryFunction: () => `/paused_incident_reports/alerts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Paused Incident Reporting counts',
    subtitle: 'Returns reporting counts for paused Incident usage for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#paused-incident-reports)\n',
    icon: pagerdutyLogo,
    id: 'getPausedIncidentReportingCountsPausedIncidentReportsCounts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.since,
      parameters.until,
      parameters.pausedIncidentReportsServiceId,
      parameters.pausedIncidentReportsSuspendedBy
    ],
    queryFunction: () => `/paused_incident_reports/counts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List priorities',
    subtitle: 'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident. This feature is only available on Standard and Enterprise plans.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#priorities)\n',
    icon: pagerdutyLogo,
    id: 'listPrioritiesPriorities',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal
    ],
    queryFunction: () => `/priorities`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Response Plays',
    subtitle: 'List all of the existing Response Plays.\n\nResponse Plays allow you to create packages of Incident Actions that can be applied during an Incident\'s life cycle.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#response-plays)\n\nWhen using a Global API token, the `From` header is required.\n',
    icon: pagerdutyLogo,
    id: 'listResponsePlaysResponsePlays',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.query,
      parameters.filterForManualRun
    ],
    queryFunction: () => `/response_plays`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a Response Play',
    subtitle: 'Creates a new Response Plays.\n\nResponse Plays allow you to create packages of Incident Actions that can be applied during an Incident\'s life cycle.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#response-plays)\n',
    icon: pagerdutyLogo,
    id: 'createAResponsePlayResponsePlays',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Name',
        id: 'name',
        help: 'The name of the response play.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Description',
        id: 'description',
        help: 'The description of the response play.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Team',
        id: 'team',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Subscribers',
        id: 'subscribers',
        help: 'An array containing the users and/or teams to be added as subscribers to any incident on which this response play is run.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Subscribers Message',
        id: 'subscribers_message',
        help: 'The content of the notification that will be sent to all incident subscribers upon the running of this response play. Note that this includes any users who may have already been subscribed to the incident prior to the running of this response play. If empty, no notifications will be sent.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Responders',
        id: 'responders',
        help: 'An array containing the users and/or escalation policies to be requested as responders to any incident on which this response play is run.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Responders Message',
        id: 'responders_message',
        help: 'The message body of the notification that will be sent to this response play\'s set of responders. If empty, a default response request notification will be sent.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Runnability',
        id: 'runnability',
        help: 'String representing how this response play is allowed to be run. Valid options are:\n  - `services`: This response play cannot be manually run by any users. It will run automatically for new incidents triggered on any services that are configured with this response play.\n  - `teams`: This response play can be run manually on an incident only by members of its configured team. This option can only be selected when the `team` property for this response play is not empty.\n  - `responders`: This response play can be run manually on an incident by any responders in this account.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Conference Number',
        id: 'conference_number',
        help: 'The telephone number that will be set as the conference number for any incident on which this response play is run.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Conference Url',
        id: 'conference_url',
        help: 'The URL that will be set as the conference URL for any incident on which this response play is run.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Response Play.Responseplay.Conference Type',
        id: 'conference_type',
        help: 'This field has three possible values and indicates how the response play was created.\n  - `none` : The response play had no conference_number or conference_url set at time of creation.\n  - `manual` : The response play had one or both of conference_number and conference_url set at time of creation.\n  - `zoom` : Customers with the Zoom-Integration Entitelment can use this value to dynamicly configure conference number and url for zoom',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'response_play',
          'ResponsePlay'
        ]
      }
    ],
    queryFunction: () => `/response_plays`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a Response Play',
    subtitle: 'Get details about an existing Response Play.\n\nResponse Plays allow you to create packages of Incident Actions that can be applied during an Incident\'s life cycle.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#response-plays)\n\nWhen using a Global API token, the `From` header is required.',
    icon: pagerdutyLogo,
    id: 'getAResponsePlayResponsePlaysId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/response_plays/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Run a response play',
    subtitle: 'Run a specified response play on a given incident.\n\nResponse Plays are a package of Incident Actions that can be applied during an Incident\'s life cycle.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#response-plays)\n',
    icon: pagerdutyLogo,
    id: 'runAResponsePlayResponsePlaysResponsePlayIdRun',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Incident. Incident Reference. Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'IncidentReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident. Incident Reference. Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'IncidentReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident. Incident Reference. Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'IncidentReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident. Incident Reference. Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'IncidentReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident.Incidentreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'IncidentReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Incident. Incident Reference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'incident',
          'IncidentReference'
        ]
      }
    ],
    queryFunction: (responsePlayId) => `/response_plays/${responsePlayId}/run`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List Rulesets',
    subtitle: 'List all Rulesets.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#rulesets)\n',
    icon: pagerdutyLogo,
    id: 'listRulesetsRulesets',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal
    ],
    queryFunction: () => `/rulesets`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a Ruleset',
    subtitle: 'Create a new Ruleset.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#rulesets)\n',
    icon: pagerdutyLogo,
    id: 'createARulesetRulesets',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ruleset',
        id: 'ruleset',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: () => `/rulesets`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a Ruleset',
    subtitle: 'Get a Ruleset.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#rulesets)\n',
    icon: pagerdutyLogo,
    id: 'getARulesetRulesetsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/rulesets/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Event Rules',
    subtitle: 'List all Event Rules on a Ruleset.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept \'description\' or \'summary\' interchangeably as an extraction action target. Get and List on rules will always return \'summary\' as the target. If you are expecting \'description\' please change your automation code to expect \'summary\' instead.\n',
    icon: pagerdutyLogo,
    id: 'listEventRulesRulesetsIdRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.id
    ],
    queryFunction: (id) => `/rulesets/${id}/rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an Event Rule',
    subtitle: 'Create a new Event Rule.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept \'description\' or \'summary\' interchangeably as an extraction action target. Get and List on rules will always return \'summary\' as the target. If you are expecting \'description\' please change your automation code to expect \'summary\' instead.\n',
    icon: pagerdutyLogo,
    id: 'createAnEventRuleRulesetsIdRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Event Rule.Conditions.Operator',
        id: 'operator',
        help: 'Operator to combine sub-conditions.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'conditions'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Event Rule.Conditions.Subconditions',
        id: 'subconditions',
        help: 'Array of sub-conditions.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'conditions'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Eventrule.Time Frame.Active Between.Start Time',
        id: 'start_time',
        help: 'The start time in milliseconds.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'time_frame',
          'active_between'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Eventrule.Time Frame.Active Between.End Time',
        id: 'end_time',
        help: 'End time in milliseconds.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'time_frame',
          'active_between'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Eventrule.Time Frame.Scheduled Weekly.Start Time',
        id: 'start_time',
        help: 'The amount of milliseconds into the day at which the window starts.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Eventrule.Time Frame.Scheduled Weekly.Duration',
        id: 'duration',
        help: 'The duration of the window in milliseconds.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Eventrule.Time Frame.Scheduled Weekly.Timezone',
        id: 'timezone',
        help: 'The timezone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Eventrule.Time Frame.Scheduled Weekly.Weekdays',
        id: 'weekdays',
        help: 'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Event Rule.Id',
        id: 'id',
        help: 'ID of the Event Rule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Event Rule.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Event Rule.Disabled',
        id: 'disabled',
        help: 'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Event Rule.Variables',
        id: 'variables',
        help: '[Early Access] Populate variables from event payloads and use those variables in other event actions.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Event Rule.Position',
        id: 'position',
        help: 'Position/index of the Event Rule in the Ruleset.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching rule is found.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule.Eventrule.Catch All',
        id: 'catch_all',
        help: 'Indicates whether the Event Rule is the last Event Rule of the Ruleset that serves as a catch-all. It has limited functionality compared to other rules and always matches.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Event Rule.Actions',
        id: 'actions',
        help: 'When an event matches this rule, the actions that will be taken to change the resulting alert and incident.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'EventRule'
        ]
      }
    ],
    queryFunction: (id) => `/rulesets/${id}/rules`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get an Event Rule',
    subtitle: 'Get an Event Rule.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept \'description\' or \'summary\' interchangeably as an extraction action target. Get and List on rules will always return \'summary\' as the target. If you are expecting \'description\' please change your automation code to expect \'summary\' instead.\n',
    icon: pagerdutyLogo,
    id: 'getAnEventRuleRulesetsIdRulesRuleId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.ruleId
    ],
    queryFunction: (id,ruleId) => `/rulesets/${id}/rules/${ruleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List schedules',
    subtitle: 'List the on-call schedules.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#schedules)\n',
    icon: pagerdutyLogo,
    id: 'listSchedulesSchedules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.query,
      parameters.includeSchedules
    ],
    queryFunction: () => `/schedules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a schedule',
    subtitle: 'Create a new on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#schedules)\n',
    icon: pagerdutyLogo,
    id: 'createAScheduleSchedules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule. Schedule.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule.Schedule.Time Zone',
        id: 'time_zone',
        help: 'The time zone of the schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule.Schedule.Final Schedule.Subschedule.Name',
        id: 'name',
        help: 'The name of the subschedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'final_schedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule.Schedule.Overrides Subschedule.Subschedule.Name',
        id: 'name',
        help: 'The name of the subschedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'overrides_subschedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Schedule Layers',
        id: 'schedule_layers',
        help: 'A list of schedule layers.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Name',
        id: 'name',
        help: 'The name of the schedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Description',
        id: 'description',
        help: 'The description of the schedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Final Schedule.Subschedule.Rendered Schedule Entries',
        id: 'rendered_schedule_entries',
        help: 'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'final_schedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Final Schedule.Subschedule.Rendered Coverage Percentage',
        id: 'rendered_coverage_percentage',
        help: 'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'final_schedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Overrides Subschedule.Subschedule.Rendered Schedule Entries',
        id: 'rendered_schedule_entries',
        help: 'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'overrides_subschedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Overrides Subschedule.Subschedule.Rendered Coverage Percentage',
        id: 'rendered_coverage_percentage',
        help: 'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'overrides_subschedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Escalation Policies',
        id: 'escalation_policies',
        help: 'An array of all of the escalation policies that uses this schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Users',
        id: 'users',
        help: 'An array of all of the users on the schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Teams',
        id: 'teams',
        help: 'An array of all of the teams on the schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      }
    ],
    queryFunction: () => `/schedules`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a schedule',
    subtitle: 'Show detailed information about a schedule, including entries for each layer and sub-schedule.',
    icon: pagerdutyLogo,
    id: 'getAScheduleSchedulesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.timeZone,
      parameters.scheduleSince,
      parameters.scheduleUntil,
      parameters.id
    ],
    queryFunction: (id) => `/schedules/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List audit records for a schedule',
    subtitle: 'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n',
    icon: pagerdutyLogo,
    id: 'listAuditRecordsForAScheduleSchedulesIdAuditRecords',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.cursorLimit,
      parameters.cursorCursor,
      parameters.auditSince,
      parameters.auditUntil
    ],
    queryFunction: (id) => `/schedules/${id}/audit/records`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List overrides',
    subtitle: 'List overrides for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#schedules)\n',
    icon: pagerdutyLogo,
    id: 'listOverridesSchedulesIdOverrides',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.sinceSchedules,
      parameters.untilSchedules,
      parameters.editableSchedules,
      parameters.overflowSchedules
    ],
    queryFunction: (id) => `/schedules/${id}/overrides`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create one or more overrides',
    subtitle: 'Create one or more overrides, each for a specific user covering a specified time range. If you create an override on top of an existing override, the last created override will have priority.\n\nA Schedule determines the time periods that users are On-Call.\n\nNote: An older implementation of this endpoint only supported creating a single ocverride per request. That functionality is still supported, but deprecated and may be removed in the future.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#schedules)\n',
    icon: pagerdutyLogo,
    id: 'createOneOrMoreOverridesSchedulesIdOverrides',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Overrides',
        id: 'overrides',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/schedules/${id}/overrides`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List users on call.',
    subtitle: 'List all of the users on call in a given schedule for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#schedules)\n',
    icon: pagerdutyLogo,
    id: 'listUsersOnCallSchedulesIdUsers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.since,
      parameters.until
    ],
    queryFunction: (id) => `/schedules/${id}/users`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Preview a schedule',
    subtitle: 'Preview what an on-call schedule would look like without saving it.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#schedules)\n',
    icon: pagerdutyLogo,
    id: 'previewAScheduleSchedulesPreview',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule. Schedule.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule.Schedule.Time Zone',
        id: 'time_zone',
        help: 'The time zone of the schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule.Schedule.Final Schedule.Subschedule.Name',
        id: 'name',
        help: 'The name of the subschedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'final_schedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Schedule.Schedule.Overrides Subschedule.Subschedule.Name',
        id: 'name',
        help: 'The name of the subschedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'overrides_subschedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Schedule Layers',
        id: 'schedule_layers',
        help: 'A list of schedule layers.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Name',
        id: 'name',
        help: 'The name of the schedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Description',
        id: 'description',
        help: 'The description of the schedule',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Final Schedule.Subschedule.Rendered Schedule Entries',
        id: 'rendered_schedule_entries',
        help: 'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'final_schedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Final Schedule.Subschedule.Rendered Coverage Percentage',
        id: 'rendered_coverage_percentage',
        help: 'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'final_schedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Overrides Subschedule.Subschedule.Rendered Schedule Entries',
        id: 'rendered_schedule_entries',
        help: 'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'overrides_subschedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Overrides Subschedule.Subschedule.Rendered Coverage Percentage',
        id: 'rendered_coverage_percentage',
        help: 'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule',
          'overrides_subschedule',
          'SubSchedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule.Schedule.Escalation Policies',
        id: 'escalation_policies',
        help: 'An array of all of the escalation policies that uses this schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Users',
        id: 'users',
        help: 'An array of all of the users on the schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Schedule. Schedule.Teams',
        id: 'teams',
        help: 'An array of all of the teams on the schedule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'schedule',
          'Schedule'
        ]
      }
    ],
    queryFunction: () => `/schedules/preview`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Associate service dependencies',
    subtitle: 'Create new dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nA service can have a maximum of 2,000 dependencies with a depth limit of 100. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#business-services)\n',
    icon: pagerdutyLogo,
    id: 'associateServiceDependenciesServiceDependenciesAssociate',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Relationships',
        id: 'relationships',
        help: 'List of all service dependencies to be created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: () => `/service_dependencies/associate`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Business Service dependencies',
    subtitle: 'Get all immediate dependencies of any Business Service.\n\nBusiness Services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#business-services)\n',
    icon: pagerdutyLogo,
    id: 'getBusinessServiceDependenciesServiceDependenciesBusinessServicesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/service_dependencies/business_services/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Disassociate service dependencies',
    subtitle: 'Disassociate dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#business-services)\n',
    icon: pagerdutyLogo,
    id: 'disassociateServiceDependenciesServiceDependenciesDisassociate',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Relationships',
        id: 'relationships',
        help: 'List of all service dependencies to be deleted.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: () => `/service_dependencies/disassociate`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get technical service dependencies',
    subtitle: 'Get all immediate dependencies of any technical service.\nTechnical services are also known as `services`.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#services)\n',
    icon: pagerdutyLogo,
    id: 'getTechnicalServiceDependenciesServiceDependenciesTechnicalServicesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/service_dependencies/technical_services/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List services',
    subtitle: 'List existing Services.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#services)\n',
    icon: pagerdutyLogo,
    id: 'listServicesServices',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.query,
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.teamIds,
      parameters.timeZone,
      parameters.sortByService,
      parameters.includeServices
    ],
    queryFunction: () => `/services`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a service',
    subtitle: 'Create a new service.\n\nIf `status` is included in the request, it must have a value of `active` when creating a new service. If a different status is required, make a second request to update the service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 25,000 services per account. If the limit is reached, the API will respond with an error. There is also a limit of 100,000 open Incidents per Service. If the limit is reached and `auto_resolve_timeout` is disabled (set to 0 or null), the `auto_resolve_timeout` property will automatically be set to  84600 (1 day).\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#services)\n',
    icon: pagerdutyLogo,
    id: 'createAServiceServices',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Service. Service.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.Name',
        id: 'name',
        help: 'The name of the service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.Description',
        id: 'description',
        help: 'The user-provided description of the service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Auto Resolve Timeout',
        id: 'auto_resolve_timeout',
        help: 'Time in seconds that an incident is automatically resolved if left open for that long. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Acknowledgement Timeout',
        id: 'acknowledgement_timeout',
        help: 'Time in seconds that an incident changes to the Triggered State after being Acknowledged. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Created At',
        id: 'created_at',
        help: 'The date/time when this service was created',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.Status',
        id: 'status',
        help: 'The current state of the Service. Valid statuses are:\n\n\n- `active`: The service is enabled and has no open incidents. This is the only status a service can be created with.\n- `warning`: The service is enabled and has one or more acknowledged incidents.\n- `critical`: The service is enabled and has one or more triggered incidents.\n- `maintenance`: The service is under maintenance, no new incidents will be triggered during maintenance mode.\n- `disabled`: The service is disabled and will not have any new triggered incidents.\n',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Last Incident Timestamp',
        id: 'last_incident_timestamp',
        help: 'The date/time when the most recent incident was created for this service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Escalation Policy.Escalationpolicyreference.Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Escalation Policy.Escalationpolicyreference.Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Escalation Policy.Escalationpolicyreference.Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Escalation Policy.Escalationpolicyreference.Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Escalation Policy.Escalationpolicyreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'escalation_policy',
          'EscalationPolicyReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Escalation Policy.Escalationpolicyreference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'escalation_policy',
          'EscalationPolicyReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Response Play',
        id: 'response_play',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.Teams',
        id: 'teams',
        help: 'The set of teams associated with this service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.Integrations',
        id: 'integrations',
        help: 'An array containing Integration objects that belong to this service. If `integrations` is passed as an argument, these are full objects - otherwise, these are references.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Incident Urgency Rule.Incidenturgencyrule.Incidenturgencytype.Type',
        id: 'type',
        help: 'The type of incident urgency: whether it\'s constant, or it\'s dependent on the support hours.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'incident_urgency_rule',
          'IncidentUrgencyRule',
          'IncidentUrgencyType'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Incident Urgency Rule.Incidenturgencyrule.Incidenturgencytype.Urgency',
        id: 'urgency',
        help: 'The incidents\' urgency, if type is constant.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'incident_urgency_rule',
          'IncidentUrgencyRule',
          'IncidentUrgencyType'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Incident Urgency Rule.Incidenturgencyrule.During Support Hours.Incidenturgencytype.Type',
        id: 'type',
        help: 'The type of incident urgency: whether it\'s constant, or it\'s dependent on the support hours.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'incident_urgency_rule',
          'IncidentUrgencyRule',
          'during_support_hours',
          'IncidentUrgencyType'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Incident Urgency Rule.Incidenturgencyrule.During Support Hours.Incidenturgencytype.Urgency',
        id: 'urgency',
        help: 'The incidents\' urgency, if type is constant.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'incident_urgency_rule',
          'IncidentUrgencyRule',
          'during_support_hours',
          'IncidentUrgencyType'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Incident Urgency Rule.Incidenturgencyrule.Outside Support Hours.Incidenturgencytype.Type',
        id: 'type',
        help: 'The type of incident urgency: whether it\'s constant, or it\'s dependent on the support hours.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'incident_urgency_rule',
          'IncidentUrgencyRule',
          'outside_support_hours',
          'IncidentUrgencyType'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Incident Urgency Rule.Incidenturgencyrule.Outside Support Hours.Incidenturgencytype.Urgency',
        id: 'urgency',
        help: 'The incidents\' urgency, if type is constant.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'incident_urgency_rule',
          'IncidentUrgencyRule',
          'outside_support_hours',
          'IncidentUrgencyType'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Support Hours.Supporthours.Type',
        id: 'type',
        help: 'The type of support hours',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'support_hours',
          'SupportHours'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Support Hours.Supporthours.Time Zone',
        id: 'time_zone',
        help: 'The time zone for the support hours',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'support_hours',
          'SupportHours'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Support Hours.Supporthours.Days Of Week',
        id: 'days_of_week',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'support_hours',
          'SupportHours'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Support Hours.Supporthours.Start Time',
        id: 'start_time',
        help: 'The support hours\' starting time of day (date portion is ignored)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'support_hours',
          'SupportHours'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Support Hours.Supporthours.End Time',
        id: 'end_time',
        help: 'The support hours\' ending time of day (date portion is ignored)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'support_hours',
          'SupportHours'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Scheduled Actions',
        id: 'scheduled_actions',
        help: 'An array containing scheduled actions for the service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service. Service.Addons',
        id: 'addons',
        help: 'The array of Add-ons associated with this service.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Alert Creation',
        id: 'alert_creation',
        help: 'Whether a service creates only incidents, or both alerts and incidents. A service must create alerts in order to enable incident merging.\n* \'create_incidents\' - The service will create one incident and zero alerts for each incoming event.\n* \'create_alerts_and_incidents\' - The service will create one incident and one associated alert for each incoming event.\n',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Alert Grouping Parameters.Alertgroupingparameters.Type',
        id: 'type',
        help: 'The type of Alert Grouping. When `type` is `intelligent`, `config` can be omitted.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'alert_grouping_parameters',
          'AlertGroupingParameters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Alert Grouping Parameters.Alertgroupingparameters.Config',
        id: 'config',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'alert_grouping_parameters',
          'AlertGroupingParameters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Alert Grouping',
        id: 'alert_grouping',
        help: 'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. There are three available options:\n* null - No alert grouping on the service. Each alert will create a separate incident;\n* \'time\' - All alerts within a specified duration will be grouped into the same incident. This duration is set in the `alert_grouping_timeout` setting (described below). Available on Standard, Enterprise, and Event Intelligence plans;\n* \'intelligent\' - Alerts will be intelligently grouped based on a machine learning model that looks at the alert summary, timing, and the history of grouped alerts. Available on Enterprise and Event Intelligence plans\n',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Alert Grouping Timeout',
        id: 'alert_grouping_timeout',
        help: 'The duration in minutes within which to automatically group incoming alerts. This setting applies only when `alert_grouping` is set to `time`. To continue grouping alerts until the Incident is resolved, set this value to `0`.\n',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Auto Pause Notifications Parameters.Autopausenotificationsparameters.Enabled',
        id: 'enabled',
        help: 'Indicates whether alerts should be automatically suspended when identified as transient',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'auto_pause_notifications_parameters',
          'AutoPauseNotificationsParameters'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Service.Service.Auto Pause Notifications Parameters.Autopausenotificationsparameters.Timeout',
        id: 'timeout',
        help: 'Indicates in seconds how long alerts should be suspended before triggering',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'service',
          'Service',
          'auto_pause_notifications_parameters',
          'AutoPauseNotificationsParameters'
        ]
      }
    ],
    queryFunction: () => `/services`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a service',
    subtitle: 'Get details about an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#services)\n',
    icon: pagerdutyLogo,
    id: 'getAServiceServicesId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeServicesId
    ],
    queryFunction: (id) => `/services/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List audit records for a service',
    subtitle: 'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n',
    icon: pagerdutyLogo,
    id: 'listAuditRecordsForAServiceServicesIdAuditRecords',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.cursorLimit,
      parameters.cursorCursor,
      parameters.auditSince,
      parameters.auditUntil
    ],
    queryFunction: (id) => `/services/${id}/audit/records`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Change Events for a service',
    subtitle: 'List all of the existing Change Events for a service.\n',
    icon: pagerdutyLogo,
    id: 'listChangeEventsForAServiceServicesIdChangeEvents',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.changeSince,
      parameters.changeUntil,
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.teamIds,
      parameters.integrationIds
    ],
    queryFunction: (id) => `/services/${id}/change_events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a new integration',
    subtitle: 'Create a new integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#services)\n',
    icon: pagerdutyLogo,
    id: 'createANewIntegrationServicesIdIntegrations',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Name',
        id: 'name',
        help: 'The name of this integration.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Service. Service Reference. Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Service. Service Reference. Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Service. Service Reference. Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Service. Service Reference. Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Service.Servicereference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'service',
          'ServiceReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Service. Service Reference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'service',
          'ServiceReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Created At',
        id: 'created_at',
        help: 'The date/time when this integration was created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Vendor. Vendor Reference. Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'vendor',
          'VendorReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Vendor. Vendor Reference. Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'vendor',
          'VendorReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Vendor. Vendor Reference. Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'vendor',
          'VendorReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Vendor. Vendor Reference. Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'vendor',
          'VendorReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Vendor.Vendorreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'vendor',
          'VendorReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration. Integration.Vendor. Vendor Reference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration',
          'vendor',
          'VendorReference'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Integration Email',
        id: 'integration_email',
        help: 'Specify for generic_email_inbound_integration. Must be set to an email address @your-subdomain.pagerduty.com',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Email Incident Creation',
        id: 'email_incident_creation',
        help: 'Specify for generic_email_inbound_integration',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Email Filter Mode',
        id: 'email_filter_mode',
        help: 'Specify for generic_email_inbound_integration. May override email_incident_creation',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Email Parsers',
        id: 'email_parsers',
        help: 'Specify for generic_email_inbound_integration.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Email Parsing Fallback',
        id: 'email_parsing_fallback',
        help: 'Specify for generic_email_inbound_integration.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Integration.Integration.Email Filters',
        id: 'email_filters',
        help: 'Specify for generic_email_inbound_integration.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'integration',
          'Integration'
        ]
      }
    ],
    queryFunction: (id) => `/services/${id}/integrations`,
    keys: [],
    method: 'post'
  },
  {
    title: 'View an integration',
    subtitle: 'Get details about an integration belonging to a service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#services)\n',
    icon: pagerdutyLogo,
    id: 'viewAnIntegrationServicesIdIntegrationsIntegrationId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.integrationId,
      parameters.includeServicesIntegrations
    ],
    queryFunction: (id,integrationId) => `/services/${id}/integrations/${integrationId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Service\'s Event Rules',
    subtitle: 'List Event Rules on a Service.\n',
    icon: pagerdutyLogo,
    id: 'listServiceSEventRulesServicesIdRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.id
    ],
    queryFunction: (id) => `/services/${id}/rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an Event Rule on a Service',
    subtitle: 'Create a new Event Rule on a Service.\n',
    icon: pagerdutyLogo,
    id: 'createAnEventRuleOnAServiceServicesIdRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Service Event Rule.0.Conditions.Operator',
        id: 'operator',
        help: 'Operator to combine sub-conditions.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'conditions'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Service Event Rule.0.Conditions.Subconditions',
        id: 'subconditions',
        help: 'Array of sub-conditions.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'conditions'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Serviceeventrule.0.Time Frame.Active Between.Start Time',
        id: 'start_time',
        help: 'The start time in milliseconds.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'time_frame',
          'active_between'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Serviceeventrule.0.Time Frame.Active Between.End Time',
        id: 'end_time',
        help: 'End time in milliseconds.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'time_frame',
          'active_between'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Serviceeventrule.0.Time Frame.Scheduled Weekly.Start Time',
        id: 'start_time',
        help: 'The amount of milliseconds into the day at which the window starts.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Serviceeventrule.0.Time Frame.Scheduled Weekly.Duration',
        id: 'duration',
        help: 'The duration of the window in milliseconds.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Serviceeventrule.0.Time Frame.Scheduled Weekly.Timezone',
        id: 'timezone',
        help: 'The timezone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Serviceeventrule.0.Time Frame.Scheduled Weekly.Weekdays',
        id: 'weekdays',
        help: 'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0',
          'time_frame',
          'scheduled_weekly'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Service Event Rule.Actions. Event Rule Actions Common.Annotate.Value',
        id: 'value',
        help: 'The content of the note.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'annotate'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule.Serviceeventrule.Actions.Eventruleactionscommon.Event Action.Value',
        id: 'value',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'event_action'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Service Event Rule.Actions. Event Rule Actions Common.Priority.Value',
        id: 'value',
        help: 'The priority ID.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'priority'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Service Event Rule.Actions. Event Rule Actions Common.Severity.Value',
        id: 'value',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'severity'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Service Event Rule.Actions. Event Rule Actions Common.Suppress.Value',
        id: 'value',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'suppress'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Rule. Service Event Rule.Actions. Event Rule Actions Common.Suspend.Value',
        id: 'value',
        help: 'The amount of time to suspend the alert in seconds.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'suspend'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Service Event Rule.0.Id',
        id: 'id',
        help: 'ID of the Event Rule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Service Event Rule.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Service Event Rule.0.Disabled',
        id: 'disabled',
        help: 'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Service Event Rule.0.Variables',
        id: 'variables',
        help: '[Early Access] Populate variables from event payloads and use those variables in other event actions.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Service Event Rule.Position',
        id: 'position',
        help: 'Position/index of the Event Rule on the Service.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching Event Rule is found or the end of the list is reached.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule. Service Event Rule.Actions. Event Rule Actions Common.Extractions',
        id: 'extractions',
        help: 'Dynamically extract values to set and modify new and existing PD-CEF fields.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule.Serviceeventrule.Actions.Eventruleactionscommon.Suppress.Threshold Value',
        id: 'threshold_value',
        help: 'The number of occurences needed during the window of time to trigger the theshold.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'suppress'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule.Serviceeventrule.Actions.Eventruleactionscommon.Suppress.Threshold Time Unit',
        id: 'threshold_time_unit',
        help: 'The time unit for the window of time.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'suppress'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Rule.Serviceeventrule.Actions.Eventruleactionscommon.Suppress.Threshold Time Amount',
        id: 'threshold_time_amount',
        help: 'The amount of time units for the window of time.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'rule',
          'ServiceEventRule',
          'actions',
          'EventRuleActionsCommon',
          'suppress'
        ]
      }
    ],
    queryFunction: (id) => `/services/${id}/rules`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get an Event Rule from a Service',
    subtitle: 'Get an Event Rule from a Service.\n',
    icon: pagerdutyLogo,
    id: 'getAnEventRuleFromAServiceServicesIdRulesRuleId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.ruleId
    ],
    queryFunction: (id,ruleId) => `/services/${id}/rules/${ruleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Status Dashboards',
    subtitle: 'Get all your account\'s custom Status Dashboard views\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'listStatusDashboardsStatusDashboards',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: () => `/status_dashboards`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a single Status Dashboard by `id`',
    subtitle: 'Get a Status Dashboard by its PagerDuty `id`.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'getASingleStatusDashboardByIdStatusDashboardsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/status_dashboards/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get impacted Business Services for a Status Dashboard by `id`.',
    subtitle: 'Get impacted Business Services for a Status Dashboard by `id`\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the specified Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get Impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sorted response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'getImpactedBusinessServicesForAStatusDashboardByIdStatusDashboardsIdServiceImpacts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.impactsAdditionalFields
    ],
    queryFunction: (id) => `/status_dashboards/${id}/service_impacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a single Status Dashboard by `url_slug`',
    subtitle: 'Get a Status Dashboard by its PagerDuty `url_slug`.  A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'getASingleStatusDashboardByUrlSlugStatusDashboardsUrlSlugsUrlSlug',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.urlSlug
    ],
    queryFunction: (urlSlug) => `/status_dashboards/url_slugs/${urlSlug}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get impacted Business Services for a  Status Dashboard by `url_slug`',
    subtitle: 'Get Business Service Impacts for the Business Services on a Status Dashboard by its `url_slug`. A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sored response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.',
    icon: pagerdutyLogo,
    id: 'getImpactedBusinessServicesForAStatusDashboardByUrlSlugStatusDashboardsUrlSlugsUrlSlugServiceImpacts',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.urlSlug,
      parameters.impactsAdditionalFields
    ],
    queryFunction: (urlSlug) => `/status_dashboards/url_slugs/${urlSlug}/service_impacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List tags',
    subtitle: 'List all of your account\'s tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#tags)\n',
    icon: pagerdutyLogo,
    id: 'listTagsTags',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.query
    ],
    queryFunction: () => `/tags`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a tag',
    subtitle: 'Create a Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#tags)\n',
    icon: pagerdutyLogo,
    id: 'createATagTags',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Tag. Tag.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'tag',
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag. Tag.Label',
        id: 'label',
        help: 'The label of the tag.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'tag',
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag. Tag.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'tag',
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag. Tag.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'tag',
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag. Tag.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'tag',
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag. Tag.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'tag',
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag.Tag.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'tag',
          'Tag'
        ]
      }
    ],
    queryFunction: () => `/tags`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a tag',
    subtitle: 'Get details about an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#tags)\n',
    icon: pagerdutyLogo,
    id: 'getATagTagsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/tags/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get connected entities',
    subtitle: 'Get related Users, Teams or Escalation Policies for the Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#tags)\n',
    icon: pagerdutyLogo,
    id: 'getConnectedEntitiesTagsIdEntityType',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.id,
      parameters.entityType
    ],
    queryFunction: (id,entityType) => `/tags/${id}/${entityType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a team',
    subtitle: 'Create a new Team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#teams)\n',
    icon: pagerdutyLogo,
    id: 'createATeamTeams',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Team. Team.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Team. Team.Name',
        id: 'name',
        help: 'The name of the team.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team.Team.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.Description',
        id: 'description',
        help: 'The description of the team.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.Parent. Team Reference. Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          'parent',
          'TeamReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.Parent. Team Reference. Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          'parent',
          'TeamReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.Parent. Team Reference. Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          'parent',
          'TeamReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.Parent. Team Reference. Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          'parent',
          'TeamReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team.Team.Parent.Teamreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          'parent',
          'TeamReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Team. Team.Parent. Team Reference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'team',
          'Team',
          'parent',
          'TeamReference'
        ]
      }
    ],
    queryFunction: () => `/teams`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List teams',
    subtitle: 'List teams of your PagerDuty account, optionally filtered by a search query.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#teams)\n',
    icon: pagerdutyLogo,
    id: 'listTeamsTeams',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.query
    ],
    queryFunction: () => `/teams`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a team',
    subtitle: 'Get details about an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#teams)\n',
    icon: pagerdutyLogo,
    id: 'getATeamTeamsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeTeams
    ],
    queryFunction: (id) => `/teams/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List audit records for a team',
    subtitle: 'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n',
    icon: pagerdutyLogo,
    id: 'listAuditRecordsForATeamTeamsIdAuditRecords',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.cursorLimit,
      parameters.cursorCursor,
      parameters.auditSince,
      parameters.auditUntil
    ],
    queryFunction: (id) => `/teams/${id}/audit/records`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List members of a team',
    subtitle: 'Get information about members on a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#teams)\n',
    icon: pagerdutyLogo,
    id: 'listMembersOfATeamTeamsIdMembers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.id,
      parameters.includeTeamsMembers
    ],
    queryFunction: (id) => `/teams/${id}/members`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Team Notification Subscriptions',
    subtitle: 'Retrieve a list of Notification Subscriptions the given Team has.\n\n<!-- theme: warning -->\n> Teams must be added through `POST /teams/{id}/notification_subscriptions` to be returned from this endpoint.\n',
    icon: pagerdutyLogo,
    id: 'listTeamNotificationSubscriptionsTeamsIdNotificationSubscriptions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/teams/${id}/notification_subscriptions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create Team Notification Subscriptions',
    subtitle: 'Create new Notification Subscriptions for the given Team.',
    icon: pagerdutyLogo,
    id: 'createTeamNotificationSubscriptionsTeamsIdNotificationSubscriptions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribables',
        id: 'subscribables',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/teams/${id}/notification_subscriptions`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Unsubscribe the given Team from Notifications on the matching Subscribable entities',
    subtitle: 'Unsubscribe the given Team from Notifications on the matching Subscribable entities.',
    icon: pagerdutyLogo,
    id: 'noneTeamsIdNotificationSubscriptionsUnsubscribe',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribables',
        id: 'subscribables',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/teams/${id}/notification_subscriptions/unsubscribe`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List users',
    subtitle: 'List users of your PagerDuty account, optionally filtered by a search query.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'listUsersUsers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.query,
      parameters.teamIds,
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.includeUser
    ],
    queryFunction: () => `/users`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a user',
    subtitle: 'Create a new user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'createAUserUsers',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User. User.Name',
        id: 'name',
        help: 'The name of the user.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User. User.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User. User.Email',
        id: 'email',
        help: 'The user\'s email address.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User.User.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User.User.Time Zone',
        id: 'time_zone',
        help: 'The preferred time zone name. If null, the account\'s time zone will be used.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.Color',
        id: 'color',
        help: 'The schedule color.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.Role',
        id: 'role',
        help: 'The user role. Account must have the `read_only_users` ability to set a user as a `read_only_user` or a `read_only_limited_user`, and must have advanced permissions abilities to set a user as `observer` or `restricted_access`.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User.User.Avatar Url',
        id: 'avatar_url',
        help: 'The URL of the user\'s avatar.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.Description',
        id: 'description',
        help: 'The user\'s bio.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User.User.Invitation Sent',
        id: 'invitation_sent',
        help: 'If true, the user has an outstanding invitation.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User.User.Job Title',
        id: 'job_title',
        help: 'The user\'s title.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User. User.Teams',
        id: 'teams',
        help: 'The list of teams to which the user belongs. Account must have the `teams` ability to set this.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User.User.Contact Methods',
        id: 'contact_methods',
        help: 'The list of contact methods for the user.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User.User.Notification Rules',
        id: 'notification_rules',
        help: 'The list of notification rules for the user.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'user',
          'User'
        ]
      }
    ],
    queryFunction: () => `/users`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a user',
    subtitle: 'Get details about an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'getAUserUsersId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeUser
    ],
    queryFunction: (id) => `/users/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List audit records for a user',
    subtitle: 'The response will include audit records with changes that are made to the identified user not changes made by the identified user.\n\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n',
    icon: pagerdutyLogo,
    id: 'listAuditRecordsForAUserUsersIdAuditRecords',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.cursorLimit,
      parameters.cursorCursor,
      parameters.auditSince,
      parameters.auditUntil
    ],
    queryFunction: (id) => `/users/${id}/audit/records`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List a user\'s contact methods',
    subtitle: 'List contact methods of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'listAUserSContactMethodsUsersIdContactMethods',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/users/${id}/contact_methods`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a user contact method',
    subtitle: 'Create a new contact method for the User.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'createAUserContactMethodUsersIdContactMethods',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Contact Method',
        id: 'contact_method',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/users/${id}/contact_methods`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a user\'s contact method',
    subtitle: 'Get details about a User\'s contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'getAUserSContactMethodUsersIdContactMethodsContactMethodId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.userContactMethodId
    ],
    queryFunction: (id,contactMethodId) => `/users/${id}/contact_methods/${contactMethodId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List a user\'s notification rules',
    subtitle: 'List notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'listAUserSNotificationRulesUsersIdNotificationRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeNotificationRules,
      parameters.urgency
    ],
    queryFunction: (id) => `/users/${id}/notification_rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a user notification rule',
    subtitle: 'Create a new notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'createAUserNotificationRuleUsersIdNotificationRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Notification Rule.Notificationrule.Type',
        id: 'type',
        help: 'The type of object being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Notification Rule.Notificationrule.Start Delay In Minutes',
        id: 'start_delay_in_minutes',
        help: 'The delay before firing the rule, in minutes.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Notification Rule.Notificationrule.Urgency',
        id: 'urgency',
        help: 'Which incident urgency this rule is used for. Account must have the `urgencies` ability to have a low urgency notification rule.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.Contact Method.Contactmethodreference.Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.Contact Method.Contactmethodreference.Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.Contact Method.Contactmethodreference.Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.Contact Method.Contactmethodreference.Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.Contact Method.Contactmethodreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Notification Rule.Notificationrule.Contact Method.Contactmethodreference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'notification_rule',
          'NotificationRule',
          'contact_method',
          'ContactMethodReference'
        ]
      }
    ],
    queryFunction: (id) => `/users/${id}/notification_rules`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a user\'s notification rule',
    subtitle: 'Get details about a user\'s notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'getAUserSNotificationRuleUsersIdNotificationRulesNotificationRuleId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.userNotificationRuleId,
      parameters.includeNotificationRules
    ],
    queryFunction: (id,notificationRuleId) => `/users/${id}/notification_rules/${notificationRuleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Notification Subscriptions',
    subtitle: 'Retrieve a list of Notification Subscriptions the given User has.\n\n<!-- theme: warning -->\n> Users must be added through `POST /users/{id}/notification_subscriptions` to be returned from this endpoint.\n',
    icon: pagerdutyLogo,
    id: 'listNotificationSubscriptionsUsersIdNotificationSubscriptions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/users/${id}/notification_subscriptions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create Notification Subcriptions',
    subtitle: 'Create new Notification Subscriptions for the given User.',
    icon: pagerdutyLogo,
    id: 'createNotificationSubcriptionsUsersIdNotificationSubscriptions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribables',
        id: 'subscribables',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/users/${id}/notification_subscriptions`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Remove Notification Subscriptions',
    subtitle: 'Unsubscribe the given User from Notifications on the matching Subscribable entities.',
    icon: pagerdutyLogo,
    id: 'removeNotificationSubscriptionsUsersIdNotificationSubscriptionsUnsubscribe',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Subscribables',
        id: 'subscribables',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: []
      }
    ],
    queryFunction: (id) => `/users/${id}/notification_subscriptions/unsubscribe`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List a User\'s Handoff Notification Rules',
    subtitle: 'List Handoff Notification Rules of your PagerDuty User.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'listAUserSHandoffNotificationRulesUsersIdOncallHandoffNotificationRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/users/${id}/oncall_handoff_notification_rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a User Handoff Notification Rule',
    subtitle: 'Create a new Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'createAUserHandoffNotificationRuleUsersIdOncallHandoffNotificationRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Handoff Type',
        id: 'handoff_type',
        help: 'The type of handoff being created.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Notify Advance In Minutes',
        id: 'notify_advance_in_minutes',
        help: 'The delay before firing the rule, in minutes.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Contact Method.Contactmethodreference.Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Contact Method.Contactmethodreference.Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Contact Method.Contactmethodreference.Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Contact Method.Contactmethodreference.Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Contact Method.Contactmethodreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Oncall Handoff Notification Rule.Handoffnotificationrule.Contact Method.Contactmethodreference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'oncall_handoff_notification_rule',
          'HandoffNotificationRule',
          'contact_method',
          'ContactMethodReference'
        ]
      }
    ],
    queryFunction: (id) => `/users/${id}/oncall_handoff_notification_rules`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a user\'s handoff notification rule',
    subtitle: 'Get details about a User\'s Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'getAUserSHandoffNotificationRuleUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.oncallHandoffNotificationRuleId
    ],
    queryFunction: (id,oncallHandoffNotificationRuleId) => `/users/${id}/oncall_handoff_notification_rules/${oncallHandoffNotificationRuleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List a user\'s active sessions',
    subtitle: 'List active sessions of a PagerDuty user.\n\nBeginning November 2021, active sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'listAUserSActiveSessionsUsersIdSessions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/users/${id}/sessions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a user\'s session',
    subtitle: 'Get details about a user\'s session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'getAUserSSessionUsersIdSessionsTypeSessionId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.type,
      parameters.sessionId
    ],
    queryFunction: (id,type,sessionId) => `/users/${id}/sessions/${type}/${sessionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List a user\'s status update notification rules',
    subtitle: 'List status update notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'listAUserSStatusUpdateNotificationRulesUsersIdStatusUpdateNotificationRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.includeNotificationRules
    ],
    queryFunction: (id) => `/users/${id}/status_update_notification_rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a user status update notification rule',
    subtitle: 'Create a new status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'createAUserStatusUpdateNotificationRuleUsersIdStatusUpdateNotificationRules',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Status Update Notification Rule.Statusupdatenotificationrule.Contact Method.Contactmethodreference.Reference.0.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'status_update_notification_rule',
          'StatusUpdateNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Status Update Notification Rule.Statusupdatenotificationrule.Contact Method.Contactmethodreference.Reference.0.Summary',
        id: 'summary',
        help: 'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'status_update_notification_rule',
          'StatusUpdateNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Status Update Notification Rule.Statusupdatenotificationrule.Contact Method.Contactmethodreference.Reference.0.Type',
        id: 'type',
        help: 'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'status_update_notification_rule',
          'StatusUpdateNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Status Update Notification Rule.Statusupdatenotificationrule.Contact Method.Contactmethodreference.Reference.0.Self',
        id: 'self',
        help: 'the API show URL at which the object is accessible',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'status_update_notification_rule',
          'StatusUpdateNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Status Update Notification Rule.Statusupdatenotificationrule.Contact Method.Contactmethodreference.Reference.0.Html Url',
        id: 'html_url',
        help: 'a URL at which the entity is uniquely displayed in the Web app',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'status_update_notification_rule',
          'StatusUpdateNotificationRule',
          'contact_method',
          'ContactMethodReference',
          'Reference',
          '0'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Status Update Notification Rule.Statusupdatenotificationrule.Contact Method.Contactmethodreference.Type',
        id: 'type',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'status_update_notification_rule',
          'StatusUpdateNotificationRule',
          'contact_method',
          'ContactMethodReference'
        ]
      }
    ],
    queryFunction: (id) => `/users/${id}/status_update_notification_rules`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a user\'s status update notification rule',
    subtitle: 'Get details about a user\'s status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\n<!-- theme: warning -->\n> ### Early Access\n> This endpoint is in Early Access and may change at any time. You must pass in the X-EARLY-ACCESS header to access it.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'getAUserSStatusUpdateNotificationRuleUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id,
      parameters.userStatusUpdateNotificationRuleId,
      parameters.includeNotificationRules
    ],
    queryFunction: (id,statusUpdateNotificationRuleId) => `/users/${id}/status_update_notification_rules/${statusUpdateNotificationRuleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get the current user',
    subtitle: 'Get details about the current user.\n\nThis endpoint can only be used with a [user-level API key](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or a key generated through an OAuth flow. This will not work if the request is made with an account-level access token.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#users)\n',
    icon: pagerdutyLogo,
    id: 'getTheCurrentUserUsersMe',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.includeUser
    ],
    queryFunction: () => `/users/me`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List vendors',
    subtitle: 'List all vendors.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#vendors)\n',
    icon: pagerdutyLogo,
    id: 'listVendorsVendors',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal
    ],
    queryFunction: () => `/vendors`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a vendor',
    subtitle: 'Get details about one specific vendor.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/ZG9jOjI3NDc5Nzc-api-concepts#vendors)\n',
    icon: pagerdutyLogo,
    id: 'getAVendorVendorsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/vendors/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List webhook subscriptions',
    subtitle: 'List existing webhook subscriptions.\n\nThe `filter_type` and `filter_id` query parameters may be used to only show subscriptions\nfor a particular _service_ or _team_.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n',
    icon: pagerdutyLogo,
    id: 'listWebhookSubscriptionsWebhookSubscriptions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.offsetLimit,
      parameters.offsetOffset,
      parameters.offsetTotal,
      parameters.webhooksFilterType,
      parameters.webhooksFilterId
    ],
    queryFunction: () => `/webhook_subscriptions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a webhook subscription',
    subtitle: 'Creates a new webhook subscription.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n',
    icon: pagerdutyLogo,
    id: 'createAWebhookSubscriptionWebhookSubscriptions',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Webhook Subscription.Webhooksubscription.Type',
        id: 'type',
        help: 'The type indicating the schema of the object.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Webhook Subscription.Webhooksubscription.Delivery Method.Type',
        id: 'type',
        help: 'Indicates the type of the delivery method.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'delivery_method'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Webhook Subscription.Webhooksubscription.Delivery Method.Url',
        id: 'url',
        help: 'The destination URL for webhook delivery.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'delivery_method'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Webhook Subscription.Webhooksubscription.Events',
        id: 'events',
        help: 'The set of outbound event types the webhook will receive.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Webhook Subscription.Webhooksubscription.Filter.Type',
        id: 'type',
        help: 'The type of object being used as the filter.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'filter'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Active',
        id: 'active',
        help: 'Determines whether this subscription will produce webhook events.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Delivery Method.Id',
        id: 'id',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'delivery_method'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Delivery Method.Secret',
        id: 'secret',
        help: 'The secret used to sign webhook payloads. Only provided on the initial create response.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'delivery_method'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Delivery Method.Temporarily Disabled',
        id: 'temporarily_disabled',
        help: 'Whether or not this webhook subscription is temporarily disabled. Becomes `true` if the delivery method URL is repeatedly rejected by the server.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'delivery_method'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Delivery Method.Custom Headers',
        id: 'custom_headers',
        help: 'Optional headers to be set on this webhook subscription when sent. The header values are redacted in GET requests, but are not redacted on the webhook when delivered to the webhook\'s endpoint.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'delivery_method'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Description',
        id: 'description',
        help: 'A short description of the webhook subscription.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Webhook Subscription.Webhooksubscription.Filter.Id',
        id: 'id',
        help: 'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'webhook_subscription',
          'WebhookSubscription',
          'filter'
        ]
      }
    ],
    queryFunction: () => `/webhook_subscriptions`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a webhook subscription',
    subtitle: 'Gets details about an existing webhook subscription.\n',
    icon: pagerdutyLogo,
    id: 'getAWebhookSubscriptionWebhookSubscriptionsId',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [
      parameters.id
    ],
    queryFunction: (id) => `/webhook_subscriptions/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Enable a webhook subscription',
    subtitle: 'Enable a webhook subscription that is temporarily disabled. (This API does not require a request body.)\n\nWebhook subscriptions can become temporarily disabled when the subscription\'s delivery method is repeatedly rejected by the server.\n',
    icon: pagerdutyLogo,
    id: 'enableAWebhookSubscriptionWebhookSubscriptionsIdEnable',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/webhook_subscriptions/${id}/enable`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Test a webhook subscription',
    subtitle: 'Test a webhook subscription.\n\nFires a test event against the webhook subscription.  If properly configured,\nthis will deliver the `pagey.ping` webhook event to the destination.\n',
    icon: pagerdutyLogo,
    id: 'testAWebhookSubscriptionWebhookSubscriptionsIdPing',
    backButtonId: 'pagerduty',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/webhook_subscriptions/${id}/ping`,
    keys: [],
    method: 'post'
  }
];

export const insert = {
  title: 'PagerDuty',
  subtitle: 'This document describes the PagerDuty REST APIs.\n\nFor guides and examples please visit our [Documentation.](https://developer.pagerduty.com/docs/get-started/getting-started/)\n\nOur REST APIs are defined in OpenAPI v3.x. You can view the schema at [github.com/PagerDuty/api-schema](https://github.com/PagerDuty/api-schema).\n\nNote that properties in some schemas have fields not shown by default such as `readOnly`, `format`, and `default`. Hover your cursor over the right column that looks like `optional+1` to see the full list of fields.\n',
  icon: pagerdutyLogo,
  id: 'pagerduty',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
