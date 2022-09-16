/* eslint-disable */
import jiraLogo from '@/assets/logos/jira.svg';

const parameters = {};

export const actions = [
  {
    title: 'Get announcement banner configuration',
    subtitle: 'Returns the current announcement banner configuration.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAnnouncementBannerConfigurationRestApiAnnouncementbanner',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/announcementBanner`,
    keys: []
  },
  {
    title: 'Get custom field configurations',
    subtitle: 'Returns a [paginated](#pagination) list of configurations for a custom field created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\nThe result can be filtered by one of these criteria:\n\n *  `id`.\n *  `fieldContextId`.\n *  `issueId`.\n *  `projectKeyOrId` and `issueTypeId`.\n\nOtherwise, all configurations are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that created the custom field.',
    icon: jiraLogo,
    id: 'getCustomFieldConfigurationsRestApiAppFieldFieldidorkeyContextConfiguration',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id Or Key',
        id: 'fieldIdOrKey',
        help: 'The ID or key of the custom field, for example `customfield_10000`.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of configuration IDs. To include multiple configurations, separate IDs with an ampersand: `id=10000&id=10001`. Can\'t be provided with `fieldContextId`, `issueId`, `projectKeyOrId`, or `issueTypeId`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Field Context Id',
        id: 'fieldContextId',
        help: 'The list of field context IDs. To include multiple field contexts, separate IDs with an ampersand: `fieldContextId=10000&fieldContextId=10001`. Can\'t be provided with `id`, `issueId`, `projectKeyOrId`, or `issueTypeId`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Id',
        id: 'issueId',
        help: 'The ID of the issue to filter results by. If the issue doesn\'t exist, an empty list is returned. Can\'t be provided with `projectKeyOrId`, or `issueTypeId`.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Key Or Id',
        id: 'projectKeyOrId',
        help: 'The ID or key of the project to filter results by. Must be provided with `issueTypeId`. Can\'t be provided with `issueId`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Type Id',
        id: 'issueTypeId',
        help: 'The ID of the issue type to filter results by. Must be provided with `projectKeyOrId`. Can\'t be provided with `issueId`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldIdOrKey) => `/rest/api/3/app/field/${fieldIdOrKey}/context/configuration`,
    keys: []
  },
  {
    title: 'Get application property',
    subtitle: 'Returns all application properties or an application property.\n\nIf you specify a value for the `key` parameter, then an application property is returned as an object (not in an array). Otherwise, an array of all editable application properties is returned. See [Set application property](#api-rest-api-3-application-properties-id-put) for descriptions of editable properties.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getApplicationPropertyRestApiApplicationProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'The key of the application property.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Permission Level',
        id: 'permissionLevel',
        help: 'The permission level of all items being returned in the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Key Filter',
        id: 'keyFilter',
        help: 'When a `key` isn\'t provided, this filters the list of results by the application property `key` using a regular expression. For example, using `jira.lf.*` will return all application properties with keys that start with *jira.lf.*.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/application-properties`,
    keys: []
  },
  {
    title: 'Get advanced settings',
    subtitle: 'Returns the application properties that are accessible on the *Advanced Settings* page. To navigate to the *Advanced Settings* page in Jira, choose the Jira icon > **Jira settings** > **System**, **General Configuration** and then click **Advanced Settings** (in the upper right).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAdvancedSettingsRestApiApplicationPropertiesAdvancedSettings',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/application-properties/advanced-settings`,
    keys: []
  },
  {
    title: 'Get all application roles',
    subtitle: 'Returns all application roles. In Jira, application roles are managed using the [Application access configuration](https://confluence.atlassian.com/x/3YxjL) page.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllApplicationRolesRestApiApplicationrole',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/applicationrole`,
    keys: []
  },
  {
    title: 'Get application role',
    subtitle: 'Returns an application role.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getApplicationRoleRestApiApplicationroleKey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Key',
        id: 'key',
        help: 'The key of the application role. Use the [Get all application roles](#api-rest-api-3-applicationrole-get) operation to get the key for each application role.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (key) => `/rest/api/3/applicationrole/${key}`,
    keys: []
  },
  {
    title: 'Get attachment content',
    subtitle: 'Returns the contents of an attachment. A `Range` header can be set to define a range of bytes within the attachment to download. See the [HTTP Range header standard](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Range) for details.\n\nTo return a thumbnail of the attachment, use [Download attachment thumbnail](#api-rest-api-3-attachment-thumbnail-id-get).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getAttachmentContentRestApiAttachmentContentId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the attachment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Redirect',
        id: 'redirect',
        help: 'Whether a redirect is provided for the attachment download. Clients that do not automatically follow redirects can set this to `false` to avoid making multiple requests to download the attachment.',
        type: 'boolean',
        value: true,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/attachment/content/${id}`,
    keys: []
  },
  {
    title: 'Get Jira attachment settings',
    subtitle: 'Returns the attachment settings, that is, whether attachments are enabled and the maximum attachment size allowed.\n\nNote that there are also [project permissions](https://confluence.atlassian.com/x/yodKLg) that restrict whether users can create and delete attachments.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getJiraAttachmentSettingsRestApiAttachmentMeta',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/attachment/meta`,
    keys: []
  },
  {
    title: 'Get attachment thumbnail',
    subtitle: 'Returns the thumbnail of an attachment.\n\nTo return the attachment contents, use [Download attachment content](#api-rest-api-3-attachment-content-id-get).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getAttachmentThumbnailRestApiAttachmentThumbnailId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the attachment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Redirect',
        id: 'redirect',
        help: 'Whether a redirect is provided for the attachment download. Clients that do not automatically follow redirects can set this to `false` to avoid making multiple requests to download the attachment.',
        type: 'boolean',
        value: true,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Fallback To Default',
        id: 'fallbackToDefault',
        help: 'Whether a default thumbnail is returned when the requested thumbnail is not found.',
        type: 'boolean',
        value: true,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Width',
        id: 'width',
        help: 'The maximum width to scale the thumbnail to.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Height',
        id: 'height',
        help: 'The maximum height to scale the thumbnail to.',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/attachment/thumbnail/${id}`,
    keys: []
  },
  {
    title: 'Get attachment metadata',
    subtitle: 'Returns the metadata for an attachment. Note that the attachment itself is not returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getAttachmentMetadataRestApiAttachmentId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the attachment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/attachment/${id}`,
    keys: []
  },
  {
    title: 'Get all metadata for an expanded attachment',
    subtitle: 'Returns the metadata for the contents of an attachment, if it is an archive, and metadata for the attachment itself. For example, if the attachment is a ZIP archive, then information about the files in the archive is returned and metadata for the ZIP archive. Currently, only the ZIP archive format is supported.\n\nUse this operation to retrieve data that is presented to the user, as this operation returns the metadata for the attachment itself, such as the attachment\'s ID and name. Otherwise, use [ Get contents metadata for an expanded attachment](#api-rest-api-3-attachment-id-expand-raw-get), which only returns the metadata for the attachment\'s contents.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getAllMetadataForAnExpandedAttachmentRestApiAttachmentIdExpandHuman',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the attachment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/attachment/${id}/expand/human`,
    keys: []
  },
  {
    title: 'Get contents metadata for an expanded attachment',
    subtitle: 'Returns the metadata for the contents of an attachment, if it is an archive. For example, if the attachment is a ZIP archive, then information about the files in the archive is returned. Currently, only the ZIP archive format is supported.\n\nUse this operation if you are processing the data without presenting it to the user, as this operation only returns the metadata for the contents of the attachment. Otherwise, to retrieve data to present to the user, use [ Get all metadata for an expanded attachment](#api-rest-api-3-attachment-id-expand-human-get) which also returns the metadata for the attachment itself, such as the attachment\'s ID and name.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getContentsMetadataForAnExpandedAttachmentRestApiAttachmentIdExpandRaw',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the attachment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/attachment/${id}/expand/raw`,
    keys: []
  },
  {
    title: 'Get audit records',
    subtitle: 'Returns a list of audit records. The list can be filtered to include items:\n\n *  where each item in `filter` has at least one match in any of these fields:\n    \n     *  `summary`\n     *  `category`\n     *  `eventSource`\n     *  `objectItem.name` If the object is a user, account ID is available to filter.\n     *  `objectItem.parentName`\n     *  `objectItem.typeName`\n     *  `changedValues.changedFrom`\n     *  `changedValues.changedTo`\n     *  `remoteAddress`\n    \n    For example, if `filter` contains *man ed*, an audit record containing `summary\': \'User added to group\'` and `\'category\': \'group management\'` is returned.\n *  created on or after a date and time.\n *  created or or before a date and time.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAuditRecordsRestApiAuditingRecord',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Offset',
        id: 'offset',
        help: 'The number of records to skip before returning the first result.',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: '1000',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'The strings to match with audit field content, space separated.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'From',
        id: 'from',
        help: 'The date and time on or after which returned audit records must have been created. If `to` is provided `from` must be before `to` or no audit records are returned.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'To',
        id: 'to',
        help: 'The date and time on or before which returned audit results must have been created. If `from` is provided `to` must be after `from` or no audit records are returned.',
        type: 'date',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/auditing/record`,
    keys: []
  },
  {
    title: 'Get system avatars by type',
    subtitle: 'Returns a list of system avatar details by owner type, where the owner types are issue type, project, or user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getSystemAvatarsByTypeRestApiAvatarTypeSystem',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Type',
        id: 'type',
        help: 'The avatar type.',
        type: 'select',
        value: null,
        isQueryParameter: false,
        options: [
          {
            id: 'issuetype',
            text: 'Issuetype',
            value: 'issuetype'
          },
          {
            id: 'project',
            text: 'Project',
            value: 'project'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (type) => `/rest/api/3/avatar/${type}/system`,
    keys: []
  },
  {
    title: 'Get comment property keys',
    subtitle: 'Returns the keys of all the properties of a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getCommentPropertyKeysRestApiCommentCommentidProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Comment Id',
        id: 'commentId',
        help: 'The ID of the comment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (commentId) => `/rest/api/3/comment/${commentId}/properties`,
    keys: []
  },
  {
    title: 'Get comment property',
    subtitle: 'Returns the value of a comment property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getCommentPropertyRestApiCommentCommentidPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Comment Id',
        id: 'commentId',
        help: 'The ID of the comment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The key of the property.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (commentId,propertyKey) => `/rest/api/3/comment/${commentId}/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Get component',
    subtitle: 'Returns a component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for project containing the component.',
    icon: jiraLogo,
    id: 'getComponentRestApiComponentId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the component.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/component/${id}`,
    keys: []
  },
  {
    title: 'Get component issues count',
    subtitle: 'Returns the counts of issues assigned to the component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getComponentIssuesCountRestApiComponentIdRelatedissuecounts',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the component.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/component/${id}/relatedIssueCounts`,
    keys: []
  },
  {
    title: 'Get global settings',
    subtitle: 'Returns the [global settings](https://confluence.atlassian.com/x/qYXKM) in Jira. These settings determine whether optional features (for example, subtasks, time tracking, and others) are enabled. If time tracking is enabled, this operation also returns the time tracking configuration.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getGlobalSettingsRestApiConfiguration',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/configuration`,
    keys: []
  },
  {
    title: 'Get selected time tracking provider',
    subtitle: 'Returns the time tracking provider that is currently selected. Note that if time tracking is disabled, then a successful but empty response is returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getSelectedTimeTrackingProviderRestApiConfigurationTimetracking',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/configuration/timetracking`,
    keys: []
  },
  {
    title: 'Get all time tracking providers',
    subtitle: 'Returns all time tracking providers. By default, Jira only has one time tracking provider: *JIRA provided time tracking*. However, you can install other time tracking providers via apps from the Atlassian Marketplace. For more information on time tracking providers, see the documentation for the [ Time Tracking Provider](https://developer.atlassian.com/cloud/jira/platform/modules/time-tracking-provider/) module.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllTimeTrackingProvidersRestApiConfigurationTimetrackingList',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/configuration/timetracking/list`,
    keys: []
  },
  {
    title: 'Get time tracking settings',
    subtitle: 'Returns the time tracking settings. This includes settings such as the time format, default time unit, and others. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getTimeTrackingSettingsRestApiConfigurationTimetrackingOptions',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/configuration/timetracking/options`,
    keys: []
  },
  {
    title: 'Get custom field option',
    subtitle: 'Returns a custom field option. For example, an option in a select list.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect apps.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The custom field option is returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the custom field is used in, and the field is visible in at least one layout the user has permission to view.',
    icon: jiraLogo,
    id: 'getCustomFieldOptionRestApiCustomfieldoptionId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the custom field option.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/customFieldOption/${id}`,
    keys: []
  },
  {
    title: 'Get all dashboards',
    subtitle: 'Returns a list of dashboards owned by or shared with the user. The list may be filtered to include only favorite or owned dashboards.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getAllDashboardsRestApiDashboard',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'The filter applied to the list of dashboards. Valid values are:\n\n *  `favourite` Returns dashboards the user has marked as favorite.\n *  `my` Returns dashboards owned by the user.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'my',
            text: 'My',
            value: 'my'
          },
          {
            id: 'favourite',
            text: 'Favourite',
            value: 'favourite'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '20',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/dashboard`,
    keys: []
  },
  {
    title: 'Get available gadgets',
    subtitle: 'Gets a list of all available gadgets that can be added to all dashboards.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getAvailableGadgetsRestApiDashboardGadgets',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/dashboard/gadgets`,
    keys: []
  },
  {
    title: 'Search for dashboards',
    subtitle: 'Returns a [paginated](#pagination) list of dashboards. This operation is similar to [Get dashboards](#api-rest-api-3-dashboard-get) except that the results can be refined to include dashboards that have specific attributes. For example, dashboards with a particular name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The following dashboards that match the query parameters are returned:\n\n *  Dashboards owned by the user. Not returned for anonymous users.\n *  Dashboards shared with a group that the user is a member of. Not returned for anonymous users.\n *  Dashboards shared with a private project that the user can browse. Not returned for anonymous users.\n *  Dashboards shared with a public project.\n *  Dashboards shared with the public.',
    icon: jiraLogo,
    id: 'searchForDashboardsRestApiDashboardSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Dashboard Name',
        id: 'dashboardName',
        help: 'String used to perform a case-insensitive partial match with `name`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'User account ID used to return dashboards with the matching `owner.accountId`. This parameter cannot be used with the `owner` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Owner',
        id: 'owner',
        help: 'This parameter is deprecated because of privacy changes. Use `accountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. User name used to return dashboards with the matching `owner.name`. This parameter cannot be used with the `accountId` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Groupname',
        id: 'groupname',
        help: 'As a group\'s name can change, use of `groupId` is recommended. Group name used to return dashboards that are shared with a group that matches `sharePermissions.group.name`. This parameter cannot be used with the `groupId` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Group Id',
        id: 'groupId',
        help: 'Group ID used to return dashboards that are shared with a group that matches `sharePermissions.group.groupId`. This parameter cannot be used with the `groupname` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID used to returns dashboards that are shared with a project that matches `sharePermissions.project.id`.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `description` Sorts by dashboard description. Note that this sort works independently of whether the expand to display the description field is in use.\n *  `favourite_count` Sorts by dashboard popularity.\n *  `id` Sorts by dashboard ID.\n *  `is_favourite` Sorts by whether the dashboard is marked as a favorite.\n *  `name` Sorts by dashboard name.\n *  `owner` Sorts by dashboard owner name.',
        type: 'select',
        value: 'name',
        isQueryParameter: true,
        options: [
          {
            id: 'description',
            text: 'Description',
            value: 'description'
          },
          {
            id: 'description',
            text: '-Description',
            value: '-description'
          },
          {
            id: '+description',
            text: '+Description',
            value: '+description'
          },
          {
            id: 'favoriteCount',
            text: 'Favorite Count',
            value: 'favorite_count'
          },
          {
            id: 'favoriteCount',
            text: '-Favorite Count',
            value: '-favorite_count'
          },
          {
            id: 'favoriteCount',
            text: '+Favorite Count',
            value: '+favorite_count'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'id',
            text: '-Id',
            value: '-id'
          },
          {
            id: '+id',
            text: '+Id',
            value: '+id'
          },
          {
            id: 'isFavorite',
            text: 'Is Favorite',
            value: 'is_favorite'
          },
          {
            id: 'isFavorite',
            text: '-Is Favorite',
            value: '-is_favorite'
          },
          {
            id: 'isFavorite',
            text: '+Is Favorite',
            value: '+is_favorite'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'owner',
            text: '-Owner',
            value: '-owner'
          },
          {
            id: '+owner',
            text: '+Owner',
            value: '+owner'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'The status to filter by. It may be active, archived or deleted.',
        type: 'select',
        value: 'active',
        isQueryParameter: true,
        options: [
          {
            id: 'active',
            text: 'Active',
            value: 'active'
          },
          {
            id: 'archived',
            text: 'Archived',
            value: 'archived'
          },
          {
            id: 'deleted',
            text: 'Deleted',
            value: 'deleted'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about dashboard in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `description` Returns the description of the dashboard.\n *  `owner` Returns the owner of the dashboard.\n *  `viewUrl` Returns the URL that is used to view the dashboard.\n *  `favourite` Returns `isFavourite`, an indicator of whether the user has set the dashboard as a favorite.\n *  `favouritedCount` Returns `popularity`, a count of how many users have set this dashboard as a favorite.\n *  `sharePermissions` Returns details of the share permissions defined for the dashboard.\n *  `editPermissions` Returns details of the edit permissions defined for the dashboard.\n *  `isWritable` Returns whether the current user has permission to edit the dashboard.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'description',
            text: 'Description',
            value: 'description'
          },
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'viewUrl',
            text: 'View Url',
            value: 'viewUrl'
          },
          {
            id: 'favourite',
            text: 'Favourite',
            value: 'favourite'
          },
          {
            id: 'favouritedCount',
            text: 'Favourited Count',
            value: 'favouritedCount'
          },
          {
            id: 'sharePermissions',
            text: 'Share Permissions',
            value: 'sharePermissions'
          },
          {
            id: 'editPermissions',
            text: 'Edit Permissions',
            value: 'editPermissions'
          },
          {
            id: 'isWritable',
            text: 'Is Writable',
            value: 'isWritable'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/dashboard/search`,
    keys: []
  },
  {
    title: 'Get gadgets',
    subtitle: 'Returns a list of dashboard gadgets on a dashboard.\n\nThis operation returns:\n\n *  Gadgets from a list of IDs, when `id` is set.\n *  Gadgets with a module key, when `moduleKey` is set.\n *  Gadgets from a list of URIs, when `uri` is set.\n *  All gadgets, when no other parameters are set.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getGadgetsRestApiDashboardDashboardidGadget',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Dashboard Id',
        id: 'dashboardId',
        help: 'The ID of the dashboard.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Module Key',
        id: 'moduleKey',
        help: 'The list of gadgets module keys. To include multiple module keys, separate module keys with ampersand: `moduleKey=key:one&moduleKey=key:two`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Uri',
        id: 'uri',
        help: 'The list of gadgets URIs. To include multiple URIs, separate URIs with ampersand: `uri=/rest/example/uri/1&uri=/rest/example/uri/2`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Gadget Id',
        id: 'gadgetId',
        help: 'The list of gadgets IDs. To include multiple IDs, separate IDs with ampersand: `gadgetId=10000&gadgetId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (dashboardId) => `/rest/api/3/dashboard/${dashboardId}/gadget`,
    keys: []
  },
  {
    title: 'Get dashboard item property keys',
    subtitle: 'Returns the keys of all properties for a dashboard item.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must be the owner of the dashboard or have the dashboard shared with them. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users, and is accessible to anonymous users when Jira\u2019s anonymous access is permitted.',
    icon: jiraLogo,
    id: 'getDashboardItemPropertyKeysRestApiDashboardDashboardidItemsItemidProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Dashboard Id',
        id: 'dashboardId',
        help: 'The ID of the dashboard.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Item Id',
        id: 'itemId',
        help: 'The ID of the dashboard item.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (dashboardId,itemId) => `/rest/api/3/dashboard/${dashboardId}/items/${itemId}/properties`,
    keys: []
  },
  {
    title: 'Get dashboard item property',
    subtitle: 'Returns the key and value of a dashboard item property.\n\nA dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).\n\nWhen an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this resource to store the item\'s content or configuration details. For more information on working with dashboard items, see [ Building a dashboard item for a JIRA Connect add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/) and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.\n\nThere is no resource to set or get dashboard items.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must be the owner of the dashboard or have the dashboard shared with them. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users, and is accessible to anonymous users when Jira\u2019s anonymous access is permitted.',
    icon: jiraLogo,
    id: 'getDashboardItemPropertyRestApiDashboardDashboardidItemsItemidPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Dashboard Id',
        id: 'dashboardId',
        help: 'The ID of the dashboard.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Item Id',
        id: 'itemId',
        help: 'The ID of the dashboard item.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The key of the dashboard item property.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (dashboardId,itemId,propertyKey) => `/rest/api/3/dashboard/${dashboardId}/items/${itemId}/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Get dashboard',
    subtitle: 'Returns a dashboard.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.\n\nHowever, to get a dashboard, the dashboard must be shared with the user or the user must own it. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users.',
    icon: jiraLogo,
    id: 'getDashboardRestApiDashboardId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the dashboard.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/dashboard/${id}`,
    keys: []
  },
  {
    title: 'Get events',
    subtitle: 'Returns all issue events.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getEventsRestApiEvents',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/events`,
    keys: []
  },
  {
    title: 'Get fields',
    subtitle: 'Returns system and custom issue fields according to the following rules:\n\n *  Fields that cannot be added to the issue navigator are always returned.\n *  Fields that cannot be placed on an issue screen are always returned.\n *  Fields that depend on global Jira settings are only returned if the setting is enabled. That is, timetracking fields, subtasks, votes, and watches.\n *  For all other fields, this operation only returns the fields that the user has permission to view (that is, the field is used in at least one project that the user has *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.)\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getFieldsRestApiField',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/field`,
    keys: []
  },
  {
    title: 'Get fields paginated',
    subtitle: 'Returns a [paginated](#pagination) list of fields for Classic Jira projects. The list can include:\n\n *  all fields\n *  specific fields, by defining `id`\n *  fields that contain a string in the field name or description, by defining `query`\n *  specific fields that contain a string in the field name or description, by defining `id` and `query`\n\nOnly custom fields can be queried, `type` must be set to `custom`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getFieldsPaginatedRestApiFieldSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'The type of fields to search.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'custom',
            text: 'Custom',
            value: 'custom'
          },
          {
            id: 'system',
            text: 'System',
            value: 'system'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The IDs of the custom fields to return or, where `query` is specified, filter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'String used to perform a case-insensitive partial match with field names or descriptions.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `contextsCount` sorts by the number of contexts related to a field\n *  `lastUsed` sorts by the date when the value of the field last changed\n *  `name` sorts by the field name\n *  `screensCount` sorts by the number of screens related to a field',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'contextsCount',
            text: 'Contexts Count',
            value: 'contextsCount'
          },
          {
            id: 'contextscount',
            text: '-Contextscount',
            value: '-contextsCount'
          },
          {
            id: '+contextsCount',
            text: '+Contexts Count',
            value: '+contextsCount'
          },
          {
            id: 'lastUsed',
            text: 'Last Used',
            value: 'lastUsed'
          },
          {
            id: 'lastused',
            text: '-Lastused',
            value: '-lastUsed'
          },
          {
            id: '+lastUsed',
            text: '+Last Used',
            value: '+lastUsed'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'screensCount',
            text: 'Screens Count',
            value: 'screensCount'
          },
          {
            id: 'screenscount',
            text: '-Screenscount',
            value: '-screensCount'
          },
          {
            id: '+screensCount',
            text: '+Screens Count',
            value: '+screensCount'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `key` returns the key for each field\n *  `lastUsed` returns the date when the value of the field last changed\n *  `screensCount` returns the number of screens related to a field\n *  `contextsCount` returns the number of contexts related to a field\n *  `isLocked` returns information about whether the field is [locked](https://confluence.atlassian.com/x/ZSN7Og)\n *  `searcherKey` returns the searcher key for each custom field',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'key',
            text: 'Key',
            value: 'key'
          },
          {
            id: 'lastUsed',
            text: 'Last Used',
            value: 'lastUsed'
          },
          {
            id: 'screensCount',
            text: 'Screens Count',
            value: 'screensCount'
          },
          {
            id: 'contextsCount',
            text: 'Contexts Count',
            value: 'contextsCount'
          },
          {
            id: 'isLocked',
            text: 'Is Locked',
            value: 'isLocked'
          },
          {
            id: 'searcherKey',
            text: 'Searcher Key',
            value: 'searcherKey'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/field/search`,
    keys: []
  },
  {
    title: 'Get fields in trash paginated',
    subtitle: 'Returns a [paginated](#pagination) list of fields in the trash. The list may be restricted to fields whose field name or description partially match a string.\n\nOnly custom fields can be queried, `type` must be set to `custom`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getFieldsInTrashPaginatedRestApiFieldSearchTrashed',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'String used to perform a case-insensitive partial match with field names or descriptions.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `name` sorts by the field name\n *  `trashDate` sorts by the date the field was moved to the trash\n *  `plannedDeletionDate` sorts by the planned deletion date',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'trashDate',
            text: 'Trash Date',
            value: 'trashDate'
          },
          {
            id: 'trashdate',
            text: '-Trashdate',
            value: '-trashDate'
          },
          {
            id: '+trashDate',
            text: '+Trash Date',
            value: '+trashDate'
          },
          {
            id: 'plannedDeletionDate',
            text: 'Planned Deletion Date',
            value: 'plannedDeletionDate'
          },
          {
            id: 'planneddeletiondate',
            text: '-Planneddeletiondate',
            value: '-plannedDeletionDate'
          },
          {
            id: '+plannedDeletionDate',
            text: '+Planned Deletion Date',
            value: '+plannedDeletionDate'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/field/search/trashed`,
    keys: []
  },
  {
    title: 'Get custom field contexts',
    subtitle: 'Returns a [paginated](#pagination) list of [ contexts](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html) for a custom field. Contexts can be returned as follows:\n\n *  With no other parameters set, all contexts.\n *  By defining `id` only, all contexts from the list of IDs.\n *  By defining `isAnyIssueType`, limit the list of contexts returned to either those that apply to all issue types (true) or those that apply to only a subset of issue types (false)\n *  By defining `isGlobalContext`, limit the list of contexts return to either those that apply to all projects (global contexts) (true) or those that apply to only a subset of projects (false).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getCustomFieldContextsRestApiFieldFieldidContext',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The ID of the custom field.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Is Any Issue Type',
        id: 'isAnyIssueType',
        help: 'Whether to return contexts that apply to all issue types.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Is Global Context',
        id: 'isGlobalContext',
        help: 'Whether to return contexts that apply to all projects.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Context Id',
        id: 'contextId',
        help: 'The list of context IDs. To include multiple contexts, separate IDs with ampersand: `contextId=10000&contextId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldId) => `/rest/api/3/field/${fieldId}/context`,
    keys: []
  },
  {
    title: 'Get custom field contexts default values',
    subtitle: 'Returns a [paginated](#pagination) list of defaults for a custom field. The results can be filtered by `contextId`, otherwise all values are returned. If no defaults are set for a context, nothing is returned.  \nThe returned object depends on type of the custom field:\n\n *  `CustomFieldContextDefaultValueDate` (type `datepicker`) for date fields.\n *  `CustomFieldContextDefaultValueDateTime` (type `datetimepicker`) for date-time fields.\n *  `CustomFieldContextDefaultValueSingleOption` (type `option.single`) for single choice select lists and radio buttons.\n *  `CustomFieldContextDefaultValueMultipleOption` (type `option.multiple`) for multiple choice select lists and checkboxes.\n *  `CustomFieldContextDefaultValueCascadingOption` (type `option.cascading`) for cascading select lists.\n *  `CustomFieldContextSingleUserPickerDefaults` (type `single.user.select`) for single users.\n *  `CustomFieldContextDefaultValueMultiUserPicker` (type `multi.user.select`) for user lists.\n *  `CustomFieldContextDefaultValueSingleGroupPicker` (type `grouppicker.single`) for single choice group pickers.\n *  `CustomFieldContextDefaultValueMultipleGroupPicker` (type `grouppicker.multiple`) for multiple choice group pickers.\n *  `CustomFieldContextDefaultValueURL` (type `url`) for URLs.\n *  `CustomFieldContextDefaultValueProject` (type `project`) for project pickers.\n *  `CustomFieldContextDefaultValueFloat` (type `float`) for floats (floating-point numbers).\n *  `CustomFieldContextDefaultValueLabels` (type `labels`) for labels.\n *  `CustomFieldContextDefaultValueTextField` (type `textfield`) for text fields.\n *  `CustomFieldContextDefaultValueTextArea` (type `textarea`) for text area fields.\n *  `CustomFieldContextDefaultValueReadOnly` (type `readonly`) for read only (text) fields.\n *  `CustomFieldContextDefaultValueMultipleVersion` (type `version.multiple`) for single choice version pickers.\n *  `CustomFieldContextDefaultValueSingleVersion` (type `version.single`) for multiple choice version pickers.\n\nForge custom fields [types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/#data-types) are also supported, returning:\n\n *  `CustomFieldContextDefaultValueForgeStringFieldBean` (type `forge.string`) for Forge string fields.\n *  `CustomFieldContextDefaultValueForgeMultiStringFieldBean` (type `forge.string.list`) for Forge string collection fields.\n *  `CustomFieldContextDefaultValueForgeObjectFieldBean` (type `forge.object`) for Forge object fields.\n *  `CustomFieldContextDefaultValueForgeDateTimeFieldBean` (type `forge.datetime`) for Forge date-time fields.\n *  `CustomFieldContextDefaultValueForgeGroupFieldBean` (type `forge.group`) for Forge group fields.\n *  `CustomFieldContextDefaultValueForgeMultiGroupFieldBean` (type `forge.group.list`) for Forge group collection fields.\n *  `CustomFieldContextDefaultValueForgeNumberFieldBean` (type `forge.number`) for Forge number fields.\n *  `CustomFieldContextDefaultValueForgeUserFieldBean` (type `forge.user`) for Forge user fields.\n *  `CustomFieldContextDefaultValueForgeMultiUserFieldBean` (type `forge.user.list`) for Forge user collection fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getCustomFieldContextsDefaultValuesRestApiFieldFieldidContextDefaultvalue',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The ID of the custom field, for example `customfield\\_10000`.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Context Id',
        id: 'contextId',
        help: 'The IDs of the contexts.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldId) => `/rest/api/3/field/${fieldId}/context/defaultValue`,
    keys: []
  },
  {
    title: 'Get issue types for custom field context',
    subtitle: 'Returns a [paginated](#pagination) list of context to issue type mappings for a custom field. Mappings are returned for all contexts or a list of contexts. Mappings are ordered first by context ID and then by issue type ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypesForCustomFieldContextRestApiFieldFieldidContextIssuetypemapping',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The ID of the custom field.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Context Id',
        id: 'contextId',
        help: 'The ID of the context. To include multiple contexts, provide an ampersand-separated list. For example, `contextId=10001&contextId=10002`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldId) => `/rest/api/3/field/${fieldId}/context/issuetypemapping`,
    keys: []
  },
  {
    title: 'Get project mappings for custom field context',
    subtitle: 'Returns a [paginated](#pagination) list of context to project mappings for a custom field. The result can be filtered by `contextId`. Otherwise, all mappings are returned. Invalid IDs are ignored.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getProjectMappingsForCustomFieldContextRestApiFieldFieldidContextProjectmapping',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The ID of the custom field, for example `customfield\\_10000`.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Context Id',
        id: 'contextId',
        help: 'The list of context IDs. To include multiple context, separate IDs with ampersand: `contextId=10000&contextId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldId) => `/rest/api/3/field/${fieldId}/context/projectmapping`,
    keys: []
  },
  {
    title: 'Get custom field options (context)',
    subtitle: 'Returns a [paginated](#pagination) list of all custom field option for a context. Options are returned first then cascading options, in the order they display in Jira.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getCustomFieldOptionsContextRestApiFieldFieldidContextContextidOption',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The ID of the custom field.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Context Id',
        id: 'contextId',
        help: 'The ID of the context.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Option Id',
        id: 'optionId',
        help: 'The ID of the option.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Only Options',
        id: 'onlyOptions',
        help: 'Whether only options are returned.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldId,contextId) => `/rest/api/3/field/${fieldId}/context/${contextId}/option`,
    keys: []
  },
  {
    title: 'Get contexts for a field',
    subtitle: 'Returns a [paginated](#pagination) list of the contexts a field is used in. Deprecated, use [ Get custom field contexts](#api-rest-api-3-field-fieldId-context-get).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getContextsForAFieldRestApiFieldFieldidContexts',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The ID of the field to return contexts for.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '20',
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldId) => `/rest/api/3/field/${fieldId}/contexts`,
    keys: []
  },
  {
    title: 'Get screens for a field',
    subtitle: 'Returns a [paginated](#pagination) list of the screens a field is used in.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getScreensForAFieldRestApiFieldFieldidScreens',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The ID of the field to return screens for.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about screens in the response. This parameter accepts `tab` which returns details about the screen tabs the field is used in.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (fieldId) => `/rest/api/3/field/${fieldId}/screens`,
    keys: []
  },
  {
    title: 'Get all issue field options',
    subtitle: 'Returns a [paginated](#pagination) list of all the options of a select list issue field. A select list issue field is a type of [issue field](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field/) that enables a user to select a value from a list of options.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
    icon: jiraLogo,
    id: 'getAllIssueFieldOptionsRestApiFieldFieldkeyOption',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Field Key',
        id: 'fieldKey',
        help: 'The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app\'s plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\'key\': \'teams-add-on__team-issue-field\'`',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (fieldKey) => `/rest/api/3/field/${fieldKey}/option`,
    keys: []
  },
  {
    title: 'Get selectable issue field options',
    subtitle: 'Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed and selected by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getSelectableIssueFieldOptionsRestApiFieldFieldkeyOptionSuggestionsEdit',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Id',
        id: 'projectId',
        help: 'Filters the results to options that are only available in the specified project.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Field Key',
        id: 'fieldKey',
        help: 'The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app\'s plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\'key\': \'teams-add-on__team-issue-field\'`',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (fieldKey) => `/rest/api/3/field/${fieldKey}/option/suggestions/edit`,
    keys: []
  },
  {
    title: 'Get visible issue field options',
    subtitle: 'Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getVisibleIssueFieldOptionsRestApiFieldFieldkeyOptionSuggestionsSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Id',
        id: 'projectId',
        help: 'Filters the results to options that are only available in the specified project.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Field Key',
        id: 'fieldKey',
        help: 'The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app\'s plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\'key\': \'teams-add-on__team-issue-field\'`',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (fieldKey) => `/rest/api/3/field/${fieldKey}/option/suggestions/search`,
    keys: []
  },
  {
    title: 'Get issue field option',
    subtitle: 'Returns an option from a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
    icon: jiraLogo,
    id: 'getIssueFieldOptionRestApiFieldFieldkeyOptionOptionid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Field Key',
        id: 'fieldKey',
        help: 'The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app\'s plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\'key\': \'teams-add-on__team-issue-field\'`',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Option Id',
        id: 'optionId',
        help: 'The ID of the option to be returned.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (fieldKey,optionId) => `/rest/api/3/field/${fieldKey}/option/${optionId}`,
    keys: []
  },
  {
    title: 'Get all field configurations',
    subtitle: 'Returns a [paginated](#pagination) list of field configurations. The list can be for all field configurations or a subset determined by any combination of these criteria:\n\n *  a list of field configuration item IDs.\n *  whether the field configuration is a default.\n *  whether the field configuration name or description contains a query string.\n\nOnly field configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllFieldConfigurationsRestApiFieldconfiguration',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of field configuration IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Is Default',
        id: 'isDefault',
        help: 'If *true* returns default field configurations only.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'The query string used to match against field configuration names and descriptions.',
        type: 'text',
        value: '',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/fieldconfiguration`,
    keys: []
  },
  {
    title: 'Get field configuration items',
    subtitle: 'Returns a [paginated](#pagination) list of all fields for a configuration.\n\nOnly the fields from configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getFieldConfigurationItemsRestApiFieldconfigurationIdFields',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the field configuration.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/fieldconfiguration/${id}/fields`,
    keys: []
  },
  {
    title: 'Get all field configuration schemes',
    subtitle: 'Returns a [paginated](#pagination) list of field configuration schemes.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllFieldConfigurationSchemesRestApiFieldconfigurationscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of field configuration scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/fieldconfigurationscheme`,
    keys: []
  },
  {
    title: 'Get field configuration issue type items',
    subtitle: 'Returns a [paginated](#pagination) list of field configuration issue type items.\n\nOnly items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getFieldConfigurationIssueTypeItemsRestApiFieldconfigurationschemeMapping',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Field Configuration Scheme Id',
        id: 'fieldConfigurationSchemeId',
        help: 'The list of field configuration scheme IDs. To include multiple field configuration schemes separate IDs with ampersand: `fieldConfigurationSchemeId=10000&fieldConfigurationSchemeId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/fieldconfigurationscheme/mapping`,
    keys: []
  },
  {
    title: 'Get field configuration schemes for projects',
    subtitle: 'Returns a [paginated](#pagination) list of field configuration schemes and, for each scheme, a list of the projects that use it.\n\nThe list is sorted by field configuration scheme ID. The first item contains the list of project IDs assigned to the default field configuration scheme.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getFieldConfigurationSchemesForProjectsRestApiFieldconfigurationschemeProject',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'The list of project IDs. To include multiple projects, separate IDs with ampersand: `projectId=10000&projectId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/fieldconfigurationscheme/project`,
    keys: []
  },
  {
    title: 'Get filters',
    subtitle: 'Returns all filters. Deprecated, use [ Search for filters](#api-rest-api-3-filter-search-get) that supports search and pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, only the following filters are returned:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
    icon: jiraLogo,
    id: 'getFiltersRestApiFilter',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don\'t specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn\'t list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don\'t specify `subscriptions`, the `subscriptions` object is returned but it doesn\'t list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'sharedUsers',
            text: 'Shared Users',
            value: 'sharedUsers'
          },
          {
            id: 'subscriptions',
            text: 'Subscriptions',
            value: 'subscriptions'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/filter`,
    keys: []
  },
  {
    title: 'Get default share scope',
    subtitle: 'Returns the default sharing settings for new filters and dashboards for a user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getDefaultShareScopeRestApiFilterDefaultsharescope',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/filter/defaultShareScope`,
    keys: []
  },
  {
    title: 'Get favorite filters',
    subtitle: 'Returns the visible favorite filters of the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** A favorite filter is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.',
    icon: jiraLogo,
    id: 'getFavoriteFiltersRestApiFilterFavourite',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don\'t specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn\'t list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don\'t specify `subscriptions`, the `subscriptions` object is returned but it doesn\'t list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'sharedUsers',
            text: 'Shared Users',
            value: 'sharedUsers'
          },
          {
            id: 'subscriptions',
            text: 'Subscriptions',
            value: 'subscriptions'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/filter/favourite`,
    keys: []
  },
  {
    title: 'Get my filters',
    subtitle: 'Returns the filters owned by the user. If `includeFavourites` is `true`, the user\'s visible favorite filters are also returned.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, a favorite filters is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.',
    icon: jiraLogo,
    id: 'getMyFiltersRestApiFilterMy',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don\'t specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn\'t list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don\'t specify `subscriptions`, the `subscriptions` object is returned but it doesn\'t list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'sharedUsers',
            text: 'Shared Users',
            value: 'sharedUsers'
          },
          {
            id: 'subscriptions',
            text: 'Subscriptions',
            value: 'subscriptions'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Include Favourites',
        id: 'includeFavourites',
        help: 'Include the user\'s favorite filters in the response.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/filter/my`,
    keys: []
  },
  {
    title: 'Search for filters',
    subtitle: 'Returns a [paginated](#pagination) list of filters. Use this operation to get:\n\n *  specific filters, by defining `id` only.\n *  filters that match all of the specified attributes. For example, all filters for a user with a particular word in their name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, only the following filters that match the query parameters are returned:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
    icon: jiraLogo,
    id: 'searchForFiltersRestApiFilterSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Filter Name',
        id: 'filterName',
        help: 'String used to perform a case-insensitive partial match with `name`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'User account ID used to return filters with the matching `owner.accountId`. This parameter cannot be used with `owner`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Owner',
        id: 'owner',
        help: 'This parameter is deprecated because of privacy changes. Use `accountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. User name used to return filters with the matching `owner.name`. This parameter cannot be used with `accountId`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Groupname',
        id: 'groupname',
        help: 'As a group\'s name can change, use of `groupId` is recommended to identify a group. Group name used to returns filters that are shared with a group that matches `sharePermissions.group.groupname`. This parameter cannot be used with the `groupId` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Group Id',
        id: 'groupId',
        help: 'Group ID used to returns filters that are shared with a group that matches `sharePermissions.group.groupId`. This parameter cannot be used with the `groupname` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Id',
        id: 'projectId',
        help: 'Project ID used to returns filters that are shared with a project that matches `sharePermissions.project.id`.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of filter IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `description` Sorts by filter description. Note that this sorting works independently of whether the expand to display the description field is in use.\n *  `favourite_count` Sorts by the count of how many users have this filter as a favorite.\n *  `is_favourite` Sorts by whether the filter is marked as a favorite.\n *  `id` Sorts by filter ID.\n *  `name` Sorts by filter name.\n *  `owner` Sorts by the ID of the filter owner.\n *  `is_shared` Sorts by whether the filter is shared.',
        type: 'select',
        value: 'name',
        isQueryParameter: true,
        options: [
          {
            id: 'description',
            text: 'Description',
            value: 'description'
          },
          {
            id: 'description',
            text: '-Description',
            value: '-description'
          },
          {
            id: '+description',
            text: '+Description',
            value: '+description'
          },
          {
            id: 'favouriteCount',
            text: 'Favourite Count',
            value: 'favourite_count'
          },
          {
            id: 'favouriteCount',
            text: '-Favourite Count',
            value: '-favourite_count'
          },
          {
            id: 'favouriteCount',
            text: '+Favourite Count',
            value: '+favourite_count'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'id',
            text: '-Id',
            value: '-id'
          },
          {
            id: '+id',
            text: '+Id',
            value: '+id'
          },
          {
            id: 'isFavourite',
            text: 'Is Favourite',
            value: 'is_favourite'
          },
          {
            id: 'isFavourite',
            text: '-Is Favourite',
            value: '-is_favourite'
          },
          {
            id: 'isFavourite',
            text: '+Is Favourite',
            value: '+is_favourite'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'owner',
            text: '-Owner',
            value: '-owner'
          },
          {
            id: '+owner',
            text: '+Owner',
            value: '+owner'
          },
          {
            id: 'isShared',
            text: 'Is Shared',
            value: 'is_shared'
          },
          {
            id: 'isShared',
            text: '-Is Shared',
            value: '-is_shared'
          },
          {
            id: 'isShared',
            text: '+Is Shared',
            value: '+is_shared'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `description` Returns the description of the filter.\n *  `favourite` Returns an indicator of whether the user has set the filter as a favorite.\n *  `favouritedCount` Returns a count of how many users have set this filter as a favorite.\n *  `jql` Returns the JQL query that the filter uses.\n *  `owner` Returns the owner of the filter.\n *  `searchUrl` Returns a URL to perform the filter\'s JQL query.\n *  `sharePermissions` Returns the share permissions defined for the filter.\n *  `editPermissions` Returns the edit permissions defined for the filter.\n *  `isWritable` Returns whether the current user has permission to edit the filter.\n *  `subscriptions` Returns the users that are subscribed to the filter.\n *  `viewUrl` Returns a URL to view the filter.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'description',
            text: 'Description',
            value: 'description'
          },
          {
            id: 'favourite',
            text: 'Favourite',
            value: 'favourite'
          },
          {
            id: 'favouritedCount',
            text: 'Favourited Count',
            value: 'favouritedCount'
          },
          {
            id: 'jql',
            text: 'Jql',
            value: 'jql'
          },
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'searchUrl',
            text: 'Search Url',
            value: 'searchUrl'
          },
          {
            id: 'sharePermissions',
            text: 'Share Permissions',
            value: 'sharePermissions'
          },
          {
            id: 'editPermissions',
            text: 'Edit Permissions',
            value: 'editPermissions'
          },
          {
            id: 'isWritable',
            text: 'Is Writable',
            value: 'isWritable'
          },
          {
            id: 'subscriptions',
            text: 'Subscriptions',
            value: 'subscriptions'
          },
          {
            id: 'viewUrl',
            text: 'View Url',
            value: 'viewUrl'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Override Share Permissions',
        id: 'overrideSharePermissions',
        help: 'EXPERIMENTAL: Whether share permissions are overridden to enable filters with any share permissions to be returned. Available to users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/filter/search`,
    keys: []
  },
  {
    title: 'Get filter',
    subtitle: 'Returns a filter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, the filter is only returned where it is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.',
    icon: jiraLogo,
    id: 'getFilterRestApiFilterId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the filter to return.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don\'t specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn\'t list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don\'t specify `subscriptions`, the `subscriptions` object is returned but it doesn\'t list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'sharedUsers',
            text: 'Shared Users',
            value: 'sharedUsers'
          },
          {
            id: 'subscriptions',
            text: 'Subscriptions',
            value: 'subscriptions'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Override Share Permissions',
        id: 'overrideSharePermissions',
        help: 'EXPERIMENTAL: Whether share permissions are overridden to enable filters with any share permissions to be returned. Available to users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/filter/${id}`,
    keys: []
  },
  {
    title: 'Get columns',
    subtitle: 'Returns the columns configured for a filter. The column configuration is used when the filter\'s results are viewed in *List View* with the *Columns* set to *Filter*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, column details are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
    icon: jiraLogo,
    id: 'getColumnsRestApiFilterIdColumns',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the filter.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/filter/${id}/columns`,
    keys: []
  },
  {
    title: 'Get share permissions',
    subtitle: 'Returns the share permissions for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, share permissions are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
    icon: jiraLogo,
    id: 'getSharePermissionsRestApiFilterIdPermission',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the filter.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/filter/${id}/permission`,
    keys: []
  },
  {
    title: 'Get share permission',
    subtitle: 'Returns a share permission for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, a share permission is only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
    icon: jiraLogo,
    id: 'getSharePermissionRestApiFilterIdPermissionPermissionid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the filter.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Permission Id',
        id: 'permissionId',
        help: 'The ID of the share permission.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,permissionId) => `/rest/api/3/filter/${id}/permission/${permissionId}`,
    keys: []
  },
  {
    title: 'Get group',
    subtitle: 'This operation is deprecated, use [`group/member`](#api-rest-api-3-group-member-get).\n\nReturns all users in a group.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getGroupRestApiGroup',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Groupname',
        id: 'groupname',
        help: 'As a group\'s name can change, use of `groupId` is recommended to identify a group.  \nThe name of the group. This parameter cannot be used with the `groupId` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Group Id',
        id: 'groupId',
        help: 'The ID of the group. This parameter cannot be used with the `groupName` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'List of fields to expand.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/group`,
    keys: []
  },
  {
    title: 'Bulk get groups',
    subtitle: 'Returns a [paginated](#pagination) list of groups.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'bulkGetGroupsRestApiGroupBulk',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Group Id',
        id: 'groupId',
        help: 'The ID of a group. To specify multiple IDs, pass multiple `groupId` parameters. For example, `groupId=5b10a2844c20165700ede21g&groupId=5b10ac8d82e05b22cc7d4ef5`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Group Name',
        id: 'groupName',
        help: 'The name of a group. To specify multiple names, pass multiple `groupName` parameters. For example, `groupName=administrators&groupName=jira-software-users`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/group/bulk`,
    keys: []
  },
  {
    title: 'Get users from group',
    subtitle: 'Returns a [paginated](#pagination) list of all users in a group.\n\nNote that users are ordered by username, however the username is not returned in the results due to privacy reasons.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getUsersFromGroupRestApiGroupMember',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Groupname',
        id: 'groupname',
        help: 'As a group\'s name can change, use of `groupId` is recommended to identify a group.  \nThe name of the group. This parameter cannot be used with the `groupId` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Group Id',
        id: 'groupId',
        help: 'The ID of the group. This parameter cannot be used with the `groupName` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Inactive Users',
        id: 'includeInactiveUsers',
        help: 'Include inactive users.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/group/member`,
    keys: []
  },
  {
    title: 'Find groups',
    subtitle: 'Returns a list of groups whose names contain a query string. A list of group names can be provided to exclude groups from the results.\n\nThe primary use case for this resource is to populate a group picker suggestions list. To this end, the returned object includes the `html` field where the matched query term is highlighted in the group name with the HTML strong tag. Also, the groups list is wrapped in a response object that contains a header for use in the picker, specifically *Showing X of Y matching groups*.\n\nThe list returns with the groups sorted. If no groups match the list criteria, an empty list is returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg). Anonymous calls and calls by users without the required permission return an empty list.',
    icon: jiraLogo,
    id: 'findGroupsRestApiGroupsPicker',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'This parameter is deprecated, setting it does not affect the results. To find groups containing a particular user, use [Get user groups](#api-rest-api-3-user-groups-get).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'The string to find in group names.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        help: 'As a group\'s name can change, use of `excludeGroupIds` is recommended to identify a group.  \nA group to exclude from the result. To exclude multiple groups, provide an ampersand-separated list. For example, `exclude=group1&exclude=group2`. This parameter cannot be used with the `excludeGroupIds` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude Id',
        id: 'excludeId',
        help: 'A group ID to exclude from the result. To exclude multiple groups, provide an ampersand-separated list. For example, `excludeId=group1-id&excludeId=group2-id`. This parameter cannot be used with the `excludeGroups` parameter.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of groups to return. The maximum number of groups that can be returned is limited by the system property `jira.ajax.autocomplete.limit`.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User Name',
        id: 'userName',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/groups/picker`,
    keys: []
  },
  {
    title: 'Find users and groups',
    subtitle: 'Returns a list of users and groups matching a string. The string is used:\n\n *  for users, to find a case-insensitive match with display name and e-mail address. Note that if a user has hidden their email address in their user profile, partial matches of the email address will not find the user. An exact match is required.\n *  for groups, to find a case-sensitive match with group name.\n\nFor example, if the string *tin* is used, records with the display name *Tina*, email address *sarah@tinplatetraining.com*, and the group *accounting* would be returned.\n\nOptionally, the search can be refined to:\n\n *  the projects and issue types associated with a custom field, such as a user picker. The search can then be further refined to return only users and groups that have permission to view specific:\n    \n     *  projects.\n     *  issue types.\n    \n    If multiple projects or issue types are specified, they must be a subset of those enabled for the custom field or no results are returned. For example, if a field is enabled for projects A, B, and C then the search could be limited to projects B and C. However, if the search is limited to projects B and D, nothing is returned.\n *  not return Connect app users and groups.\n *  return groups that have a case-insensitive match with the query.\n\nThe primary use case for this resource is to populate a picker field suggestion list with users or groups. To this end, the returned object includes an `html` field for each list. This field highlights the matched query term in the item name with the HTML strong tag. Also, each list is wrapped in a response object that contains a header for use in a picker, specifically *Showing X of Y matching groups*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/yodKLg).',
    icon: jiraLogo,
    id: 'findUsersAndGroupsRestApiGroupuserpicker',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return in each list.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Show Avatar',
        id: 'showAvatar',
        help: 'Whether the user avatar should be returned. If an invalid value is provided, the default value is used.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Field Id',
        id: 'fieldId',
        help: 'The custom field ID of the field this request is for.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Id',
        id: 'projectId',
        help: 'The ID of a project that returned users and groups must have permission to view. To include multiple projects, provide an ampersand-separated list. For example, `projectId=10000&projectId=10001`. This parameter is only used when `fieldId` is present.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Type Id',
        id: 'issueTypeId',
        help: 'The ID of an issue type that returned users and groups must have permission to view. To include multiple issue types, provide an ampersand-separated list. For example, `issueTypeId=10000&issueTypeId=10001`. Special values, such as `-1` (all standard issue types) and `-2` (all subtask issue types), are supported. This parameter is only used when `fieldId` is present.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Avatar Size',
        id: 'avatarSize',
        help: 'The size of the avatar to return. If an invalid value is provided, the default value is used.',
        type: 'select',
        value: 'xsmall',
        isQueryParameter: true,
        options: [
          {
            id: 'xsmall',
            text: 'Xsmall',
            value: 'xsmall'
          },
          {
            id: 'xsmall@2x',
            text: 'Xsmall@2X',
            value: 'xsmall@2x'
          },
          {
            id: 'xsmall@3x',
            text: 'Xsmall@3X',
            value: 'xsmall@3x'
          },
          {
            id: 'small',
            text: 'Small',
            value: 'small'
          },
          {
            id: 'small@2x',
            text: 'Small@2X',
            value: 'small@2x'
          },
          {
            id: 'small@3x',
            text: 'Small@3X',
            value: 'small@3x'
          },
          {
            id: 'medium',
            text: 'Medium',
            value: 'medium'
          },
          {
            id: 'medium@2x',
            text: 'Medium@2X',
            value: 'medium@2x'
          },
          {
            id: 'medium@3x',
            text: 'Medium@3X',
            value: 'medium@3x'
          },
          {
            id: 'large',
            text: 'Large',
            value: 'large'
          },
          {
            id: 'large@2x',
            text: 'Large@2X',
            value: 'large@2x'
          },
          {
            id: 'large@3x',
            text: 'Large@3X',
            value: 'large@3x'
          },
          {
            id: 'xlarge',
            text: 'Xlarge',
            value: 'xlarge'
          },
          {
            id: 'xlarge@2x',
            text: 'Xlarge@2X',
            value: 'xlarge@2x'
          },
          {
            id: 'xlarge@3x',
            text: 'Xlarge@3X',
            value: 'xlarge@3x'
          },
          {
            id: 'xxlarge',
            text: 'Xxlarge',
            value: 'xxlarge'
          },
          {
            id: 'xxlarge@2x',
            text: 'Xxlarge@2X',
            value: 'xxlarge@2x'
          },
          {
            id: 'xxlarge@3x',
            text: 'Xxlarge@3X',
            value: 'xxlarge@3x'
          },
          {
            id: 'xxxlarge',
            text: 'Xxxlarge',
            value: 'xxxlarge'
          },
          {
            id: 'xxxlarge@2x',
            text: 'Xxxlarge@2X',
            value: 'xxxlarge@2x'
          },
          {
            id: 'xxxlarge@3x',
            text: 'Xxxlarge@3X',
            value: 'xxxlarge@3x'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Case Insensitive',
        id: 'caseInsensitive',
        help: 'Whether the search for groups should be case insensitive.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude Connect Addons',
        id: 'excludeConnectAddons',
        help: 'Whether Connect app users and groups should be excluded from the search results. If an invalid value is provided, the default value is used.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/groupuserpicker`,
    keys: []
  },
  {
    title: 'Get license',
    subtitle: 'Returns licensing information about the Jira instance.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getLicenseRestApiInstanceLicense',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/instance/license`,
    keys: []
  },
  {
    title: 'Get create issue metadata',
    subtitle: 'Returns details of projects, issue types within projects, and, when requested, the create screen fields for each issue type for the user. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nThe request can be restricted to specific projects or issue types using the query parameters. The response will contain information for the valid projects, issue types, or project and issue type combinations requested. Note that invalid project, issue type, or project and issue type combinations do not generate errors.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.',
    icon: jiraLogo,
    id: 'getCreateIssueMetadataRestApiIssueCreatemeta',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Project Ids',
        id: 'projectIds',
        help: 'List of project IDs. This parameter accepts a comma-separated list. Multiple project IDs can also be provided using an ampersand-separated list. For example, `projectIds=10000,10001&projectIds=10020,10021`. This parameter may be provided with `projectKeys`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Keys',
        id: 'projectKeys',
        help: 'List of project keys. This parameter accepts a comma-separated list. Multiple project keys can also be provided using an ampersand-separated list. For example, `projectKeys=proj1,proj2&projectKeys=proj3`. This parameter may be provided with `projectIds`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issuetype Ids',
        id: 'issuetypeIds',
        help: 'List of issue type IDs. This parameter accepts a comma-separated list. Multiple issue type IDs can also be provided using an ampersand-separated list. For example, `issuetypeIds=10000,10001&issuetypeIds=10020,10021`. This parameter may be provided with `issuetypeNames`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issuetype Names',
        id: 'issuetypeNames',
        help: 'List of issue type names. This parameter accepts a comma-separated list. Multiple issue type names can also be provided using an ampersand-separated list. For example, `issuetypeNames=name1,name2&issuetypeNames=name3`. This parameter may be provided with `issuetypeIds`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about issue metadata in the response. This parameter accepts `projects.issuetypes.fields`, which returns information about the fields in the issue creation screen for each issue type. Fields hidden from the screen are not returned. Use the information to populate the `fields` and `update` fields in [Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issue/createmeta`,
    keys: []
  },
  {
    title: 'Get issue picker suggestions',
    subtitle: 'Returns lists of issues matching a query string. Use this resource to provide auto-completion suggestions when the user is looking for an issue using a word or string.\n\nThis operation returns two lists:\n\n *  `History Search` which includes issues from the user\'s history of created, edited, or viewed issues that contain the string in the `query` parameter.\n *  `Current Search` which includes issues that match the JQL expression in `currentJQL` and contain the string in the `query` parameter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getIssuePickerSuggestionsRestApiIssuePicker',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A string to match against text fields in the issue such as title, description, or comments.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Current J Q L',
        id: 'currentJQL',
        help: 'A JQL query defining a list of issues to search for the query term. Note that `username` and `userkey` cannot be used as search terms for this parameter, due to privacy reasons. Use `accountId` instead.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Current Issue Key',
        id: 'currentIssueKey',
        help: 'The key of an issue to exclude from search results. For example, the issue the user is viewing when they perform this query.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Current Project Id',
        id: 'currentProjectId',
        help: 'The ID of a project that suggested issues must belong to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Show Sub Tasks',
        id: 'showSubTasks',
        help: 'Indicate whether to include subtasks in the suggestions list.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Show Sub Task Parent',
        id: 'showSubTaskParent',
        help: 'When `currentIssueKey` is a subtask, whether to include the parent issue in the suggestions if it matches the query.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issue/picker`,
    keys: []
  },
  {
    title: 'Get issue',
    subtitle: 'Returns the details for an issue.\n\nThe issue is identified by its ID or key, however, if the identifier doesn\'t match an issue, a case-insensitive search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other redirect is **not** returned. The issue key returned in the response is the key of the issue found.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getIssueRestApiIssueIssueidorkey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Fields',
        id: 'fields',
        help: 'A list of fields to return for the issue. This parameter accepts a comma-separated list. Use it to retrieve a subset of fields. Allowed values:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nExamples:\n\n *  `summary,comment` Returns only the summary and comments fields.\n *  `-description` Returns all (default) fields except description.\n *  `*navigable,-comment` Returns all navigable fields except comment.\n\nThis parameter may be specified multiple times. For example, `fields=field1,field2& fields=field3`.\n\nNote: All fields are returned by default. This differs from [Search for issues using JQL (GET)](#api-rest-api-3-search-get) and [Search for issues using JQL (POST)](#api-rest-api-3-search-post) where the default is all navigable fields.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '*all',
            text: '*All',
            value: '*all'
          },
          {
            id: '*navigable',
            text: '*Navigable',
            value: '*navigable'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Fields By Keys',
        id: 'fieldsByKeys',
        help: 'Whether fields in `fields` are referenced by keys rather than IDs. This parameter is useful where fields have been added by a connect app and a field\'s key may differ from its ID.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about the issues in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Returns a JSON array for each version of a field\'s value, with the highest number representing the most recent version. Note: When included in the request, the `fields` parameter is ignored.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'renderedFields',
            text: 'Rendered Fields',
            value: 'renderedFields'
          },
          {
            id: 'names',
            text: 'Names',
            value: 'names'
          },
          {
            id: 'schema',
            text: 'Schema',
            value: 'schema'
          },
          {
            id: 'transitions',
            text: 'Transitions',
            value: 'transitions'
          },
          {
            id: 'editmeta',
            text: 'Editmeta',
            value: 'editmeta'
          },
          {
            id: 'changelog',
            text: 'Changelog',
            value: 'changelog'
          },
          {
            id: 'versionedRepresentations',
            text: 'Versioned Representations',
            value: 'versionedRepresentations'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A list of issue properties to return for the issue. This parameter accepts a comma-separated list. Allowed values:\n\n *  `*all` Returns all issue properties.\n *  Any issue property key, prefixed with a minus to exclude.\n\nExamples:\n\n *  `*all` Returns all properties.\n *  `*all,-prop1` Returns all properties except `prop1`.\n *  `prop1,prop2` Returns `prop1` and `prop2` properties.\n\nThis parameter may be specified multiple times. For example, `properties=prop1,prop2& properties=prop3`.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '*all',
            text: '*All',
            value: '*all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Update History',
        id: 'updateHistory',
        help: 'Whether the project in which the issue is created is added to the user\'s **Recently viewed** project list, as shown under **Projects** in Jira. This also populates the [JQL issues search](#api-rest-api-3-search-get) `lastViewed` field.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}`,
    keys: []
  },
  {
    title: 'Get changelogs',
    subtitle: 'Returns a [paginated](#pagination) list of all changelogs for an issue sorted by date, starting from the oldest.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getChangelogsRestApiIssueIssueidorkeyChangelog',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/changelog`,
    keys: []
  },
  {
    title: 'Get comments',
    subtitle: 'Returns all comments for an issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Comments are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getCommentsRestApiIssueIssueidorkeyComment',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field. Accepts *created* to sort comments by their created date.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'created',
            text: '-Created',
            value: '-created'
          },
          {
            id: '+created',
            text: '+Created',
            value: '+created'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about comments in the response. This parameter accepts `renderedBody`, which returns the comment body rendered in HTML.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/comment`,
    keys: []
  },
  {
    title: 'Get comment',
    subtitle: 'Returns a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getCommentRestApiIssueIssueidorkeyCommentId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the comment.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about comments in the response. This parameter accepts `renderedBody`, which returns the comment body rendered in HTML.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey,id) => `/rest/api/3/issue/${issueIdOrKey}/comment/${id}`,
    keys: []
  },
  {
    title: 'Get edit issue metadata',
    subtitle: 'Returns the edit screen fields for an issue that are visible to and editable by the user. Use the information to populate the requests in [Edit issue](#api-rest-api-3-issue-issueIdOrKey-put).\n\nThis endpoint will check for these conditions:\n\n1.  Field is available on a field screen - through screen, screen scheme, issue type screen scheme, and issue type scheme configuration. `overrideScreenSecurity=true` skips this condition.\n2.  Field is visible in the [field configuration](https://support.atlassian.com/jira-cloud-administration/docs/change-a-field-configuration/). `overrideScreenSecurity=true` skips this condition.\n3.  Field is shown on the issue: each field has different conditions here. For example: Attachment field only shows if attachments are enabled. Assignee only shows if user has permissions to assign the issue.\n4.  If a field is custom then it must have valid custom field context, applicable for its project and issue type. All system fields are assumed to have context in all projects and all issue types.\n5.  Issue has a project, issue type, and status defined.\n6.  Issue is assigned to a valid workflow, and the current status has assigned a workflow step. `overrideEditableFlag=true` skips this condition.\n7.  The current workflow step is editable. This is true by default, but [can be disabled by setting](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) the `jira.issue.editable` property to `false`. `overrideEditableFlag=true` skips this condition.\n8.  User has [Edit issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/).\n9.  Workflow permissions allow editing a field. This is true by default but [can be modified](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) using `jira.permission.*` workflow properties.\n\nFields hidden using [Issue layout settings page](https://support.atlassian.com/jira-software-cloud/docs/configure-field-layout-in-the-issue-view/) remain editable.\n\nConnect apps having an app user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), can return additional details using:\n\n *  `overrideScreenSecurity` When this flag is `true`, then this endpoint skips checking if fields are available through screens, and field configuration (conditions 1. and 2. from the list above).\n *  `overrideEditableFlag` When this flag is `true`, then this endpoint skips checking if workflow is present and if the current step is editable (conditions 6. and 7. from the list above).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nNote: For any fields to be editable the user must have the *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the issue.',
    icon: jiraLogo,
    id: 'getEditIssueMetadataRestApiIssueIssueidorkeyEditmeta',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Override Screen Security',
        id: 'overrideScreenSecurity',
        help: 'Whether hidden fields are returned. Available to Connect app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Override Editable Flag',
        id: 'overrideEditableFlag',
        help: 'Whether non-editable fields are returned. Available to Connect app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/editmeta`,
    keys: []
  },
  {
    title: 'Get issue property keys',
    subtitle: 'Returns the URLs and keys of an issue\'s properties.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Property details are only returned where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getIssuePropertyKeysRestApiIssueIssueidorkeyProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The key or ID of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/properties`,
    keys: []
  },
  {
    title: 'Get issue property',
    subtitle: 'Returns the key and value of an issue\'s property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getIssuePropertyRestApiIssueIssueidorkeyPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The key or ID of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The key of the property.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueIdOrKey,propertyKey) => `/rest/api/3/issue/${issueIdOrKey}/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Get remote issue links',
    subtitle: 'Returns the remote issue links for an issue. When a remote issue link global ID is provided the record with that global ID is returned, otherwise all remote issue links are returned. Where a global ID includes reserved URL characters these must be escaped in the request. For example, pass `system=http://www.mycompany.com/support&id=1` as `system%3Dhttp%3A%2F%2Fwww.mycompany.com%2Fsupport%26id%3D1`.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getRemoteIssueLinksRestApiIssueIssueidorkeyRemotelink',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Global Id',
        id: 'globalId',
        help: 'The global ID of the remote issue link.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/remotelink`,
    keys: []
  },
  {
    title: 'Get remote issue link by ID',
    subtitle: 'Returns a remote issue link for an issue.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'getRemoteIssueLinkByIdRestApiIssueIssueidorkeyRemotelinkLinkid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Link Id',
        id: 'linkId',
        help: 'The ID of the remote issue link.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueIdOrKey,linkId) => `/rest/api/3/issue/${issueIdOrKey}/remotelink/${linkId}`,
    keys: []
  },
  {
    title: 'Get transitions',
    subtitle: 'Returns either all transitions or a transition that can be performed by the user on an issue, based on the issue\'s status.\n\nNote, if a request is made for a transition that does not exist or cannot be performed on the issue, given its status, the response will return any empty transitions list.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required: A list or transition is returned only when the user has:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nHowever, if the user does not have the *Transition issues* [ project permission](https://confluence.atlassian.com/x/yodKLg) the response will not list any transitions.',
    icon: jiraLogo,
    id: 'getTransitionsRestApiIssueIssueidorkeyTransitions',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about transitions in the response. This parameter accepts `transitions.fields`, which returns information about the fields in the transition screen for each transition. Fields hidden from the screen are not returned. Use this information to populate the `fields` and `update` fields in [Transition issue](#api-rest-api-3-issue-issueIdOrKey-transitions-post).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Transition Id',
        id: 'transitionId',
        help: 'The ID of the transition.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Skip Remote Only Condition',
        id: 'skipRemoteOnlyCondition',
        help: 'Whether transitions with the condition *Hide From User Condition* are included in the response.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Include Unavailable Transitions',
        id: 'includeUnavailableTransitions',
        help: 'Whether details of transitions that fail a condition are included in the response',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort By Ops Bar And Status',
        id: 'sortByOpsBarAndStatus',
        help: 'Whether the transitions are sorted by ops-bar sequence value first then category order (Todo, In Progress, Done) or only by ops-bar sequence value.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/transitions`,
    keys: []
  },
  {
    title: 'Get votes',
    subtitle: 'Returns details about the votes on an issue.\n\nThis operation requires the **Allow users to vote on issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is ini\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nNote that users with the necessary permissions for this operation but without the *View voters and watchers* project permissions are not returned details in the `voters` field.',
    icon: jiraLogo,
    id: 'getVotesRestApiIssueIssueidorkeyVotes',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/votes`,
    keys: []
  },
  {
    title: 'Get issue watchers',
    subtitle: 'Returns the watchers for an issue.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is ini\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To see details of users on the watchlist other than themselves, *View voters and watchers* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.',
    icon: jiraLogo,
    id: 'getIssueWatchersRestApiIssueIssueidorkeyWatchers',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/watchers`,
    keys: []
  },
  {
    title: 'Get issue worklogs',
    subtitle: 'Returns worklogs for an issue, starting from the oldest worklog or from the worklog started on or after a date and time.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Workloads are only returned where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getIssueWorklogsRestApiIssueIssueidorkeyWorklog',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '1048576',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Started After',
        id: 'startedAfter',
        help: 'The worklog start date and time, as a UNIX timestamp in milliseconds, after which worklogs are returned.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Started Before',
        id: 'startedBefore',
        help: 'The worklog start date and time, as a UNIX timestamp in milliseconds, before which worklogs are returned.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about worklogs in the response. This parameter accepts`properties`, which returns worklog properties.',
        type: 'text',
        value: '',
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey) => `/rest/api/3/issue/${issueIdOrKey}/worklog`,
    keys: []
  },
  {
    title: 'Get worklog',
    subtitle: 'Returns a worklog.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getWorklogRestApiIssueIssueidorkeyWorklogId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the worklog.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about work logs in the response. This parameter accepts\n\n`properties`, which returns worklog properties.',
        type: 'text',
        value: '',
        isQueryParameter: true
      }
    ],
    queryFunction: (issueIdOrKey,id) => `/rest/api/3/issue/${issueIdOrKey}/worklog/${id}`,
    keys: []
  },
  {
    title: 'Get worklog property keys',
    subtitle: 'Returns the keys of all properties for a worklog.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getWorklogPropertyKeysRestApiIssueIssueidorkeyWorklogWorklogidProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Worklog Id',
        id: 'worklogId',
        help: 'The ID of the worklog.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueIdOrKey,worklogId) => `/rest/api/3/issue/${issueIdOrKey}/worklog/${worklogId}/properties`,
    keys: []
  },
  {
    title: 'Get worklog property',
    subtitle: 'Returns the value of a worklog property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
    icon: jiraLogo,
    id: 'getWorklogPropertyRestApiIssueIssueidorkeyWorklogWorklogidPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Id Or Key',
        id: 'issueIdOrKey',
        help: 'The ID or key of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Worklog Id',
        id: 'worklogId',
        help: 'The ID of the worklog.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The key of the property.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueIdOrKey,worklogId,propertyKey) => `/rest/api/3/issue/${issueIdOrKey}/worklog/${worklogId}/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Get issue link',
    subtitle: 'Returns an issue link.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse project* [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the linked issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, permission to view both of the issues.',
    icon: jiraLogo,
    id: 'getIssueLinkRestApiIssuelinkLinkid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Link Id',
        id: 'linkId',
        help: 'The ID of the issue link.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (linkId) => `/rest/api/3/issueLink/${linkId}`,
    keys: []
  },
  {
    title: 'Get issue link types',
    subtitle: 'Returns a list of all issue link types.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.',
    icon: jiraLogo,
    id: 'getIssueLinkTypesRestApiIssuelinktype',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/issueLinkType`,
    keys: []
  },
  {
    title: 'Get issue link type',
    subtitle: 'Returns an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.',
    icon: jiraLogo,
    id: 'getIssueLinkTypeRestApiIssuelinktypeIssuelinktypeid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Link Type Id',
        id: 'issueLinkTypeId',
        help: 'The ID of the issue link type.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueLinkTypeId) => `/rest/api/3/issueLinkType/${issueLinkTypeId}`,
    keys: []
  },
  {
    title: 'Get issue security schemes',
    subtitle: 'Returns all [issue security schemes](https://confluence.atlassian.com/x/J4lKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueSecuritySchemesRestApiIssuesecurityschemes',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/issuesecurityschemes`,
    keys: []
  },
  {
    title: 'Get issue security scheme',
    subtitle: 'Returns an issue security scheme along with its security levels.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project that uses the requested issue security scheme.',
    icon: jiraLogo,
    id: 'getIssueSecuritySchemeRestApiIssuesecurityschemesId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the issue security scheme. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) operation to get a list of issue security scheme IDs.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/issuesecurityschemes/${id}`,
    keys: []
  },
  {
    title: 'Get issue security level members',
    subtitle: 'Returns issue security level members.\n\nOnly issue security level members in context of classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueSecurityLevelMembersRestApiIssuesecurityschemesIssuesecurityschemeidMembers',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Security Scheme Id',
        id: 'issueSecuritySchemeId',
        help: 'The ID of the issue security scheme. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) operation to get a list of issue security scheme IDs.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Security Level Id',
        id: 'issueSecurityLevelId',
        help: 'The list of issue security level IDs. To include multiple issue security levels separate IDs with ampersand: `issueSecurityLevelId=10000&issueSecurityLevelId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use expand to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about the custom field granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `user` Returns information about the user who is granted the permission.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (issueSecuritySchemeId) => `/rest/api/3/issuesecurityschemes/${issueSecuritySchemeId}/members`,
    keys: []
  },
  {
    title: 'Get all issue types for user',
    subtitle: 'Returns all issue types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issue types are only returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), all issue types are returned.\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, the issue types associated with the projects the user has permission to browse are returned.',
    icon: jiraLogo,
    id: 'getAllIssueTypesForUserRestApiIssuetype',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/issuetype`,
    keys: []
  },
  {
    title: 'Get issue types for project',
    subtitle: 'Returns issue types for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in the relevant project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypesForProjectRestApiIssuetypeProject',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'The ID of the project.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Level',
        id: 'level',
        help: 'The level of the issue type to filter by. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n *  `1` for Epic.',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issuetype/project`,
    keys: []
  },
  {
    title: 'Get issue type',
    subtitle: 'Returns an issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in a project the issue type is associated with or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypeRestApiIssuetypeId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the issue type.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/issuetype/${id}`,
    keys: []
  },
  {
    title: 'Get alternative issue types',
    subtitle: 'Returns a list of issue types that can be used to replace the issue type. The alternative issue types are those assigned to the same workflow scheme, field configuration scheme, and screen scheme.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getAlternativeIssueTypesRestApiIssuetypeIdAlternatives',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the issue type.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/issuetype/${id}/alternatives`,
    keys: []
  },
  {
    title: 'Get issue type property keys',
    subtitle: 'Returns all the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys of the issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the property keys of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the property keys of any issue types associated with the projects the user has permission to browse.',
    icon: jiraLogo,
    id: 'getIssueTypePropertyKeysRestApiIssuetypeIssuetypeidProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Type Id',
        id: 'issueTypeId',
        help: 'The ID of the issue type.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueTypeId) => `/rest/api/3/issuetype/${issueTypeId}/properties`,
    keys: []
  },
  {
    title: 'Get issue type property',
    subtitle: 'Returns the key and value of the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the details of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the details of any issue types associated with the projects the user has permission to browse.',
    icon: jiraLogo,
    id: 'getIssueTypePropertyRestApiIssuetypeIssuetypeidPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Type Id',
        id: 'issueTypeId',
        help: 'The ID of the issue type.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The key of the property. Use [Get issue type property keys](#api-rest-api-3-issuetype-issueTypeId-properties-get) to get a list of all issue type property keys.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issueTypeId,propertyKey) => `/rest/api/3/issuetype/${issueTypeId}/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Get all issue type schemes',
    subtitle: 'Returns a [paginated](#pagination) list of issue type schemes.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllIssueTypeSchemesRestApiIssuetypescheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of issue type schemes IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `name` Sorts by issue type scheme name.\n *  `id` Sorts by issue type scheme ID.',
        type: 'select',
        value: 'id',
        isQueryParameter: true,
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'id',
            text: '-Id',
            value: '-id'
          },
          {
            id: '+id',
            text: '+Id',
            value: '+id'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `projects` For each issue type schemes, returns information about the projects the issue type scheme is assigned to.\n *  `issueTypes` For each issue type schemes, returns information about the issueTypes the issue type scheme have.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'projects',
            text: 'Projects',
            value: 'projects'
          },
          {
            id: 'issueTypes',
            text: 'Issue Types',
            value: 'issueTypes'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Query String',
        id: 'queryString',
        help: 'String used to perform a case-insensitive partial match with issue type scheme name.',
        type: 'text',
        value: '',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issuetypescheme`,
    keys: []
  },
  {
    title: 'Get issue type scheme items',
    subtitle: 'Returns a [paginated](#pagination) list of issue type scheme items.\n\nOnly issue type scheme items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypeSchemeItemsRestApiIssuetypeschemeMapping',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Type Scheme Id',
        id: 'issueTypeSchemeId',
        help: 'The list of issue type scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `issueTypeSchemeId=10000&issueTypeSchemeId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issuetypescheme/mapping`,
    keys: []
  },
  {
    title: 'Get issue type schemes for projects',
    subtitle: 'Returns a [paginated](#pagination) list of issue type schemes and, for each issue type scheme, a list of the projects that use it.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypeSchemesForProjectsRestApiIssuetypeschemeProject',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'The list of project IDs. To include multiple project IDs, provide an ampersand-separated list. For example, `projectId=10000&projectId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issuetypescheme/project`,
    keys: []
  },
  {
    title: 'Get issue type screen schemes',
    subtitle: 'Returns a [paginated](#pagination) list of issue type screen schemes.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypeScreenSchemesRestApiIssuetypescreenscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of issue type screen scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query String',
        id: 'queryString',
        help: 'String used to perform a case-insensitive partial match with issue type screen scheme name.',
        type: 'text',
        value: '',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `name` Sorts by issue type screen scheme name.\n *  `id` Sorts by issue type screen scheme ID.',
        type: 'select',
        value: 'id',
        isQueryParameter: true,
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'id',
            text: '-Id',
            value: '-id'
          },
          {
            id: '+id',
            text: '+Id',
            value: '+id'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts `projects` that, for each issue type screen schemes, returns information about the projects the issue type screen scheme is assigned to.',
        type: 'text',
        value: '',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issuetypescreenscheme`,
    keys: []
  },
  {
    title: 'Get issue type screen scheme items',
    subtitle: 'Returns a [paginated](#pagination) list of issue type screen scheme items.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypeScreenSchemeItemsRestApiIssuetypescreenschemeMapping',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Type Screen Scheme Id',
        id: 'issueTypeScreenSchemeId',
        help: 'The list of issue type screen scheme IDs. To include multiple issue type screen schemes, separate IDs with ampersand: `issueTypeScreenSchemeId=10000&issueTypeScreenSchemeId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issuetypescreenscheme/mapping`,
    keys: []
  },
  {
    title: 'Get issue type screen schemes for projects',
    subtitle: 'Returns a [paginated](#pagination) list of issue type screen schemes and, for each issue type screen scheme, a list of the projects that use it.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypeScreenSchemesForProjectsRestApiIssuetypescreenschemeProject',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'The list of project IDs. To include multiple projects, separate IDs with ampersand: `projectId=10000&projectId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/issuetypescreenscheme/project`,
    keys: []
  },
  {
    title: 'Get issue type screen scheme projects',
    subtitle: 'Returns a [paginated](#pagination) list of projects associated with an issue type screen scheme.\n\nOnly company-managed projects associated with an issue type screen scheme are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypeScreenSchemeProjectsRestApiIssuetypescreenschemeIssuetypescreenschemeidProject',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Issue Type Screen Scheme Id',
        id: 'issueTypeScreenSchemeId',
        help: 'The ID of the issue type screen scheme.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        type: 'text',
        value: '',
        isQueryParameter: true
      }
    ],
    queryFunction: (issueTypeScreenSchemeId) => `/rest/api/3/issuetypescreenscheme/${issueTypeScreenSchemeId}/project`,
    keys: []
  },
  {
    title: 'Get field reference data (GET)',
    subtitle: 'Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query builder.\n\nTo filter visible field details by project or collapse non-unique fields by field type then [Get field reference data (POST)](#api-rest-api-3-jql-autocompletedata-post) can be used.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getFieldReferenceDataGetRestApiJqlAutocompletedata',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/jql/autocompletedata`,
    keys: []
  },
  {
    title: 'Get field auto complete suggestions',
    subtitle: 'Returns the JQL search auto complete suggestions for a field.\n\nSuggestions can be obtained by providing:\n\n *  `fieldName` to get a list of all values for the field.\n *  `fieldName` and `fieldValue` to get a list of values containing the text in `fieldValue`.\n *  `fieldName` and `predicateName` to get a list of all predicate values for the field.\n *  `fieldName`, `predicateName`, and `predicateValue` to get a list of predicate values containing the text in `predicateValue`.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getFieldAutoCompleteSuggestionsRestApiJqlAutocompletedataSuggestions',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Field Name',
        id: 'fieldName',
        help: 'The name of the field.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Field Value',
        id: 'fieldValue',
        help: 'The partial field item name entered by the user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Predicate Name',
        id: 'predicateName',
        help: 'The name of the [ CHANGED operator predicate](https://confluence.atlassian.com/x/hQORLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for which the suggestions are generated. The valid predicate operators are *by*, *from*, and *to*.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Predicate Value',
        id: 'predicateValue',
        help: 'The partial predicate item name entered by the user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/jql/autocompletedata/suggestions`,
    keys: []
  },
  {
    title: 'Get all labels',
    subtitle: 'Returns a [paginated](#pagination) list of labels.',
    icon: jiraLogo,
    id: 'getAllLabelsRestApiLabel',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '1000',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/label`,
    keys: []
  },
  {
    title: 'Get my permissions',
    subtitle: 'Returns a list of permissions indicating which permissions the user has. Details of the user\'s permissions can be obtained in a global, project, issue or comment context.\n\nThe user is reported as having a project permission:\n\n *  in the global context, if the user has the project permission in any project.\n *  for a project, where the project permission is determined using issue data, if the user meets the permission\'s criteria for any issue in the project. Otherwise, if the user has the project permission in the project.\n *  for an issue, where a project permission is determined using issue data, if the user has the permission in the issue. Otherwise, if the user has the project permission in the project containing the issue.\n *  for a comment, where the user has both the permission to browse the comment and the project permission for the comment\'s parent issue. Only the BROWSE\\_PROJECTS permission is supported. If a `commentId` is provided whose `permissions` does not equal BROWSE\\_PROJECTS, a 400 error will be returned.\n\nThis means that users may be shown as having an issue permission (such as EDIT\\_ISSUES) in the global context or a project context but may not have the permission for any or all issues. For example, if Reporters have the EDIT\\_ISSUES permission a user would be shown as having this permission in the global context or the context of a project, because any user can be a reporter. However, if they are not the user who reported the issue queried they would not have EDIT\\_ISSUES permission for that issue.\n\nGlobal permissions are unaffected by context.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getMyPermissionsRestApiMypermissions',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Project Key',
        id: 'projectKey',
        help: 'The key of project. Ignored if `projectId` is provided.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Id',
        id: 'projectId',
        help: 'The ID of project.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Key',
        id: 'issueKey',
        help: 'The key of the issue. Ignored if `issueId` is provided.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Id',
        id: 'issueId',
        help: 'The ID of the issue.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Permissions',
        id: 'permissions',
        help: 'A list of permission keys. (Required) This parameter accepts a comma-separated list. To get the list of available permissions, use [Get all permissions](#api-rest-api-3-permissions-get).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Uuid',
        id: 'projectUuid',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Configuration Uuid',
        id: 'projectConfigurationUuid',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Comment Id',
        id: 'commentId',
        help: 'The ID of the comment.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/mypermissions`,
    keys: []
  },
  {
    title: 'Get preference',
    subtitle: 'Returns the value of a preference of the current user.\n\nNote that these keys are deprecated:\n\n *  *jira.user.locale* The locale of the user. By default this is not set and the user takes the locale of the instance.\n *  *jira.user.timezone* The time zone of the user. By default this is not set and the user takes the timezone of the instance.\n\nUse [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API to manage timezone and locale instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getPreferenceRestApiMypreferences',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Key',
        id: 'key',
        help: 'The key of the preference.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/mypreferences`,
    keys: []
  },
  {
    title: 'Get locale',
    subtitle: 'Returns the locale for the user.\n\nIf the user has no language preference set (which is the default setting) or this resource is accessed anonymous, the browser locale detected by Jira is returned. Jira detects the browser locale using the *Accept-Language* header in the request. However, if this doesn\'t match a locale available Jira, the site default locale is returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getLocaleRestApiMypreferencesLocale',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/mypreferences/locale`,
    keys: []
  },
  {
    title: 'Get current user',
    subtitle: 'Returns details for the current user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getCurrentUserRestApiMyself',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about user in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `groups` Returns all groups, including nested groups, the user belongs to.\n *  `applicationRoles` Returns the application roles the user is assigned to.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'groups',
            text: 'Groups',
            value: 'groups'
          },
          {
            id: 'applicationRoles',
            text: 'Application Roles',
            value: 'applicationRoles'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/myself`,
    keys: []
  },
  {
    title: 'Get notification schemes paginated',
    subtitle: 'Returns a [paginated](#pagination) list of [notification schemes](https://confluence.atlassian.com/x/8YdKLg) ordered by display name.\n\n### About notification schemes ###\n\nA notification scheme is a list of events and recipients who will receive notifications for those events. The list is contained within the `notificationSchemeEvents` object and contains pairs of `events` and `notifications`:\n\n *  `event` Identifies the type of event. The events can be [Jira system events](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or [custom events](https://confluence.atlassian.com/x/AIlKLg).\n *  `notifications` Identifies the [recipients](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-recipientsRecipients) of notifications for each event. Recipients can be any of the following types:\n    \n     *  `CurrentAssignee`\n     *  `Reporter`\n     *  `CurrentUser`\n     *  `ProjectLead`\n     *  `ComponentLead`\n     *  `User` (the `parameter` is the user key)\n     *  `Group` (the `parameter` is the group name)\n     *  `ProjectRole` (the `parameter` is the project role ID)\n     *  `EmailAddress`\n     *  `AllWatchers`\n     *  `UserCustomField` (the `parameter` is the ID of the custom field)\n     *  `GroupCustomField`(the `parameter` is the ID of the custom field)\n\n*Note that you should allow for events without recipients to appear in responses.*\n\n**[Permissions](#permissions) required:** Permission to access Jira, however the user must have permission to administer at least one project associated with a notification scheme for it to be returned.',
    icon: jiraLogo,
    id: 'getNotificationSchemesPaginatedRestApiNotificationscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about any custom fields assigned to receive an event.\n *  `group` Returns information about any groups assigned to receive an event.\n *  `notificationSchemeEvents` Returns a list of event associations. This list is returned for all expandable information.\n *  `projectRole` Returns information about any project roles assigned to receive an event.\n *  `user` Returns information about any users assigned to receive an event.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'notificationSchemeEvents',
            text: 'Notification Scheme Events',
            value: 'notificationSchemeEvents'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/notificationscheme`,
    keys: []
  },
  {
    title: 'Get notification scheme',
    subtitle: 'Returns a [notification scheme](https://confluence.atlassian.com/x/8YdKLg), including the list of events and the recipients who will receive notifications for those events.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however the user must have permission to administer at least one project associated with the notification scheme.',
    icon: jiraLogo,
    id: 'getNotificationSchemeRestApiNotificationschemeId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the notification scheme. Use [Get notification schemes paginated](#api-rest-api-3-notificationscheme-get) to get a list of notification scheme IDs.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about any custom fields assigned to receive an event.\n *  `group` Returns information about any groups assigned to receive an event.\n *  `notificationSchemeEvents` Returns a list of event associations. This list is returned for all expandable information.\n *  `projectRole` Returns information about any project roles assigned to receive an event.\n *  `user` Returns information about any users assigned to receive an event.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'notificationSchemeEvents',
            text: 'Notification Scheme Events',
            value: 'notificationSchemeEvents'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (id) => `/rest/api/3/notificationscheme/${id}`,
    keys: []
  },
  {
    title: 'Get all permissions',
    subtitle: 'Returns all permissions, including:\n\n *  global permissions.\n *  project permissions.\n *  global permissions added by plugins.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllPermissionsRestApiPermissions',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/permissions`,
    keys: []
  },
  {
    title: 'Get all permission schemes',
    subtitle: 'Returns all permission schemes.\n\n### About permission schemes and grants ###\n\nA permission scheme is a collection of permission grants. A permission grant consists of a `holder` and a `permission`.\n\n#### Holder object ####\n\nThe `holder` object contains information about the user or group being granted the permission. For example, the *Administer projects* permission is granted to a group named *Teams in space administrators*. In this case, the type is `\'type\': \'group\'`, and the parameter is the group name, `\'parameter\': \'Teams in space administrators\'` and the value is group ID, `\'value\': \'ca85fac0-d974-40ca-a615-7af99c48d24f\'`. The `holder` object is defined by the following properties:\n\n *  `type` Identifies the user or group (see the list of types below).\n *  `parameter` As a group\'s name can change, use of `value` is recommended. The value of this property depends on the `type`. For example, if the `type` is a group, then you need to specify the group name.\n *  `value` The value of this property depends on the `type`. If the `type` is a group, then you need to specify the group ID. For other `type` it has the same value as `parameter`\n\nThe following `types` are available. The expected values for `parameter` and `value` are given in parentheses (some types may not have a `parameter` or `value`):\n\n *  `anyone` Grant for anonymous users.\n *  `applicationRole` Grant for users with access to the specified application (application name, application name). See [Update product access settings](https://confluence.atlassian.com/x/3YxjL) for more information.\n *  `assignee` Grant for the user currently assigned to an issue.\n *  `group` Grant for the specified group (`parameter` : group name, `value` : group ID).\n *  `groupCustomField` Grant for a user in the group selected in the specified custom field (`parameter` : custom field ID, `value` : custom field ID).\n *  `projectLead` Grant for a project lead.\n *  `projectRole` Grant for the specified project role (`parameter` :project role ID, `value` : project role ID).\n *  `reporter` Grant for the user who reported the issue.\n *  `sd.customer.portal.only` Jira Service Desk only. Grants customers permission to access the customer portal but not Jira. See [Customizing Jira Service Desk permissions](https://confluence.atlassian.com/x/24dKLg) for more information.\n *  `user` Grant for the specified user (`parameter` : user ID - historically this was the userkey but that is deprecated and the account ID should be used, `value` : user ID).\n *  `userCustomField` Grant for a user selected in the specified custom field (`parameter` : custom field ID, `value` : custom field ID).\n\n#### Built-in permissions ####\n\nThe [built-in Jira permissions](https://confluence.atlassian.com/x/yodKLg) are listed below. Apps can also define custom permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information.\n\n**Project permissions**\n\n *  `ADMINISTER_PROJECTS`\n *  `BROWSE_PROJECTS`\n *  `MANAGE_SPRINTS_PERMISSION` (Jira Software only)\n *  `SERVICEDESK_AGENT` (Jira Service Desk only)\n *  `VIEW_DEV_TOOLS` (Jira Software only)\n *  `VIEW_READONLY_WORKFLOW`\n\n**Issue permissions**\n\n *  `ASSIGNABLE_USER`\n *  `ASSIGN_ISSUES`\n *  `CLOSE_ISSUES`\n *  `CREATE_ISSUES`\n *  `DELETE_ISSUES`\n *  `EDIT_ISSUES`\n *  `LINK_ISSUES`\n *  `MODIFY_REPORTER`\n *  `MOVE_ISSUES`\n *  `RESOLVE_ISSUES`\n *  `SCHEDULE_ISSUES`\n *  `SET_ISSUE_SECURITY`\n *  `TRANSITION_ISSUES`\n\n**Voters and watchers permissions**\n\n *  `MANAGE_WATCHERS`\n *  `VIEW_VOTERS_AND_WATCHERS`\n\n**Comments permissions**\n\n *  `ADD_COMMENTS`\n *  `DELETE_ALL_COMMENTS`\n *  `DELETE_OWN_COMMENTS`\n *  `EDIT_ALL_COMMENTS`\n *  `EDIT_OWN_COMMENTS`\n\n**Attachments permissions**\n\n *  `CREATE_ATTACHMENTS`\n *  `DELETE_ALL_ATTACHMENTS`\n *  `DELETE_OWN_ATTACHMENTS`\n\n**Time tracking permissions**\n\n *  `DELETE_ALL_WORKLOGS`\n *  `DELETE_OWN_WORKLOGS`\n *  `EDIT_ALL_WORKLOGS`\n *  `EDIT_OWN_WORKLOGS`\n *  `WORK_ON_ISSUES`\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getAllPermissionSchemesRestApiPermissionscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use expand to include additional information in the response. This parameter accepts a comma-separated list. Note that permissions are included when you specify any value. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about the custom field granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `permissions` Returns all permission grants for each permission scheme.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `user` Returns information about the user who is granted the permission.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'permissions',
            text: 'Permissions',
            value: 'permissions'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/permissionscheme`,
    keys: []
  },
  {
    title: 'Get permission scheme',
    subtitle: 'Returns a permission scheme.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getPermissionSchemeRestApiPermissionschemeSchemeid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Scheme Id',
        id: 'schemeId',
        help: 'The ID of the permission scheme to return.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use expand to include additional information in the response. This parameter accepts a comma-separated list. Note that permissions are included when you specify any value. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about the custom field granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `permissions` Returns all permission grants for each permission scheme.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `user` Returns information about the user who is granted the permission.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'permissions',
            text: 'Permissions',
            value: 'permissions'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (schemeId) => `/rest/api/3/permissionscheme/${schemeId}`,
    keys: []
  },
  {
    title: 'Get permission scheme grants',
    subtitle: 'Returns all permission grants for a permission scheme.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getPermissionSchemeGrantsRestApiPermissionschemeSchemeidPermission',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Scheme Id',
        id: 'schemeId',
        help: 'The ID of the permission scheme.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use expand to include additional information in the response. This parameter accepts a comma-separated list. Note that permissions are always included when you specify any value. Expand options include:\n\n *  `permissions` Returns all permission grants for each permission scheme.\n *  `user` Returns information about the user who is granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `field` Returns information about the custom field granted the permission.\n *  `all` Returns all expandable information.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'permissions',
            text: 'Permissions',
            value: 'permissions'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      }
    ],
    queryFunction: (schemeId) => `/rest/api/3/permissionscheme/${schemeId}/permission`,
    keys: []
  },
  {
    title: 'Get permission scheme grant',
    subtitle: 'Returns a permission grant.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getPermissionSchemeGrantRestApiPermissionschemeSchemeidPermissionPermissionid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Scheme Id',
        id: 'schemeId',
        help: 'The ID of the permission scheme.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Permission Id',
        id: 'permissionId',
        help: 'The ID of the permission grant.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use expand to include additional information in the response. This parameter accepts a comma-separated list. Note that permissions are always included when you specify any value. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about the custom field granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `permissions` Returns all permission grants for each permission scheme.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `user` Returns information about the user who is granted the permission.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'permissions',
            text: 'Permissions',
            value: 'permissions'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (schemeId,permissionId) => `/rest/api/3/permissionscheme/${schemeId}/permission/${permissionId}`,
    keys: []
  },
  {
    title: 'Get priorities',
    subtitle: 'Returns the list of all issue priorities.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getPrioritiesRestApiPriority',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/priority`,
    keys: []
  },
  {
    title: 'Search priorities',
    subtitle: 'Returns a [paginated](#pagination) list of priorities. The list can contain all priorities or a subset determined by any combination of these criteria:\n\n *  a list of priority IDs. Any invalid priority IDs are ignored.\n *  whether the field configuration is a default. This returns priorities from company-managed (classic) projects only, as there is no concept of default priorities in team-managed projects.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'searchPrioritiesRestApiPrioritySearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of priority IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=2&id=3`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Only Default',
        id: 'onlyDefault',
        help: 'Whether only the default priority is returned.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/priority/search`,
    keys: []
  },
  {
    title: 'Get priority',
    subtitle: 'Returns an issue priority.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getPriorityRestApiPriorityId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the issue priority.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/priority/${id}`,
    keys: []
  },
  {
    title: 'Get all projects',
    subtitle: 'Returns all projects visible to the user. Deprecated, use [ Get projects paginated](#api-rest-api-3-project-search-get) that supports search and pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has *Browse Projects* or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getAllProjectsRestApiProject',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expanded options include:\n\n *  `description` Returns the project description.\n *  `issueTypes` Returns all issue types associated with the project.\n *  `lead` Returns information about the project lead.\n *  `projectKeys` Returns all project keys associated with the project.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Recent',
        id: 'recent',
        help: 'Returns the user\'s most recently accessed projects. You may specify the number of results to return up to a maximum of 20. If access is anonymous, then the recently accessed projects are based on the current HTTP session.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A list of project properties to return for the project. This parameter accepts a comma-separated list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/project`,
    keys: []
  },
  {
    title: 'Get recent projects',
    subtitle: 'Returns a list of up to 20 projects recently viewed by the user that are still visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getRecentProjectsRestApiProjectRecent',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expanded options include:\n\n *  `description` Returns the project description.\n *  `projectKeys` Returns all project keys associated with a project.\n *  `lead` Returns information about the project lead.\n *  `issueTypes` Returns all issue types associated with the project.\n *  `url` Returns the URL associated with the project.\n *  `permissions` Returns the permissions associated with the project.\n *  `insight` EXPERIMENTAL. Returns the insight details of total issue count and last issue update time for the project.\n *  `*` Returns the project with all available expand options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'EXPERIMENTAL. A list of project properties to return for the project. This parameter accepts a comma-separated list. Invalid property names are ignored.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/project/recent`,
    keys: []
  },
  {
    title: 'Get projects paginated',
    subtitle: 'Returns a [paginated](#pagination) list of projects visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getProjectsPaginatedRestApiProjectSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field.\n\n *  `category` Sorts by project category. A complete list of category IDs is found using [Get all project categories](#api-rest-api-3-projectCategory-get).\n *  `issueCount` Sorts by the total number of issues in each project.\n *  `key` Sorts by project key.\n *  `lastIssueUpdatedTime` Sorts by the last issue update time.\n *  `name` Sorts by project name.\n *  `owner` Sorts by project lead.\n *  `archivedDate` EXPERIMENTAL. Sorts by project archived date.\n *  `deletedDate` EXPERIMENTAL. Sorts by project deleted date.',
        type: 'select',
        value: 'key',
        isQueryParameter: true,
        options: [
          {
            id: 'category',
            text: 'Category',
            value: 'category'
          },
          {
            id: 'category',
            text: '-Category',
            value: '-category'
          },
          {
            id: '+category',
            text: '+Category',
            value: '+category'
          },
          {
            id: 'key',
            text: 'Key',
            value: 'key'
          },
          {
            id: 'key',
            text: '-Key',
            value: '-key'
          },
          {
            id: '+key',
            text: '+Key',
            value: '+key'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'owner',
            text: '-Owner',
            value: '-owner'
          },
          {
            id: '+owner',
            text: '+Owner',
            value: '+owner'
          },
          {
            id: 'issueCount',
            text: 'Issue Count',
            value: 'issueCount'
          },
          {
            id: 'issuecount',
            text: '-Issuecount',
            value: '-issueCount'
          },
          {
            id: '+issueCount',
            text: '+Issue Count',
            value: '+issueCount'
          },
          {
            id: 'lastIssueUpdatedDate',
            text: 'Last Issue Updated Date',
            value: 'lastIssueUpdatedDate'
          },
          {
            id: 'lastissueupdateddate',
            text: '-Lastissueupdateddate',
            value: '-lastIssueUpdatedDate'
          },
          {
            id: '+lastIssueUpdatedDate',
            text: '+Last Issue Updated Date',
            value: '+lastIssueUpdatedDate'
          },
          {
            id: 'archivedDate',
            text: 'Archived Date',
            value: 'archivedDate'
          },
          {
            id: '+archivedDate',
            text: '+Archived Date',
            value: '+archivedDate'
          },
          {
            id: 'archiveddate',
            text: '-Archiveddate',
            value: '-archivedDate'
          },
          {
            id: 'deletedDate',
            text: 'Deleted Date',
            value: 'deletedDate'
          },
          {
            id: '+deletedDate',
            text: '+Deleted Date',
            value: '+deletedDate'
          },
          {
            id: 'deleteddate',
            text: '-Deleteddate',
            value: '-deletedDate'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The project IDs to filter the results by. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`. Up to 50 project IDs can be provided.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Keys',
        id: 'keys',
        help: 'The project keys to filter the results by. To include multiple keys, provide an ampersand-separated list. For example, `keys=PA&keys=PB`. Up to 50 project keys can be provided.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Filter the results using a literal string. Projects with a matching `key` or `name` are returned (case insensitive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type Key',
        id: 'typeKey',
        help: 'Orders results by the [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes). This parameter accepts a comma-separated list. Valid values are `business`, `service_desk`, and `software`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Category Id',
        id: 'categoryId',
        help: 'The ID of the project\'s category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Action',
        id: 'action',
        help: 'Filter results by projects for which the user can:\n\n *  `view` the project, meaning that they have one of the following permissions:\n    \n     *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n     *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n     *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  `browse` the project, meaning that they have the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  `edit` the project, meaning that they have one of the following permissions:\n    \n     *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n     *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        type: 'select',
        value: 'view',
        isQueryParameter: true,
        options: [
          {
            id: 'view',
            text: 'View',
            value: 'view'
          },
          {
            id: 'browse',
            text: 'Browse',
            value: 'browse'
          },
          {
            id: 'edit',
            text: 'Edit',
            value: 'edit'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expanded options include:\n\n *  `description` Returns the project description.\n *  `projectKeys` Returns all project keys associated with a project.\n *  `lead` Returns information about the project lead.\n *  `issueTypes` Returns all issue types associated with the project.\n *  `url` Returns the URL associated with the project.\n *  `insight` EXPERIMENTAL. Returns the insight details of total issue count and last issue update time for the project.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'EXPERIMENTAL. Filter results by project status:\n\n *  `live` Search live projects.\n *  `archived` Search archived projects.\n *  `deleted` Search deleted projects, those in the recycle bin.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'live',
            text: 'Live',
            value: 'live'
          },
          {
            id: 'archived',
            text: 'Archived',
            value: 'archived'
          },
          {
            id: 'deleted',
            text: 'Deleted',
            value: 'deleted'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'EXPERIMENTAL. A list of project properties to return for the project. This parameter accepts a comma-separated list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Property Query',
        id: 'propertyQuery',
        help: 'EXPERIMENTAL. A query string used to search properties. The query string cannot be specified using a JSON object. For example, to search for the value of `nested` from `{\'something\':{\'nested\':1,\'other\':2}}` use `[thepropertykey].something.nested=1`. Note that the propertyQuery key is enclosed in square brackets to enable searching where the propertyQuery key includes dot (.) or equals (=) characters. Note that `thepropertykey` is only returned when included in `properties`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/project/search`,
    keys: []
  },
  {
    title: 'Get all project types',
    subtitle: 'Returns all [project types](https://confluence.atlassian.com/x/Var1Nw), whether or not the instance has a valid license for each type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getAllProjectTypesRestApiProjectType',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/project/type`,
    keys: []
  },
  {
    title: 'Get licensed project types',
    subtitle: 'Returns all [project types](https://confluence.atlassian.com/x/Var1Nw) with a valid license.',
    icon: jiraLogo,
    id: 'getLicensedProjectTypesRestApiProjectTypeAccessible',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/project/type/accessible`,
    keys: []
  },
  {
    title: 'Get project type by key',
    subtitle: 'Returns a [project type](https://confluence.atlassian.com/x/Var1Nw).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getProjectTypeByKeyRestApiProjectTypeProjecttypekey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Type Key',
        id: 'projectTypeKey',
        help: 'The key of the project type.',
        type: 'select',
        value: null,
        isQueryParameter: false,
        options: [
          {
            id: 'software',
            text: 'Software',
            value: 'software'
          },
          {
            id: 'serviceDesk',
            text: 'Service Desk',
            value: 'service_desk'
          },
          {
            id: 'business',
            text: 'Business',
            value: 'business'
          },
          {
            id: 'productDiscovery',
            text: 'Product Discovery',
            value: 'product_discovery'
          }
        ]
      }
    ],
    queryFunction: (projectTypeKey) => `/rest/api/3/project/type/${projectTypeKey}`,
    keys: []
  },
  {
    title: 'Get accessible project type by key',
    subtitle: 'Returns a [project type](https://confluence.atlassian.com/x/Var1Nw) if it is accessible to the user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getAccessibleProjectTypeByKeyRestApiProjectTypeProjecttypekeyAccessible',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Type Key',
        id: 'projectTypeKey',
        help: 'The key of the project type.',
        type: 'select',
        value: null,
        isQueryParameter: false,
        options: [
          {
            id: 'software',
            text: 'Software',
            value: 'software'
          },
          {
            id: 'serviceDesk',
            text: 'Service Desk',
            value: 'service_desk'
          },
          {
            id: 'business',
            text: 'Business',
            value: 'business'
          },
          {
            id: 'productDiscovery',
            text: 'Product Discovery',
            value: 'product_discovery'
          }
        ]
      }
    ],
    queryFunction: (projectTypeKey) => `/rest/api/3/project/type/${projectTypeKey}/accessible`,
    keys: []
  },
  {
    title: 'Get project',
    subtitle: 'Returns the [project details](https://confluence.atlassian.com/x/ahLpNw) for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectRestApiProjectProjectidorkey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Note that the project description, issue types, and project lead are included in all responses by default. Expand options include:\n\n *  `description` The project description.\n *  `issueTypes` The issue types associated with the project.\n *  `lead` The project lead.\n *  `projectKeys` All project keys associated with the project.\n *  `issueTypeHierarchy` The project issue type hierarchy.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'description',
            text: 'Description',
            value: 'description'
          },
          {
            id: 'issueTypes',
            text: 'Issue Types',
            value: 'issueTypes'
          },
          {
            id: 'lead',
            text: 'Lead',
            value: 'lead'
          },
          {
            id: 'projectKeys',
            text: 'Project Keys',
            value: 'projectKeys'
          },
          {
            id: 'issueTypeHierarchy',
            text: 'Issue Type Hierarchy',
            value: 'issueTypeHierarchy'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A list of project properties to return for the project. This parameter accepts a comma-separated list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}`,
    keys: []
  },
  {
    title: 'Get all project avatars',
    subtitle: 'Returns all project avatars, grouped by system and custom avatars.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getAllProjectAvatarsRestApiProjectProjectidorkeyAvatars',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The ID or (case-sensitive) key of the project.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/avatars`,
    keys: []
  },
  {
    title: 'Get project components paginated',
    subtitle: 'Returns a [paginated](#pagination) list of all components in a project. See the [Get project components](#api-rest-api-3-project-projectIdOrKey-components-get) resource if you want to get a full list of versions without pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectComponentsPaginatedRestApiProjectProjectidorkeyComponent',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `description` Sorts by the component description.\n *  `issueCount` Sorts by the count of issues associated with the component.\n *  `lead` Sorts by the user key of the component\'s project lead.\n *  `name` Sorts by component name.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'description',
            text: 'Description',
            value: 'description'
          },
          {
            id: 'description',
            text: '-Description',
            value: '-description'
          },
          {
            id: '+description',
            text: '+Description',
            value: '+description'
          },
          {
            id: 'issueCount',
            text: 'Issue Count',
            value: 'issueCount'
          },
          {
            id: 'issuecount',
            text: '-Issuecount',
            value: '-issueCount'
          },
          {
            id: '+issueCount',
            text: '+Issue Count',
            value: '+issueCount'
          },
          {
            id: 'lead',
            text: 'Lead',
            value: 'lead'
          },
          {
            id: 'lead',
            text: '-Lead',
            value: '-lead'
          },
          {
            id: '+lead',
            text: '+Lead',
            value: '+lead'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Filter the results using a literal string. Components with a matching `name` or `description` are returned (case insensitive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/component`,
    keys: []
  },
  {
    title: 'Get project components',
    subtitle: 'Returns all components in a project. See the [Get project components paginated](#api-rest-api-3-project-projectIdOrKey-component-get) resource if you want to get a full list of components with pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectComponentsRestApiProjectProjectidorkeyComponents',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/components`,
    keys: []
  },
  {
    title: 'Get project features',
    subtitle: 'Returns the list of features for a project.',
    icon: jiraLogo,
    id: 'getProjectFeaturesRestApiProjectProjectidorkeyFeatures',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The ID or (case-sensitive) key of the project.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/features`,
    keys: []
  },
  {
    title: 'Get project property keys',
    subtitle: 'Returns all [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys for the project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectPropertyKeysRestApiProjectProjectidorkeyProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/properties`,
    keys: []
  },
  {
    title: 'Get project property',
    subtitle: 'Returns the value of a [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the property.',
    icon: jiraLogo,
    id: 'getProjectPropertyRestApiProjectProjectidorkeyPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The project property key. Use [Get project property keys](#api-rest-api-3-project-projectIdOrKey-properties-get) to get a list of all project property keys.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectIdOrKey,propertyKey) => `/rest/api/3/project/${projectIdOrKey}/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Get project roles for project',
    subtitle: 'Returns a list of [project roles](https://confluence.atlassian.com/x/3odKLg) for the project returning the name and self URL for each role.\n\nNote that all project roles are shared with all projects in Jira Cloud. See [Get all project roles](#api-rest-api-3-role-get) for more information.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for any project on the site or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getProjectRolesForProjectRestApiProjectProjectidorkeyRole',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/role`,
    keys: []
  },
  {
    title: 'Get project role for project',
    subtitle: 'Returns a project role\'s details and actors associated with the project. The list of actors is sorted by display name.\n\nTo check whether a user belongs to a role based on their group memberships, use [Get user](#api-rest-api-3-user-get) with the `groups` expand parameter selected. Then check whether the user keys and groups match with the actors returned for the project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getProjectRoleForProjectRestApiProjectProjectidorkeyRoleId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Exclude Inactive Users',
        id: 'excludeInactiveUsers',
        help: 'Exclude inactive users.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectIdOrKey,id) => `/rest/api/3/project/${projectIdOrKey}/role/${id}`,
    keys: []
  },
  {
    title: 'Get project role details',
    subtitle: 'Returns all [project roles](https://confluence.atlassian.com/x/3odKLg) and the details for each role. Note that the list of project roles is common to all projects.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectRoleDetailsRestApiProjectProjectidorkeyRoledetails',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Current Member',
        id: 'currentMember',
        help: 'Whether the roles should be filtered to include only those the user is assigned to.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude Connect Addons',
        id: 'excludeConnectAddons',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/roledetails`,
    keys: []
  },
  {
    title: 'Get all statuses for project',
    subtitle: 'Returns the valid statuses for a project. The statuses are grouped by issue type, as each project has a set of valid issue types and each issue type has a set of valid statuses.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getAllStatusesForProjectRestApiProjectProjectidorkeyStatuses',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/statuses`,
    keys: []
  },
  {
    title: 'Get project versions paginated',
    subtitle: 'Returns a [paginated](#pagination) list of all versions in a project. See the [Get project versions](#api-rest-api-3-project-projectIdOrKey-versions-get) resource if you want to get a full list of versions without pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectVersionsPaginatedRestApiProjectProjectidorkeyVersion',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `description` Sorts by version description.\n *  `name` Sorts by version name.\n *  `releaseDate` Sorts by release date, starting with the oldest date. Versions with no release date are listed last.\n *  `sequence` Sorts by the order of appearance in the user interface.\n *  `startDate` Sorts by start date, starting with the oldest date. Versions with no start date are listed last.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'description',
            text: 'Description',
            value: 'description'
          },
          {
            id: 'description',
            text: '-Description',
            value: '-description'
          },
          {
            id: '+description',
            text: '+Description',
            value: '+description'
          },
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'releaseDate',
            text: 'Release Date',
            value: 'releaseDate'
          },
          {
            id: 'releasedate',
            text: '-Releasedate',
            value: '-releaseDate'
          },
          {
            id: '+releaseDate',
            text: '+Release Date',
            value: '+releaseDate'
          },
          {
            id: 'sequence',
            text: 'Sequence',
            value: 'sequence'
          },
          {
            id: 'sequence',
            text: '-Sequence',
            value: '-sequence'
          },
          {
            id: '+sequence',
            text: '+Sequence',
            value: '+sequence'
          },
          {
            id: 'startDate',
            text: 'Start Date',
            value: 'startDate'
          },
          {
            id: 'startdate',
            text: '-Startdate',
            value: '-startDate'
          },
          {
            id: '+startDate',
            text: '+Start Date',
            value: '+startDate'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Filter the results using a literal string. Versions with matching `name` or `description` are returned (case insensitive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'A list of status values used to filter the results by version status. This parameter accepts a comma-separated list. The status values are `released`, `unreleased`, and `archived`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `issuesstatus` Returns the number of issues in each status category for each version.\n *  `operations` Returns actions that can be performed on the specified version.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'issuesstatus',
            text: 'Issuesstatus',
            value: 'issuesstatus'
          },
          {
            id: 'operations',
            text: 'Operations',
            value: 'operations'
          }
        ]
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/version`,
    keys: []
  },
  {
    title: 'Get project versions',
    subtitle: 'Returns all versions in a project. The response is not paginated. Use [Get project versions paginated](#api-rest-api-3-project-projectIdOrKey-version-get) if you want to get the versions in a project with pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectVersionsRestApiProjectProjectidorkeyVersions',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id Or Key',
        id: 'projectIdOrKey',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts `operations`, which returns actions that can be performed on the version.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (projectIdOrKey) => `/rest/api/3/project/${projectIdOrKey}/versions`,
    keys: []
  },
  {
    title: 'Get project\'s sender email',
    subtitle: 'Returns the [project\'s sender email address](https://confluence.atlassian.com/x/dolKLg).\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectSSenderEmailRestApiProjectProjectidEmail',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'The project ID.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectId) => `/rest/api/3/project/${projectId}/email`,
    keys: []
  },
  {
    title: 'Get project issue type hierarchy',
    subtitle: 'Get the issue type hierarchy for a next-gen project.\n\nThe issue type hierarchy for a project consists of:\n\n *  *Epic* at level 1 (optional).\n *  One or more issue types at level 0 such as *Story*, *Task*, or *Bug*. Where the issue type *Epic* is defined, these issue types are used to break down the content of an epic.\n *  *Subtask* at level -1 (optional). This issue type enables level 0 issue types to be broken down into components. Issues based on a level -1 issue type must have a parent issue.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectIssueTypeHierarchyRestApiProjectProjectidHierarchy',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'The ID of the project.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectId) => `/rest/api/3/project/${projectId}/hierarchy`,
    keys: []
  },
  {
    title: 'Get project issue security scheme',
    subtitle: 'Returns the [issue security scheme](https://confluence.atlassian.com/x/J4lKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or the *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
    icon: jiraLogo,
    id: 'getProjectIssueSecuritySchemeRestApiProjectProjectkeyoridIssuesecuritylevelscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Key Or Id',
        id: 'projectKeyOrId',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectKeyOrId) => `/rest/api/3/project/${projectKeyOrId}/issuesecuritylevelscheme`,
    keys: []
  },
  {
    title: 'Get project notification scheme',
    subtitle: 'Gets a [notification scheme](https://confluence.atlassian.com/x/8YdKLg) associated with the project. See the [Get notification scheme](#api-rest-api-3-notificationscheme-id-get) resource for more information about notification schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
    icon: jiraLogo,
    id: 'getProjectNotificationSchemeRestApiProjectProjectkeyoridNotificationscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Key Or Id',
        id: 'projectKeyOrId',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about any custom fields assigned to receive an event.\n *  `group` Returns information about any groups assigned to receive an event.\n *  `notificationSchemeEvents` Returns a list of event associations. This list is returned for all expandable information.\n *  `projectRole` Returns information about any project roles assigned to receive an event.\n *  `user` Returns information about any users assigned to receive an event.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'notificationSchemeEvents',
            text: 'Notification Scheme Events',
            value: 'notificationSchemeEvents'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (projectKeyOrId) => `/rest/api/3/project/${projectKeyOrId}/notificationscheme`,
    keys: []
  },
  {
    title: 'Get assigned permission scheme',
    subtitle: 'Gets the [permission scheme](https://confluence.atlassian.com/x/yodKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
    icon: jiraLogo,
    id: 'getAssignedPermissionSchemeRestApiProjectProjectkeyoridPermissionscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Key Or Id',
        id: 'projectKeyOrId',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Note that permissions are included when you specify any value. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about the custom field granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `permissions` Returns all permission grants for each permission scheme.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `user` Returns information about the user who is granted the permission.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'field',
            text: 'Field',
            value: 'field'
          },
          {
            id: 'group',
            text: 'Group',
            value: 'group'
          },
          {
            id: 'permissions',
            text: 'Permissions',
            value: 'permissions'
          },
          {
            id: 'projectRole',
            text: 'Project Role',
            value: 'projectRole'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (projectKeyOrId) => `/rest/api/3/project/${projectKeyOrId}/permissionscheme`,
    keys: []
  },
  {
    title: 'Get project issue security levels',
    subtitle: 'Returns all [issue security](https://confluence.atlassian.com/x/J4lKLg) levels for the project that the user has access to.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project, however, issue security levels are only returned for authenticated user with *Set Issue Security* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project.',
    icon: jiraLogo,
    id: 'getProjectIssueSecurityLevelsRestApiProjectProjectkeyoridSecuritylevel',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Key Or Id',
        id: 'projectKeyOrId',
        help: 'The project ID or project key (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (projectKeyOrId) => `/rest/api/3/project/${projectKeyOrId}/securitylevel`,
    keys: []
  },
  {
    title: 'Get all project categories',
    subtitle: 'Returns all project categories.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getAllProjectCategoriesRestApiProjectcategory',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/projectCategory`,
    keys: []
  },
  {
    title: 'Get project category by ID',
    subtitle: 'Returns a project category.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getProjectCategoryByIdRestApiProjectcategoryId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the project category.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/projectCategory/${id}`,
    keys: []
  },
  {
    title: 'Validate project key',
    subtitle: 'Validates a project key by confirming the key is a valid string and not in use.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'validateProjectKeyRestApiProjectvalidateKey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'The project key.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/projectvalidate/key`,
    keys: []
  },
  {
    title: 'Get valid project key',
    subtitle: 'Validates a project key and, if the key is invalid or in use, generates a valid random string for the project key.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getValidProjectKeyRestApiProjectvalidateValidprojectkey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'The project key.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/projectvalidate/validProjectKey`,
    keys: []
  },
  {
    title: 'Get valid project name',
    subtitle: 'Checks that a project name isn\'t in use. If the name isn\'t in use, the passed string is returned. If the name is in use, this operation attempts to generate a valid project name based on the one supplied, usually by adding a sequence number. If a valid project name cannot be generated, a 404 response is returned.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getValidProjectNameRestApiProjectvalidateValidprojectname',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'The project name.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/projectvalidate/validProjectName`,
    keys: []
  },
  {
    title: 'Get resolutions',
    subtitle: 'Returns a list of all issue resolution values.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getResolutionsRestApiResolution',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/resolution`,
    keys: []
  },
  {
    title: 'Get resolution',
    subtitle: 'Returns an issue resolution value.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getResolutionRestApiResolutionId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the issue resolution value.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/resolution/${id}`,
    keys: []
  },
  {
    title: 'Get all project roles',
    subtitle: 'Gets a list of all project roles, complete with project role details and default actors.\n\n### About project roles ###\n\n[Project roles](https://confluence.atlassian.com/x/3odKLg) are a flexible way to to associate users and groups with projects. In Jira Cloud, the list of project roles is shared globally with all projects, but each project can have a different set of actors associated with it (unlike groups, which have the same membership throughout all Jira applications).\n\nProject roles are used in [permission schemes](#api-rest-api-3-permissionscheme-get), [email notification schemes](#api-rest-api-3-notificationscheme-get), [issue security levels](#api-rest-api-3-issuesecurityschemes-get), [comment visibility](#api-rest-api-3-comment-list-post), and workflow conditions.\n\n#### Members and actors ####\n\nIn the Jira REST API, a member of a project role is called an *actor*. An *actor* is a group or user associated with a project role.\n\nActors may be set as [default members](https://confluence.atlassian.com/x/3odKLg#Managingprojectroles-Specifying\'defaultmembers\'foraprojectrole) of the project role or set at the project level:\n\n *  Default actors: Users and groups that are assigned to the project role for all newly created projects. The default actors can be removed at the project level later if desired.\n *  Actors: Users and groups that are associated with a project role for a project, which may differ from the default actors. This enables you to assign a user to different roles in different projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllProjectRolesRestApiRole',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/role`,
    keys: []
  },
  {
    title: 'Get project role by ID',
    subtitle: 'Gets the project role details and the default actors associated with the role. The list of default actors is sorted by display name.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getProjectRoleByIdRestApiRoleId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/role/${id}`,
    keys: []
  },
  {
    title: 'Get default actors for project role',
    subtitle: 'Returns the [default actors](#api-rest-api-3-resolution-get) for the project role.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getDefaultActorsForProjectRoleRestApiRoleIdActors',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/role/${id}/actors`,
    keys: []
  },
  {
    title: 'Get screens',
    subtitle: 'Returns a [paginated](#pagination) list of all screens or those specified by one or more screen IDs.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getScreensRestApiScreens',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of screen IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query String',
        id: 'queryString',
        help: 'String used to perform a case-insensitive partial match with screen name.',
        type: 'text',
        value: '',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        help: 'The scope filter string. To filter by multiple scope, provide an ampersand-separated list. For example, `scope=GLOBAL&scope=PROJECT`.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'gLOBAL',
            text: 'Global',
            value: 'GLOBAL'
          },
          {
            id: 'tEMPLATE',
            text: 'Template',
            value: 'TEMPLATE'
          },
          {
            id: 'pROJECT',
            text: 'Project',
            value: 'PROJECT'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `id` Sorts by screen ID.\n *  `name` Sorts by screen name.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'id',
            text: '-Id',
            value: '-id'
          },
          {
            id: '+id',
            text: '+Id',
            value: '+id'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/screens`,
    keys: []
  },
  {
    title: 'Get available screen fields',
    subtitle: 'Returns the fields that can be added to a tab on a screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAvailableScreenFieldsRestApiScreensScreenidAvailablefields',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Screen Id',
        id: 'screenId',
        help: 'The ID of the screen.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (screenId) => `/rest/api/3/screens/${screenId}/availableFields`,
    keys: []
  },
  {
    title: 'Get all screen tabs',
    subtitle: 'Returns the list of tabs for a screen.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.',
    icon: jiraLogo,
    id: 'getAllScreenTabsRestApiScreensScreenidTabs',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Screen Id',
        id: 'screenId',
        help: 'The ID of the screen.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Project Key',
        id: 'projectKey',
        help: 'The key of the project.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (screenId) => `/rest/api/3/screens/${screenId}/tabs`,
    keys: []
  },
  {
    title: 'Get all screen tab fields',
    subtitle: 'Returns all fields for a screen tab.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.',
    icon: jiraLogo,
    id: 'getAllScreenTabFieldsRestApiScreensScreenidTabsTabidFields',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Screen Id',
        id: 'screenId',
        help: 'The ID of the screen.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Tab Id',
        id: 'tabId',
        help: 'The ID of the screen tab.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Project Key',
        id: 'projectKey',
        help: 'The key of the project.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (screenId,tabId) => `/rest/api/3/screens/${screenId}/tabs/${tabId}/fields`,
    keys: []
  },
  {
    title: 'Get screen schemes',
    subtitle: 'Returns a [paginated](#pagination) list of screen schemes.\n\nOnly screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getScreenSchemesRestApiScreenscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '25',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of screen scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) include additional information in the response. This parameter accepts `issueTypeScreenSchemes` that, for each screen schemes, returns information about the issue type screen scheme the screen scheme is assigned to.',
        type: 'text',
        value: '',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query String',
        id: 'queryString',
        help: 'String used to perform a case-insensitive partial match with screen scheme name.',
        type: 'text',
        value: '',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `id` Sorts by screen scheme ID.\n *  `name` Sorts by screen scheme name.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'id',
            text: '-Id',
            value: '-id'
          },
          {
            id: '+id',
            text: '+Id',
            value: '+id'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/screenscheme`,
    keys: []
  },
  {
    title: 'Search for issues using JQL (GET)',
    subtitle: 'Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ).\n\nIf the JQL query expression is too large to be encoded as a query parameter, use the [POST](#api-rest-api-3-search-post) version of this resource.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
    icon: jiraLogo,
    id: 'searchForIssuesUsingJqlGetRestApiSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Jql',
        id: 'jql',
        help: 'The [JQL](https://confluence.atlassian.com/x/egORLQ) that defines the search. Note:\n\n *  If no JQL expression is provided, all issues are returned.\n *  `username` and `userkey` cannot be used as search terms due to privacy reasons. Use `accountId` instead.\n *  If a user has hidden their email address in their user profile, partial matches of the email address will not find the user. An exact match is required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page. To manage page size, Jira may return fewer items per page where a large number of fields are requested. The greatest number of items returned per page is achieved when requesting `id` or `key` only.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Validate Query',
        id: 'validateQuery',
        help: 'Determines how to validate the JQL query and treat the validation results. Supported values are:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
        type: 'select',
        value: 'strict',
        isQueryParameter: true,
        options: [
          {
            id: 'strict',
            text: 'Strict',
            value: 'strict'
          },
          {
            id: 'warn',
            text: 'Warn',
            value: 'warn'
          },
          {
            id: 'none',
            text: 'None',
            value: 'none'
          },
          {
            id: 'true',
            text: 'True',
            value: 'true'
          },
          {
            id: 'false',
            text: 'False',
            value: 'false'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Fields',
        id: 'fields',
        help: 'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nExamples:\n\n *  `summary,comment` Returns only the summary and comments fields.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nThis parameter may be specified multiple times. For example, `fields=field1,field2&fields=field3`.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '*all',
            text: '*All',
            value: '*all'
          },
          {
            id: '*navigable',
            text: '*Navigable',
            value: '*navigable'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about issues in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field\'s value, with the highest numbered item representing the most recent version.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'renderedFields',
            text: 'Rendered Fields',
            value: 'renderedFields'
          },
          {
            id: 'names',
            text: 'Names',
            value: 'names'
          },
          {
            id: 'schema',
            text: 'Schema',
            value: 'schema'
          },
          {
            id: 'transitions',
            text: 'Transitions',
            value: 'transitions'
          },
          {
            id: 'operations',
            text: 'Operations',
            value: 'operations'
          },
          {
            id: 'editmeta',
            text: 'Editmeta',
            value: 'editmeta'
          },
          {
            id: 'changelog',
            text: 'Changelog',
            value: 'changelog'
          },
          {
            id: 'versionedRepresentations',
            text: 'Versioned Representations',
            value: 'versionedRepresentations'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A list of issue property keys for issue properties to include in the results. This parameter accepts a comma-separated list. Multiple properties can also be provided using an ampersand separated list. For example, `properties=prop1,prop2&properties=prop3`. A maximum of 5 issue property keys can be specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Fields By Keys',
        id: 'fieldsByKeys',
        help: 'Reference fields by their key (rather than ID).',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/search`,
    keys: []
  },
  {
    title: 'Get issue security level',
    subtitle: 'Returns details of an issue security level.\n\nUse [Get issue security scheme](#api-rest-api-3-issuesecurityschemes-id-get) to obtain the IDs of issue security levels associated with the issue security scheme.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getIssueSecurityLevelRestApiSecuritylevelId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the issue security level.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/securitylevel/${id}`,
    keys: []
  },
  {
    title: 'Get Jira instance info',
    subtitle: 'Returns information about the Jira instance.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getJiraInstanceInfoRestApiServerinfo',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/serverInfo`,
    keys: []
  },
  {
    title: 'Get issue navigator default columns',
    subtitle: 'Returns the default issue navigator columns.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueNavigatorDefaultColumnsRestApiSettingsColumns',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/settings/columns`,
    keys: []
  },
  {
    title: 'Get all statuses',
    subtitle: 'Returns a list of all statuses associated with active workflows.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getAllStatusesRestApiStatus',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/status`,
    keys: []
  },
  {
    title: 'Get status',
    subtitle: 'Returns a status. The status must be associated with an active workflow to be returned.\n\nIf a name is used on more than one status, only the status found first is returned. Therefore, identifying the status by its ID may be preferable.\n\nThis operation can be accessed anonymously.\n\n[Permissions](#permissions) required: None.',
    icon: jiraLogo,
    id: 'getStatusRestApiStatusIdorname',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id Or Name',
        id: 'idOrName',
        help: 'The ID or name of the status.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (idOrName) => `/rest/api/3/status/${idOrName}`,
    keys: []
  },
  {
    title: 'Get all status categories',
    subtitle: 'Returns a list of all status categories.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getAllStatusCategoriesRestApiStatuscategory',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/api/3/statuscategory`,
    keys: []
  },
  {
    title: 'Get status category',
    subtitle: 'Returns a status category. Status categories provided a mechanism for categorizing [statuses](#api-rest-api-3-status-idOrName-get).\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getStatusCategoryRestApiStatuscategoryIdorkey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id Or Key',
        id: 'idOrKey',
        help: 'The ID or key of the status category.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (idOrKey) => `/rest/api/3/statuscategory/${idOrKey}`,
    keys: []
  },
  {
    title: 'Bulk get statuses',
    subtitle: 'Returns a list of the statuses specified by one or more status IDs.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
    icon: jiraLogo,
    id: 'bulkGetStatusesRestApiStatuses',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `usages` Returns the project and issue types that use the status in their workflow.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'usages',
            text: 'Usages',
            value: 'usages'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Id',
        id: 'id',
        help: 'The list of status IDs. To include multiple IDs, provide an ampersand-separated list. For example, id=10000&id=10001.\n\nMin items `1`, Max items `50`',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/statuses`,
    keys: []
  },
  {
    title: 'Search statuses paginated',
    subtitle: 'Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/#pagination) list of statuses that match a search on name or project.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
    icon: jiraLogo,
    id: 'searchStatusesPaginatedRestApiStatusesSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `usages` Returns the project and issue types that use the status in their workflow.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'usages',
            text: 'Usages',
            value: 'usages'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Project Id',
        id: 'projectId',
        help: 'The project the status is part of or null for global statuses.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '200',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search String',
        id: 'searchString',
        help: 'Term to match status names against or null to search for all statuses in the search scope.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status Category',
        id: 'statusCategory',
        help: 'Category of the status to filter by. The supported values are: `TODO`, `IN_PROGRESS`, and `DONE`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/statuses/search`,
    keys: []
  },
  {
    title: 'Get task',
    subtitle: 'Returns the status of a [long-running asynchronous task](#async).\n\nWhen a task has finished, this operation returns the JSON blob applicable to the task. See the documentation of the operation that created the task for details. Task details are not permanently retained. As of September 2019, details are retained for 14 days although this period may change without notice.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  Creator of the task.',
    icon: jiraLogo,
    id: 'getTaskRestApiTaskTaskid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Task Id',
        id: 'taskId',
        help: 'The ID of the task.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (taskId) => `/rest/api/3/task/${taskId}`,
    keys: []
  },
  {
    title: 'Get UI modifications',
    subtitle: 'Gets UI modifications. UI modifications can only be retrieved by Forge apps.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getUiModificationsRestApiUimodifications',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use expand to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `data` Returns UI modification data.\n *  `contexts` Returns UI modification contexts.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'data',
            text: 'Data',
            value: 'data'
          },
          {
            id: 'contexts',
            text: 'Contexts',
            value: 'contexts'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/uiModifications`,
    keys: []
  },
  {
    title: 'Get avatars',
    subtitle: 'Returns the system and custom avatars for a project or issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  for custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  for custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  for system avatars, none.',
    icon: jiraLogo,
    id: 'getAvatarsRestApiUniversalAvatarTypeTypeOwnerEntityid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Type',
        id: 'type',
        help: 'The avatar type.',
        type: 'select',
        value: null,
        isQueryParameter: false,
        options: [
          {
            id: 'project',
            text: 'Project',
            value: 'project'
          },
          {
            id: 'issuetype',
            text: 'Issuetype',
            value: 'issuetype'
          }
        ]
      },
      {
        isRequired: true,
        title: 'Entity Id',
        id: 'entityId',
        help: 'The ID of the item the avatar is associated with.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (type,entityId) => `/rest/api/3/universal_avatar/type/${type}/owner/${entityId}`,
    keys: []
  },
  {
    title: 'Get avatar image by type',
    subtitle: 'Returns the default project or issue type avatar image.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'getAvatarImageByTypeRestApiUniversalAvatarViewTypeType',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Type',
        id: 'type',
        help: 'The icon type of the avatar.',
        type: 'select',
        value: null,
        isQueryParameter: false,
        options: [
          {
            id: 'issuetype',
            text: 'Issuetype',
            value: 'issuetype'
          },
          {
            id: 'project',
            text: 'Project',
            value: 'project'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Size',
        id: 'size',
        help: 'The size of the avatar image. If not provided the default size is returned.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'xsmall',
            text: 'Xsmall',
            value: 'xsmall'
          },
          {
            id: 'small',
            text: 'Small',
            value: 'small'
          },
          {
            id: 'medium',
            text: 'Medium',
            value: 'medium'
          },
          {
            id: 'large',
            text: 'Large',
            value: 'large'
          },
          {
            id: 'xlarge',
            text: 'Xlarge',
            value: 'xlarge'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Format',
        id: 'format',
        help: 'The format to return the avatar image in. If not provided the original content format is returned.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'png',
            text: 'Png',
            value: 'png'
          },
          {
            id: 'svg',
            text: 'Svg',
            value: 'svg'
          }
        ]
      }
    ],
    queryFunction: (type) => `/rest/api/3/universal_avatar/view/type/${type}`,
    keys: []
  },
  {
    title: 'Get avatar image by ID',
    subtitle: 'Returns a project or issue type avatar image by ID.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.',
    icon: jiraLogo,
    id: 'getAvatarImageByIdRestApiUniversalAvatarViewTypeTypeAvatarId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Type',
        id: 'type',
        help: 'The icon type of the avatar.',
        type: 'select',
        value: null,
        isQueryParameter: false,
        options: [
          {
            id: 'issuetype',
            text: 'Issuetype',
            value: 'issuetype'
          },
          {
            id: 'project',
            text: 'Project',
            value: 'project'
          }
        ]
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the avatar.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Size',
        id: 'size',
        help: 'The size of the avatar image. If not provided the default size is returned.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'xsmall',
            text: 'Xsmall',
            value: 'xsmall'
          },
          {
            id: 'small',
            text: 'Small',
            value: 'small'
          },
          {
            id: 'medium',
            text: 'Medium',
            value: 'medium'
          },
          {
            id: 'large',
            text: 'Large',
            value: 'large'
          },
          {
            id: 'xlarge',
            text: 'Xlarge',
            value: 'xlarge'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Format',
        id: 'format',
        help: 'The format to return the avatar image in. If not provided the original content format is returned.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'png',
            text: 'Png',
            value: 'png'
          },
          {
            id: 'svg',
            text: 'Svg',
            value: 'svg'
          }
        ]
      }
    ],
    queryFunction: (type,id) => `/rest/api/3/universal_avatar/view/type/${type}/avatar/${id}`,
    keys: []
  },
  {
    title: 'Get avatar image by owner',
    subtitle: 'Returns the avatar image for a project or issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.',
    icon: jiraLogo,
    id: 'getAvatarImageByOwnerRestApiUniversalAvatarViewTypeTypeOwnerEntityid',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Type',
        id: 'type',
        help: 'The icon type of the avatar.',
        type: 'select',
        value: null,
        isQueryParameter: false,
        options: [
          {
            id: 'issuetype',
            text: 'Issuetype',
            value: 'issuetype'
          },
          {
            id: 'project',
            text: 'Project',
            value: 'project'
          }
        ]
      },
      {
        isRequired: true,
        title: 'Entity Id',
        id: 'entityId',
        help: 'The ID of the project or issue type the avatar belongs to.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Size',
        id: 'size',
        help: 'The size of the avatar image. If not provided the default size is returned.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'xsmall',
            text: 'Xsmall',
            value: 'xsmall'
          },
          {
            id: 'small',
            text: 'Small',
            value: 'small'
          },
          {
            id: 'medium',
            text: 'Medium',
            value: 'medium'
          },
          {
            id: 'large',
            text: 'Large',
            value: 'large'
          },
          {
            id: 'xlarge',
            text: 'Xlarge',
            value: 'xlarge'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Format',
        id: 'format',
        help: 'The format to return the avatar image in. If not provided the original content format is returned.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'png',
            text: 'Png',
            value: 'png'
          },
          {
            id: 'svg',
            text: 'Svg',
            value: 'svg'
          }
        ]
      }
    ],
    queryFunction: (type,entityId) => `/rest/api/3/universal_avatar/view/type/${type}/owner/${entityId}`,
    keys: []
  },
  {
    title: 'Get user',
    subtitle: 'Returns a user.\n\nPrivacy controls are applied to the response based on the user\'s preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getUserRestApiUser',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about users in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `groups` includes all groups and nested groups to which the user belongs.\n *  `applicationRoles` includes details of all the applications to which the user has access.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'groups',
            text: 'Groups',
            value: 'groups'
          },
          {
            id: 'applicationRoles',
            text: 'Application Roles',
            value: 'applicationRoles'
          }
        ]
      }
    ],
    queryFunction: () => `/rest/api/3/user`,
    keys: []
  },
  {
    title: 'Find users assignable to projects',
    subtitle: 'Returns a list of users who can be assigned issues in one or more projects. The list may be restricted to users whose attributes match a string.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that can be assigned issues in the projects. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who can be assigned issues in the projects, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
    icon: jiraLogo,
    id: 'findUsersAssignableToProjectsRestApiUserAssignableMultiprojectsearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A query string that is matched against user attributes, such as `displayName` and `emailAddress`, to find relevant users. The string can match the prefix of the attribute\'s value. For example, *query=john* matches a user with a `displayName` of *John Smith* and a user with an `emailAddress` of *johnson@example.com*. Required, unless `accountId` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'A query string that is matched exactly against user `accountId`. Required, unless `query` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Project Keys',
        id: 'projectKeys',
        help: 'A list of project keys (case sensitive). This parameter accepts a comma-separated list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/assignable/multiProjectSearch`,
    keys: []
  },
  {
    title: 'Find users assignable to issues',
    subtitle: 'Returns a list of users that can be assigned to an issue. Use this operation to find the list of users who can be assigned to:\n\n *  a new issue, by providing the `projectKeyOrId`.\n *  an updated issue, by providing the `issueKey`.\n *  to an issue during a transition (workflow action), by providing the `issueKey` and the transition id in `actionDescriptorId`. You can obtain the IDs of an issue\'s valid transitions using the `transitions` option in the `expand` parameter of [ Get issue](#api-rest-api-3-issue-issueIdOrKey-get).\n\nIn all these cases, you can pass an account ID to determine if a user can be assigned to an issue. The user is returned in the response if they can be assigned to the issue or issue transition.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that can be assigned the issue. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who can be assigned the issue, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'findUsersAssignableToIssuesRestApiUserAssignableSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A query string that is matched against user attributes, such as `displayName`, and `emailAddress`, to find relevant users. The string can match the prefix of the attribute\'s value. For example, *query=john* matches a user with a `displayName` of *John Smith* and a user with an `emailAddress` of *johnson@example.com*. Required, unless `username` or `accountId` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Session Id',
        id: 'sessionId',
        help: 'The sessionId of this request. SessionId is the same until the assignee is set.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'A query string that is matched exactly against user `accountId`. Required, unless `query` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project',
        id: 'project',
        help: 'The project ID or project key (case sensitive). Required, unless `issueKey` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Key',
        id: 'issueKey',
        help: 'The key of the issue. Required, unless `project` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return. This operation may return less than the maximum number of items even if more are available. The operation fetches users up to the maximum and then, from the fetched users, returns only the users that can be assigned to the issue.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Action Descriptor Id',
        id: 'actionDescriptorId',
        help: 'The ID of the transition.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Recommend',
        id: 'recommend',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/assignable/search`,
    keys: []
  },
  {
    title: 'Bulk get users',
    subtitle: 'Returns a [paginated](#pagination) list of the users specified by one or more account IDs.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'bulkGetUsersRestApiUserBulk',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '10',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account ID of a user. To specify multiple users, pass multiple `accountId` parameters. For example, `accountId=5b10a2844c20165700ede21g&accountId=5b10ac8d82e05b22cc7d4ef5`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/bulk`,
    keys: []
  },
  {
    title: 'Get account IDs for users',
    subtitle: 'Returns the account IDs for the users specified in the `key` or `username` parameters. Note that multiple `key` or `username` parameters can be specified.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getAccountIdsForUsersRestApiUserBulkMigration',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '10',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'Username of a user. To specify multiple users, pass multiple copies of this parameter. For example, `username=fred&username=barney`. Required if `key` isn\'t provided. Cannot be provided if `key` is present.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'Key of a user. To specify multiple users, pass multiple copies of this parameter. For example, `key=fred&key=barney`. Required if `username` isn\'t provided. Cannot be provided if `username` is present.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/bulk/migration`,
    keys: []
  },
  {
    title: 'Get user default columns',
    subtitle: 'Returns the default [issue table columns](https://confluence.atlassian.com/x/XYdKLg) for the user. If `accountId` is not passed in the request, the calling user\'s details are returned.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLgl), to get the column details for any user.\n *  Permission to access Jira, to get the calling user\'s column details.',
    icon: jiraLogo,
    id: 'getUserDefaultColumnsRestApiUserColumns',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/columns`,
    keys: []
  },
  {
    title: 'Get user email',
    subtitle: 'Returns a user\'s email address. This API is only available to apps approved by Atlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).',
    icon: jiraLogo,
    id: 'getUserEmailRestApiUserEmail',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, `5b10ac8d82e05b22cc7d4ef5`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/email`,
    keys: []
  },
  {
    title: 'Get user email bulk',
    subtitle: 'Returns a user\'s email address. This API is only available to apps approved by Atlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).',
    icon: jiraLogo,
    id: 'getUserEmailBulkRestApiUserEmailBulk',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account IDs of the users for which emails are required. An `accountId` is an identifier that uniquely identifies the user across all Atlassian products. For example, `5b10ac8d82e05b22cc7d4ef5`. Note, this should be treated as an opaque identifier (that is, do not assume any structure in the value).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/email/bulk`,
    keys: []
  },
  {
    title: 'Get user groups',
    subtitle: 'Returns the groups to which a user belongs.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getUserGroupsRestApiUserGroups',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/groups`,
    keys: []
  },
  {
    title: 'Find users with permissions',
    subtitle: 'Returns a list of users who fulfill these criteria:\n\n *  their user attributes match a search string.\n *  they have a set of permissions for a project or issue.\n\nIf no search string is provided, a list of all users with the permissions is returned.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the search string and have permission for the project or issue. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the search string and have permission for the project or issue, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to get users for any project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project, to get users for that project.',
    icon: jiraLogo,
    id: 'findUsersWithPermissionsRestApiUserPermissionSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A query string that is matched against user attributes, such as `displayName` and `emailAddress`, to find relevant users. The string can match the prefix of the attribute\'s value. For example, *query=john* matches a user with a `displayName` of *John Smith* and a user with an `emailAddress` of *johnson@example.com*. Required, unless `accountId` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'A query string that is matched exactly against user `accountId`. Required, unless `query` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Permissions',
        id: 'permissions',
        help: 'A comma separated list of permissions. Permissions can be specified as any:\n\n *  permission returned by [Get all permissions](#api-rest-api-3-permissions-get).\n *  custom project permission added by Connect apps.\n *  (deprecated) one of the following:\n    \n     *  ASSIGNABLE\\_USER\n     *  ASSIGN\\_ISSUE\n     *  ATTACHMENT\\_DELETE\\_ALL\n     *  ATTACHMENT\\_DELETE\\_OWN\n     *  BROWSE\n     *  CLOSE\\_ISSUE\n     *  COMMENT\\_DELETE\\_ALL\n     *  COMMENT\\_DELETE\\_OWN\n     *  COMMENT\\_EDIT\\_ALL\n     *  COMMENT\\_EDIT\\_OWN\n     *  COMMENT\\_ISSUE\n     *  CREATE\\_ATTACHMENT\n     *  CREATE\\_ISSUE\n     *  DELETE\\_ISSUE\n     *  EDIT\\_ISSUE\n     *  LINK\\_ISSUE\n     *  MANAGE\\_WATCHER\\_LIST\n     *  MODIFY\\_REPORTER\n     *  MOVE\\_ISSUE\n     *  PROJECT\\_ADMIN\n     *  RESOLVE\\_ISSUE\n     *  SCHEDULE\\_ISSUE\n     *  SET\\_ISSUE\\_SECURITY\n     *  TRANSITION\\_ISSUE\n     *  VIEW\\_VERSION\\_CONTROL\n     *  VIEW\\_VOTERS\\_AND\\_WATCHERS\n     *  VIEW\\_WORKFLOW\\_READONLY\n     *  WORKLOG\\_DELETE\\_ALL\n     *  WORKLOG\\_DELETE\\_OWN\n     *  WORKLOG\\_EDIT\\_ALL\n     *  WORKLOG\\_EDIT\\_OWN\n     *  WORK\\_ISSUE',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Key',
        id: 'issueKey',
        help: 'The issue key for the issue.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Key',
        id: 'projectKey',
        help: 'The project key for the project (case sensitive).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/permission/search`,
    keys: []
  },
  {
    title: 'Find users for picker',
    subtitle: 'Returns a list of users whose attributes match the query term. The returned object includes the `html` field where the matched query term is highlighted with the HTML strong tag. A list of account IDs can be provided to exclude users from the results.\n\nThis operation takes the users in the range defined by `maxResults`, up to the thousandth user, and then returns only the users from that range that match the query term. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the query term, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users without the required permission return search results for an exact name match only.',
    icon: jiraLogo,
    id: 'findUsersForPickerRestApiUserPicker',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'A query string that is matched against user attributes, such as `displayName`, and `emailAddress`, to find relevant users. The string can match the prefix of the attribute\'s value. For example, *query=john* matches a user with a `displayName` of *John Smith* and a user with an `emailAddress` of *johnson@example.com*.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return. The total number of matched users is returned in `total`.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Show Avatar',
        id: 'showAvatar',
        help: 'Include the URI to the user\'s avatar.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude Account Ids',
        id: 'excludeAccountIds',
        help: 'A list of account IDs to exclude from the search results. This parameter accepts a comma-separated list. Multiple account IDs can also be provided using an ampersand-separated list. For example, `excludeAccountIds=5b10a2844c20165700ede21g,5b10a0effa615349cb016cd8&excludeAccountIds=5b10ac8d82e05b22cc7d4ef5`. Cannot be provided with `exclude`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Avatar Size',
        id: 'avatarSize',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude Connect Users',
        id: 'excludeConnectUsers',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/picker`,
    keys: []
  },
  {
    title: 'Get user property keys',
    subtitle: 'Returns the keys of all properties for a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to access the property keys on any user.\n *  Access to Jira, to access the calling user\'s property keys.',
    icon: jiraLogo,
    id: 'getUserPropertyKeysRestApiUserProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User Key',
        id: 'userKey',
        help: 'This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/properties`,
    keys: []
  },
  {
    title: 'Get user property',
    subtitle: 'Returns the value of a user\'s property. If no property key is provided [Get user property keys](#api-rest-api-3-user-properties-get) is called.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to get a property from any user.\n *  Access to Jira, to get a property from the calling user\'s record.',
    icon: jiraLogo,
    id: 'getUserPropertyRestApiUserPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'User Key',
        id: 'userKey',
        help: 'This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The key of the user\'s property.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (propertyKey) => `/rest/api/3/user/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Find users',
    subtitle: 'Returns a list of users that match the search string and property.\n\nThis operation first applies a filter to match the search string and property, and then takes the filtered users in the range defined by `startAt` and `maxResults`, up to the thousandth user. To get all the users who match the search string and property, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nThis operation can be accessed anonymously.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls or calls by users without the required permission return empty search results.',
    icon: jiraLogo,
    id: 'findUsersRestApiUserSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A query string that is matched against user attributes ( `displayName`, and `emailAddress`) to find relevant users. The string can match the prefix of the attribute\'s value. For example, *query=john* matches a user with a `displayName` of *John Smith* and a user with an `emailAddress` of *johnson@example.com*. Required, unless `accountId` or `property` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'A query string that is matched exactly against a user `accountId`. Required, unless `query` or `property` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of filtered results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Property',
        id: 'property',
        help: 'A query string used to search properties. Property keys are specified by path, so property keys containing dot (.) or equals (=) characters cannot be used. The query string cannot be specified using a JSON object. Example: To search for the value of `nested` from `{\'something\':{\'nested\':1,\'other\':2}}` use `thepropertykey.something.nested=1`. Required, unless `accountId` or `query` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/search`,
    keys: []
  },
  {
    title: 'Find users by query',
    subtitle: 'Finds users with a structured query and returns a [paginated](#pagination) list of user details.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the structured query. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\nThe query statements are:\n\n *  `is assignee of PROJ` Returns the users that are assignees of at least one issue in project *PROJ*.\n *  `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues *PROJ-1* or *PROJ-2*.\n *  `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues *PROJ-1* or *PROJ-2*.\n *  `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues *PROJ-1* or *PROJ-2*.\n *  `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues *PROJ-1* or *PROJ-2*.\n *  `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues *PROJ-1* or *PROJ-2*.\n *  `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues *PROJ-1* or *PROJ-2*.\n *  `[propertyKey].entity.property.path is \'property value\'` Returns users with the entity property value.\n\nThe list of issues can be extended as needed, as in *(PROJ-1, PROJ-2, ... PROJ-n)*. Statements can be combined using the `AND` and `OR` operators to form more complex queries. For example:\n\n`is assignee of PROJ AND [propertyKey].entity.property.path is \'property value\'`',
    icon: jiraLogo,
    id: 'findUsersByQueryRestApiUserSearchQuery',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/search/query`,
    keys: []
  },
  {
    title: 'Find user keys by query',
    subtitle: 'Finds users with a structured query and returns a [paginated](#pagination) list of user keys.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the structured query. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\nThe query statements are:\n\n *  `is assignee of PROJ` Returns the users that are assignees of at least one issue in project *PROJ*.\n *  `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues *PROJ-1* or *PROJ-2*.\n *  `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues *PROJ-1* or *PROJ-2*.\n *  `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues *PROJ-1* or *PROJ-2*.\n *  `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues *PROJ-1* or *PROJ-2*.\n *  `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues *PROJ-1* or *PROJ-2*.\n *  `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues *PROJ-1* or *PROJ-2*.\n *  `[propertyKey].entity.property.path is \'property value\'` Returns users with the entity property value.\n\nThe list of issues can be extended as needed, as in *(PROJ-1, PROJ-2, ... PROJ-n)*. Statements can be combined using the `AND` and `OR` operators to form more complex queries. For example:\n\n`is assignee of PROJ AND [propertyKey].entity.property.path is \'property value\'`',
    icon: jiraLogo,
    id: 'findUserKeysByQueryRestApiUserSearchQueryKey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/search/query/key`,
    keys: []
  },
  {
    title: 'Find users with browse permission',
    subtitle: 'Returns a list of users who fulfill these criteria:\n\n *  their user attributes match a search string.\n *  they have permission to browse issues.\n\nUse this resource to find users who can browse:\n\n *  an issue, by providing the `issueKey`.\n *  any issue in a project, by providing the `projectKey`.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the search string and have permission to browse issues. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the search string and have permission to browse issues, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users without the required permission return empty search results.',
    icon: jiraLogo,
    id: 'findUsersWithBrowsePermissionRestApiUserViewissueSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A query string that is matched against user attributes, such as `displayName` and `emailAddress`, to find relevant users. The string can match the prefix of the attribute\'s value. For example, *query=john* matches a user with a `displayName` of *John Smith* and a user with an `emailAddress` of *johnson@example.com*. Required, unless `accountId` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Account Id',
        id: 'accountId',
        help: 'A query string that is matched exactly against user `accountId`. Required, unless `query` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Issue Key',
        id: 'issueKey',
        help: 'The issue key for the issue. Required, unless `projectKey` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Project Key',
        id: 'projectKey',
        help: 'The project key for the project (case sensitive). Required, unless `issueKey` is specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/user/viewissue/search`,
    keys: []
  },
  {
    title: 'Get all users default',
    subtitle: 'Returns a list of all users, including active users, inactive users and previously deleted users that have an Atlassian account.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllUsersDefaultRestApiUsers',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return.',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/users`,
    keys: []
  },
  {
    title: 'Get all users',
    subtitle: 'Returns a list of all users, including active users, inactive users and previously deleted users that have an Atlassian account.\n\nPrivacy controls are applied to the response based on the users\' preferences. This could mean, for example, that the user\'s email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllUsersRestApiUsersSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return.',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/users/search`,
    keys: []
  },
  {
    title: 'Get version',
    subtitle: 'Returns a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the version.',
    icon: jiraLogo,
    id: 'getVersionRestApiVersionId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the version.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property represents the number of issues with a status other than *to do*, *in progress*, and *done*.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'operations',
            text: 'Operations',
            value: 'operations'
          },
          {
            id: 'issuesstatus',
            text: 'Issuesstatus',
            value: 'issuesstatus'
          }
        ]
      }
    ],
    queryFunction: (id) => `/rest/api/3/version/${id}`,
    keys: []
  },
  {
    title: 'Get version\'s related issues count',
    subtitle: 'Returns the following counts for a version:\n\n *  Number of issues where the `fixVersion` is set to the version.\n *  Number of issues where the `affectedVersion` is set to the version.\n *  Number of issues where a version custom field is set to the version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.',
    icon: jiraLogo,
    id: 'getVersionSRelatedIssuesCountRestApiVersionIdRelatedissuecounts',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the version.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/version/${id}/relatedIssueCounts`,
    keys: []
  },
  {
    title: 'Get version\'s unresolved issues count',
    subtitle: 'Returns counts of the issues and unresolved issues for the project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.',
    icon: jiraLogo,
    id: 'getVersionSUnresolvedIssuesCountRestApiVersionIdUnresolvedissuecount',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the version.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/version/${id}/unresolvedIssueCount`,
    keys: []
  },
  {
    title: 'Get dynamic webhooks for app',
    subtitle: 'Returns a [paginated](#pagination) list of the webhooks registered by the calling app.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
    icon: jiraLogo,
    id: 'getDynamicWebhooksForAppRestApiWebhook',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '100',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/webhook`,
    keys: []
  },
  {
    title: 'Get failed webhooks',
    subtitle: 'Returns webhooks that have recently failed to be delivered to the requesting app after the maximum number of retries.\n\nAfter 72 hours the failure may no longer be returned by this operation.\n\nThe oldest failure is returned first.\n\nThis method uses a cursor-based pagination. To request the next page use the failure time of the last webhook on the list as the `failedAfter` value or use the URL provided in `next`.\n\n**[Permissions](#permissions) required:** Only [Connect apps](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) can use this operation.',
    icon: jiraLogo,
    id: 'getFailedWebhooksRestApiWebhookFailed',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of webhooks to return per page. If obeying the maxResults directive would result in records with the same failure time being split across pages, the directive is ignored and all records with the same failure time included on the page.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The time after which any webhook failure must have occurred for the record to be returned, expressed as milliseconds since the UNIX epoch.',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/webhook/failed`,
    keys: []
  },
  {
    title: 'Get all workflows',
    subtitle: 'Returns all workflows in Jira or a workflow. Deprecated, use [Get workflows paginated](#api-rest-api-3-workflow-search-get).\n\nIf the `workflowName` parameter is specified, the workflow is returned as an object (not in an array). Otherwise, an array of workflow objects is returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllWorkflowsRestApiWorkflow',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Workflow Name',
        id: 'workflowName',
        help: 'The name of the workflow to be returned. Only one workflow can be specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/workflow`,
    keys: []
  },
  {
    title: 'Get workflow transition rule configurations',
    subtitle: 'Returns a [paginated](#pagination) list of workflows with transition rules. The workflows can be filtered to return only those containing workflow transition rules:\n\n *  of one or more transition rule types, such as [workflow post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/).\n *  matching one or more transition rule keys.\n\nOnly workflows containing transition rules created by the calling Connect app are returned. However, if a workflow is returned all transition rules that match the filters are returned for that workflow.\n\nDue to server-side optimizations, workflows with an empty list of rules may be returned; these workflows can be ignored.\n\n**[Permissions](#permissions) required:** Only Connect apps can use this operation.',
    icon: jiraLogo,
    id: 'getWorkflowTransitionRuleConfigurationsRestApiWorkflowRuleConfig',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '10',
        isQueryParameter: true,
        constraints: {
          maximum: 50
        }
      },
      {
        isRequired: true,
        title: 'Types',
        id: 'types',
        help: 'The types of the transition rules to return.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'postfunction',
            text: 'Postfunction',
            value: 'postfunction'
          },
          {
            id: 'condition',
            text: 'Condition',
            value: 'condition'
          },
          {
            id: 'validator',
            text: 'Validator',
            value: 'validator'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Keys',
        id: 'keys',
        help: 'The transition rule class keys, as defined in the Connect app descriptor, of the transition rules to return.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Workflow Names',
        id: 'workflowNames',
        help: 'EXPERIMENTAL: The list of workflow names to filter by.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'With Tags',
        id: 'withTags',
        help: 'EXPERIMENTAL: The list of `tags` to filter by.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Draft',
        id: 'draft',
        help: 'EXPERIMENTAL: Whether draft or published workflows are returned. If not provided, both workflow types are returned.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts `transition`, which, for each rule, returns information about the transition the rule is assigned to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/workflow/rule/config`,
    keys: []
  },
  {
    title: 'Get workflows paginated',
    subtitle: 'Returns a [paginated](#pagination) list of published classic workflows. When workflow names are specified, details of those workflows are returned. Otherwise, all published classic workflows are returned.\n\nThis operation does not return next-gen workflows.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getWorkflowsPaginatedRestApiWorkflowSearch',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Workflow Name',
        id: 'workflowName',
        help: 'The name of a workflow to return. To include multiple workflows, provide an ampersand-separated list. For example, `workflowName=name1&workflowName=name2`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `transitions` For each workflow, returns information about the transitions inside the workflow.\n *  `transitions.rules` For each workflow transition, returns information about its rules. Transitions are included automatically if this expand is requested.\n *  `transitions.properties` For each workflow transition, returns information about its properties. Transitions are included automatically if this expand is requested.\n *  `statuses` For each workflow, returns information about the statuses inside the workflow.\n *  `statuses.properties` For each workflow status, returns information about its properties. Statuses are included automatically if this expand is requested.\n *  `default` For each workflow, returns information about whether this is the default workflow.\n *  `schemes` For each workflow, returns information about the workflow schemes the workflow is assigned to.\n *  `projects` For each workflow, returns information about the projects the workflow is assigned to, through workflow schemes.\n *  `hasDraftWorkflow` For each workflow, returns information about whether the workflow has a draft version.\n *  `operations` For each workflow, returns information about the actions that can be undertaken on the workflow.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'transitions',
            text: 'Transitions',
            value: 'transitions'
          },
          {
            id: 'transitions.rules',
            text: 'Transitions.Rules',
            value: 'transitions.rules'
          },
          {
            id: 'transitions.properties',
            text: 'Transitions.Properties',
            value: 'transitions.properties'
          },
          {
            id: 'statuses',
            text: 'Statuses',
            value: 'statuses'
          },
          {
            id: 'statuses.properties',
            text: 'Statuses.Properties',
            value: 'statuses.properties'
          },
          {
            id: 'default',
            text: 'Default',
            value: 'default'
          },
          {
            id: 'schemes',
            text: 'Schemes',
            value: 'schemes'
          },
          {
            id: 'projects',
            text: 'Projects',
            value: 'projects'
          },
          {
            id: 'hasDraftWorkflow',
            text: 'Has Draft Workflow',
            value: 'hasDraftWorkflow'
          },
          {
            id: 'operations',
            text: 'Operations',
            value: 'operations'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Query String',
        id: 'queryString',
        help: 'String used to perform a case-insensitive partial match with workflow name.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'orderBy',
        help: '[Order](#ordering) the results by a field:\n\n *  `name` Sorts by workflow name.\n *  `created` Sorts by create time.\n *  `updated` Sorts by update time.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'name',
            text: 'Name',
            value: 'name'
          },
          {
            id: 'name',
            text: '-Name',
            value: '-name'
          },
          {
            id: '+name',
            text: '+Name',
            value: '+name'
          },
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'created',
            text: '-Created',
            value: '-created'
          },
          {
            id: '+created',
            text: '+Created',
            value: '+created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: '+updated',
            text: '+Updated',
            value: '+updated'
          },
          {
            id: 'updated',
            text: '-Updated',
            value: '-updated'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Is Active',
        id: 'isActive',
        help: 'Filters active and inactive workflows.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/workflow/search`,
    keys: []
  },
  {
    title: 'Get workflow transition properties',
    subtitle: 'Returns the properties on a workflow transition. Transition properties are used to change the behavior of a transition. For more information, see [Transition properties](https://confluence.atlassian.com/x/zIhKLg#Advancedworkflowconfiguration-transitionproperties) and [Workflow properties](https://confluence.atlassian.com/x/JYlKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getWorkflowTransitionPropertiesRestApiWorkflowTransitionsTransitionidProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Transition Id',
        id: 'transitionId',
        help: 'The ID of the transition. To get the ID, view the workflow in text mode in the Jira administration console. The ID is shown next to the transition.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Include Reserved Keys',
        id: 'includeReservedKeys',
        help: 'Some properties with keys that have the *jira.* prefix are reserved, which means they are not editable. To include these properties in the results, set this parameter to *true*.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Key',
        id: 'key',
        help: 'The key of the property being returned, also known as the name of the property. If this parameter is not specified, all properties on the transition are returned.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Workflow Name',
        id: 'workflowName',
        help: 'The name of the workflow that the transition belongs to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Workflow Mode',
        id: 'workflowMode',
        help: 'The workflow status. Set to *live* for active and inactive workflows, or *draft* for draft workflows.',
        type: 'select',
        value: 'live',
        isQueryParameter: true,
        options: [
          {
            id: 'live',
            text: 'Live',
            value: 'live'
          },
          {
            id: 'draft',
            text: 'Draft',
            value: 'draft'
          }
        ]
      }
    ],
    queryFunction: (transitionId) => `/rest/api/3/workflow/transitions/${transitionId}/properties`,
    keys: []
  },
  {
    title: 'Get all workflow schemes',
    subtitle: 'Returns a [paginated](#pagination) list of all workflow schemes, not including draft workflow schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getAllWorkflowSchemesRestApiWorkflowscheme',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Start At',
        id: 'startAt',
        help: 'The index of the first item to return in a page of results (page offset).',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'maxResults',
        help: 'The maximum number of items to return per page.',
        type: 'number',
        value: '50',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/workflowscheme`,
    keys: []
  },
  {
    title: 'Get workflow scheme project associations',
    subtitle: 'Returns a list of the workflow schemes associated with a list of projects. Each returned workflow scheme includes a list of the requested projects associated with it. Any team-managed or non-existent projects in the request are ignored and no errors are returned.\n\nIf the project is associated with the `Default Workflow Scheme` no ID is returned. This is because the way the `Default Workflow Scheme` is stored means it has no ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getWorkflowSchemeProjectAssociationsRestApiWorkflowschemeProject',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Project Id',
        id: 'projectId',
        help: 'The ID of a project to return the workflow schemes for. To include multiple projects, provide an ampersand-Jim: oneseparated list. For example, `projectId=10000&projectId=10001`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/workflowscheme/project`,
    keys: []
  },
  {
    title: 'Get workflow scheme',
    subtitle: 'Returns a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getWorkflowSchemeRestApiWorkflowschemeId',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the workflow scheme. Find this ID by editing the desired workflow scheme in Jira. The ID is shown in the URL as `schemeId`. For example, *schemeId=10301*.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Return Draft If Exists',
        id: 'returnDraftIfExists',
        help: 'Returns the workflow scheme\'s draft rather than scheme itself, if set to true. If the workflow scheme does not have a draft, then the workflow scheme is returned.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/workflowscheme/${id}`,
    keys: []
  },
  {
    title: 'Get default workflow',
    subtitle: 'Returns the default workflow for a workflow scheme. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getDefaultWorkflowRestApiWorkflowschemeIdDefault',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the workflow scheme.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Return Draft If Exists',
        id: 'returnDraftIfExists',
        help: 'Set to `true` to return the default workflow for the workflow scheme\'s draft rather than scheme itself. If the workflow scheme does not have a draft, then the default workflow for the workflow scheme is returned.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/workflowscheme/${id}/default`,
    keys: []
  },
  {
    title: 'Get draft workflow scheme',
    subtitle: 'Returns the draft workflow scheme for an active workflow scheme. Draft workflow schemes allow changes to be made to the active workflow schemes: When an active workflow scheme is updated, a draft copy is created. The draft is modified, then the changes in the draft are copied back to the active workflow scheme. See [Configuring workflow schemes](https://confluence.atlassian.com/x/tohKLg) for more information.  \nNote that:\n\n *  Only active workflow schemes can have draft workflow schemes.\n *  An active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getDraftWorkflowSchemeRestApiWorkflowschemeIdDraft',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the active workflow scheme that the draft was created from.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/workflowscheme/${id}/draft`,
    keys: []
  },
  {
    title: 'Get draft default workflow',
    subtitle: 'Returns the default workflow for a workflow scheme\'s draft. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getDraftDefaultWorkflowRestApiWorkflowschemeIdDraftDefault',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the workflow scheme that the draft belongs to.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/rest/api/3/workflowscheme/${id}/draft/default`,
    keys: []
  },
  {
    title: 'Get workflow for issue type in draft workflow scheme',
    subtitle: 'Returns the issue type-workflow mapping for an issue type in a workflow scheme\'s draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getWorkflowForIssueTypeInDraftWorkflowSchemeRestApiWorkflowschemeIdDraftIssuetypeIssuetype',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the workflow scheme that the draft belongs to.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Issue Type',
        id: 'issueType',
        help: 'The ID of the issue type.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,issueType) => `/rest/api/3/workflowscheme/${id}/draft/issuetype/${issueType}`,
    keys: []
  },
  {
    title: 'Get issue types for workflows in draft workflow scheme',
    subtitle: 'Returns the workflow-issue type mappings for a workflow scheme\'s draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypesForWorkflowsInDraftWorkflowSchemeRestApiWorkflowschemeIdDraftWorkflow',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the workflow scheme that the draft belongs to.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Workflow Name',
        id: 'workflowName',
        help: 'The name of a workflow in the scheme. Limits the results to the workflow-issue type mapping for the specified workflow.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/workflowscheme/${id}/draft/workflow`,
    keys: []
  },
  {
    title: 'Get workflow for issue type in workflow scheme',
    subtitle: 'Returns the issue type-workflow mapping for an issue type in a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getWorkflowForIssueTypeInWorkflowSchemeRestApiWorkflowschemeIdIssuetypeIssuetype',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the workflow scheme.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Issue Type',
        id: 'issueType',
        help: 'The ID of the issue type.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Return Draft If Exists',
        id: 'returnDraftIfExists',
        help: 'Returns the mapping from the workflow scheme\'s draft rather than the workflow scheme, if set to true. If no draft exists, the mapping from the workflow scheme is returned.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,issueType) => `/rest/api/3/workflowscheme/${id}/issuetype/${issueType}`,
    keys: []
  },
  {
    title: 'Get issue types for workflows in workflow scheme',
    subtitle: 'Returns the workflow-issue type mappings for a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    icon: jiraLogo,
    id: 'getIssueTypesForWorkflowsInWorkflowSchemeRestApiWorkflowschemeIdWorkflow',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the workflow scheme.',
        type: 'number',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Workflow Name',
        id: 'workflowName',
        help: 'The name of a workflow in the scheme. Limits the results to the workflow-issue type mapping for the specified workflow.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Return Draft If Exists',
        id: 'returnDraftIfExists',
        help: 'Returns the mapping from the workflow scheme\'s draft rather than the workflow scheme, if set to true. If no draft exists, the mapping from the workflow scheme is returned.',
        type: 'boolean',
        value: false,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/rest/api/3/workflowscheme/${id}/workflow`,
    keys: []
  },
  {
    title: 'Get IDs of deleted worklogs',
    subtitle: 'Returns a list of IDs and delete timestamps for worklogs deleted after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs deleted during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
    icon: jiraLogo,
    id: 'getIdsOfDeletedWorklogsRestApiWorklogDeleted',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Since',
        id: 'since',
        help: 'The date and time, as a UNIX timestamp in milliseconds, after which deleted worklogs are returned.',
        type: 'number',
        value: '0',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/worklog/deleted`,
    keys: []
  },
  {
    title: 'Get IDs of updated worklogs',
    subtitle: 'Returns a list of IDs and update timestamps for worklogs updated after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs updated during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, worklogs are only returned where either of the following is true:\n\n *  the worklog is set as *Viewable by All Users*.\n *  the user is a member of a project role or group with permission to view the worklog.',
    icon: jiraLogo,
    id: 'getIdsOfUpdatedWorklogsRestApiWorklogUpdated',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Since',
        id: 'since',
        help: 'The date and time, as a UNIX timestamp in milliseconds, after which updated worklogs are returned.',
        type: 'number',
        value: '0',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Use [expand](#expansion) to include additional information about worklogs in the response. This parameter accepts `properties` that returns the properties of each worklog.',
        type: 'text',
        value: '',
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/rest/api/3/worklog/updated`,
    keys: []
  },
  {
    title: 'Get app properties',
    subtitle: 'Gets all the properties of an app.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.',
    icon: jiraLogo,
    id: 'getAppPropertiesRestAtlassianConnectAddonsAddonkeyProperties',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Addon Key',
        id: 'addonKey',
        help: 'The key of the app, as defined in its descriptor.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (addonKey) => `/rest/atlassian-connect/1/addons/${addonKey}/properties`,
    keys: []
  },
  {
    title: 'Get app property',
    subtitle: 'Returns the key and value of an app\'s property.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.',
    icon: jiraLogo,
    id: 'getAppPropertyRestAtlassianConnectAddonsAddonkeyPropertiesPropertykey',
    backButtonId: 'jira',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Addon Key',
        id: 'addonKey',
        help: 'The key of the app, as defined in its descriptor.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Property Key',
        id: 'propertyKey',
        help: 'The key of the property.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (addonKey,propertyKey) => `/rest/atlassian-connect/1/addons/${addonKey}/properties/${propertyKey}`,
    keys: []
  },
  {
    title: 'Get modules',
    subtitle: 'Returns all modules registered dynamically by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
    icon: jiraLogo,
    id: 'getModulesRestAtlassianConnectAppModuleDynamic',
    backButtonId: 'jira',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rest/atlassian-connect/1/app/module/dynamic`,
    keys: []
  }
];

export const insert = {
  title: 'Jira',
  subtitle: 'Track bugs and feature creep with project-related data.',
  icon: jiraLogo,
  id: 'jira',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
