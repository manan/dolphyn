/* eslint-disable */
import slackLogo from '@/assets/logos/slack.svg';

const parameters = {};

export const actions = [
  {
    title: 'List approved apps for an org or workspace.',
    subtitle: 'List approved apps for an org or workspace.',
    icon: slackLogo,
    id: 'noneAdminAppsApprovedList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.apps:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 1000 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Enterprise Id',
        id: 'enterprise_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.apps.approved.list`,
    keys: []
  },
  {
    title: 'List app requests for a team/workspace.',
    subtitle: 'List app requests for a team/workspace.',
    icon: slackLogo,
    id: 'noneAdminAppsRequestsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.apps:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 1000 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.apps.requests.list`,
    keys: []
  },
  {
    title: 'List restricted apps for an org or workspace.',
    subtitle: 'List restricted apps for an org or workspace.',
    icon: slackLogo,
    id: 'noneAdminAppsRestrictedList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.apps:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 1000 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Enterprise Id',
        id: 'enterprise_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.apps.restricted.list`,
    keys: []
  },
  {
    title: 'List all disconnected channels\u2014i.e., channels that were once connected to other workspaces and then disconnected\u2014and the corresponding original channel IDs for key revocation with EKM.',
    subtitle: 'List all disconnected channels\u2014i.e., channels that were once connected to other workspaces and then disconnected\u2014and the corresponding original channel IDs for key revocation with EKM.',
    icon: slackLogo,
    id: 'noneAdminConversationsEkmListoriginalconnectedchannelinfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.conversations:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel Ids',
        id: 'channel_ids',
        help: 'A comma-separated list of channels to filter to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team Ids',
        id: 'team_ids',
        help: 'A comma-separated list of the workspaces to which the channels you would like returned belong.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 1000 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.conversations.ekm.listOriginalConnectedChannelInfo`,
    keys: []
  },
  {
    title: 'Get conversation preferences for a public or private channel.',
    subtitle: 'Get conversation preferences for a public or private channel.',
    icon: slackLogo,
    id: 'noneAdminConversationsGetconversationprefs',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Channel Id',
        id: 'channel_id',
        help: 'The channel to get preferences for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.conversations.getConversationPrefs`,
    keys: []
  },
  {
    title: 'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
    subtitle: 'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
    icon: slackLogo,
    id: 'noneAdminConversationsGetteams',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Channel Id',
        id: 'channel_id',
        help: 'The channel to determine connected workspaces within the organization for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 1000 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.conversations.getTeams`,
    keys: []
  },
  {
    title: 'List all IDP Groups linked to a channel',
    subtitle: 'List all IDP Groups linked to a channel',
    icon: slackLogo,
    id: 'noneAdminConversationsRestrictaccessListgroups',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.conversations:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Channel Id',
        id: 'channel_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        help: 'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.conversations.restrictAccess.listGroups`,
    keys: []
  },
  {
    title: 'Search for public or private channels in an Enterprise organization.',
    subtitle: 'Search for public or private channels in an Enterprise organization.',
    icon: slackLogo,
    id: 'noneAdminConversationsSearch',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Team Ids',
        id: 'team_ids',
        help: 'Comma separated string of team IDs, signifying the workspaces to search through.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Name of the the channel to query by.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Maximum number of items to be returned. Must be between 1 - 20 both inclusive. Default is 10.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search Channel Types',
        id: 'search_channel_types',
        help: 'The type of channel to include or exclude in the search. For example `private` will search private channels, while `private_exclude` will exclude them. For a full list of types, check the [Types section](#types).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Possible values are `relevant` (search ranking based on what we think is closest), `name` (alphabetical), `member_count` (number of users in the channel), and `created` (date channel was created). You can optionally pair this with the `sort_dir` arg to change how it is sorted ',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort Dir',
        id: 'sort_dir',
        help: 'Sort direction. Possible values are `asc` for ascending order like (1, 2, 3) or (a, b, c), and `desc` for descending order like (3, 2, 1) or (c, b, a)',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.conversations.search`,
    keys: []
  },
  {
    title: 'List emoji for an Enterprise Grid organization.',
    subtitle: 'List emoji for an Enterprise Grid organization.',
    icon: slackLogo,
    id: 'noneAdminEmojiList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.teams:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 1000 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.emoji.list`,
    keys: []
  },
  {
    title: 'List all approved workspace invite requests.',
    subtitle: 'List all approved workspace invite requests.',
    icon: slackLogo,
    id: 'noneAdminInviterequestsApprovedList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        help: 'ID for the workspace where the invite requests were made.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Value of the `next_cursor` field sent as part of the previous API response',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The number of results that will be returned by the API on each invocation. Must be between 1 - 1000, both inclusive',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.inviteRequests.approved.list`,
    keys: []
  },
  {
    title: 'List all denied workspace invite requests.',
    subtitle: 'List all denied workspace invite requests.',
    icon: slackLogo,
    id: 'noneAdminInviterequestsDeniedList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        help: 'ID for the workspace where the invite requests were made.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Value of the `next_cursor` field sent as part of the previous api response',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The number of results that will be returned by the API on each invocation. Must be between 1 - 1000 both inclusive',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.inviteRequests.denied.list`,
    keys: []
  },
  {
    title: 'List all pending workspace invite requests.',
    subtitle: 'List all pending workspace invite requests.',
    icon: slackLogo,
    id: 'noneAdminInviterequestsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        help: 'ID for the workspace where the invite requests were made.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Value of the `next_cursor` field sent as part of the previous API response',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The number of results that will be returned by the API on each invocation. Must be between 1 - 1000, both inclusive',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.inviteRequests.list`,
    keys: []
  },
  {
    title: 'List all of the admins on a given workspace.',
    subtitle: 'List all of the admins on a given workspace.',
    icon: slackLogo,
    id: 'noneAdminTeamsAdminsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.teams:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Team Id',
        id: 'team_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.teams.admins.list`,
    keys: []
  },
  {
    title: 'List all teams on an Enterprise organization',
    subtitle: 'List all teams on an Enterprise organization',
    icon: slackLogo,
    id: 'noneAdminTeamsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 100 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.teams.list`,
    keys: []
  },
  {
    title: 'List all of the owners on a given workspace.',
    subtitle: 'List all of the owners on a given workspace.',
    icon: slackLogo,
    id: 'noneAdminTeamsOwnersList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin.teams:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Team Id',
        id: 'team_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Must be between 1 - 1000 both inclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.teams.owners.list`,
    keys: []
  },
  {
    title: 'Fetch information about settings in a workspace',
    subtitle: 'Fetch information about settings in a workspace',
    icon: slackLogo,
    id: 'noneAdminTeamsSettingsInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Team Id',
        id: 'team_id',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.teams.settings.info`,
    keys: []
  },
  {
    title: 'List the channels linked to an org-level IDP group (user group).',
    subtitle: 'List the channels linked to an org-level IDP group (user group).',
    icon: slackLogo,
    id: 'noneAdminUsergroupsListchannels',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Usergroup Id',
        id: 'usergroup_id',
        help: 'ID of the IDP group to list default channels for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        help: 'ID of the the workspace.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Num Members',
        id: 'include_num_members',
        help: 'Flag to include or exclude the count of members per channel.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.usergroups.listChannels`,
    keys: []
  },
  {
    title: 'List users on a workspace',
    subtitle: 'List users on a workspace',
    icon: slackLogo,
    id: 'noneAdminUsersList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Team Id',
        id: 'team_id',
        help: 'The ID (`T1234`) of the workspace.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Limit for how many users to be retrieved per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/admin.users.list`,
    keys: []
  },
  {
    title: 'Checks API calling code.',
    subtitle: 'Checks API calling code.',
    icon: slackLogo,
    id: 'noneApiTest',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Error',
        id: 'error',
        help: 'Error response to return',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Foo',
        id: 'foo',
        help: 'example property to return',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/api.test`,
    keys: []
  },
  {
    title: 'Get a list of authorizations for the given event context. Each authorization represents an app installation that the event is visible to.',
    subtitle: 'Get a list of authorizations for the given event context. Each authorization represents an app installation that the event is visible to.',
    icon: slackLogo,
    id: 'noneAppsEventAuthorizationsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Event Context',
        id: 'event_context',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.event.authorizations.list`,
    keys: []
  },
  {
    title: 'Returns list of permissions this app has on a team.',
    subtitle: 'Returns list of permissions this app has on a team.',
    icon: slackLogo,
    id: 'noneAppsPermissionsInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.permissions.info`,
    keys: []
  },
  {
    title: 'Allows an app to request additional scopes',
    subtitle: 'Allows an app to request additional scopes',
    icon: slackLogo,
    id: 'noneAppsPermissionsRequest',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Scopes',
        id: 'scopes',
        help: 'A comma separated list of scopes to request for',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Trigger Id',
        id: 'trigger_id',
        help: 'Token used to trigger the permissions API',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.permissions.request`,
    keys: []
  },
  {
    title: 'Returns list of resource grants this app has on a team.',
    subtitle: 'Returns list of resource grants this app has on a team.',
    icon: slackLogo,
    id: 'noneAppsPermissionsResourcesList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.permissions.resources.list`,
    keys: []
  },
  {
    title: 'Returns list of scopes this app has on a team.',
    subtitle: 'Returns list of scopes this app has on a team.',
    icon: slackLogo,
    id: 'noneAppsPermissionsScopesList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.permissions.scopes.list`,
    keys: []
  },
  {
    title: 'Returns list of user grants and corresponding scopes this app has on a team.',
    subtitle: 'Returns list of user grants and corresponding scopes this app has on a team.',
    icon: slackLogo,
    id: 'noneAppsPermissionsUsersList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.permissions.users.list`,
    keys: []
  },
  {
    title: 'Enables an app to trigger a permissions modal to grant an app access to a user access scope.',
    subtitle: 'Enables an app to trigger a permissions modal to grant an app access to a user access scope.',
    icon: slackLogo,
    id: 'noneAppsPermissionsUsersRequest',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Scopes',
        id: 'scopes',
        help: 'A comma separated list of user scopes to request for',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Trigger Id',
        id: 'trigger_id',
        help: 'Token used to trigger the request',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'User',
        id: 'user',
        help: 'The user this scope is being requested for',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.permissions.users.request`,
    keys: []
  },
  {
    title: 'Uninstalls your app from a workspace.',
    subtitle: 'Uninstalls your app from a workspace.',
    icon: slackLogo,
    id: 'noneAppsUninstall',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Client Id',
        id: 'client_id',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Client Secret',
        id: 'client_secret',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/apps.uninstall`,
    keys: []
  },
  {
    title: 'Revokes a token.',
    subtitle: 'Revokes a token.',
    icon: slackLogo,
    id: 'noneAuthRevoke',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Test',
        id: 'test',
        help: 'Setting this parameter to `1` triggers a _testing mode_ where the specified token will not actually be revoked.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/auth.revoke`,
    keys: []
  },
  {
    title: 'Checks authentication & identity.',
    subtitle: 'Checks authentication & identity.',
    icon: slackLogo,
    id: 'noneAuthTest',
    backButtonId: 'slack',
    hasConfig: true,
    children: [],
    queryFunction: () => `/auth.test`,
    keys: []
  },
  {
    title: 'Gets information about a bot user.',
    subtitle: 'Gets information about a bot user.',
    icon: slackLogo,
    id: 'noneBotsInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `users:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Bot',
        id: 'bot',
        help: 'Bot user to get info on',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/bots.info`,
    keys: []
  },
  {
    title: 'Returns information about a Call.',
    subtitle: 'Returns information about a Call.',
    icon: slackLogo,
    id: 'noneCallsInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: '`id` of the Call returned by the [`calls.add`](/methods/calls.add) method.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/calls.info`,
    keys: []
  },
  {
    title: 'Retrieve a permalink URL for a specific extant message',
    subtitle: 'Retrieve a permalink URL for a specific extant message',
    icon: slackLogo,
    id: 'noneChatGetpermalink',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `none`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Channel',
        id: 'channel',
        help: 'The ID of the conversation or channel containing the message',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Message Ts',
        id: 'message_ts',
        help: 'A message\'s `ts` value, uniquely identifying it within a channel',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/chat.getPermalink`,
    keys: []
  },
  {
    title: 'Returns a list of scheduled messages.',
    subtitle: 'Returns a list of scheduled messages.',
    icon: slackLogo,
    id: 'noneChatScheduledmessagesList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'The channel of the scheduled messages',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Latest',
        id: 'latest',
        help: 'A UNIX timestamp of the latest value in the time range',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Oldest',
        id: 'oldest',
        help: 'A UNIX timestamp of the oldest value in the time range',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Maximum number of original entries to return.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'For pagination purposes, this is the `cursor` value returned from a previous call to `chat.scheduledmessages.list` indicating where you want to start this call from.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/chat.scheduledMessages.list`,
    keys: []
  },
  {
    title: 'Fetches a conversation\'s history of messages and events.',
    subtitle: 'Fetches a conversation\'s history of messages and events.',
    icon: slackLogo,
    id: 'noneConversationsHistory',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `conversations:history`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'Conversation ID to fetch history for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Latest',
        id: 'latest',
        help: 'End of time range of messages to include in results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Oldest',
        id: 'oldest',
        help: 'Start of time range of messages to include in results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Inclusive',
        id: 'inclusive',
        help: 'Include messages with latest or oldest timestamp in results only when either timestamp is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the users list hasn\'t been reached.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/conversations.history`,
    keys: []
  },
  {
    title: 'Retrieve information about a conversation.',
    subtitle: 'Retrieve information about a conversation.',
    icon: slackLogo,
    id: 'noneConversationsInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `conversations:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'Conversation ID to learn more about',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Locale',
        id: 'include_locale',
        help: 'Set this to `true` to receive the locale for this conversation. Defaults to `false`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Num Members',
        id: 'include_num_members',
        help: 'Set to `true` to include the member count for the specified conversation. Defaults to `false`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/conversations.info`,
    keys: []
  },
  {
    title: 'Lists all channels in a Slack team.',
    subtitle: 'Lists all channels in a Slack team.',
    icon: slackLogo,
    id: 'noneConversationsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `conversations:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude Archived',
        id: 'exclude_archived',
        help: 'Set to `true` to exclude archived channels from the list',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Types',
        id: 'types',
        help: 'Mix and match channel types by providing a comma-separated list of any combination of `public_channel`, `private_channel`, `mpim`, `im`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the list hasn\'t been reached. Must be an integer no larger than 1000.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/conversations.list`,
    keys: []
  },
  {
    title: 'Retrieve members of a conversation.',
    subtitle: 'Retrieve members of a conversation.',
    icon: slackLogo,
    id: 'noneConversationsMembers',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `conversations:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'ID of the conversation to retrieve members for',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the users list hasn\'t been reached.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/conversations.members`,
    keys: []
  },
  {
    title: 'Retrieve a thread of messages posted to a conversation',
    subtitle: 'Retrieve a thread of messages posted to a conversation',
    icon: slackLogo,
    id: 'noneConversationsReplies',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `conversations:history`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'Conversation ID to fetch thread from.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ts',
        id: 'ts',
        help: 'Unique identifier of a thread\'s parent message. `ts` must be the timestamp of an existing message with 0 or more replies. If there are no replies then just the single message referenced by `ts` will return - it is just an ordinary, unthreaded message.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Latest',
        id: 'latest',
        help: 'End of time range of messages to include in results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Oldest',
        id: 'oldest',
        help: 'Start of time range of messages to include in results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Inclusive',
        id: 'inclusive',
        help: 'Include messages with latest or oldest timestamp in results only when either timestamp is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the users list hasn\'t been reached.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/conversations.replies`,
    keys: []
  },
  {
    title: 'Open a dialog with a user',
    subtitle: 'Open a dialog with a user',
    icon: slackLogo,
    id: 'noneDialogOpen',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Dialog',
        id: 'dialog',
        help: 'The dialog definition. This must be a JSON-encoded string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Trigger Id',
        id: 'trigger_id',
        help: 'Exchange a trigger to post to the user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/dialog.open`,
    keys: []
  },
  {
    title: 'Retrieves a user\'s current Do Not Disturb status.',
    subtitle: 'Retrieves a user\'s current Do Not Disturb status.',
    icon: slackLogo,
    id: 'noneDndInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `dnd:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'User to fetch status for (defaults to current user)',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/dnd.info`,
    keys: []
  },
  {
    title: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
    subtitle: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
    icon: slackLogo,
    id: 'noneDndTeaminfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `dnd:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Users',
        id: 'users',
        help: 'Comma-separated list of users to fetch Do Not Disturb status for',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/dnd.teamInfo`,
    keys: []
  },
  {
    title: 'Lists custom emoji for a team.',
    subtitle: 'Lists custom emoji for a team.',
    icon: slackLogo,
    id: 'noneEmojiList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `emoji:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/emoji.list`,
    keys: []
  },
  {
    title: 'Gets information about a file.',
    subtitle: 'Gets information about a file.',
    icon: slackLogo,
    id: 'noneFilesInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `files:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'File',
        id: 'file',
        help: 'Specify a file by providing its ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the list hasn\'t been reached.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Parameter for pagination. File comments are paginated for a single file. Set `cursor` equal to the `next_cursor` attribute returned by the previous request\'s `response_metadata`. This parameter is optional, but pagination is mandatory: the default value simply fetches the first \'page\' of the collection of comments. See [pagination](/docs/pagination) for more details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/files.info`,
    keys: []
  },
  {
    title: 'List for a team, in a channel, or from a user with applied filters.',
    subtitle: 'List for a team, in a channel, or from a user with applied filters.',
    icon: slackLogo,
    id: 'noneFilesList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `files:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'Filter files created by a single user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'Filter files appearing in a specific channel, indicated by its ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ts From',
        id: 'ts_from',
        help: 'Filter files created after this timestamp (inclusive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ts To',
        id: 'ts_to',
        help: 'Filter files created before this timestamp (inclusive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Types',
        id: 'types',
        help: 'Filter files by type ([see below](#file_types)). You can pass multiple values in the types argument, like `types=spaces,snippets`.The default value is `all`, which does not filter the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Show Files Hidden By Limit',
        id: 'show_files_hidden_by_limit',
        help: 'Show truncated file info for files hidden due to being too old, and the team who owns the file being over the file limit.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/files.list`,
    keys: []
  },
  {
    title: 'Retrieve information about a remote file added to Slack',
    subtitle: 'Retrieve information about a remote file added to Slack',
    icon: slackLogo,
    id: 'noneFilesRemoteInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `remote_files:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'File',
        id: 'file',
        help: 'Specify a file by providing its ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'External Id',
        id: 'external_id',
        help: 'Creator defined GUID for the file.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/files.remote.info`,
    keys: []
  },
  {
    title: 'Retrieve information about a remote file added to Slack',
    subtitle: 'Retrieve information about a remote file added to Slack',
    icon: slackLogo,
    id: 'noneFilesRemoteList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `remote_files:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'Filter files appearing in a specific channel, indicated by its ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ts From',
        id: 'ts_from',
        help: 'Filter files created after this timestamp (inclusive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ts To',
        id: 'ts_to',
        help: 'Filter files created before this timestamp (inclusive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/files.remote.list`,
    keys: []
  },
  {
    title: 'Share a remote file into a channel.',
    subtitle: 'Share a remote file into a channel.',
    icon: slackLogo,
    id: 'noneFilesRemoteShare',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `remote_files:share`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'File',
        id: 'file',
        help: 'Specify a file registered with Slack by providing its ID. Either this field or `external_id` or both are required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'External Id',
        id: 'external_id',
        help: 'The globally unique identifier (GUID) for the file, as set by the app registering the file with Slack.  Either this field or `file` or both are required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channels',
        id: 'channels',
        help: 'Comma-separated list of channel IDs where the file will be shared.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/files.remote.share`,
    keys: []
  },
  {
    title: 'For Enterprise Grid workspaces, map local user IDs to global user IDs',
    subtitle: 'For Enterprise Grid workspaces, map local user IDs to global user IDs',
    icon: slackLogo,
    id: 'noneMigrationExchange',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `tokens.basic`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Users',
        id: 'users',
        help: 'A comma-separated list of user ids, up to 400 per request',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team Id',
        id: 'team_id',
        help: 'Specify team_id starts with `T` in case of Org Token',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'To Old',
        id: 'to_old',
        help: 'Specify `true` to convert `W` global user IDs to workspace-specific `U` IDs. Defaults to `false`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/migration.exchange`,
    keys: []
  },
  {
    title: 'Exchanges a temporary OAuth verifier code for an access token.',
    subtitle: 'Exchanges a temporary OAuth verifier code for an access token.',
    icon: slackLogo,
    id: 'noneOauthAccess',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Client Id',
        id: 'client_id',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Client Secret',
        id: 'client_secret',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Code',
        id: 'code',
        help: 'The `code` param returned via the OAuth callback.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Redirect Uri',
        id: 'redirect_uri',
        help: 'This must match the originally submitted URI (if one was sent).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Single Channel',
        id: 'single_channel',
        help: 'Request the user to add your app only to a single channel. Only valid with a [legacy workspace app](https://api.slack.com/legacy-workspace-apps).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/oauth.access`,
    keys: []
  },
  {
    title: 'Exchanges a temporary OAuth verifier code for a workspace token.',
    subtitle: 'Exchanges a temporary OAuth verifier code for a workspace token.',
    icon: slackLogo,
    id: 'noneOauthToken',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Client Id',
        id: 'client_id',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Client Secret',
        id: 'client_secret',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Code',
        id: 'code',
        help: 'The `code` param returned via the OAuth callback.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Redirect Uri',
        id: 'redirect_uri',
        help: 'This must match the originally submitted URI (if one was sent).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Single Channel',
        id: 'single_channel',
        help: 'Request the user to add your app only to a single channel.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/oauth.token`,
    keys: []
  },
  {
    title: 'Exchanges a temporary OAuth verifier code for an access token.',
    subtitle: 'Exchanges a temporary OAuth verifier code for an access token.',
    icon: slackLogo,
    id: 'noneOauthVAccess',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Client Id',
        id: 'client_id',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Client Secret',
        id: 'client_secret',
        help: 'Issued when you created your application.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Code',
        id: 'code',
        help: 'The `code` param returned via the OAuth callback.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Redirect Uri',
        id: 'redirect_uri',
        help: 'This must match the originally submitted URI (if one was sent).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/oauth.v2.access`,
    keys: []
  },
  {
    title: 'Lists items pinned to a channel.',
    subtitle: 'Lists items pinned to a channel.',
    icon: slackLogo,
    id: 'nonePinsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `pins:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Channel',
        id: 'channel',
        help: 'Channel to get pinned items for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/pins.list`,
    keys: []
  },
  {
    title: 'Gets reactions for an item.',
    subtitle: 'Gets reactions for an item.',
    icon: slackLogo,
    id: 'noneReactionsGet',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `reactions:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Channel',
        id: 'channel',
        help: 'Channel where the message to get reactions for was posted.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'File',
        id: 'file',
        help: 'File to get reactions for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'File Comment',
        id: 'file_comment',
        help: 'File comment to get reactions for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Full',
        id: 'full',
        help: 'If true always return the complete reaction list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Timestamp',
        id: 'timestamp',
        help: 'Timestamp of the message to get reactions for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/reactions.get`,
    keys: []
  },
  {
    title: 'Lists reactions made by a user.',
    subtitle: 'Lists reactions made by a user.',
    icon: slackLogo,
    id: 'noneReactionsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `reactions:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'Show reactions made by this user. Defaults to the authed user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Full',
        id: 'full',
        help: 'If true always return the complete reaction list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Parameter for pagination. Set `cursor` equal to the `next_cursor` attribute returned by the previous request\'s `response_metadata`. This parameter is optional, but pagination is mandatory: the default value simply fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the list hasn\'t been reached.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/reactions.list`,
    keys: []
  },
  {
    title: 'Gets information about a reminder.',
    subtitle: 'Gets information about a reminder.',
    icon: slackLogo,
    id: 'noneRemindersInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `reminders:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Reminder',
        id: 'reminder',
        help: 'The ID of the reminder',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/reminders.info`,
    keys: []
  },
  {
    title: 'Lists all reminders created by or for a given user.',
    subtitle: 'Lists all reminders created by or for a given user.',
    icon: slackLogo,
    id: 'noneRemindersList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `reminders:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/reminders.list`,
    keys: []
  },
  {
    title: 'Starts a Real Time Messaging session.',
    subtitle: 'Starts a Real Time Messaging session.',
    icon: slackLogo,
    id: 'noneRtmConnect',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `rtm:stream`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Batch Presence Aware',
        id: 'batch_presence_aware',
        help: 'Batch presence deliveries via subscription. Enabling changes the shape of `presence_change` events. See [batch presence](/docs/presence-and-status#batching).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Presence Sub',
        id: 'presence_sub',
        help: 'Only deliver presence events when requested by subscription. See [presence subscriptions](/docs/presence-and-status#subscriptions).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rtm.connect`,
    keys: []
  },
  {
    title: 'Searches for messages matching a query.',
    subtitle: 'Searches for messages matching a query.',
    icon: slackLogo,
    id: 'noneSearchMessages',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `search:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        help: 'Pass the number of results you want per \'page\'. Maximum of `100`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Highlight',
        id: 'highlight',
        help: 'Pass a value of `true` to enable query highlight markers (see below).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'Search query.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Return matches sorted by either `score` or `timestamp`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort Dir',
        id: 'sort_dir',
        help: 'Change sort direction to ascending (`asc`) or descending (`desc`).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/search.messages`,
    keys: []
  },
  {
    title: 'Lists stars for a user.',
    subtitle: 'Lists stars for a user.',
    icon: slackLogo,
    id: 'noneStarsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `stars:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Parameter for pagination. Set `cursor` equal to the `next_cursor` attribute returned by the previous request\'s `response_metadata`. This parameter is optional, but pagination is mandatory: the default value simply fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the list hasn\'t been reached.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/stars.list`,
    keys: []
  },
  {
    title: 'Gets the access logs for the current team.',
    subtitle: 'Gets the access logs for the current team.',
    icon: slackLogo,
    id: 'noneTeamAccesslogs',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Before',
        id: 'before',
        help: 'End of time range of logs to include in results (inclusive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/team.accessLogs`,
    keys: []
  },
  {
    title: 'Gets billable users information for the current team.',
    subtitle: 'Gets billable users information for the current team.',
    icon: slackLogo,
    id: 'noneTeamBillableinfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'A user to retrieve the billable information for. Defaults to all users.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/team.billableInfo`,
    keys: []
  },
  {
    title: 'Gets information about the current team.',
    subtitle: 'Gets information about the current team.',
    icon: slackLogo,
    id: 'noneTeamInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `team:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Team',
        id: 'team',
        help: 'Team to get info on, if omitted, will return information about the current team. Will only return team that the authenticated token is allowed to see through external shared channels',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/team.info`,
    keys: []
  },
  {
    title: 'Gets the integration logs for the current team.',
    subtitle: 'Gets the integration logs for the current team.',
    icon: slackLogo,
    id: 'noneTeamIntegrationlogs',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `admin`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'App Id',
        id: 'app_id',
        help: 'Filter logs to this Slack app. Defaults to all logs.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Change Type',
        id: 'change_type',
        help: 'Filter logs with this change type. Defaults to all logs.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Service Id',
        id: 'service_id',
        help: 'Filter logs to this service. Defaults to all logs.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'Filter logs generated by this user\u2019s actions. Defaults to all logs.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/team.integrationLogs`,
    keys: []
  },
  {
    title: 'Retrieve a team\'s profile.',
    subtitle: 'Retrieve a team\'s profile.',
    icon: slackLogo,
    id: 'noneTeamProfileGet',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `users.profile:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Filter by visibility.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/team.profile.get`,
    keys: []
  },
  {
    title: 'List all User Groups for a team',
    subtitle: 'List all User Groups for a team',
    icon: slackLogo,
    id: 'noneUsergroupsList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Include Users',
        id: 'include_users',
        help: 'Include the list of users for each User Group.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `usergroups:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Count',
        id: 'include_count',
        help: 'Include the number of users in each User Group.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Disabled',
        id: 'include_disabled',
        help: 'Include disabled User Groups.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/usergroups.list`,
    keys: []
  },
  {
    title: 'List all users in a User Group',
    subtitle: 'List all users in a User Group',
    icon: slackLogo,
    id: 'noneUsergroupsUsersList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `usergroups:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Disabled',
        id: 'include_disabled',
        help: 'Allow results that involve disabled User Groups.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Usergroup',
        id: 'usergroup',
        help: 'The encoded ID of the User Group to update.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/usergroups.users.list`,
    keys: []
  },
  {
    title: 'List conversations the calling user may access.',
    subtitle: 'List conversations the calling user may access.',
    icon: slackLogo,
    id: 'noneUsersConversations',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `conversations:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'Browse conversations by a specific user ID\'s membership. Non-public channels are restricted to those where the calling user shares membership.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Types',
        id: 'types',
        help: 'Mix and match channel types by providing a comma-separated list of any combination of `public_channel`, `private_channel`, `mpim`, `im`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude Archived',
        id: 'exclude_archived',
        help: 'Set to `true` to exclude archived channels from the list',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the list hasn\'t been reached. Must be an integer no larger than 1000.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users.conversations`,
    keys: []
  },
  {
    title: 'Gets user presence information.',
    subtitle: 'Gets user presence information.',
    icon: slackLogo,
    id: 'noneUsersGetpresence',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `users:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'User to get presence info on. Defaults to the authed user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users.getPresence`,
    keys: []
  },
  {
    title: 'Get a user\'s identity.',
    subtitle: 'Get a user\'s identity.',
    icon: slackLogo,
    id: 'noneUsersIdentity',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `identity.basic`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users.identity`,
    keys: []
  },
  {
    title: 'Gets information about a user.',
    subtitle: 'Gets information about a user.',
    icon: slackLogo,
    id: 'noneUsersInfo',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `users:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Locale',
        id: 'include_locale',
        help: 'Set this to `true` to receive the locale for this user. Defaults to `false`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'User to get info on',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users.info`,
    keys: []
  },
  {
    title: 'Lists all users in a Slack team.',
    subtitle: 'Lists all users in a Slack team.',
    icon: slackLogo,
    id: 'noneUsersList',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `users:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of items to return. Fewer than the requested number of items may be returned, even if the end of the users list hasn\'t been reached. Providing no `limit` value will result in Slack attempting to deliver you the entire result set. If the collection is too large you may experience `limit_required` or HTTP 500 errors.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request\'s `response_metadata`. Default value fetches the first \'page\' of the collection. See [pagination](/docs/pagination) for more detail.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Locale',
        id: 'include_locale',
        help: 'Set this to `true` to receive the locale for users. Defaults to `false`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users.list`,
    keys: []
  },
  {
    title: 'Find a user with an email address.',
    subtitle: 'Find a user with an email address.',
    icon: slackLogo,
    id: 'noneUsersLookupbyemail',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `users:read.email`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Email',
        id: 'email',
        help: 'An email address belonging to a user in the workspace',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users.lookupByEmail`,
    keys: []
  },
  {
    title: 'Retrieves a user\'s profile information.',
    subtitle: 'Retrieves a user\'s profile information.',
    icon: slackLogo,
    id: 'noneUsersProfileGet',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        help: 'Authentication token. Requires scope: `users.profile:read`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Labels',
        id: 'include_labels',
        help: 'Include labels for each ID in custom profile fields',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User',
        id: 'user',
        help: 'User to retrieve profile info for',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users.profile.get`,
    keys: []
  },
  {
    title: 'Open a view for a user.',
    subtitle: 'Open a view for a user.',
    icon: slackLogo,
    id: 'noneViewsOpen',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Trigger Id',
        id: 'trigger_id',
        help: 'Exchange a trigger to post to the user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'View',
        id: 'view',
        help: 'A [view payload](/reference/surfaces/views). This must be a JSON-encoded string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/views.open`,
    keys: []
  },
  {
    title: 'Publish a static view for a User.',
    subtitle: 'Publish a static view for a User.',
    icon: slackLogo,
    id: 'noneViewsPublish',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: '`id` of the user you want publish a view to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'View',
        id: 'view',
        help: 'A [view payload](/reference/surfaces/views). This must be a JSON-encoded string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Hash',
        id: 'hash',
        help: 'A string that represents view state to protect against possible race conditions.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/views.publish`,
    keys: []
  },
  {
    title: 'Push a view onto the stack of a root view.',
    subtitle: 'Push a view onto the stack of a root view.',
    icon: slackLogo,
    id: 'noneViewsPush',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Trigger Id',
        id: 'trigger_id',
        help: 'Exchange a trigger to post to the user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'View',
        id: 'view',
        help: 'A [view payload](/reference/surfaces/views). This must be a JSON-encoded string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/views.push`,
    keys: []
  },
  {
    title: 'Update an existing view.',
    subtitle: 'Update an existing view.',
    icon: slackLogo,
    id: 'noneViewsUpdate',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'View Id',
        id: 'view_id',
        help: 'A unique identifier of the view to be updated. Either `view_id` or `external_id` is required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'External Id',
        id: 'external_id',
        help: 'A unique identifier of the view set by the developer. Must be unique for all views on a team. Max length of 255 characters. Either `view_id` or `external_id` is required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'View',
        id: 'view',
        help: 'A [view object](/reference/surfaces/views). This must be a JSON-encoded string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Hash',
        id: 'hash',
        help: 'A string that represents view state to protect against possible race conditions.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/views.update`,
    keys: []
  },
  {
    title: 'Indicate that an app\'s step in a workflow completed execution.',
    subtitle: 'Indicate that an app\'s step in a workflow completed execution.',
    icon: slackLogo,
    id: 'noneWorkflowsStepcompleted',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Workflow Step Execute Id',
        id: 'workflow_step_execute_id',
        help: 'Context identifier that maps to the correct workflow step execution.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Outputs',
        id: 'outputs',
        help: 'Key-value object of outputs from your step. Keys of this object reflect the configured `key` properties of your [`outputs`](/reference/workflows/workflow_step#output) array from your `workflow_step` object.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/workflows.stepCompleted`,
    keys: []
  },
  {
    title: 'Indicate that an app\'s step in a workflow failed to execute.',
    subtitle: 'Indicate that an app\'s step in a workflow failed to execute.',
    icon: slackLogo,
    id: 'noneWorkflowsStepfailed',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Workflow Step Execute Id',
        id: 'workflow_step_execute_id',
        help: 'Context identifier that maps to the correct workflow step execution.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Error',
        id: 'error',
        help: 'A JSON-based object with a `message` property that should contain a human readable error message.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/workflows.stepFailed`,
    keys: []
  },
  {
    title: 'Update the configuration for a workflow extension step.',
    subtitle: 'Update the configuration for a workflow extension step.',
    icon: slackLogo,
    id: 'noneWorkflowsUpdatestep',
    backButtonId: 'slack',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Workflow Step Edit Id',
        id: 'workflow_step_edit_id',
        help: 'A context identifier provided with `view_submission` payloads used to call back to `workflows.updateStep`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Inputs',
        id: 'inputs',
        help: 'A JSON key-value map of inputs required from a user during configuration. This is the data your app expects to receive when the workflow step starts. **Please note**: the embedded variable format is set and replaced by the workflow system. You cannot create custom variables that will be replaced at runtime. [Read more about variables in workflow steps here](/workflows/steps#variables).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Outputs',
        id: 'outputs',
        help: 'An JSON array of output objects used during step execution. This is the data your app agrees to provide when your workflow step was executed.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Step Name',
        id: 'step_name',
        help: 'An optional field that can be used to override the step name that is shown in the Workflow Builder.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Step Image Url',
        id: 'step_image_url',
        help: 'An optional field that can be used to override app image that is shown in the Workflow Builder.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/workflows.updateStep`,
    keys: []
  }
];

export const insert = {
  title: 'Slack',
  subtitle: 'Query your team\'s chat data.',
  icon: slackLogo,
  id: 'slack',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
