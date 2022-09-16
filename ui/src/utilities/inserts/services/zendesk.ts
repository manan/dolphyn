/* eslint-disable */
import zendeskLogo from '@/assets/logos/zendesk.svg';

const parameters = {};

export const actions = [
  {
    title: 'Get a list of macros',
    subtitle: 'Lists all shared and personal macros for the current user.',
    icon: zendeskLogo,
    id: 'getAListOfMacrosApiVMacros',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Access',
        id: 'access',
        help: 'Filter by access level',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'account',
            text: 'Account',
            value: 'account'
          },
          {
            id: 'personal',
            text: 'Personal',
            value: 'personal'
          },
          {
            id: 'shared',
            text: 'Shared',
            value: 'shared'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Filter for active macros',
        type: 'boolean',
        value: '',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Category',
        id: 'category',
        help: 'Filter macros by category',
        type: 'number',
        value: '',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Group Id',
        id: 'group_id',
        help: 'Filter macros by group',
        type: 'number',
        value: '',
        in: 'query'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Include',
        id: 'include',
        help: '',
        type: 'text',
        value: 'app_installation,categories,permissions,usage_1h,usage_24h,usage_7d,usage_30d',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Query string used to find macros with matching titles',
        type: 'text',
        value: '',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort By',
        id: 'sort_by',
        help: '',
        type: 'select',
        value: 'alphabetical',
        in: 'query',
        options: [
          {
            id: 'alphabetical',
            text: 'Alphabetical',
            value: 'alphabetical'
          },
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          },
          {
            id: 'usageH',
            text: 'Usage 1H',
            value: 'usage_1h'
          },
          {
            id: 'usageH',
            text: 'Usage 24H',
            value: 'usage_24h'
          },
          {
            id: 'usageD',
            text: 'Usage 30D',
            value: 'usage_30d'
          },
          {
            id: 'usageD',
            text: 'Usage 7D',
            value: 'usage_7d'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Order',
        id: 'sort_order',
        help: '',
        type: 'select',
        value: '',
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
      }
    ],
    queryFunction: () => `/api/v2/macros`,
    method: 'get'
  },
  {
    title: 'List active macros',
    subtitle: 'Lists all active shared and personal macros for the current user.',
    icon: zendeskLogo,
    id: 'listActiveMacrosApiVMacrosActive',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Access',
        id: 'access',
        help: 'Filter by access level',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'account',
            text: 'Account',
            value: 'account'
          },
          {
            id: 'personal',
            text: 'Personal',
            value: 'personal'
          },
          {
            id: 'shared',
            text: 'Shared',
            value: 'shared'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Category',
        id: 'category',
        help: 'Filter macros by category',
        type: 'number',
        value: '',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Group Id',
        id: 'group_id',
        help: 'Filter macros by group',
        type: 'number',
        value: '',
        in: 'query'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Include',
        id: 'include',
        help: '',
        type: 'text',
        value: 'app_installation,categories,permissions,usage_1h,usage_24h,usage_7d,usage_30d',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort By',
        id: 'sort_by',
        help: '',
        type: 'select',
        value: 'alphabetical',
        in: 'query',
        options: [
          {
            id: 'alphabetical',
            text: 'Alphabetical',
            value: 'alphabetical'
          },
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          },
          {
            id: 'usageH',
            text: 'Usage 1H',
            value: 'usage_1h'
          },
          {
            id: 'usageH',
            text: 'Usage 24H',
            value: 'usage_24h'
          },
          {
            id: 'usageD',
            text: 'Usage 30D',
            value: 'usage_30d'
          },
          {
            id: 'usageD',
            text: 'Usage 7D',
            value: 'usage_7d'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Order',
        id: 'sort_order',
        help: '',
        type: 'select',
        value: '',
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
      }
    ],
    queryFunction: () => `/api/v2/macros/active`,
    method: 'get'
  },
  {
    title: 'Show macro',
    subtitle: 'Display information about a macro.',
    icon: zendeskLogo,
    id: 'showMacroApiVMacrosMacroId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Macro Id',
        id: 'macro_id',
        help: 'The ID of the macro.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (macroId) => `/api/v2/macros/${macroId}`,
    method: 'get'
  },
  {
    title: 'Search macros',
    subtitle: 'Filter through available macros.',
    icon: zendeskLogo,
    id: 'searchMacrosApiVMacrosSearchQueryQuery',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Access',
        id: 'access',
        help: 'Account, personal or shared',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'account',
            text: 'Account',
            value: 'account'
          },
          {
            id: 'personal',
            text: 'Personal',
            value: 'personal'
          },
          {
            id: 'shared',
            text: 'Shared',
            value: 'shared'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Show Active macros only',
        type: 'boolean',
        value: '',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Category',
        id: 'category',
        help: 'The number representing the category',
        type: 'number',
        value: '',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Group Id',
        id: 'group_id',
        help: 'An ID for the group',
        type: 'number',
        value: '',
        in: 'query'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Include',
        id: 'include',
        help: '',
        type: 'text',
        value: 'app_installation,categories,permissions,usage_1h,usage_24h,usage_7d,usage_30d',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'A search term to filter by title',
        type: 'text',
        value: '',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort By',
        id: 'sort_by',
        help: '',
        type: 'select',
        value: 'alphabetical',
        in: 'query',
        options: [
          {
            id: 'alphabetical',
            text: 'Alphabetical',
            value: 'alphabetical'
          },
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          },
          {
            id: 'usageH',
            text: 'Usage 1H',
            value: 'usage_1h'
          },
          {
            id: 'usageH',
            text: 'Usage 24H',
            value: 'usage_24h'
          },
          {
            id: 'usageD',
            text: 'Usage 30D',
            value: 'usage_30d'
          },
          {
            id: 'usageD',
            text: 'Usage 7D',
            value: 'usage_7d'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Order',
        id: 'sort_order',
        help: '',
        type: 'select',
        value: '',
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
      }
    ],
    queryFunction: (query) => `/api/v2/macros/search?query=${query}`,
    method: 'get'
  },
  {
    title: 'List macro categories',
    subtitle: 'Show all available categories of Macros.',
    icon: zendeskLogo,
    id: 'listMacroCategoriesApiVMacrosCategories',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/macros/categories`,
    method: 'get'
  },
  {
    title: 'List supported actions for macros',
    subtitle: 'Show all supported actions of a macro.',
    icon: zendeskLogo,
    id: 'listSupportedActionsForMacrosApiVMacrosActions',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/macros/actions`,
    method: 'get'
  },
  {
    title: 'List macro action definitions',
    subtitle: 'Get the definitions of the actions a macro can perform.',
    icon: zendeskLogo,
    id: 'listMacroActionDefinitionsApiVMacrosDefinitions',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/macros/definitions`,
    method: 'get'
  },
  {
    title: 'List macro attachments',
    subtitle: 'List the attachments associated with a macro.',
    icon: zendeskLogo,
    id: 'listMacroAttachmentsApiVMacrosMacroIdAttachments',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Macro Id',
        id: 'macro_id',
        help: 'The ID of the macro.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (macroId) => `/api/v2/macros/${macroId}/attachments`,
    method: 'get'
  },
  {
    title: 'List tickets',
    subtitle: 'Get a list of tickets from Zendesk.',
    icon: zendeskLogo,
    id: 'listTicketsApiVTickets',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'idDesc',
            text: 'Id (Descending)',
            value: '-id'
          },
          {
            id: 'statusDesc',
            text: 'Status (Descending)',
            value: '-status'
          },
          {
            id: 'updatedAtDesc',
            text: 'Updated At (Descending)',
            value: '-updated_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/tickets`,
    method: 'get'
  },
  {
    title: 'List tickets in an organization',
    subtitle: 'Get a list of tickets for an organization.',
    icon: zendeskLogo,
    id: 'listTicketsInAnOrganizationApiVOrganizationsOrganizationIdTickets',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'idDesc',
            text: 'Id (Descending)',
            value: '-id'
          },
          {
            id: 'statusDesc',
            text: 'Status (Descending)',
            value: '-status'
          },
          {
            id: 'updatedAtDesc',
            text: 'Updated At (Descending)',
            value: '-updated_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          }
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Organization Id',
        id: 'organization_id',
        help: 'The ID of the organization.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (organizationId) => `/api/v2/organizations/${organizationId}/tickets`,
    method: 'get'
  },
  {
    title: 'List a user\u2019s requested tickets',
    subtitle: 'Get a list of a user\u2019s requested tickets.',
    icon: zendeskLogo,
    id: 'listAUser\u2019SRequestedTicketsApiVUsersUserIdTicketsRequested',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'idDesc',
            text: 'Id (Descending)',
            value: '-id'
          },
          {
            id: 'statusDesc',
            text: 'Status (Descending)',
            value: '-status'
          },
          {
            id: 'updatedAtDesc',
            text: 'Updated At (Descending)',
            value: '-updated_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          }
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/tickets/requested`,
    method: 'get'
  },
  {
    title: 'List tickets a user has been CC\u2019d on',
    subtitle: 'Get tickets a user has been CC\u2019d on.',
    icon: zendeskLogo,
    id: 'listTicketsAUserHasBeenCc\u2019DOnApiVUsersUserIdTicketsCcd',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'idDesc',
            text: 'Id (Descending)',
            value: '-id'
          },
          {
            id: 'statusDesc',
            text: 'Status (Descending)',
            value: '-status'
          },
          {
            id: 'updatedAtDesc',
            text: 'Updated At (Descending)',
            value: '-updated_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          }
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/tickets/ccd`,
    method: 'get'
  },
  {
    title: 'List tickets that a person is following',
    subtitle: 'Get tickets that a user is following.',
    icon: zendeskLogo,
    id: 'listTicketsThatAPersonIsFollowingApiVUsersUserIdTicketsFollowed',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'idDesc',
            text: 'Id (Descending)',
            value: '-id'
          },
          {
            id: 'statusDesc',
            text: 'Status (Descending)',
            value: '-status'
          },
          {
            id: 'updatedAtDesc',
            text: 'Updated At (Descending)',
            value: '-updated_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          }
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/tickets/followed`,
    method: 'get'
  },
  {
    title: 'List tickets that are assigned to a person',
    subtitle: 'Get tickets assigned to a person.',
    icon: zendeskLogo,
    id: 'listTicketsThatAreAssignedToAPersonApiVUsersUserIdTicketsAssigned',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'idDesc',
            text: 'Id (Descending)',
            value: '-id'
          },
          {
            id: 'statusDesc',
            text: 'Status (Descending)',
            value: '-status'
          },
          {
            id: 'updatedAtDesc',
            text: 'Updated At (Descending)',
            value: '-updated_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          }
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/tickets/assigned`,
    method: 'get'
  },
  {
    title: 'List tickets that I\u2019ve recently viewed',
    subtitle: 'Get a list of my recently viewed tickets.',
    icon: zendeskLogo,
    id: 'listTicketsThatI\u2019VeRecentlyViewedApiVTicketsRecent',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'idDesc',
            text: 'Id (Descending)',
            value: '-id'
          },
          {
            id: 'statusDesc',
            text: 'Status (Descending)',
            value: '-status'
          },
          {
            id: 'updatedAtDesc',
            text: 'Updated At (Descending)',
            value: '-updated_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'status',
            text: 'Status',
            value: 'status'
          },
          {
            id: 'updatedAt',
            text: 'Updated At',
            value: 'updated_at'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/tickets/recent`,
    method: 'get'
  },
  {
    title: 'Count tickets',
    subtitle: 'Get the latest count of tickets in Zendesk.',
    icon: zendeskLogo,
    id: 'countTicketsApiVTicketsCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/tickets/count`,
    method: 'get'
  },
  {
    title: 'Count tickets in an organization',
    subtitle: 'Get the latest count of tickets in an organization.',
    icon: zendeskLogo,
    id: 'countTicketsInAnOrganizationApiVOrganizationsOrganizationIdTicketsCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Organization Id',
        id: 'organization_id',
        help: 'The ID of the organization.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (organizationId) => `/api/v2/organizations/${organizationId}/tickets/count`,
    method: 'get'
  },
  {
    title: 'Count tickets a person is CC\u2019d on',
    subtitle: 'Get the latest count of tickets a user is CC\u2019d on.',
    icon: zendeskLogo,
    id: 'countTicketsAPersonIsCc\u2019DOnApiVUsersUserIdTicketsCcdCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/tickets/ccd/count`,
    method: 'get'
  },
  {
    title: 'Count tickets assigned to a person',
    subtitle: 'Get the latest count of tickets assigned to a user.',
    icon: zendeskLogo,
    id: 'countTicketsAssignedToAPersonApiVUsersUserIdTicketsAssignedCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/tickets/assigned/count`,
    method: 'get'
  },
  {
    title: 'Show ticket information',
    subtitle: 'Show properties about a ticket (excluding comments).',
    icon: zendeskLogo,
    id: 'showTicketInformationApiVTicketsTicketId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}`,
    method: 'get'
  },
  {
    title: 'Show multiple tickets',
    subtitle: 'Show properties about multiple tickets.',
    icon: zendeskLogo,
    id: 'showMultipleTicketsApiVTicketsShowManyIdsIds',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ids',
        id: 'ids',
        help: 'A comma-separated list of the ticket IDs.',
        type: 'text',
        value: '',
        in: 'query'
      }
    ],
    queryFunction: (ids) => `/api/v2/tickets/show_many?ids=${ids}`,
    method: 'get'
  },
  {
    title: 'Get ticket-related information',
    subtitle: 'Eg. topic, follow up sources, number of related incidents etc.',
    icon: zendeskLogo,
    id: 'getTicketRelatedInformationApiVTicketsTicketIdRelated',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/related`,
    method: 'get'
  },
  {
    title: 'List deleted tickets',
    subtitle: 'Does not include archived tickets.',
    icon: zendeskLogo,
    id: 'listDeletedTicketsApiVDeletedTickets',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Sort By',
        id: 'sort_by',
        help: '',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'deletedAt',
            text: 'Deleted At',
            value: 'deleted_at'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'subject',
            text: 'Subject',
            value: 'subject'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort Order',
        id: 'sort_order',
        help: '',
        type: 'select',
        value: 'asc',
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
      }
    ],
    queryFunction: () => `/api/v2/deleted_tickets`,
    method: 'get'
  },
  {
    title: 'List collaborators for a ticket',
    subtitle: 'Get IDs and names of collaborators.',
    icon: zendeskLogo,
    id: 'listCollaboratorsForATicketApiVTicketsTicketIdCollaborators',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/collaborators`,
    method: 'get'
  },
  {
    title: 'List followers of a ticket',
    subtitle: 'Get all users who follow a ticket.',
    icon: zendeskLogo,
    id: 'listFollowersOfATicketApiVTicketsTicketIdFollowers',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/followers`,
    method: 'get'
  },
  {
    title: 'List email CCs for a ticket',
    subtitle: 'Get all users CC\u2019d on a ticket.',
    icon: zendeskLogo,
    id: 'listEmailCcsForATicketApiVTicketsTicketIdEmailCcs',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/email_ccs`,
    method: 'get'
  },
  {
    title: 'List ticket incidents',
    subtitle: 'Subject, description, status and more.',
    icon: zendeskLogo,
    id: 'listTicketIncidentsApiVTicketsTicketIdIncidents',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/incidents`,
    method: 'get'
  },
  {
    title: 'List ticket problems',
    subtitle: 'Ordered by most recently updated.',
    icon: zendeskLogo,
    id: 'listTicketProblemsApiVProblems',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/problems`,
    method: 'get'
  },
  {
    title: 'List comments',
    subtitle: 'Get all of the comments added to a ticket.',
    icon: zendeskLogo,
    id: 'listCommentsApiVTicketsTicketIdComments',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: '',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'createdAtDesc',
            text: 'Created At (Descending)',
            value: '-created_at'
          },
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          }
        ]
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Include',
        id: 'include',
        help: '',
        type: 'text',
        value: 'users',
        in: 'query'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Include Inline Images',
        id: 'include_inline_images',
        help: '',
        type: 'boolean',
        value: 'true',
        in: 'query'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/comments`,
    method: 'get'
  },
  {
    title: 'Count ticket comments',
    subtitle: 'An approximate count of the comments added to a ticket.',
    icon: zendeskLogo,
    id: 'countTicketCommentsApiVTicketsTicketIdCommentsCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/comments/count`,
    method: 'get'
  },
  {
    title: 'List ticket fields',
    subtitle: 'List all system and custom ticket fields in your account.',
    icon: zendeskLogo,
    id: 'listTicketFieldsApiVTicketFields',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/ticket_fields`,
    method: 'get'
  },
  {
    title: 'Count ticket fields',
    subtitle: 'A count of all system and custom fields.',
    icon: zendeskLogo,
    id: 'countTicketFieldsApiVTicketFieldsCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/ticket_fields/count`,
    method: 'get'
  },
  {
    title: 'Show ticket field',
    subtitle: 'Metadata about a ticket field.',
    icon: zendeskLogo,
    id: 'showTicketFieldApiVTicketFieldsTicketFieldId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Field Id',
        id: 'ticket_field_id',
        help: 'The ID of the Ticket Field.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketFieldId) => `/api/v2/ticket_fields/${ticketFieldId}`,
    method: 'get'
  },
  {
    title: 'List ticket field options',
    subtitle: 'Show options for a dropdown ticket field.',
    icon: zendeskLogo,
    id: 'listTicketFieldOptionsApiVTicketFieldsTicketFieldIdOptions',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Field Id',
        id: 'ticket_field_id',
        help: 'The ID of the Ticket Field.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketFieldId) => `/api/v2/ticket_fields/${ticketFieldId}/options`,
    method: 'get'
  },
  {
    title: 'List ticket metrics',
    subtitle: 'List tickets with their metrics. Includes archived tickets.',
    icon: zendeskLogo,
    id: 'listTicketMetricsApiVTicketMetrics',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/ticket_metrics`,
    method: 'get'
  },
  {
    title: 'Get details on a ticket metric',
    subtitle: 'Get metadata of a metric.',
    icon: zendeskLogo,
    id: 'getDetailsOnATicketMetricApiVTicketMetricsTicketMetricId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Metric Id',
        id: 'ticket_metric_id',
        help: 'The ID of the metric.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketMetricId) => `/api/v2/ticket_metrics/${ticketMetricId}`,
    method: 'get'
  },
  {
    title: 'Get metrics for a ticket',
    subtitle: 'List all metrics for a ticket.',
    icon: zendeskLogo,
    id: 'getMetricsForATicketApiVTicketsTicketIdMetrics',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/metrics`,
    method: 'get'
  },
  {
    title: 'List ticket metric events',
    subtitle: 'List metric events that occurred on or after a specific time.',
    icon: zendeskLogo,
    id: 'listTicketMetricEventsApiVIncrementalTicketMetricEventsStartTimeStartTime',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Start Time',
        id: 'start_time',
        help: 'The start time',
        type: 'dateTime',
        value: '',
        in: 'query'
      }
    ],
    queryFunction: (startTime) => `/api/v2/incremental/ticket_metric_events?start_time=${startTime}`,
    method: 'get'
  },
  {
    title: 'List users',
    subtitle: 'Get IDs, names, etc.',
    icon: zendeskLogo,
    id: 'listUsersApiVUsers',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filter the results by role.',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'admin',
            text: 'Admin',
            value: 'admin'
          },
          {
            id: 'agent',
            text: 'Agent',
            value: 'agent'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/users`,
    method: 'get'
  },
  {
    title: 'List users',
    subtitle: 'In a specific group.',
    icon: zendeskLogo,
    id: 'listUsersApiVGroupsGroupIdUsers',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Group Id',
        id: 'group_id',
        help: 'The ID of the group.',
        type: 'text',
        value: '',
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filter the results by role.',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'admin',
            text: 'Admin',
            value: 'admin'
          },
          {
            id: 'agent',
            text: 'Agent',
            value: 'agent'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (groupId) => `/api/v2/groups/${groupId}/users`,
    method: 'get'
  },
  {
    title: 'List users',
    subtitle: 'In a specific organization.',
    icon: zendeskLogo,
    id: 'listUsersApiVOrganizationsOrganizationIdUsers',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Organization Id',
        id: 'organization_id',
        help: 'The ID of the organization.',
        type: 'text',
        value: '',
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filter the results by role.',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'admin',
            text: 'Admin',
            value: 'admin'
          },
          {
            id: 'agent',
            text: 'Agent',
            value: 'agent'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (organizationId) => `/api/v2/organizations/${organizationId}/users`,
    method: 'get'
  },
  {
    title: 'Search users',
    subtitle: 'Filters users based on a search term.',
    icon: zendeskLogo,
    id: 'searchUsersApiVUsersSearch',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Supports Zendesk search syntax for more advanced user searches.',
        type: 'text',
        value: '',
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/users/search`,
    method: 'get'
  },
  {
    title: 'Find users that start with',
    subtitle: 'Finds users by prefix. Only gets users without foreign identities.',
    icon: zendeskLogo,
    id: 'findUsersThatStartWithApiVUsersAutocompleteNameName',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'The name prefix to search for the user.',
        type: 'text',
        value: '',
        in: 'query'
      }
    ],
    queryFunction: (name) => `/api/v2/users/autocomplete?name=${name}`,
    method: 'get'
  },
  {
    title: 'Count users',
    subtitle: 'Get an approximate count of users.',
    icon: zendeskLogo,
    id: 'countUsersApiVUsersCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filter the results by role.',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'admin',
            text: 'Admin',
            value: 'admin'
          },
          {
            id: 'agent',
            text: 'Agent',
            value: 'agent'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/users/count`,
    method: 'get'
  },
  {
    title: 'Count users',
    subtitle: 'Get an approximate count of users in a group.',
    icon: zendeskLogo,
    id: 'countUsersApiVGroupsGroupIdUsersCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filter the results by role.',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'admin',
            text: 'Admin',
            value: 'admin'
          },
          {
            id: 'agent',
            text: 'Agent',
            value: 'agent'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (groupId) => `/api/v2/groups/${groupId}/users/count`,
    method: 'get'
  },
  {
    title: 'Count users',
    subtitle: 'Get an approximate count of users in an organization.',
    icon: zendeskLogo,
    id: 'countUsersApiVOrganizationsOrganizationIdUsersCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filter the results by role.',
        type: 'select',
        value: '',
        in: 'query',
        options: [
          {
            id: 'admin',
            text: 'Admin',
            value: 'admin'
          },
          {
            id: 'agent',
            text: 'Agent',
            value: 'agent'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          }
        ]
      }
    ],
    queryFunction: (organizationId) => `/api/v2/organizations/${organizationId}/users/count`,
    method: 'get'
  },
  {
    title: 'Show user',
    subtitle: 'Get ID, name, etc.',
    icon: zendeskLogo,
    id: 'showUserApiVUsersUserId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}`,
    method: 'get'
  },
  {
    title: 'Show many users',
    subtitle: 'Get IDs and names of many users.',
    icon: zendeskLogo,
    id: 'showManyUsersApiVUsersShowMany',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        help: 'A comma-separated list of upto 100 user IDs.',
        type: 'text',
        value: '',
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/users/show_many`,
    method: 'get'
  },
  {
    title: 'Show user-related information',
    subtitle: 'Tickets, subscribed organizations, etc.',
    icon: zendeskLogo,
    id: 'showUserRelatedInformationApiVUsersUserIdRelated',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/related`,
    method: 'get'
  },
  {
    title: 'Show self',
    subtitle: 'Show information about me.',
    icon: zendeskLogo,
    id: 'showSelfApiVUsersMe',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/users/me`,
    method: 'get'
  },
  {
    title: 'List deleted users',
    subtitle: 'Get deleted users, including permanently deleted ones.',
    icon: zendeskLogo,
    id: 'listDeletedUsersApiVDeletedUsers',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/deleted_users`,
    method: 'get'
  },
  {
    title: 'Count deleted users',
    subtitle: 'Get the latest count of deleted users.',
    icon: zendeskLogo,
    id: 'countDeletedUsersApiVDeletedUsersCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/deleted_users/count`,
    method: 'get'
  },
  {
    title: 'Show deleted user',
    subtitle: 'Get a user that has been deleted, but not permanently.',
    icon: zendeskLogo,
    id: 'showDeletedUserApiVDeletedUsersDeletedUserId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Deleted User Id',
        id: 'deleted_user_id',
        help: 'The ID of the deleted user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (deletedUserId) => `/api/v2/deleted_users/${deletedUserId}`,
    method: 'get'
  },
  {
    title: 'Show compliance deleted statuses',
    subtitle: 'Get the GDPR status for each user per area of compliance.',
    icon: zendeskLogo,
    id: 'showComplianceDeletedStatusesApiVUsersUserIdComplianceDeletionStatus',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/compliance_deletion_status`,
    method: 'get'
  },
  {
    title: 'List available identities',
    subtitle: 'Eg. Email, twitter, phone number.',
    icon: zendeskLogo,
    id: 'listAvailableIdentitiesApiVUsersUserIdIdentities',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/identities`,
    method: 'get'
  },
  {
    title: 'List user fields',
    subtitle: 'Get a list of custom user fields in your account.',
    icon: zendeskLogo,
    id: 'listUserFieldsApiVUserFields',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/user_fields`,
    method: 'get'
  },
  {
    title: 'List password requirements',
    subtitle: 'Get the password requirements for a given user.',
    icon: zendeskLogo,
    id: 'listPasswordRequirementsApiVUsersUserIdPasswordRequirements',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/password/requirements`,
    method: 'get'
  },
  {
    title: 'List organizations',
    subtitle: 'Get a list of organizations in Zendesk.',
    icon: zendeskLogo,
    id: 'listOrganizationsApiVOrganizations',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/organizations`,
    method: 'get'
  },
  {
    title: 'List organizations',
    subtitle: 'Based on a given user ID.',
    icon: zendeskLogo,
    id: 'listOrganizationsApiVUsersUserIdOrganizationsJson',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/organizations.json`,
    method: 'get'
  },
  {
    title: 'Count organizations',
    subtitle: 'Get the latest count of organizations in Zendesk.',
    icon: zendeskLogo,
    id: 'countOrganizationsApiVOrganizationsCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/organizations/count`,
    method: 'get'
  },
  {
    title: 'Count organizations',
    subtitle: 'Get the latest count based on a given user ID.',
    icon: zendeskLogo,
    id: 'countOrganizationsApiVUsersUserIdOrganizationsCountJson',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/organizations/count.json`,
    method: 'get'
  },
  {
    title: 'Find organizations that start with',
    subtitle: 'Organizations whose name starts with a specified prefix.',
    icon: zendeskLogo,
    id: 'findOrganizationsThatStartWithApiVOrganizationsAutocompleteNameName',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'The name prefix to search for the organization.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (name) => `/api/v2/organizations/autocomplete?name=${name}`,
    method: 'get'
  },
  {
    title: 'Show an organization\u2019s related information',
    subtitle: 'Eg. number of tickets, number of users, etc.',
    icon: zendeskLogo,
    id: 'showAnOrganization\u2019SRelatedInformationApiVOrganizationsOrganizationIdRelated',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Organization Id',
        id: 'organization_id',
        help: 'The ID of the organization.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (organizationId) => `/api/v2/organizations/${organizationId}/related`,
    method: 'get'
  },
  {
    title: 'Show organization',
    subtitle: 'Get metadata about an organization.',
    icon: zendeskLogo,
    id: 'showOrganizationApiVOrganizationsOrganizationId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Organization Id',
        id: 'organization_id',
        help: 'The ID of the organization.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (organizationId) => `/api/v2/organizations/${organizationId}`,
    method: 'get'
  },
  {
    title: 'Show many organizations',
    subtitle: 'Information on a list of organizations.',
    icon: zendeskLogo,
    id: 'showManyOrganizationsApiVOrganizationsShowMany',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        help: 'A comma-separated list of organization IDs.',
        type: 'text',
        value: '',
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/organizations/show_many`,
    method: 'get'
  },
  {
    title: 'List organization memberships',
    subtitle: 'List organization memberships for the account.',
    icon: zendeskLogo,
    id: 'listOrganizationMembershipsApiVOrganizationMemberships',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/organization_memberships`,
    method: 'get'
  },
  {
    title: 'List organization memberships',
    subtitle: 'List organization memberships for the user.',
    icon: zendeskLogo,
    id: 'listOrganizationMembershipsApiVUsersUserIdOrganizationMembershipsJson',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/organization_memberships.json`,
    method: 'get'
  },
  {
    title: 'List organization memberships',
    subtitle: 'List organization memberships for the organization.',
    icon: zendeskLogo,
    id: 'listOrganizationMembershipsApiVOrganizationsOrganizationIdOrganizationMembershipsJson',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Organization Id',
        id: 'organization_id',
        help: 'The ID of the organization.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (organizationId) => `/api/v2/organizations/${organizationId}/organization_memberships.json`,
    method: 'get'
  },
  {
    title: 'List organization fields',
    subtitle: 'List custom organization fields in your account.',
    icon: zendeskLogo,
    id: 'listOrganizationFieldsApiVOrganizationFields',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/organization_fields`,
    method: 'get'
  },
  {
    title: 'List predictions',
    subtitle: 'The predicted language and intent of a ticket.',
    icon: zendeskLogo,
    id: 'listPredictionsApiVTicketsTicketIdPredictions',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticket_id',
        help: 'The ID of the ticket.',
        type: 'text',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (ticketId) => `/api/v2/tickets/${ticketId}/predictions`,
    method: 'get'
  },
  {
    title: 'List groups',
    subtitle: 'Get groups in the account.',
    icon: zendeskLogo,
    id: 'listGroupsApiVGroups',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/groups`,
    method: 'get'
  },
  {
    title: 'List groups',
    subtitle: 'Get groups for a given user.',
    icon: zendeskLogo,
    id: 'listGroupsApiVUsersUserIdGroups',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/groups`,
    method: 'get'
  },
  {
    title: 'Count groups',
    subtitle: 'Get the latest count of groups in the account.',
    icon: zendeskLogo,
    id: 'countGroupsApiVGroupsCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/groups/count`,
    method: 'get'
  },
  {
    title: 'Count groups',
    subtitle: 'Get the latest count of groups for a given user.',
    icon: zendeskLogo,
    id: 'countGroupsApiVUsersUserIdGroupsCount',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/groups/count`,
    method: 'get'
  },
  {
    title: 'List assignable groups',
    subtitle: 'Get a list of assignable groups.',
    icon: zendeskLogo,
    id: 'listAssignableGroupsApiVGroupsAssignable',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/groups/assignable`,
    method: 'get'
  },
  {
    title: 'Show group',
    subtitle: 'Get metadata about a group.',
    icon: zendeskLogo,
    id: 'showGroupApiVGroupsGroupId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Group Id',
        id: 'group_id',
        help: 'The ID of the group.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (groupId) => `/api/v2/groups/${groupId}`,
    method: 'get'
  },
  {
    title: 'List group memberships',
    subtitle: 'List memberships for an account.',
    icon: zendeskLogo,
    id: 'listGroupMembershipsApiVGroupMemberships',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/group_memberships`,
    method: 'get'
  },
  {
    title: 'List group memberships',
    subtitle: 'List memberships for a user.',
    icon: zendeskLogo,
    id: 'listGroupMembershipsApiVUsersUserIdGroupMemberships',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (userId) => `/api/v2/users/${userId}/group_memberships`,
    method: 'get'
  },
  {
    title: 'List group memberships',
    subtitle: 'List memberships for a group.',
    icon: zendeskLogo,
    id: 'listGroupMembershipsApiVGroupsGroupIdMemberships',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Group Id',
        id: 'group_id',
        help: 'The ID of the group.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (groupId) => `/api/v2/groups/${groupId}/memberships`,
    method: 'get'
  },
  {
    title: 'List assignable memberships',
    subtitle: 'List assignable memberships for an account.',
    icon: zendeskLogo,
    id: 'listAssignableMembershipsApiVGroupMembershipsAssignable',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/group_memberships/assignable`,
    method: 'get'
  },
  {
    title: 'List assignable memberships',
    subtitle: 'List assignable memberships for a group.',
    icon: zendeskLogo,
    id: 'listAssignableMembershipsApiVGroupsGroupIdMembershipsAssignable',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: false,
        title: 'Page[Size]',
        id: 'page[size]',
        help: 'Used for cursor pagination',
        type: 'number',
        value: 100,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Group Id',
        id: 'group_id',
        help: 'The ID of the group.',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (groupId) => `/api/v2/groups/${groupId}/memberships/assignable`,
    method: 'get'
  },
  {
    title: 'Show group membership',
    subtitle: 'Get metadata about a group membership.',
    icon: zendeskLogo,
    id: 'showGroupMembershipApiVGroupMembershipsGroupMembershipId',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Group Membership Id',
        id: 'group_membership_id',
        help: 'The ID of the group_membership',
        type: 'number',
        value: '',
        in: 'path'
      }
    ],
    queryFunction: (groupMembershipId) => `/api/v2/group_memberships/${groupMembershipId}`,
    method: 'get'
  },
  {
    title: 'List SLA policies',
    subtitle: 'Formal metadata about SLA policies.',
    icon: zendeskLogo,
    id: 'listSlaPoliciesApiVSlasPolicies',
    backButtonId: 'zendesk',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/slas/policies`,
    method: 'get'
  }
];

export const insert = {
  title: 'Zendesk',
  subtitle: 'Access tickets, macros, and useful CX analytics.',
  icon: zendeskLogo,
  id: 'zendesk',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
