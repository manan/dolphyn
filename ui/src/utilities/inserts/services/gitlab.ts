/* eslint-disable */
import gitlabLogo from '@/assets/logos/gitlab.svg';

const parameters = {};

export const actions = [
  {
    title: 'Get Groups Access Requests',
    subtitle: 'This feature was introduced in GitLab 8.11.',
    icon: gitlabLogo,
    id: 'getGroupsAccessRequestsGroupsIdAccessRequests',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/groups/${id}/access_requests`,
    keys: []
  },
  {
    title: 'Get Groups Members',
    subtitle: 'Gets a list of group or project members viewable by the authenticated user.',
    icon: gitlabLogo,
    id: 'getGroupsMembersGroupsIdMembers',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A query string to search for members',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/groups/${id}/members`,
    keys: []
  },
  {
    title: 'Get Groups Projects',
    subtitle: 'Get a list of projects in this group.',
    icon: gitlabLogo,
    id: 'getGroupsProjectsGroupsIdProjects',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Limit by archived status',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Limit by visibility',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Simple',
        id: 'simple',
        help: 'Return only the ID, URL, name, and path of each project',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/groups/${id}/projects`,
    keys: []
  },
  {
    title: 'Get Groups Issues',
    subtitle: 'Get a list of group issues',
    icon: gitlabLogo,
    id: 'getGroupsIssuesGroupsIdIssues',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Return opened, closed, or all issues',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Labels',
        id: 'labels',
        help: 'Comma-separated list of label names',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Milestone',
        id: 'milestone',
        help: 'Return issues for a specific milestone',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/groups/${id}/issues`,
    keys: []
  },
  {
    title: 'Get Groups Notification Settings',
    subtitle: 'This feature was introduced in GitLab 8.12',
    icon: gitlabLogo,
    id: 'getGroupsNotificationSettingsGroupsIdNotificationSettings',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/groups/${id}/notification_settings`,
    keys: []
  },
  {
    title: 'Get Groups',
    subtitle: 'Get a groups list',
    icon: gitlabLogo,
    id: 'getGroupsGroups',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Statistics',
        id: 'statistics',
        help: 'Include project statistics',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'All Available',
        id: 'all_available',
        help: 'Show all group that you have access to',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/groups`,
    keys: []
  },
  {
    title: 'Get Groups Owned For Authenticated User',
    subtitle: 'Get list of owned groups for authenticated user',
    icon: gitlabLogo,
    id: 'getGroupsOwnedGroupsOwned',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Statistics',
        id: 'statistics',
        help: 'Include project statistics',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/groups/owned`,
    keys: []
  },
  {
    title: 'Get Hooks',
    subtitle: 'Get the list of system hooks',
    icon: gitlabLogo,
    id: 'getHooksHooks',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/hooks`,
    keys: []
  },
  {
    title: 'Get Internal Broadcast Message',
    subtitle: 'Get internal broadcast message',
    icon: gitlabLogo,
    id: 'getInternalBroadcastMessageInternalBroadcastMessage',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/internal/broadcast_message`,
    keys: []
  },
  {
    title: 'Get Internal Check',
    subtitle: 'Get internal check',
    icon: gitlabLogo,
    id: 'getInternalCheckInternalCheck',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/internal/check`,
    keys: []
  },
  {
    title: 'Get Internal Discover',
    subtitle: 'Get internal discover',
    icon: gitlabLogo,
    id: 'getInternalDiscoverInternalDiscover',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/internal/discover`,
    keys: []
  },
  {
    title: 'Get Internal Merge Request Urls',
    subtitle: 'Get internal merge request urls',
    icon: gitlabLogo,
    id: 'getInternalMergeRequestUrlsInternalMergeRequestUrls',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/internal/merge_request_urls`,
    keys: []
  },
  {
    title: 'Get Projects Access Requests',
    subtitle: 'This feature was introduced in GitLab 8.11.',
    icon: gitlabLogo,
    id: 'getProjectsAccessRequestsProjectsIdAccessRequests',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/access_requests`,
    keys: []
  },
  {
    title: 'Get Projects Boards Board Lists',
    subtitle: 'Does not include `backlog` and `done` lists. This feature was introduced in 8.13',
    icon: gitlabLogo,
    id: 'getProjectsBoardsBoardListsProjectsIdBoardsBoardIdLists',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Board Id',
        id: 'board_id',
        help: 'The ID of a board',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,boardId) => `/projects/${id}/boards/${boardId}/lists`,
    keys: []
  },
  {
    title: 'Get Projects Boards',
    subtitle: 'This feature was introduced in 8.13',
    icon: gitlabLogo,
    id: 'getProjectsBoardsProjectsIdBoards',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/projects/${id}/boards`,
    keys: []
  },
  {
    title: 'Get Projects Builds Build Artifacts',
    subtitle: 'This feature was introduced in GitLab 8.5',
    icon: gitlabLogo,
    id: 'getProjectsBuildsBuildArtifactsProjectsIdBuildsBuildIdArtifacts',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Build Id',
        id: 'build_id',
        help: 'The ID of a build',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,buildId) => `/projects/${id}/builds/${buildId}/artifacts`,
    keys: []
  },
  {
    title: 'Get Projects Builds Build',
    subtitle: 'Get a specific build of a project',
    icon: gitlabLogo,
    id: 'getProjectsBuildsBuildProjectsIdBuildsBuildId',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Build Id',
        id: 'build_id',
        help: 'The ID of a build',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,buildId) => `/projects/${id}/builds/${buildId}`,
    keys: []
  },
  {
    title: 'Get Projects Builds Build Trace',
    subtitle: 'Get a trace of a specific build of a project',
    icon: gitlabLogo,
    id: 'getProjectsBuildsBuildTraceProjectsIdBuildsBuildIdTrace',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Build Id',
        id: 'build_id',
        help: 'The ID of a build',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,buildId) => `/projects/${id}/builds/${buildId}/trace`,
    keys: []
  },
  {
    title: 'Get Projects Builds',
    subtitle: 'Get a project builds',
    icon: gitlabLogo,
    id: 'getProjectsBuildsProjectsIdBuilds',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        help: 'The scope of builds to show',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/builds`,
    keys: []
  },
  {
    title: 'Get Projects Builds Artifacts Ref Name Download',
    subtitle: 'Get projects  builds artifacts ref name download',
    icon: gitlabLogo,
    id: 'getProjectsBuildsArtifactsRefNameDownloadProjectsIdBuildsArtifactsRefNameDownload',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Ref Name',
        id: 'ref_name',
        help: 'The ref from repository',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Job',
        id: 'job',
        help: 'The name for the build',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,refName) => `/projects/${id}/builds/artifacts/${refName}/download`,
    keys: []
  },
  {
    title: 'Get Projects Deploy Keys',
    subtitle: 'Get a specific project\'s deploy keys',
    icon: gitlabLogo,
    id: 'getProjectsDeployKeysProjectsIdDeployKeys',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/projects/${id}/deploy_keys`,
    keys: []
  },
  {
    title: 'Get Projects Deployments',
    subtitle: 'This feature was introduced in GitLab 8.11.',
    icon: gitlabLogo,
    id: 'getProjectsDeploymentsProjectsIdDeployments',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/deployments`,
    keys: []
  },
  {
    title: 'Get Projects Deployments Deployment',
    subtitle: 'This feature was introduced in GitLab 8.11.',
    icon: gitlabLogo,
    id: 'getProjectsDeploymentsDeploymentProjectsIdDeploymentsDeploymentId',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Deployment Id',
        id: 'deployment_id',
        help: 'The deployment ID',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,deploymentId) => `/projects/${id}/deployments/${deploymentId}`,
    keys: []
  },
  {
    title: 'Get Projects Environments',
    subtitle: 'This feature was introduced in GitLab 8.11.',
    icon: gitlabLogo,
    id: 'getProjectsEnvironmentsProjectsIdEnvironments',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/environments`,
    keys: []
  },
  {
    title: 'Get Projects Hooks',
    subtitle: 'Get projects  hooks',
    icon: gitlabLogo,
    id: 'getProjectsHooksProjectsIdHooks',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/hooks`,
    keys: []
  },
  {
    title: 'Get Projects Issues Issue Award Emoji',
    subtitle: 'Get projects  issues issue  award emoji',
    icon: gitlabLogo,
    id: 'getProjectsIssuesIssueAwardEmojiProjectsIdIssuesIssueIdAwardEmoji',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Issue Id',
        id: 'issue_id',
        help: 'The ID of a project issue',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,issueId) => `/projects/${id}/issues/${issueId}/award_emoji`,
    keys: []
  },
  {
    title: 'Get Projects Issues Issue Notes Note Award Emoji',
    subtitle: 'Get projects  issues issue  notes note  award emoji',
    icon: gitlabLogo,
    id: 'getProjectsIssuesIssueNotesNoteAwardEmojiProjectsIdIssuesIssueIdNotesNoteIdAwardEmoji',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Issue Id',
        id: 'issue_id',
        help: 'The ID of a project issue',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Note Id',
        id: 'note_id',
        help: {
          content: '',
          type: 'text/plain'
        },
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,issueId,noteId) => `/projects/${id}/issues/${issueId}/notes/${noteId}/award_emoji`,
    keys: []
  },
  {
    title: 'Get Projects Issues Issue Time Stats',
    subtitle: 'Get projects  issues issue  time stats',
    icon: gitlabLogo,
    id: 'getProjectsIssuesIssueTimeStatsProjectsIdIssuesIssueIdTimeStats',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Issue Id',
        id: 'issue_id',
        help: 'The ID of a project issue',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,issueId) => `/projects/${id}/issues/${issueId}/time_stats`,
    keys: []
  },
  {
    title: 'Get Projects Issues Noteable Notes',
    subtitle: 'Get a list of project +noteable+ notes',
    icon: gitlabLogo,
    id: 'getProjectsIssuesNoteableNotesProjectsIdIssuesNoteableIdNotes',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Noteable Id',
        id: 'noteable_id',
        help: 'The ID of the noteable',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,noteableId) => `/projects/${id}/issues/${noteableId}/notes`,
    keys: []
  },
  {
    title: 'Get Projects Issues',
    subtitle: 'Get a list of project issues',
    icon: gitlabLogo,
    id: 'getProjectsIssuesProjectsIdIssues',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Return opened, closed, or all issues',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Iid',
        id: 'iid',
        help: 'Return the issue having the given `iid`',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Labels',
        id: 'labels',
        help: 'Comma-separated list of label names',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Milestone',
        id: 'milestone',
        help: 'Return issues for a specific milestone',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/issues`,
    keys: []
  },
  {
    title: 'Get Projects Keys',
    subtitle: 'Get a specific project\'s deploy keys',
    icon: gitlabLogo,
    id: 'getProjectsKeysProjectsIdKeys',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/projects/${id}/keys`,
    keys: []
  },
  {
    title: 'Get Projects Members',
    subtitle: 'Gets a list of group or project members viewable by the authenticated user.',
    icon: gitlabLogo,
    id: 'getProjectsMembersProjectsIdMembers',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'A query string to search for members',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/members`,
    keys: []
  },
  {
    title: 'Get Projects Merge Request Merge Request Changes',
    subtitle: 'Get projects  merge request merge request  changes',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestMergeRequestChangesProjectsIdMergeRequestMergeRequestIdChanges',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_request/${mergeRequestId}/changes`,
    keys: []
  },
  {
    title: 'Get Projects Merge Request Merge Request Closes Issues',
    subtitle: 'Get projects  merge request merge request  closes issues',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestMergeRequestClosesIssuesProjectsIdMergeRequestMergeRequestIdClosesIssues',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_request/${mergeRequestId}/closes_issues`,
    keys: []
  },
  {
    title: 'Get Projects Merge Request Merge Request Comments',
    subtitle: 'Get projects  merge request merge request  comments',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestMergeRequestCommentsProjectsIdMergeRequestMergeRequestIdComments',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_request/${mergeRequestId}/comments`,
    keys: []
  },
  {
    title: 'Get Projects Merge Request Merge Request Commits',
    subtitle: 'Get projects  merge request merge request  commits',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestMergeRequestCommitsProjectsIdMergeRequestMergeRequestIdCommits',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_request/${mergeRequestId}/commits`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Award Emoji',
    subtitle: 'Get projects  merge requests merge request  award emoji',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestAwardEmojiProjectsIdMergeRequestsMergeRequestIdAwardEmoji',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_requests/${mergeRequestId}/award_emoji`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Notes Note Award Emoji',
    subtitle: 'Get projects  merge requests merge request  notes note  award emoji',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestNotesNoteAwardEmojiProjectsIdMergeRequestsMergeRequestIdNotesNoteIdAwardEmoji',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Note Id',
        id: 'note_id',
        help: {
          content: '',
          type: 'text/plain'
        },
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,mergeRequestId,noteId) => `/projects/${id}/merge_requests/${mergeRequestId}/notes/${noteId}/award_emoji`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Versions',
    subtitle: 'Get projects  merge requests merge request  versions',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestVersionsProjectsIdMergeRequestsMergeRequestIdVersions',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_requests/${mergeRequestId}/versions`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Versions Version',
    subtitle: 'Get projects  merge requests merge request  versions version',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestVersionsVersionProjectsIdMergeRequestsMergeRequestIdVersionsVersionId',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Version Id',
        id: 'version_id',
        help: 'The ID of a merge request diff version',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,mergeRequestId,versionId) => `/projects/${id}/merge_requests/${mergeRequestId}/versions/${versionId}`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Changes',
    subtitle: 'Get projects  merge requests merge request  changes',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestChangesProjectsIdMergeRequestsMergeRequestIdChanges',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_requests/${mergeRequestId}/changes`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Closes Issues',
    subtitle: 'Get projects  merge requests merge request  closes issues',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestClosesIssuesProjectsIdMergeRequestsMergeRequestIdClosesIssues',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_requests/${mergeRequestId}/closes_issues`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Comments',
    subtitle: 'Get projects  merge requests merge request  comments',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestCommentsProjectsIdMergeRequestsMergeRequestIdComments',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_requests/${mergeRequestId}/comments`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Commits',
    subtitle: 'Get projects  merge requests merge request  commits',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestCommitsProjectsIdMergeRequestsMergeRequestIdCommits',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_requests/${mergeRequestId}/commits`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Merge Request Time Stats',
    subtitle: 'Get projects  merge requests merge request  time stats',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsMergeRequestTimeStatsProjectsIdMergeRequestsMergeRequestIdTimeStats',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Merge Request Id',
        id: 'merge_request_id',
        help: 'The ID of a merge request',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,mergeRequestId) => `/projects/${id}/merge_requests/${mergeRequestId}/time_stats`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests Noteable Notes',
    subtitle: 'Get projects  merge requests noteable  notes',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsNoteableNotesProjectsIdMergeRequestsNoteableIdNotes',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Noteable Id',
        id: 'noteable_id',
        help: 'The ID of the noteable',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,noteableId) => `/projects/${id}/merge_requests/${noteableId}/notes`,
    keys: []
  },
  {
    title: 'Get Projects Merge Requests',
    subtitle: 'Get projects  merge requests',
    icon: gitlabLogo,
    id: 'getProjectsMergeRequestsProjectsIdMergeRequests',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Return opened, closed, or all issues',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/merge_requests`,
    keys: []
  },
  {
    title: 'Get Projects Milestones Milestone',
    subtitle: 'Get projects  milestones milestone',
    icon: gitlabLogo,
    id: 'getProjectsMilestonesMilestoneProjectsIdMilestonesMilestoneId',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Milestone Id',
        id: 'milestone_id',
        help: 'The ID of a project milestone',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,milestoneId) => `/projects/${id}/milestones/${milestoneId}`,
    keys: []
  },
  {
    title: 'Get Projects Milestones Milestone Issues',
    subtitle: 'Get all issues for a single project milestone',
    icon: gitlabLogo,
    id: 'getProjectsMilestonesMilestoneIssuesProjectsIdMilestonesMilestoneIdIssues',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Milestone Id',
        id: 'milestone_id',
        help: 'The ID of a project milestone',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,milestoneId) => `/projects/${id}/milestones/${milestoneId}/issues`,
    keys: []
  },
  {
    title: 'Get Projects Milestones',
    subtitle: 'Get a list of project milestones',
    icon: gitlabLogo,
    id: 'getProjectsMilestonesProjectsIdMilestones',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Return opened, closed, or all issues',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/milestones`,
    keys: []
  },
  {
    title: 'Get Projects Pipelines Pipeline',
    subtitle: 'This feature was introduced in GitLab 8.11',
    icon: gitlabLogo,
    id: 'getProjectsPipelinesPipelineProjectsIdPipelinesPipelineId',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Pipeline Id',
        id: 'pipeline_id',
        help: 'The pipeline ID',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,pipelineId) => `/projects/${id}/pipelines/${pipelineId}`,
    keys: []
  },
  {
    title: 'Get Projects Pipelines',
    subtitle: 'This feature was introduced in GitLab 8.11.',
    icon: gitlabLogo,
    id: 'getProjectsPipelinesProjectsIdPipelines',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        help: 'The scope of builds to show',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/pipelines`,
    keys: []
  },
  {
    title: 'Get Projects Repository Branches',
    subtitle: 'Get a project repository branches',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryBranchesProjectsIdRepositoryBranches',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/projects/${id}/repository/branches`,
    keys: []
  },
  {
    title: 'Get Projects Repository Commits Sha',
    subtitle: 'Get projects  repository commits sha',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCommitsShaProjectsIdRepositoryCommitsSha',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/commits/${sha}`,
    keys: []
  },
  {
    title: 'Get Projects Repository Commits Sha Blob',
    subtitle: 'Get projects  repository commits sha blob',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCommitsShaBlobProjectsIdRepositoryCommitsShaBlob',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Filepath',
        id: 'filepath',
        help: 'The path to the file to display',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/commits/${sha}/blob`,
    keys: []
  },
  {
    title: 'Get Projects Repository Commits Sha Builds',
    subtitle: 'Get builds for a specific commit of a project',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCommitsShaBuildsProjectsIdRepositoryCommitsShaBuilds',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        help: 'The scope of builds to show',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/commits/${sha}/builds`,
    keys: []
  },
  {
    title: 'Get Projects Repository Commits Sha Comments',
    subtitle: 'Get projects  repository commits sha comments',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCommitsShaCommentsProjectsIdRepositoryCommitsShaComments',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/commits/${sha}/comments`,
    keys: []
  },
  {
    title: 'Get Projects Repository Commits Sha Diff',
    subtitle: 'Get the diff for a specific commit of a project',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCommitsShaDiffProjectsIdRepositoryCommitsShaDiff',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/commits/${sha}/diff`,
    keys: []
  },
  {
    title: 'Get Projects Repository Commits Sha Statuses',
    subtitle: 'Get projects  repository commits sha statuses',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCommitsShaStatusesProjectsIdRepositoryCommitsShaStatuses',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ref',
        id: 'ref',
        help: 'The ref',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Stage',
        id: 'stage',
        help: 'The stage',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Name',
        id: 'name',
        help: 'The name of the label to be deleted',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'All',
        id: 'all',
        help: 'Show all statuses, default: false',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/commits/${sha}/statuses`,
    keys: []
  },
  {
    title: 'Get Projects Repository Commits',
    subtitle: 'Get a project repository commits',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCommitsProjectsIdRepositoryCommits',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ref Name',
        id: 'ref_name',
        help: 'The name of a repository branch or tag, if not given the default branch is used',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Since',
        id: 'since',
        help: 'Only commits after or in this date will be returned',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Until',
        id: 'until',
        help: 'Only commits before or in this date will be returned',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Path',
        id: 'path',
        help: 'The file path',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/repository/commits`,
    keys: []
  },
  {
    title: 'Get Projects Repository Tags',
    subtitle: 'Get a project repository tags',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryTagsProjectsIdRepositoryTags',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/projects/${id}/repository/tags`,
    keys: []
  },
  {
    title: 'Get Projects Repository Archive',
    subtitle: 'Get an archive of the repository',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryArchiveProjectsIdRepositoryArchive',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Sha',
        id: 'sha',
        help: 'The commit sha of the archive to be downloaded',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Format',
        id: 'format',
        help: 'The archive format',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/repository/archive`,
    keys: []
  },
  {
    title: 'Get Projects Repository Blobs Sha',
    subtitle: 'Get projects  repository blobs sha',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryBlobsShaProjectsIdRepositoryBlobsSha',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Filepath',
        id: 'filepath',
        help: 'The path to the file to display',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/blobs/${sha}`,
    keys: []
  },
  {
    title: 'Get Projects Repository Compare',
    subtitle: 'Compare two branches, tags, or commits',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryCompareProjectsIdRepositoryCompare',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'From',
        id: 'from',
        help: 'The commit, branch name, or tag name to start comparison',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'To',
        id: 'to',
        help: 'The commit, branch name, or tag name to stop comparison',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/repository/compare`,
    keys: []
  },
  {
    title: 'Get Projects Repository Contributors',
    subtitle: 'Get projects  repository contributors',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryContributorsProjectsIdRepositoryContributors',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/projects/${id}/repository/contributors`,
    keys: []
  },
  {
    title: 'Get Projects Repository Raw Blobs Sha',
    subtitle: 'Get projects  repository raw blobs sha',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryRawBlobsShaProjectsIdRepositoryRawBlobsSha',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        help: 'The commit, branch name, or tag name',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,sha) => `/projects/${id}/repository/raw_blobs/${sha}`,
    keys: []
  },
  {
    title: 'Get Projects Repository Tree',
    subtitle: 'Get a project repository tree',
    icon: gitlabLogo,
    id: 'getProjectsRepositoryTreeProjectsIdRepositoryTree',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ref Name',
        id: 'ref_name',
        help: 'The name of a repository branch or tag, if not given the default branch is used',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Path',
        id: 'path',
        help: 'The file path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Recursive',
        id: 'recursive',
        help: 'Used to get a recursive tree',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/repository/tree`,
    keys: []
  },
  {
    title: 'Get Projects Runners',
    subtitle: 'Get runners available for project',
    icon: gitlabLogo,
    id: 'getProjectsRunnersProjectsIdRunners',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        help: 'The scope of builds to show',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/runners`,
    keys: []
  },
  {
    title: 'Get Projects Snippets Noteable Notes',
    subtitle: 'Get a list of project +noteable+ notes',
    icon: gitlabLogo,
    id: 'getProjectsSnippetsNoteableNotesProjectsIdSnippetsNoteableIdNotes',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Noteable Id',
        id: 'noteable_id',
        help: 'The ID of the noteable',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,noteableId) => `/projects/${id}/snippets/${noteableId}/notes`,
    keys: []
  },
  {
    title: 'Get Projects Snippets Snippet Award Emoji',
    subtitle: 'Get projects  snippets snippet  award emoji',
    icon: gitlabLogo,
    id: 'getProjectsSnippetsSnippetAwardEmojiProjectsIdSnippetsSnippetIdAwardEmoji',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Snippet Id',
        id: 'snippet_id',
        help: 'The ID of a project snippet',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,snippetId) => `/projects/${id}/snippets/${snippetId}/award_emoji`,
    keys: []
  },
  {
    title: 'Get Projects Snippets Snippet Notes Note Award Emoji',
    subtitle: 'Get projects  snippets snippet  notes note  award emoji',
    icon: gitlabLogo,
    id: 'getProjectsSnippetsSnippetNotesNoteAwardEmojiProjectsIdSnippetsSnippetIdNotesNoteIdAwardEmoji',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Snippet Id',
        id: 'snippet_id',
        help: 'The ID of a project snippet',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Note Id',
        id: 'note_id',
        help: {
          content: '',
          type: 'text/plain'
        },
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id,snippetId,noteId) => `/projects/${id}/snippets/${snippetId}/notes/${noteId}/award_emoji`,
    keys: []
  },
  {
    title: 'Get Projects Snippets Snippet Raw',
    subtitle: 'Get projects  snippets snippet  raw',
    icon: gitlabLogo,
    id: 'getProjectsSnippetsSnippetRawProjectsIdSnippetsSnippetIdRaw',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Snippet Id',
        id: 'snippet_id',
        help: 'The ID of a project snippet',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id,snippetId) => `/projects/${id}/snippets/${snippetId}/raw`,
    keys: []
  },
  {
    title: 'Get Projects Snippets',
    subtitle: 'Get all project snippets',
    icon: gitlabLogo,
    id: 'getProjectsSnippetsProjectsIdSnippets',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/snippets`,
    keys: []
  },
  {
    title: 'Get Projects Triggers',
    subtitle: 'Get projects  triggers',
    icon: gitlabLogo,
    id: 'getProjectsTriggersProjectsIdTriggers',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/triggers`,
    keys: []
  },
  {
    title: 'Get Projects Variables',
    subtitle: 'Get projects  variables',
    icon: gitlabLogo,
    id: 'getProjectsVariablesProjectsIdVariables',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/variables`,
    keys: []
  },
  {
    title: 'Get Projects Events',
    subtitle: 'Get events for a single project',
    icon: gitlabLogo,
    id: 'getProjectsEventsProjectsIdEvents',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/events`,
    keys: []
  },
  {
    title: 'Get Projects Notification Settings',
    subtitle: 'This feature was introduced in GitLab 8.12',
    icon: gitlabLogo,
    id: 'getProjectsNotificationSettingsProjectsIdNotificationSettings',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/projects/${id}/notification_settings`,
    keys: []
  },
  {
    title: 'Get Projects Users',
    subtitle: 'Get the users list of a project',
    icon: gitlabLogo,
    id: 'getProjectsUsersProjectsIdUsers',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/projects/${id}/users`,
    keys: []
  },
  {
    title: 'Get Projects For Authenticated User',
    subtitle: 'Get a projects list for authenticated user',
    icon: gitlabLogo,
    id: 'getProjectsProjects',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Limit by archived status',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Limit by visibility',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Simple',
        id: 'simple',
        help: 'Return only the ID, URL, name, and path of each project',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/projects`,
    keys: []
  },
  {
    title: 'Get Projects All',
    subtitle: 'Get all projects for admin user',
    icon: gitlabLogo,
    id: 'getProjectsAllProjectsAll',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Limit by archived status',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Limit by visibility',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Simple',
        id: 'simple',
        help: 'Return only the ID, URL, name, and path of each project',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Statistics',
        id: 'statistics',
        help: 'Include project statistics',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/projects/all`,
    keys: []
  },
  {
    title: 'Get Projects Owned For Authenticated User',
    subtitle: 'Get an owned projects list for authenticated user',
    icon: gitlabLogo,
    id: 'getProjectsOwnedProjectsOwned',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Limit by archived status',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Limit by visibility',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Simple',
        id: 'simple',
        help: 'Return only the ID, URL, name, and path of each project',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Statistics',
        id: 'statistics',
        help: 'Include project statistics',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/projects/owned`,
    keys: []
  },
  {
    title: 'Get Projects Search Query',
    subtitle: 'Search for projects the current user has access to',
    icon: gitlabLogo,
    id: 'getProjectsSearchQueryProjectsSearchQuery',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The project name to be searched',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (query) => `/projects/search/${query}`,
    keys: []
  },
  {
    title: 'Get Projects Starred For Authenticated User',
    subtitle: 'Gets starred project for the authenticated user',
    icon: gitlabLogo,
    id: 'getProjectsStarredProjectsStarred',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Limit by archived status',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Limit by visibility',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Simple',
        id: 'simple',
        help: 'Return only the ID, URL, name, and path of each project',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/projects/starred`,
    keys: []
  },
  {
    title: 'Get Projects Visible For Authenticated User',
    subtitle: 'Get a list of visible projects for authenticated user',
    icon: gitlabLogo,
    id: 'getProjectsVisibleProjectsVisible',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Limit by archived status',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Limit by visibility',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Simple',
        id: 'simple',
        help: 'Return only the ID, URL, name, and path of each project',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/projects/visible`,
    keys: []
  },
  {
    title: 'Get Runners',
    subtitle: 'Get runners available for user',
    icon: gitlabLogo,
    id: 'getRunnersRunners',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        help: 'The scope of builds to show',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/runners`,
    keys: []
  },
  {
    title: 'Get Runners All',
    subtitle: 'Get all runners - shared and specific',
    icon: gitlabLogo,
    id: 'getRunnersAllRunnersAll',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        help: 'The scope of builds to show',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/runners/all`,
    keys: []
  },
  {
    title: 'Get Sekiq Compound Metrics',
    subtitle: 'Get the Sidekiq Compound metrics. Includes queue, process, and job statistics',
    icon: gitlabLogo,
    id: 'getSekiqCompoundMetricsSidekiqCompoundMetrics',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/sidekiq/compound_metrics`,
    keys: []
  },
  {
    title: 'Get Sekiq Job Stats',
    subtitle: 'Get the Sidekiq job statistics',
    icon: gitlabLogo,
    id: 'getSekiqJobStatsSidekiqJobStats',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/sidekiq/job_stats`,
    keys: []
  },
  {
    title: 'Get Sekiq Process Metrics',
    subtitle: 'Get the Sidekiq process metrics',
    icon: gitlabLogo,
    id: 'getSekiqProcessMetricsSidekiqProcessMetrics',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/sidekiq/process_metrics`,
    keys: []
  },
  {
    title: 'Get Sekiq Queue Metrics',
    subtitle: 'Get the Sidekiq queue metrics',
    icon: gitlabLogo,
    id: 'getSekiqQueueMetricsSidekiqQueueMetrics',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/sidekiq/queue_metrics`,
    keys: []
  },
  {
    title: 'Get Snippets Raw',
    subtitle: 'This feature was introduced in GitLab 8.15.',
    icon: gitlabLogo,
    id: 'getSnippetsRawSnippetsIdRaw',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/snippets/${id}/raw`,
    keys: []
  },
  {
    title: 'Get Snippets',
    subtitle: 'This feature was introduced in GitLab 8.15.',
    icon: gitlabLogo,
    id: 'getSnippetsSnippets',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/snippets`,
    keys: []
  },
  {
    title: 'Get Snippets Public',
    subtitle: 'This feature was introduced in GitLab 8.15.',
    icon: gitlabLogo,
    id: 'getSnippetsPublicSnippetsPublic',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/snippets/public`,
    keys: []
  },
  {
    title: 'Get Templates Dockerfiles',
    subtitle: 'This feature was introduced in GitLab 8.15.',
    icon: gitlabLogo,
    id: 'getTemplatesDockerfilesTemplatesDockerfiles',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/templates/dockerfiles`,
    keys: []
  },
  {
    title: 'Get Templates Dockerfiles Name',
    subtitle: 'This feature was introduced in GitLab 8.15.',
    icon: gitlabLogo,
    id: 'getTemplatesDockerfilesNameTemplatesDockerfilesName',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'The name of the template',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (name) => `/templates/dockerfiles/${name}`,
    keys: []
  },
  {
    title: 'Get Templates Gitignores',
    subtitle: 'This feature was introduced in GitLab 8.8.',
    icon: gitlabLogo,
    id: 'getTemplatesGitignoresTemplatesGitignores',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/templates/gitignores`,
    keys: []
  },
  {
    title: 'Get Templates Gitignores Name',
    subtitle: 'This feature was introduced in GitLab 8.8.',
    icon: gitlabLogo,
    id: 'getTemplatesGitignoresNameTemplatesGitignoresName',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'The name of the template',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (name) => `/templates/gitignores/${name}`,
    keys: []
  },
  {
    title: 'Get Templates Gitlab Ci Ymls',
    subtitle: 'This feature was introduced in GitLab 8.9.',
    icon: gitlabLogo,
    id: 'getTemplatesGitlabCiYmlsTemplatesGitlabCiYmls',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/templates/gitlab_ci_ymls`,
    keys: []
  },
  {
    title: 'Get Templates Gitlab Ci Ymls Name',
    subtitle: 'This feature was introduced in GitLab 8.9.',
    icon: gitlabLogo,
    id: 'getTemplatesGitlabCiYmlsNameTemplatesGitlabCiYmlsName',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'The name of the template',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (name) => `/templates/gitlab_ci_ymls/${name}`,
    keys: []
  },
  {
    title: 'Get Templates Licenses',
    subtitle: 'This feature was introduced in GitLab 8.7.',
    icon: gitlabLogo,
    id: 'getTemplatesLicensesTemplatesLicenses',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Popular',
        id: 'popular',
        help: 'If passed, returns only popular licenses',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/templates/licenses`,
    keys: []
  },
  {
    title: 'Get Templates Licenses Name',
    subtitle: 'This feature was introduced in GitLab 8.7.',
    icon: gitlabLogo,
    id: 'getTemplatesLicensesNameTemplatesLicensesName',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'The name of the template',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (name) => `/templates/licenses/${name}`,
    keys: []
  },
  {
    title: 'Get Authenticated User Emails',
    subtitle: 'Get the currently authenticated user\'s email addresses',
    icon: gitlabLogo,
    id: 'getUserEmailsUserEmails',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/user/emails`,
    keys: []
  },
  {
    title: 'Get Authenticated User Keys',
    subtitle: 'Get the currently authenticated user\'s SSH keys',
    icon: gitlabLogo,
    id: 'getUserKeysUserKeys',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/user/keys`,
    keys: []
  },
  {
    title: 'Get Authenticated User',
    subtitle: 'Get the currently authenticated user',
    icon: gitlabLogo,
    id: 'getUserUser',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/user`,
    keys: []
  },
  {
    title: 'Get Users Emails',
    subtitle: 'Get the emails addresses of a specified user. Available only for admins.',
    icon: gitlabLogo,
    id: 'getUsersEmailsUsersIdEmails',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a user',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/users/${id}/emails`,
    keys: []
  },
  {
    title: 'Get Users Keys',
    subtitle: 'Get the SSH keys of a specified user. Available only for admins.',
    icon: gitlabLogo,
    id: 'getUsersKeysUsersIdKeys',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a user',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/users/${id}/keys`,
    keys: []
  },
  {
    title: 'Get Users Events',
    subtitle: 'This feature was introduced in GitLab 8.13.',
    icon: gitlabLogo,
    id: 'getUsersEventsUsersIdEvents',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a user',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/users/${id}/events`,
    keys: []
  },
  {
    title: 'Get Users',
    subtitle: 'Get the list of users',
    icon: gitlabLogo,
    id: 'getUsersUsers',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Username',
        id: 'username',
        help: 'Get a single user with a specific username',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Filters only active users',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'External',
        id: 'external',
        help: 'Filters only external users',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Blocked',
        id: 'blocked',
        help: 'Filters only blocked users',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/users`,
    keys: []
  },
  {
    title: 'Get the current application settings',
    subtitle: 'Get the current application settings',
    icon: gitlabLogo,
    id: 'getTheCurrentApplicationSettingsVApplicationSettings',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/v3/application/settings`,
    keys: []
  },
  {
    title: 'get V3Deploy Keys',
    subtitle: null,
    icon: gitlabLogo,
    id: 'getVDeployKeysVDeployKeys',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/v3/deploy_keys`,
    keys: []
  },
  {
    title: 'Get Application Settings',
    subtitle: 'Get the current application settings',
    icon: gitlabLogo,
    id: 'getApplicationSettingsApplicationSettings',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/application/settings`,
    keys: []
  },
  {
    title: 'Get Deploy Keys',
    subtitle: 'Get deploy keys',
    icon: gitlabLogo,
    id: 'getDeployKeysDeployKeys',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/deploy_keys`,
    keys: []
  },
  {
    title: 'Get Issues For Authenticated User',
    subtitle: 'Get currently authenticated user\'s issues',
    icon: gitlabLogo,
    id: 'getIssuesIssues',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Return opened, closed, or all issues',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Labels',
        id: 'labels',
        help: 'Comma-separated list of label names',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Milestone',
        id: 'milestone',
        help: 'Return issues for a specific milestone',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'Order by name or path',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sort by asc (ascending) or desc (descending)',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/issues`,
    keys: []
  },
  {
    title: 'Get Keys',
    subtitle: 'Get single ssh key by id. Only available to admin users',
    icon: gitlabLogo,
    id: 'getKeysKeysId',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of a group',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/keys/${id}`,
    keys: []
  },
  {
    title: 'Get Namespaces',
    subtitle: 'Get a namespaces list',
    icon: gitlabLogo,
    id: 'getNamespacesNamespaces',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Search for a specific group',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Current page number',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'Number of items per page',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/namespaces`,
    keys: []
  },
  {
    title: 'Get Notification Settings',
    subtitle: 'This feature was introduced in GitLab 8.12',
    icon: gitlabLogo,
    id: 'getNotificationSettingsNotificationSettings',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/notification_settings`,
    keys: []
  },
  {
    title: 'Get Version',
    subtitle: 'This feature was introduced in GitLab 8.13.',
    icon: gitlabLogo,
    id: 'getVersionVersion',
    backButtonId: 'gitlab',
    hasConfig: true,
    children: [],
    queryFunction: () => `/version`,
    keys: []
  }
];

export const insert = {
  title: 'GitLab',
  subtitle: 'Track commits, merge requests and other development activity.',
  icon: gitlabLogo,
  id: 'gitlab',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
