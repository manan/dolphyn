/* eslint-disable */
import githubLogo from '@/assets/logos/github.svg';

const parameters = {
  perPage: {
    hidden: true,
    isRequired: false,
    title: 'Per Page',
    id: 'per_page',
    help: 'The number of results per page (max 100).',
    type: 'number',
    value: '30',
    isQueryParameter: true
  },
  cursor: {
    hidden: true,
    isRequired: false,
    title: 'Cursor',
    id: 'cursor',
    help: 'Used for pagination: the starting delivery from which the page of deliveries is fetched. Refer to the `link` header for the next and previous page cursors.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  deliveryId: {
    isRequired: true,
    title: 'Delivery Id',
    id: 'delivery_id',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  page: {
    hidden: true,
    isRequired: false,
    title: 'Page',
    id: 'page',
    help: 'Page number of the results to fetch.',
    type: 'number',
    value: '1',
    isQueryParameter: true
  },
  since: {
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'Only show notifications updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
    type: 'date',
    value: null,
    isQueryParameter: true
  },
  installationId: {
    isRequired: true,
    title: 'Installation Id',
    id: 'installation_id',
    help: 'The unique identifier of the installation.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  grantId: {
    isRequired: true,
    title: 'Grant Id',
    id: 'grant_id',
    help: 'The unique identifier of the grant.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  clientId: {
    isRequired: true,
    title: 'Client Id',
    id: 'client_id',
    help: 'The client ID of the GitHub app.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  appSlug: {
    isRequired: true,
    title: 'App Slug',
    id: 'app_slug',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  authorizationId: {
    isRequired: true,
    title: 'Authorization Id',
    id: 'authorization_id',
    help: 'The unique identifier of the authorization.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  enterpriseOrOrg: {
    isRequired: true,
    title: 'Enterprise Or Org',
    id: 'enterprise_or_org',
    help: 'The slug version of the enterprise name or the login of an organization.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  enterprise: {
    isRequired: true,
    title: 'Enterprise',
    id: 'enterprise',
    help: 'The slug version of the enterprise name. You can also substitute this value with the enterprise id.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  orgId: {
    isRequired: true,
    title: 'Org Id',
    id: 'org_id',
    help: 'The unique identifier of the organization.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  visibleToOrganization: {
    isRequired: false,
    title: 'Visible To Organization',
    id: 'visible_to_organization',
    help: 'Only return runner groups that are allowed to be used by this organization.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  runnerGroupId: {
    isRequired: true,
    title: 'Runner Group Id',
    id: 'runner_group_id',
    help: 'Unique identifier of the self-hosted runner group.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  runnerId: {
    isRequired: true,
    title: 'Runner Id',
    id: 'runner_id',
    help: 'Unique identifier of the self-hosted runner.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  runnerLabelName: {
    isRequired: true,
    title: 'Name',
    id: 'name',
    help: 'The name of a self-hosted runner\'s custom label.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  auditLogPhrase: {
    isRequired: false,
    title: 'Phrase',
    id: 'phrase',
    help: 'A search phrase. For more information, see [Searching the audit log](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/reviewing-the-audit-log-for-your-organization#searching-the-audit-log).',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  auditLogInclude: {
    isRequired: false,
    title: 'Include',
    id: 'include',
    help: 'The event types to include:\n\n- `web` - returns web (non-Git) events.\n- `git` - returns Git events.\n- `all` - returns both web and Git events.\n\nThe default is `web`.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'web',
        text: 'Web',
        value: 'web'
      },
      {
        id: 'git',
        text: 'Git',
        value: 'git'
      },
      {
        id: 'all',
        text: 'All',
        value: 'all'
      }
    ]
  },
  auditLogAfter: {
    isRequired: false,
    title: 'After',
    id: 'after',
    help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events after this cursor.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  auditLogBefore: {
    isRequired: false,
    title: 'Before',
    id: 'before',
    help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events before this cursor.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  auditLogOrder: {
    isRequired: false,
    title: 'Order',
    id: 'order',
    help: 'The order of audit log events. To list newest events first, specify `desc`. To list oldest events first, specify `asc`.\n\nThe default is `desc`.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'desc',
        text: 'Desc',
        value: 'desc'
      },
      {
        id: 'asc',
        text: 'Asc',
        value: 'asc'
      }
    ]
  },
  secretScanningAlertState: {
    isRequired: false,
    title: 'State',
    id: 'state',
    help: 'Set to `open` or `resolved` to only list secret scanning alerts in a specific state.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'open',
        text: 'Open',
        value: 'open'
      },
      {
        id: 'resolved',
        text: 'Resolved',
        value: 'resolved'
      }
    ]
  },
  secretScanningAlertSecretType: {
    isRequired: false,
    title: 'Secret Type',
    id: 'secret_type',
    help: 'A comma-separated list of secret types to return. By default all secret types are returned.\nSee \'[Secret scanning patterns](https://docs.github.com/code-security/secret-scanning/secret-scanning-patterns#supported-secrets-for-advanced-security)\'\nfor a complete list of secret types.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  secretScanningAlertResolution: {
    isRequired: false,
    title: 'Resolution',
    id: 'resolution',
    help: 'A comma-separated list of resolutions. Only secret scanning alerts with one of these resolutions are listed. Valid resolutions are `false_positive`, `wont_fix`, `revoked`, `pattern_edited`, `pattern_deleted` or `used_in_tests`.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  secretScanningAlertSort: {
    isRequired: false,
    title: 'Sort',
    id: 'sort',
    help: 'The property to sort the results by. `created` means when the alert was created. `updated` means when the alert was updated or resolved.',
    type: 'select',
    value: 'created',
    isQueryParameter: true,
    options: [
      {
        id: 'created',
        text: 'Created',
        value: 'created'
      },
      {
        id: 'updated',
        text: 'Updated',
        value: 'updated'
      }
    ]
  },
  direction: {
    isRequired: false,
    title: 'Direction',
    id: 'direction',
    help: 'The direction to sort the results by.',
    type: 'select',
    value: 'desc',
    isQueryParameter: true,
    options: [
      {
        id: 'asc',
        text: 'Asc',
        value: 'asc'
      },
      {
        id: 'desc',
        text: 'Desc',
        value: 'desc'
      }
    ]
  },
  paginationBefore: {
    isRequired: false,
    title: 'Before',
    id: 'before',
    help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events before this cursor.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  paginationAfter: {
    isRequired: false,
    title: 'After',
    id: 'after',
    help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events after this cursor.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  gistId: {
    isRequired: true,
    title: 'Gist Id',
    id: 'gist_id',
    help: 'The unique identifier of the gist.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  commentId: {
    isRequired: true,
    title: 'Comment Id',
    id: 'comment_id',
    help: 'The unique identifier of the comment.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  labels: {
    isRequired: false,
    title: 'Labels',
    id: 'labels',
    help: 'A list of comma separated label names. Example: `bug,ui,@high`',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  accountId: {
    isRequired: true,
    title: 'Account Id',
    id: 'account_id',
    help: 'account_id parameter',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  planId: {
    isRequired: true,
    title: 'Plan Id',
    id: 'plan_id',
    help: 'The unique identifier of the plan.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  sort: {
    isRequired: false,
    title: 'Sort',
    id: 'sort',
    help: 'The property to sort the results by. `created` means when the repository was starred. `updated` means when the repository was last pushed to.',
    type: 'select',
    value: 'created',
    isQueryParameter: true,
    options: [
      {
        id: 'created',
        text: 'Created',
        value: 'created'
      },
      {
        id: 'updated',
        text: 'Updated',
        value: 'updated'
      }
    ]
  },
  owner: {
    isRequired: true,
    title: 'Owner',
    id: 'owner',
    help: 'The account owner of the repository. The name is not case sensitive.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  repo: {
    isRequired: true,
    title: 'Repository',
    id: 'repo',
    help: 'The name of the repository. The name is not case sensitive.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  all: {
    isRequired: false,
    title: 'All',
    id: 'all',
    help: 'If `true`, show notifications marked as read.',
    type: 'boolean',
    value: false,
    isQueryParameter: true
  },
  participating: {
    isRequired: false,
    title: 'Participating',
    id: 'participating',
    help: 'If `true`, only shows notifications in which the user is directly participating or mentioned.',
    type: 'boolean',
    value: false,
    isQueryParameter: true
  },
  before: {
    isRequired: false,
    title: 'Before',
    id: 'before',
    help: 'Only show notifications updated before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
    type: 'date',
    value: null,
    isQueryParameter: true
  },
  threadId: {
    isRequired: true,
    title: 'Thread Id',
    id: 'thread_id',
    help: 'The unique identifier of the pull request thread.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  sinceOrg: {
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'An organization ID. Only return organizations with an ID greater than this ID.',
    type: 'number',
    value: null,
    isQueryParameter: true
  },
  org: {
    isRequired: true,
    title: 'Organization',
    id: 'org',
    help: 'The organization name. The name is not case sensitive.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  repositoryId: {
    isRequired: true,
    title: 'Repository Id',
    id: 'repository_id',
    help: 'The unique identifier of the repository.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  visibleToRepository: {
    isRequired: false,
    title: 'Visible To Repository',
    id: 'visible_to_repository',
    help: 'Only return runner groups that are allowed to be used by this repository.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  secretName: {
    isRequired: true,
    title: 'Secret Name',
    id: 'secret_name',
    help: 'The name of the secret.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  username: {
    isRequired: true,
    title: 'Username',
    id: 'username',
    help: 'The handle for the GitHub user account.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  toolName: {
    isRequired: false,
    title: 'Tool Name',
    id: 'tool_name',
    help: 'The name of a code scanning tool. Only results by this tool will be listed. You can specify the tool by using either `tool_name` or `tool_guid`, but not both.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  toolGuid: {
    isRequired: false,
    title: 'Tool Guid',
    id: 'tool_guid',
    help: 'The GUID of a code scanning tool. Only results by this tool will be listed. Note that some code scanning tools may not include a GUID in their analysis data. You can specify the tool by using either `tool_guid` or `tool_name`, but not both.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  groupId: {
    isRequired: true,
    title: 'Group Id',
    id: 'group_id',
    help: 'The unique identifier of the group.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  hookId: {
    isRequired: true,
    title: 'Hook Id',
    id: 'hook_id',
    help: 'The unique identifier of the hook.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  invitationId: {
    isRequired: true,
    title: 'Invitation Id',
    id: 'invitation_id',
    help: 'The unique identifier of the invitation.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  codespaceName: {
    isRequired: true,
    title: 'Codespace Name',
    id: 'codespace_name',
    help: 'The name of the codespace.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  migrationId: {
    isRequired: true,
    title: 'Migration Id',
    id: 'migration_id',
    help: 'The unique identifier of the migration.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  repoName: {
    isRequired: true,
    title: 'Repo Name',
    id: 'repo_name',
    help: 'repo_name parameter',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  packageVisibility: {
    isRequired: false,
    title: 'Visibility',
    id: 'visibility',
    help: 'The selected visibility of the packages. Only `container` package_types currently support `internal` visibility properly. For other ecosystems `internal` is synonymous with `private`. This parameter is optional and only filters an existing result set.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'public',
        text: 'Public',
        value: 'public'
      },
      {
        id: 'private',
        text: 'Private',
        value: 'private'
      },
      {
        id: 'internal',
        text: 'Internal',
        value: 'internal'
      }
    ]
  },
  packageType: {
    isRequired: true,
    title: 'Package Type',
    id: 'package_type',
    help: 'The type of supported package. Packages in GitHub\'s Gradle registry have the type `maven`. Docker images pushed to GitHub\'s Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub\'s Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.',
    type: 'select',
    value: null,
    isQueryParameter: false,
    options: [
      {
        id: 'npm',
        text: 'Npm',
        value: 'npm'
      },
      {
        id: 'maven',
        text: 'Maven',
        value: 'maven'
      },
      {
        id: 'rubygems',
        text: 'Rubygems',
        value: 'rubygems'
      },
      {
        id: 'docker',
        text: 'Docker',
        value: 'docker'
      },
      {
        id: 'nuget',
        text: 'Nuget',
        value: 'nuget'
      },
      {
        id: 'container',
        text: 'Container',
        value: 'container'
      }
    ]
  },
  packageName: {
    isRequired: true,
    title: 'Package Name',
    id: 'package_name',
    help: 'The name of the package.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  packageVersionId: {
    isRequired: true,
    title: 'Package Version Id',
    id: 'package_version_id',
    help: 'Unique identifier of the package version.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  secretScanningPaginationBeforeOrgRepo: {
    isRequired: false,
    title: 'Before',
    id: 'before',
    help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events before this cursor. To receive an initial cursor on your first request, include an empty \'before\' query string.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  secretScanningPaginationAfterOrgRepo: {
    isRequired: false,
    title: 'After',
    id: 'after',
    help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events after this cursor.  To receive an initial cursor on your first request, include an empty \'after\' query string.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  teamSlug: {
    isRequired: true,
    title: 'Team Slug',
    id: 'team_slug',
    help: 'The slug of the team name.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  discussionNumber: {
    isRequired: true,
    title: 'Discussion Number',
    id: 'discussion_number',
    help: 'The number that identifies the discussion.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  commentNumber: {
    isRequired: true,
    title: 'Comment Number',
    id: 'comment_number',
    help: 'The number that identifies the comment.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  reactionId: {
    isRequired: true,
    title: 'Reaction Id',
    id: 'reaction_id',
    help: 'The unique identifier of the reaction.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  projectId: {
    isRequired: true,
    title: 'Project Id',
    id: 'project_id',
    help: 'The unique identifier of the project.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  cardId: {
    isRequired: true,
    title: 'Card Id',
    id: 'card_id',
    help: 'The unique identifier of the card.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  columnId: {
    isRequired: true,
    title: 'Column Id',
    id: 'column_id',
    help: 'The unique identifier of the column.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  artifactId: {
    isRequired: true,
    title: 'Artifact Id',
    id: 'artifact_id',
    help: 'The unique identifier of the artifact.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  gitRef: {
    isRequired: false,
    title: 'Ref',
    id: 'ref',
    help: 'The Git reference for the results you want to list. The `ref` for a branch can be formatted either as `refs/heads/<branch name>` or simply `<branch name>`. To reference a pull request use `refs/pull/<number>/merge`.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  actionsCacheKey: {
    isRequired: false,
    title: 'Key',
    id: 'key',
    help: 'An explicit key or prefix for identifying the cache',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  actionsCacheListSort: {
    isRequired: false,
    title: 'Sort',
    id: 'sort',
    help: 'The property to sort the results by. `created_at` means when the cache was created. `last_accessed_at` means when the cache was last accessed. `size_in_bytes` is the size of the cache in bytes.',
    type: 'select',
    value: 'last_accessed_at',
    isQueryParameter: true,
    options: [
      {
        id: 'createdAt',
        text: 'Created At',
        value: 'created_at'
      },
      {
        id: 'lastAccessedAt',
        text: 'Last Accessed At',
        value: 'last_accessed_at'
      },
      {
        id: 'sizeInBytes',
        text: 'Size In Bytes',
        value: 'size_in_bytes'
      }
    ]
  },
  actionsCacheKeyRequired: {
    isRequired: true,
    title: 'Key',
    id: 'key',
    help: 'A key for identifying the cache.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  cacheId: {
    isRequired: true,
    title: 'Cache Id',
    id: 'cache_id',
    help: 'The unique identifier of the GitHub Actions cache.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  jobId: {
    isRequired: true,
    title: 'Job Id',
    id: 'job_id',
    help: 'The unique identifier of the job.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  actor: {
    isRequired: false,
    title: 'Actor',
    id: 'actor',
    help: 'Returns someone\'s workflow runs. Use the login for the user who created the `push` associated with the check suite or workflow run.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  workflowRunBranch: {
    isRequired: false,
    title: 'Branch',
    id: 'branch',
    help: 'Returns workflow runs associated with a branch. Use the name of the branch of the `push`.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  event: {
    isRequired: false,
    title: 'Event',
    id: 'event',
    help: 'Returns workflow run triggered by the event you specify. For example, `push`, `pull_request` or `issue`. For more information, see \'[Events that trigger workflows](https://docs.github.com/en/actions/automating-your-workflow-with-github-actions/events-that-trigger-workflows).\'',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  workflowRunStatus: {
    isRequired: false,
    title: 'Status',
    id: 'status',
    help: 'Returns workflow runs with the check run `status` or `conclusion` that you specify. For example, a conclusion can be `success` or a status can be `in_progress`. Only GitHub can set a status of `waiting` or `requested`. For a list of the possible `status` and `conclusion` options, see \'[Create a check run](https://docs.github.com/rest/reference/checks#create-a-check-run).\'',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'completed',
        text: 'Completed',
        value: 'completed'
      },
      {
        id: 'actionRequired',
        text: 'Action Required',
        value: 'action_required'
      },
      {
        id: 'cancelled',
        text: 'Cancelled',
        value: 'cancelled'
      },
      {
        id: 'failure',
        text: 'Failure',
        value: 'failure'
      },
      {
        id: 'neutral',
        text: 'Neutral',
        value: 'neutral'
      },
      {
        id: 'skipped',
        text: 'Skipped',
        value: 'skipped'
      },
      {
        id: 'stale',
        text: 'Stale',
        value: 'stale'
      },
      {
        id: 'success',
        text: 'Success',
        value: 'success'
      },
      {
        id: 'timedOut',
        text: 'Timed Out',
        value: 'timed_out'
      },
      {
        id: 'inProgress',
        text: 'In Progress',
        value: 'in_progress'
      },
      {
        id: 'queued',
        text: 'Queued',
        value: 'queued'
      },
      {
        id: 'requested',
        text: 'Requested',
        value: 'requested'
      },
      {
        id: 'waiting',
        text: 'Waiting',
        value: 'waiting'
      }
    ]
  },
  created: {
    isRequired: false,
    title: 'Created',
    id: 'created',
    help: 'Returns workflow runs created within the given date-time range. For more information on the syntax, see \'[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates).\'',
    type: 'date',
    value: null,
    isQueryParameter: true
  },
  excludePullRequests: {
    isRequired: false,
    title: 'Exclude Pull Requests',
    id: 'exclude_pull_requests',
    help: 'If `true` pull requests are omitted from the response (empty array).',
    type: 'boolean',
    value: false,
    isQueryParameter: true
  },
  workflowRunCheckSuiteId: {
    isRequired: false,
    title: 'Check Suite Id',
    id: 'check_suite_id',
    help: 'Returns workflow runs with the `check_suite_id` that you specify.',
    type: 'number',
    value: null,
    isQueryParameter: true
  },
  runId: {
    isRequired: true,
    title: 'Run Id',
    id: 'run_id',
    help: 'The unique identifier of the workflow run.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  attemptNumber: {
    isRequired: true,
    title: 'Attempt Number',
    id: 'attempt_number',
    help: 'The attempt number of the workflow run.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  workflowId: {
    isRequired: true,
    title: 'Workflow Id',
    id: 'workflow_id',
    help: 'The ID of the workflow. You can also pass the workflow file name as a string.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  autolinkId: {
    isRequired: true,
    title: 'Autolink Id',
    id: 'autolink_id',
    help: 'The unique identifier of the autolink.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  branch: {
    isRequired: true,
    title: 'Branch',
    id: 'branch',
    help: 'The name of the branch.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  checkRunId: {
    isRequired: true,
    title: 'Check Run Id',
    id: 'check_run_id',
    help: 'The unique identifier of the check run.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  checkSuiteId: {
    isRequired: true,
    title: 'Check Suite Id',
    id: 'check_suite_id',
    help: 'The unique identifier of the check suite.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  checkName: {
    isRequired: false,
    title: 'Check Name',
    id: 'check_name',
    help: 'Returns check runs with the specified `name`.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  status: {
    isRequired: false,
    title: 'Status',
    id: 'status',
    help: 'Returns check runs with the specified `status`.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'queued',
        text: 'Queued',
        value: 'queued'
      },
      {
        id: 'inProgress',
        text: 'In Progress',
        value: 'in_progress'
      },
      {
        id: 'completed',
        text: 'Completed',
        value: 'completed'
      }
    ]
  },
  alertNumber: {
    isRequired: true,
    title: 'Alert Number',
    id: 'alert_number',
    help: 'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  commitSha: {
    isRequired: true,
    title: 'Commit Sha',
    id: 'commit_sha',
    help: 'The SHA of the commit.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  manifestPath: {
    isRequired: false,
    title: 'Name',
    id: 'name',
    help: 'The full path, relative to the repository root, of the dependency manifest file.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  deploymentId: {
    isRequired: true,
    title: 'Deployment Id',
    id: 'deployment_id',
    help: 'deployment_id parameter',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  environmentName: {
    isRequired: true,
    title: 'Environment Name',
    id: 'environment_name',
    help: 'The name of the environment',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  sinceUser: {
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'A user ID. Only return users with an ID greater than this ID.',
    type: 'number',
    value: null,
    isQueryParameter: true
  },
  issueNumber: {
    isRequired: true,
    title: 'Issue Number',
    id: 'issue_number',
    help: 'The number that identifies the issue.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  keyId: {
    isRequired: true,
    title: 'Key Id',
    id: 'key_id',
    help: 'The unique identifier of the key.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  milestoneNumber: {
    isRequired: true,
    title: 'Milestone Number',
    id: 'milestone_number',
    help: 'The number that identifies the milestone.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  pullNumber: {
    isRequired: true,
    title: 'Pull Number',
    id: 'pull_number',
    help: 'The number that identifies the pull request.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  reviewId: {
    isRequired: true,
    title: 'Review Id',
    id: 'review_id',
    help: 'The unique identifier of the review.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  assetId: {
    isRequired: true,
    title: 'Asset Id',
    id: 'asset_id',
    help: 'The unique identifier of the asset.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  releaseId: {
    isRequired: true,
    title: 'Release Id',
    id: 'release_id',
    help: 'The unique identifier of the release.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  tagProtectionId: {
    isRequired: true,
    title: 'Tag Protection Id',
    id: 'tag_protection_id',
    help: 'The unique identifier of the tag protection.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  per: {
    isRequired: false,
    title: 'Per',
    id: 'per',
    help: 'The time frame to display results for.',
    type: 'select',
    value: 'day',
    isQueryParameter: true,
    options: [
      {
        id: '',
        text: '',
        value: ''
      },
      {
        id: 'day',
        text: 'Day',
        value: 'day'
      },
      {
        id: 'week',
        text: 'Week',
        value: 'week'
      }
    ]
  },
  sinceRepo: {
    isRequired: false,
    title: 'Since',
    id: 'since',
    help: 'A repository ID. Only return repositories with an ID greater than this ID.',
    type: 'number',
    value: null,
    isQueryParameter: true
  },
  startIndex: {
    isRequired: false,
    title: 'Start Index',
    id: 'startIndex',
    help: 'Used for pagination: the index of the first result to return.',
    type: 'number',
    value: null,
    isQueryParameter: true
  },
  count: {
    isRequired: false,
    title: 'Count',
    id: 'count',
    help: 'Used for pagination: the number of results to return.',
    type: 'number',
    value: null,
    isQueryParameter: true
  },
  scimGroupId: {
    isRequired: true,
    title: 'Scim Group Id',
    id: 'scim_group_id',
    help: 'Identifier generated by the GitHub SCIM endpoint.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  scimUserId: {
    isRequired: true,
    title: 'Scim User Id',
    id: 'scim_user_id',
    help: 'The unique identifier of the SCIM user.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  order: {
    isRequired: false,
    title: 'Order',
    id: 'order',
    help: 'Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`.',
    type: 'select',
    value: 'desc',
    isQueryParameter: true,
    options: [
      {
        id: 'desc',
        text: 'Desc',
        value: 'desc'
      },
      {
        id: 'asc',
        text: 'Asc',
        value: 'asc'
      }
    ]
  },
  teamId: {
    isRequired: true,
    title: 'Team Id',
    id: 'team_id',
    help: 'The unique identifier of the team.',
    type: 'number',
    value: null,
    isQueryParameter: false
  },
  repositoryIdInQuery: {
    isRequired: false,
    title: 'Repository Id',
    id: 'repository_id',
    help: 'ID of the Repository to filter on',
    type: 'number',
    value: null,
    isQueryParameter: true
  },
  exportId: {
    isRequired: true,
    title: 'Export Id',
    id: 'export_id',
    help: 'The ID of the export operation, or `latest`. Currently only `latest` is currently supported.',
    type: 'text',
    value: null,
    isQueryParameter: false
  },
  gpgKeyId: {
    isRequired: true,
    title: 'Gpg Key Id',
    id: 'gpg_key_id',
    help: 'The unique identifier of the GPG key.',
    type: 'number',
    value: null,
    isQueryParameter: false
  }
};

export const actions = [
  {
    title: 'GitHub API Root',
    subtitle: 'Get Hypermedia links to resources accessible in GitHub\'s REST API',
    icon: githubLogo,
    id: 'githubApiRoot',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/`,
    keys: []
  },
  {
    title: 'Get the authenticated app',
    subtitle: 'Returns the GitHub App associated with the authentication credentials used. To see how many app installations are associated with this GitHub App, see the `installations_count` in the response. For more details about your app\'s installations, see the \'[List installations for the authenticated app](https://docs.github.com/rest/reference/apps#list-installations-for-the-authenticated-app)\' endpoint.\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'getTheAuthenticatedAppApp',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/app`,
    keys: []
  },
  {
    title: 'Get a webhook configuration for an app',
    subtitle: 'Returns the webhook configuration for a GitHub App. For more information about configuring a webhook for your app, see \'[Creating a GitHub App](/developers/apps/creating-a-github-app).\'\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'getAWebhookConfigurationForAnAppAppHookConfig',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/app/hook/config`,
    keys: []
  },
  {
    title: 'List deliveries for an app webhook',
    subtitle: 'Returns a list of webhook deliveries for the webhook configured for a GitHub App.\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'listDeliveriesForAnAppWebhookAppHookDeliveries',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.cursor
    ],
    queryFunction: () => `/app/hook/deliveries`,
    keys: []
  },
  {
    title: 'Get a delivery for an app webhook',
    subtitle: 'Returns a delivery for the webhook configured for a GitHub App.\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'getADeliveryForAnAppWebhookAppHookDeliveriesDeliveryId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.deliveryId
    ],
    queryFunction: (deliveryId) => `/app/hook/deliveries/${deliveryId}`,
    keys: []
  },
  {
    title: 'List installations for the authenticated app',
    subtitle: 'You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.\n\nThe permissions the installation has are included under the `permissions` key.',
    icon: githubLogo,
    id: 'listInstallationsForTheAuthenticatedAppAppInstallations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page,
      parameters.since,
      {
        isRequired: false,
        title: 'Outdated',
        id: 'outdated',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/app/installations`,
    keys: []
  },
  {
    title: 'Get an installation for the authenticated app',
    subtitle: 'Enables an authenticated GitHub App to find an installation\'s information using the installation id.\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'getAnInstallationForTheAuthenticatedAppAppInstallationsInstallationId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.installationId
    ],
    queryFunction: (installationId) => `/app/installations/${installationId}`,
    keys: []
  },
  {
    title: 'Get an app',
    subtitle: '**Note**: The `:app_slug` is just the URL-friendly name of your GitHub App. You can find this on the settings page for your GitHub App (e.g., `https://github.com/settings/apps/:app_slug`).\n\nIf the GitHub App you specify is public, you can access this endpoint without authenticating. If the GitHub App you specify is private, you must authenticate with a [personal access token](https://docs.github.com/articles/creating-a-personal-access-token-for-the-command-line/) or an [installation access token](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-an-installation) to access this endpoint.',
    icon: githubLogo,
    id: 'getAnAppAppsAppSlug',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.appSlug
    ],
    queryFunction: (appSlug) => `/apps/${appSlug}`,
    keys: []
  },
  {
    title: 'Get all codes of conduct',
    subtitle: '',
    icon: githubLogo,
    id: 'getAllCodesOfConductCodesOfConduct',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/codes_of_conduct`,
    keys: []
  },
  {
    title: 'Get a code of conduct',
    subtitle: '',
    icon: githubLogo,
    id: 'getACodeOfConductCodesOfConductKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Key',
        id: 'key',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (key) => `/codes_of_conduct/${key}`,
    keys: []
  },
  {
    title: 'Get emojis',
    subtitle: 'Lists all the emojis available to use on GitHub.',
    icon: githubLogo,
    id: 'getEmojisEmojis',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/emojis`,
    keys: []
  },
  {
    title: 'Get GitHub Enterprise Server statistics',
    subtitle: 'Returns aggregate usage metrics for your GitHub Enterprise Server 3.5+ instance for a specified time period up to 365 days.\n\nTo use this endpoint, your GitHub Enterprise Server instance must be connected to GitHub Enterprise Cloud using GitHub Connect. You must enable Server Statistics, and for the API request provide your enterprise account name or organization name connected to the GitHub Enterprise Server. For more information, see \'[Enabling Server Statistics for your enterprise](/admin/configuration/configuring-github-connect/enabling-server-statistics-for-your-enterprise)\' in the GitHub Enterprise Server documentation.\n\nYou\'ll need to use a personal access token:\n  - If you connected your GitHub Enterprise Server to an enterprise account and enabled Server Statistics, you\'ll need a personal access token with the `read:enterprise` permission.\n  - If you connected your GitHub Enterprise Server to an organization account and enabled Server Statistics, you\'ll need a personal access token with the `read:org` permission.\n\nFor more information on creating a personal access token, see \'[Creating a personal access token](/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token).\'',
    icon: githubLogo,
    id: 'getGithubEnterpriseServerStatisticsEnterpriseInstallationEnterpriseOrOrgServerStatistics',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterpriseOrOrg,
      {
        isRequired: false,
        title: 'Date Start',
        id: 'date_start',
        help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events after this cursor.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Date End',
        id: 'date_end',
        help: 'A cursor, as given in the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header). If specified, the query only searches for events before this cursor.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (enterpriseOrOrg) => `/enterprise-installation/${enterpriseOrOrg}/server-statistics`,
    keys: []
  },
  {
    title: 'Get GitHub Actions cache usage for an enterprise',
    subtitle: 'Gets the total GitHub Actions cache usage for an enterprise.\nThe data fetched using this API is refreshed approximately every 5 minutes, so values returned from this endpoint may take at least 5 minutes to get updated.\nYou must authenticate using an access token with the `admin:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'getGithubActionsCacheUsageForAnEnterpriseEnterprisesEnterpriseActionsCacheUsage',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/cache/usage`,
    keys: []
  },
  {
    title: 'Get GitHub Actions permissions for an enterprise',
    subtitle: 'Gets the GitHub Actions permissions policy for organizations and allowed actions and reusable workflows in an enterprise.\n\nYou must authenticate using an access token with the `admin:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'getGithubActionsPermissionsForAnEnterpriseEnterprisesEnterpriseActionsPermissions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/permissions`,
    keys: []
  },
  {
    title: 'List selected organizations enabled for GitHub Actions in an enterprise',
    subtitle: 'Lists the organizations that are selected to have GitHub Actions enabled in an enterprise. To use this endpoint, the enterprise permission policy for `enabled_organizations` must be configured to `selected`. For more information, see \'[Set GitHub Actions permissions for an enterprise](#set-github-actions-permissions-for-an-enterprise).\'\n\nYou must authenticate using an access token with the `admin:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelectedOrganizationsEnabledForGithubActionsInAnEnterpriseEnterprisesEnterpriseActionsPermissionsOrganizations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/permissions/organizations`,
    keys: []
  },
  {
    title: 'Get allowed actions and reusable workflows for an enterprise',
    subtitle: 'Gets the selected actions and reusable workflows that are allowed in an enterprise. To use this endpoint, the enterprise permission policy for `allowed_actions` must be configured to `selected`. For more information, see \'[Set GitHub Actions permissions for an enterprise](#set-github-actions-permissions-for-an-enterprise).\'\n\nYou must authenticate using an access token with the `admin:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'getAllowedActionsAndReusableWorkflowsForAnEnterpriseEnterprisesEnterpriseActionsPermissionsSelectedActions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/permissions/selected-actions`,
    keys: []
  },
  {
    title: 'Get default workflow permissions for an enterprise',
    subtitle: 'Gets the default workflow permissions granted to the `GITHUB_TOKEN` when running workflows in an enterprise,\nas well as whether GitHub Actions can submit approving pull request reviews. For more information, see\n\'[Enforcing a policy for workflow permissions in your enterprise](https://docs.github.com/enterprise-cloud@latest/admin/policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-github-actions-in-your-enterprise#enforcing-a-policy-for-workflow-permissions-in-your-enterprise).\'\n\nYou must authenticate using an access token with the `admin:enterprise` scope to use this endpoint.\nGitHub Apps must have the `enterprise_administration:write` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getDefaultWorkflowPermissionsForAnEnterpriseEnterprisesEnterpriseActionsPermissionsWorkflow',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/permissions/workflow`,
    keys: []
  },
  {
    title: 'List self-hosted runner groups for an enterprise',
    subtitle: 'Lists all self-hosted runner groups for an enterprise.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelfHostedRunnerGroupsForAnEnterpriseEnterprisesEnterpriseActionsRunnerGroups',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.perPage,
      parameters.page,
      parameters.visibleToOrganization
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/runner-groups`,
    keys: []
  },
  {
    title: 'Get a self-hosted runner group for an enterprise',
    subtitle: 'Gets a specific self-hosted runner group for an enterprise.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'getASelfHostedRunnerGroupForAnEnterpriseEnterprisesEnterpriseActionsRunnerGroupsRunnerGroupId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.runnerGroupId
    ],
    queryFunction: (enterprise,runnerGroupId) => `/enterprises/${enterprise}/actions/runner-groups/${runnerGroupId}`,
    keys: []
  },
  {
    title: 'List organization access to a self-hosted runner group in an enterprise',
    subtitle: 'Lists the organizations with access to a self-hosted runner group.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listOrganizationAccessToASelfHostedRunnerGroupInAnEnterpriseEnterprisesEnterpriseActionsRunnerGroupsRunnerGroupIdOrganizations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.runnerGroupId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (enterprise,runnerGroupId) => `/enterprises/${enterprise}/actions/runner-groups/${runnerGroupId}/organizations`,
    keys: []
  },
  {
    title: 'List self-hosted runners in a group for an enterprise',
    subtitle: 'Lists the self-hosted runners that are in a specific enterprise group.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelfHostedRunnersInAGroupForAnEnterpriseEnterprisesEnterpriseActionsRunnerGroupsRunnerGroupIdRunners',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.runnerGroupId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (enterprise,runnerGroupId) => `/enterprises/${enterprise}/actions/runner-groups/${runnerGroupId}/runners`,
    keys: []
  },
  {
    title: 'List self-hosted runners for an enterprise',
    subtitle: 'Lists all self-hosted runners configured for an enterprise.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelfHostedRunnersForAnEnterpriseEnterprisesEnterpriseActionsRunners',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/runners`,
    keys: []
  },
  {
    title: 'List runner applications for an enterprise',
    subtitle: 'Lists binaries for the runner application that you can download and run.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listRunnerApplicationsForAnEnterpriseEnterprisesEnterpriseActionsRunnersDownloads',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/actions/runners/downloads`,
    keys: []
  },
  {
    title: 'Get a self-hosted runner for an enterprise',
    subtitle: 'Gets a specific self-hosted runner configured in an enterprise.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'getASelfHostedRunnerForAnEnterpriseEnterprisesEnterpriseActionsRunnersRunnerId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.runnerId
    ],
    queryFunction: (enterprise,runnerId) => `/enterprises/${enterprise}/actions/runners/${runnerId}`,
    keys: []
  },
  {
    title: 'List labels for a self-hosted runner for an enterprise',
    subtitle: 'Lists all labels for a self-hosted runner configured in an enterprise.\n\nYou must authenticate using an access token with the `manage_runners:enterprise` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listLabelsForASelfHostedRunnerForAnEnterpriseEnterprisesEnterpriseActionsRunnersRunnerIdLabels',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.runnerId
    ],
    queryFunction: (enterprise,runnerId) => `/enterprises/${enterprise}/actions/runners/${runnerId}/labels`,
    keys: []
  },
  {
    title: 'Get the audit log for an enterprise',
    subtitle: 'Gets the audit log for an enterprise. To use this endpoint, you must be an enterprise admin, and you must use an access token with the `admin:enterprise` scope.',
    icon: githubLogo,
    id: 'getTheAuditLogForAnEnterpriseEnterprisesEnterpriseAuditLog',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.auditLogPhrase,
      parameters.auditLogInclude,
      parameters.auditLogAfter,
      parameters.auditLogBefore,
      parameters.auditLogOrder,
      parameters.page,
      parameters.perPage
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/audit-log`,
    keys: []
  },
  {
    title: 'List secret scanning alerts for an enterprise',
    subtitle: 'Lists secret scanning alerts for eligible repositories in an enterprise, from newest to oldest.\nTo use this endpoint, you must be a member of the enterprise, and you must use an access token with the `repo` scope or `security_events` scope. Alerts are only returned for organizations in the enterprise for which you are an organization owner or a [security manager](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization).',
    icon: githubLogo,
    id: 'listSecretScanningAlertsForAnEnterpriseEnterprisesEnterpriseSecretScanningAlerts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.secretScanningAlertState,
      parameters.secretScanningAlertSecretType,
      parameters.secretScanningAlertResolution,
      parameters.secretScanningAlertSort,
      parameters.direction,
      parameters.perPage,
      parameters.paginationBefore,
      parameters.paginationAfter
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/secret-scanning/alerts`,
    keys: []
  },
  {
    title: 'Get GitHub Actions billing for an enterprise',
    subtitle: 'Gets the summary of the free and paid GitHub Actions minutes used.\n\nPaid minutes only apply to workflows in private repositories that use GitHub-hosted runners. Minutes used is listed for each GitHub-hosted runner operating system. Any job re-runs are also included in the usage. The usage does not include the multiplier for macOS and Windows runners and is not rounded up to the nearest whole minute. For more information, see \'[Managing billing for GitHub Actions](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-actions)\'.\n\nThe authenticated user must be an enterprise admin.',
    icon: githubLogo,
    id: 'getGithubActionsBillingForAnEnterpriseEnterprisesEnterpriseSettingsBillingActions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/settings/billing/actions`,
    keys: []
  },
  {
    title: 'Get GitHub Advanced Security active committers for an enterprise',
    subtitle: 'Gets the GitHub Advanced Security active committers for an enterprise per repository.\nEach distinct user login across all repositories is counted as a single Advanced Security seat, so the total_advanced_security_committers is not the sum of active_users for each repository.',
    icon: githubLogo,
    id: 'getGithubAdvancedSecurityActiveCommittersForAnEnterpriseEnterprisesEnterpriseSettingsBillingAdvancedSecurity',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/settings/billing/advanced-security`,
    keys: []
  },
  {
    title: 'Get GitHub Packages billing for an enterprise',
    subtitle: 'Gets the free and paid storage used for GitHub Packages in gigabytes.\n\nPaid minutes only apply to packages stored for private repositories. For more information, see \'[Managing billing for GitHub Packages](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-packages).\'\n\nThe authenticated user must be an enterprise admin.',
    icon: githubLogo,
    id: 'getGithubPackagesBillingForAnEnterpriseEnterprisesEnterpriseSettingsBillingPackages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/settings/billing/packages`,
    keys: []
  },
  {
    title: 'Get shared storage billing for an enterprise',
    subtitle: 'Gets the estimated paid and estimated total storage used for GitHub Actions and GitHub Packages.\n\nPaid minutes only apply to packages stored for private repositories. For more information, see \'[Managing billing for GitHub Packages](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-packages).\'\n\nThe authenticated user must be an enterprise admin.',
    icon: githubLogo,
    id: 'getSharedStorageBillingForAnEnterpriseEnterprisesEnterpriseSettingsBillingSharedStorage',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise
    ],
    queryFunction: (enterprise) => `/enterprises/${enterprise}/settings/billing/shared-storage`,
    keys: []
  },
  {
    title: 'List public events',
    subtitle: 'We delay the public events feed by five minutes, which means the most recent event returned by the public events API actually occurred at least five minutes ago.',
    icon: githubLogo,
    id: 'listPublicEventsEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/events`,
    keys: []
  },
  {
    title: 'Get feeds',
    subtitle: 'GitHub provides several timeline resources in [Atom](http://en.wikipedia.org/wiki/Atom_(standard)) format. The Feeds API lists all the feeds available to the authenticated user:\n\n*   **Timeline**: The GitHub global public timeline\n*   **User**: The public timeline for any user, using [URI template](https://docs.github.com/rest/overview/resources-in-the-rest-api#hypermedia)\n*   **Current user public**: The public timeline for the authenticated user\n*   **Current user**: The private timeline for the authenticated user\n*   **Current user actor**: The private timeline for activity created by the authenticated user\n*   **Current user organizations**: The private timeline for the organizations the authenticated user is a member of.\n*   **Security advisories**: A collection of public announcements that provide information about security-related vulnerabilities in software on GitHub.\n\n**Note**: Private feeds are only returned when [authenticating via Basic Auth](https://docs.github.com/rest/overview/other-authentication-methods#basic-authentication) since current feed URIs use the older, non revocable auth tokens.',
    icon: githubLogo,
    id: 'getFeedsFeeds',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/feeds`,
    keys: []
  },
  {
    title: 'List gists for the authenticated user',
    subtitle: 'Lists the authenticated user\'s gists or if called anonymously, this endpoint returns all public gists:',
    icon: githubLogo,
    id: 'listGistsForTheAuthenticatedUserGists',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/gists`,
    keys: []
  },
  {
    title: 'List public gists',
    subtitle: 'List public gists sorted by most recently updated to least recently updated.\n\nNote: With [pagination](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination), you can fetch up to 3000 gists. For example, you can fetch 100 pages with 30 gists per page or 30 pages with 100 gists per page.',
    icon: githubLogo,
    id: 'listPublicGistsGistsPublic',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/gists/public`,
    keys: []
  },
  {
    title: 'List starred gists',
    subtitle: 'List the authenticated user\'s starred gists:',
    icon: githubLogo,
    id: 'listStarredGistsGistsStarred',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/gists/starred`,
    keys: []
  },
  {
    title: 'Get a gist',
    subtitle: '',
    icon: githubLogo,
    id: 'getAGistGistsGistId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gistId
    ],
    queryFunction: (gistId) => `/gists/${gistId}`,
    keys: []
  },
  {
    title: 'List gist comments',
    subtitle: '',
    icon: githubLogo,
    id: 'listGistCommentsGistsGistIdComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gistId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (gistId) => `/gists/${gistId}/comments`,
    keys: []
  },
  {
    title: 'Get a gist comment',
    subtitle: '',
    icon: githubLogo,
    id: 'getAGistCommentGistsGistIdCommentsCommentId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gistId,
      parameters.commentId
    ],
    queryFunction: (gistId,commentId) => `/gists/${gistId}/comments/${commentId}`,
    keys: []
  },
  {
    title: 'List gist commits',
    subtitle: '',
    icon: githubLogo,
    id: 'listGistCommitsGistsGistIdCommits',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gistId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (gistId) => `/gists/${gistId}/commits`,
    keys: []
  },
  {
    title: 'List gist forks',
    subtitle: '',
    icon: githubLogo,
    id: 'listGistForksGistsGistIdForks',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gistId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (gistId) => `/gists/${gistId}/forks`,
    keys: []
  },
  {
    title: 'Check if a gist is starred',
    subtitle: '',
    icon: githubLogo,
    id: 'checkIfAGistIsStarredGistsGistIdStar',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gistId
    ],
    queryFunction: (gistId) => `/gists/${gistId}/star`,
    keys: []
  },
  {
    title: 'Get a gist revision',
    subtitle: '',
    icon: githubLogo,
    id: 'getAGistRevisionGistsGistIdSha',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gistId,
      {
        isRequired: true,
        title: 'Sha',
        id: 'sha',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (gistId,sha) => `/gists/${gistId}/${sha}`,
    keys: []
  },
  {
    title: 'Get all gitignore templates',
    subtitle: 'List all templates available to pass as an option when [creating a repository](https://docs.github.com/rest/reference/repos#create-a-repository-for-the-authenticated-user).',
    icon: githubLogo,
    id: 'getAllGitignoreTemplatesGitignoreTemplates',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/gitignore/templates`,
    keys: []
  },
  {
    title: 'Get a gitignore template',
    subtitle: 'The API also allows fetching the source of a single template.\nUse the raw [media type](https://docs.github.com/rest/overview/media-types/) to get the raw contents.',
    icon: githubLogo,
    id: 'getAGitignoreTemplateGitignoreTemplatesName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (name) => `/gitignore/templates/${name}`,
    keys: []
  },
  {
    title: 'List repositories accessible to the app installation',
    subtitle: 'List repositories that an app installation can access.\n\nYou must use an [installation access token](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-an-installation) to access this endpoint.',
    icon: githubLogo,
    id: 'listRepositoriesAccessibleToTheAppInstallationInstallationRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/installation/repositories`,
    keys: []
  },
  {
    title: 'List issues assigned to the authenticated user',
    subtitle: 'List issues assigned to the authenticated user across all visible repositories including owned repositories, member\nrepositories, and organization repositories. You can use the `filter` query parameter to fetch issues that are not\nnecessarily assigned to you.\n\n\n**Note**: GitHub\'s REST API v3 considers every pull request an issue, but not every issue is a pull request. For this\nreason, \'Issues\' endpoints may return both issues and pull requests in the response. You can identify pull requests by\nthe `pull_request` key. Be aware that the `id` of a pull request returned from \'Issues\' endpoints will be an _issue id_. To find out the pull\nrequest id, use the \'[List pull requests](https://docs.github.com/rest/reference/pulls#list-pull-requests)\' endpoint.',
    icon: githubLogo,
    id: 'listIssuesAssignedToTheAuthenticatedUserIssues',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you\'re subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation.',
        type: 'select',
        value: 'assigned',
        isQueryParameter: true,
        options: [
          {
            id: 'assigned',
            text: 'Assigned',
            value: 'assigned'
          },
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'mentioned',
            text: 'Mentioned',
            value: 'mentioned'
          },
          {
            id: 'subscribed',
            text: 'Subscribed',
            value: 'subscribed'
          },
          {
            id: 'repos',
            text: 'Repos',
            value: 'repos'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the issues to return. Can be either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.labels,
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'What to sort results by. Can be either `created`, `updated`, `comments`.',
        type: 'select',
        value: 'created',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'comments',
            text: 'Comments',
            value: 'comments'
          }
        ]
      },
      parameters.direction,
      parameters.since,
      {
        isRequired: false,
        title: 'Collab',
        id: 'collab',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Orgs',
        id: 'orgs',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Owned',
        id: 'owned',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Pulls',
        id: 'pulls',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/issues`,
    keys: []
  },
  {
    title: 'Get all commonly used licenses',
    subtitle: '',
    icon: githubLogo,
    id: 'getAllCommonlyUsedLicensesLicenses',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Featured',
        id: 'featured',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/licenses`,
    keys: []
  },
  {
    title: 'Get a license',
    subtitle: '',
    icon: githubLogo,
    id: 'getALicenseLicensesLicense',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'License',
        id: 'license',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (license) => `/licenses/${license}`,
    keys: []
  },
  {
    title: 'Get a subscription plan for an account',
    subtitle: 'Shows whether the user or organization account actively subscribes to a plan listed by the authenticated GitHub App. When someone submits a plan change that won\'t be processed until the end of their billing cycle, you will also see the upcoming pending change.\n\nGitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth Apps must use [basic authentication](https://docs.github.com/rest/overview/other-authentication-methods#basic-authentication) with their client ID and client secret to access this endpoint.',
    icon: githubLogo,
    id: 'getASubscriptionPlanForAnAccountMarketplaceListingAccountsAccountId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.accountId
    ],
    queryFunction: (accountId) => `/marketplace_listing/accounts/${accountId}`,
    keys: []
  },
  {
    title: 'List plans',
    subtitle: 'Lists all plans that are part of your GitHub Marketplace listing.\n\nGitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth Apps must use [basic authentication](https://docs.github.com/rest/overview/other-authentication-methods#basic-authentication) with their client ID and client secret to access this endpoint.',
    icon: githubLogo,
    id: 'listPlansMarketplaceListingPlans',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/marketplace_listing/plans`,
    keys: []
  },
  {
    title: 'List accounts for a plan',
    subtitle: 'Returns user and organization accounts associated with the specified plan, including free plans. For per-seat pricing, you see the list of accounts that have purchased the plan, including the number of seats purchased. When someone submits a plan change that won\'t be processed until the end of their billing cycle, you will also see the upcoming pending change.\n\nGitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth Apps must use [basic authentication](https://docs.github.com/rest/overview/other-authentication-methods#basic-authentication) with their client ID and client secret to access this endpoint.',
    icon: githubLogo,
    id: 'listAccountsForAPlanMarketplaceListingPlansPlanIdAccounts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.planId,
      parameters.sort,
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (planId) => `/marketplace_listing/plans/${planId}/accounts`,
    keys: []
  },
  {
    title: 'Get a subscription plan for an account (stubbed)',
    subtitle: 'Shows whether the user or organization account actively subscribes to a plan listed by the authenticated GitHub App. When someone submits a plan change that won\'t be processed until the end of their billing cycle, you will also see the upcoming pending change.\n\nGitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth Apps must use [basic authentication](https://docs.github.com/rest/overview/other-authentication-methods#basic-authentication) with their client ID and client secret to access this endpoint.',
    icon: githubLogo,
    id: 'getASubscriptionPlanForAnAccountStubbedMarketplaceListingStubbedAccountsAccountId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.accountId
    ],
    queryFunction: (accountId) => `/marketplace_listing/stubbed/accounts/${accountId}`,
    keys: []
  },
  {
    title: 'List plans (stubbed)',
    subtitle: 'Lists all plans that are part of your GitHub Marketplace listing.\n\nGitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth Apps must use [basic authentication](https://docs.github.com/rest/overview/other-authentication-methods#basic-authentication) with their client ID and client secret to access this endpoint.',
    icon: githubLogo,
    id: 'listPlansStubbedMarketplaceListingStubbedPlans',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/marketplace_listing/stubbed/plans`,
    keys: []
  },
  {
    title: 'List accounts for a plan (stubbed)',
    subtitle: 'Returns repository and organization accounts associated with the specified plan, including free plans. For per-seat pricing, you see the list of accounts that have purchased the plan, including the number of seats purchased. When someone submits a plan change that won\'t be processed until the end of their billing cycle, you will also see the upcoming pending change.\n\nGitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth Apps must use [basic authentication](https://docs.github.com/rest/overview/other-authentication-methods#basic-authentication) with their client ID and client secret to access this endpoint.',
    icon: githubLogo,
    id: 'listAccountsForAPlanStubbedMarketplaceListingStubbedPlansPlanIdAccounts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.planId,
      parameters.sort,
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (planId) => `/marketplace_listing/stubbed/plans/${planId}/accounts`,
    keys: []
  },
  {
    title: 'Get GitHub meta information',
    subtitle: 'Returns meta information about GitHub, including a list of GitHub\'s IP addresses. For more information, see \'[About GitHub\'s IP addresses](https://docs.github.com/articles/about-github-s-ip-addresses/).\'\n\n**Note:** The IP addresses shown in the documentation\'s response are only example values. You must always query the API directly to get the latest list of IP addresses.',
    icon: githubLogo,
    id: 'getGithubMetaInformationMeta',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/meta`,
    keys: []
  },
  {
    title: 'List public events for a network of repositories',
    subtitle: '',
    icon: githubLogo,
    id: 'listPublicEventsForANetworkOfRepositoriesNetworksOwnerRepoEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/networks/${owner}/${repo}/events`,
    keys: []
  },
  {
    title: 'List notifications for the authenticated user',
    subtitle: 'List all notifications for the current user, sorted by most recently updated.',
    icon: githubLogo,
    id: 'listNotificationsForTheAuthenticatedUserNotifications',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.all,
      parameters.participating,
      parameters.since,
      parameters.before,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/notifications`,
    keys: []
  },
  {
    title: 'Get a thread',
    subtitle: '',
    icon: githubLogo,
    id: 'getAThreadNotificationsThreadsThreadId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.threadId
    ],
    queryFunction: (threadId) => `/notifications/threads/${threadId}`,
    keys: []
  },
  {
    title: 'Get a thread subscription for the authenticated user',
    subtitle: 'This checks to see if the current user is subscribed to a thread. You can also [get a repository subscription](https://docs.github.com/rest/reference/activity#get-a-repository-subscription).\n\nNote that subscriptions are only generated if a user is participating in a conversation--for example, they\'ve replied to the thread, were **@mentioned**, or manually subscribe to a thread.',
    icon: githubLogo,
    id: 'getAThreadSubscriptionForTheAuthenticatedUserNotificationsThreadsThreadIdSubscription',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.threadId
    ],
    queryFunction: (threadId) => `/notifications/threads/${threadId}/subscription`,
    keys: []
  },
  {
    title: 'Get Octocat',
    subtitle: 'Get the octocat as ASCII art',
    icon: githubLogo,
    id: 'getOctocatOctocat',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'S',
        id: 's',
        help: 'The words to show in Octocat\'s speech bubble',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/octocat`,
    keys: []
  },
  {
    title: 'List organizations',
    subtitle: 'Lists all organizations, in the order that they were created on GitHub.\n\n**Note:** Pagination is powered exclusively by the `since` parameter. Use the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header) to get the URL for the next page of organizations.',
    icon: githubLogo,
    id: 'listOrganizationsOrganizations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.sinceOrg,
      parameters.perPage
    ],
    queryFunction: () => `/organizations`,
    keys: []
  },
  {
    title: 'List custom repository roles in an organization',
    subtitle: 'List the custom repository roles available in this organization. In order to see custom\nrepository roles in an organization, the authenticated user must be an organization owner.\n\nFor more information on custom repository roles, see \'[Managing custom repository roles for an organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-custom-repository-roles-for-an-organization)\'.',
    icon: githubLogo,
    id: 'listCustomRepositoryRolesInAnOrganizationOrganizationsOrganizationIdCustomRoles',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Organization Id',
        id: 'organization_id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (organizationId) => `/organizations/${organizationId}/custom_roles`,
    keys: []
  },
  {
    title: 'Get an organization',
    subtitle: 'To see many of the organization response values, you need to be an authenticated organization owner with the `admin:org` scope. When the value of `two_factor_requirement_enabled` is `true`, the organization requires all members, billing managers, and outside collaborators to enable [two-factor authentication](https://docs.github.com/articles/securing-your-account-with-two-factor-authentication-2fa/).\n\nGitHub Apps with the `Organization plan` permission can use this endpoint to retrieve information about an organization\'s GitHub plan. See \'[Authenticating with GitHub Apps](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/)\' for details. For an example response, see \'Response with GitHub plan information\' below.\'',
    icon: githubLogo,
    id: 'getAnOrganizationOrgsOrg',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}`,
    keys: []
  },
  {
    title: 'Get GitHub Actions cache usage for an organization',
    subtitle: 'Gets the total GitHub Actions cache usage for an organization.\nThe data fetched using this API is refreshed approximately every 5 minutes, so values returned from this endpoint may take at least 5 minutes to get updated.\nYou must authenticate using an access token with the `read:org` scope to use this endpoint. GitHub Apps must have the `organization_admistration:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getGithubActionsCacheUsageForAnOrganizationOrgsOrgActionsCacheUsage',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/actions/cache/usage`,
    keys: []
  },
  {
    title: 'List repositories with GitHub Actions cache usage for an organization',
    subtitle: 'Lists repositories and their GitHub Actions cache usage for an organization.\nThe data fetched using this API is refreshed approximately every 5 minutes, so values returned from this endpoint may take at least 5 minutes to get updated.\nYou must authenticate using an access token with the `read:org` scope to use this endpoint. GitHub Apps must have the `organization_admistration:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'listRepositoriesWithGithubActionsCacheUsageForAnOrganizationOrgsOrgActionsCacheUsageByRepository',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/actions/cache/usage-by-repository`,
    keys: []
  },
  {
    title: 'Get the customization template for an OIDC subject claim for an organization',
    subtitle: 'Gets the customization template for an OpenID Connect (OIDC) subject claim.\nYou must authenticate using an access token with the `read:org` scope to use this endpoint.\nGitHub Apps must have the `organization_administration:write` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getTheCustomizationTemplateForAnOidcSubjectClaimForAnOrganizationOrgsOrgActionsOidcCustomizationSub',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/actions/oidc/customization/sub`,
    keys: []
  },
  {
    title: 'Get GitHub Actions permissions for an organization',
    subtitle: 'Gets the GitHub Actions permissions policy for repositories and allowed actions and reusable workflows in an organization.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `administration` organization permission to use this API.',
    icon: githubLogo,
    id: 'getGithubActionsPermissionsForAnOrganizationOrgsOrgActionsPermissions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/actions/permissions`,
    keys: []
  },
  {
    title: 'List selected repositories enabled for GitHub Actions in an organization',
    subtitle: 'Lists the selected repositories that are enabled for GitHub Actions in an organization. To use this endpoint, the organization permission policy for `enabled_repositories` must be configured to `selected`. For more information, see \'[Set GitHub Actions permissions for an organization](#set-github-actions-permissions-for-an-organization).\'\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `administration` organization permission to use this API.',
    icon: githubLogo,
    id: 'listSelectedRepositoriesEnabledForGithubActionsInAnOrganizationOrgsOrgActionsPermissionsRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/actions/permissions/repositories`,
    keys: []
  },
  {
    title: 'Get allowed actions and reusable workflows for an organization',
    subtitle: 'Gets the selected actions and reusable workflows that are allowed in an organization. To use this endpoint, the organization permission policy for `allowed_actions` must be configured to `selected`. For more information, see \'[Set GitHub Actions permissions for an organization](#set-github-actions-permissions-for-an-organization).\'\'\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `administration` organization permission to use this API.',
    icon: githubLogo,
    id: 'getAllowedActionsAndReusableWorkflowsForAnOrganizationOrgsOrgActionsPermissionsSelectedActions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/actions/permissions/selected-actions`,
    keys: []
  },
  {
    title: 'Get default workflow permissions for an organization',
    subtitle: 'Gets the default workflow permissions granted to the `GITHUB_TOKEN` when running workflows in an organization,\nas well as whether GitHub Actions can submit approving pull request reviews. For more information, see\n\'[Setting the permissions of the GITHUB_TOKEN for your organization](https://docs.github.com/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization#setting-the-permissions-of-the-github_token-for-your-organization).\'\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `administration` organization permission to use this API.',
    icon: githubLogo,
    id: 'getDefaultWorkflowPermissionsForAnOrganizationOrgsOrgActionsPermissionsWorkflow',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/actions/permissions/workflow`,
    keys: []
  },
  {
    title: 'List self-hosted runner groups for an organization',
    subtitle: 'The self-hosted runner groups REST API is available with GitHub Enterprise Cloud. For more information, see \'[GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products).\'\n\nLists all self-hosted runner groups configured in an organization and inherited from an enterprise.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelfHostedRunnerGroupsForAnOrganizationOrgsOrgActionsRunnerGroups',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page,
      parameters.visibleToRepository
    ],
    queryFunction: (org) => `/orgs/${org}/actions/runner-groups`,
    keys: []
  },
  {
    title: 'Get a self-hosted runner group for an organization',
    subtitle: 'The self-hosted runner groups REST API is available with GitHub Enterprise Cloud. For more information, see \'[GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products).\'\n\nGets a specific self-hosted runner group for an organization.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'getASelfHostedRunnerGroupForAnOrganizationOrgsOrgActionsRunnerGroupsRunnerGroupId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.runnerGroupId
    ],
    queryFunction: (org,runnerGroupId) => `/orgs/${org}/actions/runner-groups/${runnerGroupId}`,
    keys: []
  },
  {
    title: 'List repository access to a self-hosted runner group in an organization',
    subtitle: 'The self-hosted runner groups REST API is available with GitHub Enterprise Cloud and GitHub Enterprise Server. For more information, see \'[GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products).\'\n\nLists the repositories with access to a self-hosted runner group configured in an organization.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listRepositoryAccessToASelfHostedRunnerGroupInAnOrganizationOrgsOrgActionsRunnerGroupsRunnerGroupIdRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.runnerGroupId,
      parameters.page,
      parameters.perPage
    ],
    queryFunction: (org,runnerGroupId) => `/orgs/${org}/actions/runner-groups/${runnerGroupId}/repositories`,
    keys: []
  },
  {
    title: 'List self-hosted runners in a group for an organization',
    subtitle: 'The self-hosted runner groups REST API is available with GitHub Enterprise Cloud. For more information, see \'[GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products).\'\n\nLists self-hosted runners that are in a specific organization group.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelfHostedRunnersInAGroupForAnOrganizationOrgsOrgActionsRunnerGroupsRunnerGroupIdRunners',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.runnerGroupId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,runnerGroupId) => `/orgs/${org}/actions/runner-groups/${runnerGroupId}/runners`,
    keys: []
  },
  {
    title: 'List self-hosted runners for an organization',
    subtitle: 'Lists all self-hosted runners configured in an organization.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelfHostedRunnersForAnOrganizationOrgsOrgActionsRunners',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/actions/runners`,
    keys: []
  },
  {
    title: 'List runner applications for an organization',
    subtitle: 'Lists binaries for the runner application that you can download and run.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listRunnerApplicationsForAnOrganizationOrgsOrgActionsRunnersDownloads',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/actions/runners/downloads`,
    keys: []
  },
  {
    title: 'Get a self-hosted runner for an organization',
    subtitle: 'Gets a specific self-hosted runner configured in an organization.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'getASelfHostedRunnerForAnOrganizationOrgsOrgActionsRunnersRunnerId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.runnerId
    ],
    queryFunction: (org,runnerId) => `/orgs/${org}/actions/runners/${runnerId}`,
    keys: []
  },
  {
    title: 'List labels for a self-hosted runner for an organization',
    subtitle: 'Lists all labels for a self-hosted runner configured in an organization.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listLabelsForASelfHostedRunnerForAnOrganizationOrgsOrgActionsRunnersRunnerIdLabels',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.runnerId
    ],
    queryFunction: (org,runnerId) => `/orgs/${org}/actions/runners/${runnerId}/labels`,
    keys: []
  },
  {
    title: 'List organization secrets',
    subtitle: 'Lists all secrets available in an organization without revealing their encrypted values. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'listOrganizationSecretsOrgsOrgActionsSecrets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/actions/secrets`,
    keys: []
  },
  {
    title: 'Get an organization public key',
    subtitle: 'Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnOrganizationPublicKeyOrgsOrgActionsSecretsPublicKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/actions/secrets/public-key`,
    keys: []
  },
  {
    title: 'Get an organization secret',
    subtitle: 'Gets a single organization secret without revealing its encrypted value. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnOrganizationSecretOrgsOrgActionsSecretsSecretName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.secretName
    ],
    queryFunction: (org,secretName) => `/orgs/${org}/actions/secrets/${secretName}`,
    keys: []
  },
  {
    title: 'List selected repositories for an organization secret',
    subtitle: 'Lists all repositories that have been selected when the `visibility` for repository access to a secret is set to `selected`. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'listSelectedRepositoriesForAnOrganizationSecretOrgsOrgActionsSecretsSecretNameRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.secretName,
      parameters.page,
      parameters.perPage
    ],
    queryFunction: (org,secretName) => `/orgs/${org}/actions/secrets/${secretName}/repositories`,
    keys: []
  },
  {
    title: 'Get the audit log for an organization',
    subtitle: 'Gets the audit log for an organization. For more information, see \'[Reviewing the audit log for your organization](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/reviewing-the-audit-log-for-your-organization).\'\n\nThis endpoint is available for organizations on GitHub Enterprise Cloud. To use this endpoint, you must be an organization owner, and you must use an access token with the `admin:org` scope. GitHub Apps must have the `organization_administration` read permission to use this endpoint.\n\nBy default, the response includes up to 30 events from the past three months. Use the `phrase` parameter to filter results and retrieve older events. For example, use the `phrase` parameter with the `created` qualifier to filter events based on when the events occurred. For more information, see \'[Reviewing the audit log for your organization](https://docs.github.com/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization#searching-the-audit-log).\'\n\nUse pagination to retrieve fewer or more than 30 events. For more information, see \'[Resources in the REST API](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination).\'',
    icon: githubLogo,
    id: 'getTheAuditLogForAnOrganizationOrgsOrgAuditLog',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.auditLogPhrase,
      parameters.auditLogInclude,
      parameters.auditLogAfter,
      parameters.auditLogBefore,
      parameters.auditLogOrder,
      parameters.perPage
    ],
    queryFunction: (org) => `/orgs/${org}/audit-log`,
    keys: []
  },
  {
    title: 'List users blocked by an organization',
    subtitle: 'List the users blocked by an organization.',
    icon: githubLogo,
    id: 'listUsersBlockedByAnOrganizationOrgsOrgBlocks',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/blocks`,
    keys: []
  },
  {
    title: 'Check if a user is blocked by an organization',
    subtitle: '',
    icon: githubLogo,
    id: 'checkIfAUserIsBlockedByAnOrganizationOrgsOrgBlocksUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.username
    ],
    queryFunction: (org,username) => `/orgs/${org}/blocks/${username}`,
    keys: []
  },
  {
    title: 'List code scanning alerts for an organization',
    subtitle: 'Lists all code scanning alerts for the default branch (usually `main`\nor `master`) for all eligible repositories in an organization.\nTo use this endpoint, you must be an administrator or security manager for the organization, and you must use an access token with the `repo` scope or `security_events` scope.\n\nGitHub Apps must have the `security_events` read permission to use this endpoint.',
    icon: githubLogo,
    id: 'listCodeScanningAlertsForAnOrganizationOrgsOrgCodeScanningAlerts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.toolName,
      parameters.toolGuid,
      parameters.paginationBefore,
      parameters.paginationAfter,
      parameters.page,
      parameters.perPage,
      parameters.direction,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Set to `open`, `closed`, `fixed`, or `dismissed` to list code scanning alerts in a specific state.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The property by which to sort the results.',
        type: 'select',
        value: 'created',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          }
        ]
      }
    ],
    queryFunction: (org) => `/orgs/${org}/code-scanning/alerts`,
    keys: []
  },
  {
    title: 'List codespaces for the organization',
    subtitle: 'Lists the codespaces associated to a specified organization.\n\nYou must authenticate using an access token with the `admin:org` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listCodespacesForTheOrganizationOrgsOrgCodespaces',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page,
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/codespaces`,
    keys: []
  },
  {
    title: 'List SAML SSO authorizations for an organization',
    subtitle: 'Listing and deleting credential authorizations is available to organizations with GitHub Enterprise Cloud. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products).\n\nAn authenticated organization owner with the `read:org` scope can list all credential authorizations for an organization that uses SAML single sign-on (SSO). The credentials are either personal access tokens or SSH keys that organization members have authorized for the organization. For more information, see [About authentication with SAML single sign-on](https://docs.github.com/en/articles/about-authentication-with-saml-single-sign-on).',
    icon: githubLogo,
    id: 'listSamlSsoAuthorizationsForAnOrganizationOrgsOrgCredentialAuthorizations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      {
        hidden: true,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Page token',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Login',
        id: 'login',
        help: 'Limits the list of credentials authorizations for an organization to a specific login',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (org) => `/orgs/${org}/credential-authorizations`,
    keys: []
  },
  {
    title: 'List organization secrets',
    subtitle: 'Lists all secrets available in an organization without revealing their encrypted values. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `dependabot_secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'listOrganizationSecretsOrgsOrgDependabotSecrets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/dependabot/secrets`,
    keys: []
  },
  {
    title: 'Get an organization public key',
    subtitle: 'Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `dependabot_secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnOrganizationPublicKeyOrgsOrgDependabotSecretsPublicKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/dependabot/secrets/public-key`,
    keys: []
  },
  {
    title: 'Get an organization secret',
    subtitle: 'Gets a single organization secret without revealing its encrypted value. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `dependabot_secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnOrganizationSecretOrgsOrgDependabotSecretsSecretName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.secretName
    ],
    queryFunction: (org,secretName) => `/orgs/${org}/dependabot/secrets/${secretName}`,
    keys: []
  },
  {
    title: 'List selected repositories for an organization secret',
    subtitle: 'Lists all repositories that have been selected when the `visibility` for repository access to a secret is set to `selected`. You must authenticate using an access token with the `admin:org` scope to use this endpoint. GitHub Apps must have the `dependabot_secrets` organization permission to use this endpoint.',
    icon: githubLogo,
    id: 'listSelectedRepositoriesForAnOrganizationSecretOrgsOrgDependabotSecretsSecretNameRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.secretName,
      parameters.page,
      parameters.perPage
    ],
    queryFunction: (org,secretName) => `/orgs/${org}/dependabot/secrets/${secretName}/repositories`,
    keys: []
  },
  {
    title: 'List public organization events',
    subtitle: '',
    icon: githubLogo,
    id: 'listPublicOrganizationEventsOrgsOrgEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/events`,
    keys: []
  },
  {
    title: 'Get an external group',
    subtitle: 'Displays information about the specific group\'s usage.  Provides a list of the group\'s external members as well as a list of teams that this group is connected to.\n\nYou can manage team membership with your identity provider using Enterprise Managed Users for GitHub Enterprise Cloud. For more information, see \'[GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products)\' in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'getAnExternalGroupOrgsOrgExternalGroupGroupId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.groupId
    ],
    queryFunction: (org,groupId) => `/orgs/${org}/external-group/${groupId}`,
    keys: []
  },
  {
    title: 'List external groups in an organization',
    subtitle: 'Lists external groups available in an organization. You can query the groups using the `display_name` parameter, only groups with a `group_name` containing the text provided in the `display_name` parameter will be returned.  You can also limit your page results using the `per_page` parameter. GitHub generates a url-encoded `page` token using a cursor value for where the next page begins. For more information on cursor pagination, see \'[Offset and Cursor Pagination explained](https://dev.to/jackmarchant/offset-and-cursor-pagination-explained-b89).\'\n\nYou can manage team membership with your identity provider using Enterprise Managed Users for GitHub Enterprise Cloud. For more information, see \'[GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products)\' in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'listExternalGroupsInAnOrganizationOrgsOrgExternalGroups',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      {
        hidden: true,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Page token',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Display Name',
        id: 'display_name',
        help: 'Limits the list to groups containing the text in the group name',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (org) => `/orgs/${org}/external-groups`,
    keys: []
  },
  {
    title: 'List failed organization invitations',
    subtitle: 'The return hash contains `failed_at` and `failed_reason` fields which represent the time at which the invitation failed and the reason for the failure.',
    icon: githubLogo,
    id: 'listFailedOrganizationInvitationsOrgsOrgFailedInvitations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/failed_invitations`,
    keys: []
  },
  {
    title: 'List organization webhooks',
    subtitle: '',
    icon: githubLogo,
    id: 'listOrganizationWebhooksOrgsOrgHooks',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/hooks`,
    keys: []
  },
  {
    title: 'Get an organization webhook',
    subtitle: 'Returns a webhook configured in an organization. To get only the webhook `config` properties, see \'[Get a webhook configuration for an organization](/rest/reference/orgs#get-a-webhook-configuration-for-an-organization).\'',
    icon: githubLogo,
    id: 'getAnOrganizationWebhookOrgsOrgHooksHookId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.hookId
    ],
    queryFunction: (org,hookId) => `/orgs/${org}/hooks/${hookId}`,
    keys: []
  },
  {
    title: 'Get a webhook configuration for an organization',
    subtitle: 'Returns the webhook configuration for an organization. To get more information about the webhook, including the `active` state and `events`, use \'[Get an organization webhook ](/rest/reference/orgs#get-an-organization-webhook).\'\n\nAccess tokens must have the `admin:org_hook` scope, and GitHub Apps must have the `organization_hooks:read` permission.',
    icon: githubLogo,
    id: 'getAWebhookConfigurationForAnOrganizationOrgsOrgHooksHookIdConfig',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.hookId
    ],
    queryFunction: (org,hookId) => `/orgs/${org}/hooks/${hookId}/config`,
    keys: []
  },
  {
    title: 'List deliveries for an organization webhook',
    subtitle: 'Returns a list of webhook deliveries for a webhook configured in an organization.',
    icon: githubLogo,
    id: 'listDeliveriesForAnOrganizationWebhookOrgsOrgHooksHookIdDeliveries',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.hookId,
      parameters.perPage,
      parameters.cursor
    ],
    queryFunction: (org,hookId) => `/orgs/${org}/hooks/${hookId}/deliveries`,
    keys: []
  },
  {
    title: 'Get a webhook delivery for an organization webhook',
    subtitle: 'Returns a delivery for a webhook configured in an organization.',
    icon: githubLogo,
    id: 'getAWebhookDeliveryForAnOrganizationWebhookOrgsOrgHooksHookIdDeliveriesDeliveryId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.hookId,
      parameters.deliveryId
    ],
    queryFunction: (org,hookId,deliveryId) => `/orgs/${org}/hooks/${hookId}/deliveries/${deliveryId}`,
    keys: []
  },
  {
    title: 'Get an organization installation for the authenticated app',
    subtitle: 'Enables an authenticated GitHub App to find the organization\'s installation information.\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'getAnOrganizationInstallationForTheAuthenticatedAppOrgsOrgInstallation',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/installation`,
    keys: []
  },
  {
    title: 'List app installations for an organization',
    subtitle: 'Lists all GitHub Apps in an organization. The installation count includes all GitHub Apps installed on repositories in the organization. You must be an organization owner with `admin:read` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listAppInstallationsForAnOrganizationOrgsOrgInstallations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/installations`,
    keys: []
  },
  {
    title: 'Get interaction restrictions for an organization',
    subtitle: 'Shows which type of GitHub user can interact with this organization and when the restriction expires. If there is no restrictions, you will see an empty response.',
    icon: githubLogo,
    id: 'getInteractionRestrictionsForAnOrganizationOrgsOrgInteractionLimits',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/interaction-limits`,
    keys: []
  },
  {
    title: 'List pending organization invitations',
    subtitle: 'The return hash contains a `role` field which refers to the Organization Invitation role and will be one of the following values: `direct_member`, `admin`, `billing_manager`, `hiring_manager`, or `reinstate`. If the invitee is not a GitHub member, the `login` field in the return hash will be `null`.',
    icon: githubLogo,
    id: 'listPendingOrganizationInvitationsOrgsOrgInvitations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/invitations`,
    keys: []
  },
  {
    title: 'List organization invitation teams',
    subtitle: 'List all teams associated with an invitation. In order to see invitations in an organization, the authenticated user must be an organization owner.',
    icon: githubLogo,
    id: 'listOrganizationInvitationTeamsOrgsOrgInvitationsInvitationIdTeams',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.invitationId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,invitationId) => `/orgs/${org}/invitations/${invitationId}/teams`,
    keys: []
  },
  {
    title: 'List organization issues assigned to the authenticated user',
    subtitle: 'List issues in an organization assigned to the authenticated user.\n\n**Note**: GitHub\'s REST API v3 considers every pull request an issue, but not every issue is a pull request. For this\nreason, \'Issues\' endpoints may return both issues and pull requests in the response. You can identify pull requests by\nthe `pull_request` key. Be aware that the `id` of a pull request returned from \'Issues\' endpoints will be an _issue id_. To find out the pull\nrequest id, use the \'[List pull requests](https://docs.github.com/rest/reference/pulls#list-pull-requests)\' endpoint.',
    icon: githubLogo,
    id: 'listOrganizationIssuesAssignedToTheAuthenticatedUserOrgsOrgIssues',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you\'re subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation.',
        type: 'select',
        value: 'assigned',
        isQueryParameter: true,
        options: [
          {
            id: 'assigned',
            text: 'Assigned',
            value: 'assigned'
          },
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'mentioned',
            text: 'Mentioned',
            value: 'mentioned'
          },
          {
            id: 'subscribed',
            text: 'Subscribed',
            value: 'subscribed'
          },
          {
            id: 'repos',
            text: 'Repos',
            value: 'repos'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the issues to return. Can be either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.labels,
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'What to sort results by. Can be either `created`, `updated`, `comments`.',
        type: 'select',
        value: 'created',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'comments',
            text: 'Comments',
            value: 'comments'
          }
        ]
      },
      parameters.direction,
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/issues`,
    keys: []
  },
  {
    title: 'List organization members',
    subtitle: 'List all users who are members of an organization. If the authenticated user is also a member of this organization then both concealed and public members will be returned.',
    icon: githubLogo,
    id: 'listOrganizationMembersOrgsOrgMembers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter members returned in the list. `2fa_disabled` means that only members without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned. This options is only available for organization owners.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'faDisabled',
            text: '2Fa Disabled',
            value: '2fa_disabled'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filter members returned by their role.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'admin',
            text: 'Admin',
            value: 'admin'
          },
          {
            id: 'member',
            text: 'Member',
            value: 'member'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/members`,
    keys: []
  },
  {
    title: 'Check organization membership for a user',
    subtitle: 'Check if a user is, publicly or privately, a member of the organization.',
    icon: githubLogo,
    id: 'checkOrganizationMembershipForAUserOrgsOrgMembersUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.username
    ],
    queryFunction: (org,username) => `/orgs/${org}/members/${username}`,
    keys: []
  },
  {
    title: 'Get organization membership for a user',
    subtitle: 'In order to get a user\'s membership with an organization, the authenticated user must be an organization member. The `state` parameter in the response can be used to identify the user\'s membership status.',
    icon: githubLogo,
    id: 'getOrganizationMembershipForAUserOrgsOrgMembershipsUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.username
    ],
    queryFunction: (org,username) => `/orgs/${org}/memberships/${username}`,
    keys: []
  },
  {
    title: 'List organization migrations',
    subtitle: 'Lists the most recent migrations.',
    icon: githubLogo,
    id: 'listOrganizationMigrationsOrgsOrgMigrations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page,
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        help: 'Exclude attributes from the API response to improve performance',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'repositories',
            text: 'Repositories',
            value: 'repositories'
          }
        ]
      }
    ],
    queryFunction: (org) => `/orgs/${org}/migrations`,
    keys: []
  },
  {
    title: 'Get an organization migration status',
    subtitle: 'Fetches the status of a migration.\n\nThe `state` of a migration can be one of the following values:\n\n*   `pending`, which means the migration hasn\'t started yet.\n*   `exporting`, which means the migration is in progress.\n*   `exported`, which means the migration finished successfully.\n*   `failed`, which means the migration failed.',
    icon: githubLogo,
    id: 'getAnOrganizationMigrationStatusOrgsOrgMigrationsMigrationId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.migrationId,
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        help: 'Exclude attributes from the API response to improve performance',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'repositories',
            text: 'Repositories',
            value: 'repositories'
          }
        ]
      }
    ],
    queryFunction: (org,migrationId) => `/orgs/${org}/migrations/${migrationId}`,
    keys: []
  },
  {
    title: 'Download an organization migration archive',
    subtitle: 'Fetches the URL to a migration archive.',
    icon: githubLogo,
    id: 'downloadAnOrganizationMigrationArchiveOrgsOrgMigrationsMigrationIdArchive',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.migrationId
    ],
    queryFunction: (org,migrationId) => `/orgs/${org}/migrations/${migrationId}/archive`,
    keys: []
  },
  {
    title: 'List repositories in an organization migration',
    subtitle: 'List all the repositories for this organization migration.',
    icon: githubLogo,
    id: 'listRepositoriesInAnOrganizationMigrationOrgsOrgMigrationsMigrationIdRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.migrationId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,migrationId) => `/orgs/${org}/migrations/${migrationId}/repositories`,
    keys: []
  },
  {
    title: 'List outside collaborators for an organization',
    subtitle: 'List all users who are outside collaborators of an organization.',
    icon: githubLogo,
    id: 'listOutsideCollaboratorsForAnOrganizationOrgsOrgOutsideCollaborators',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filter the list of outside collaborators. `2fa_disabled` means that only outside collaborators without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'faDisabled',
            text: '2Fa Disabled',
            value: '2fa_disabled'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/outside_collaborators`,
    keys: []
  },
  {
    title: 'List packages for an organization',
    subtitle: 'Lists all packages in an organization readable by the user.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'listPackagesForAnOrganizationOrgsOrgPackages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Package Type',
        id: 'package_type',
        help: 'The type of supported package. Packages in GitHub\'s Gradle registry have the type `maven`. Docker images pushed to GitHub\'s Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub\'s Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'npm',
            text: 'Npm',
            value: 'npm'
          },
          {
            id: 'maven',
            text: 'Maven',
            value: 'maven'
          },
          {
            id: 'rubygems',
            text: 'Rubygems',
            value: 'rubygems'
          },
          {
            id: 'docker',
            text: 'Docker',
            value: 'docker'
          },
          {
            id: 'nuget',
            text: 'Nuget',
            value: 'nuget'
          },
          {
            id: 'container',
            text: 'Container',
            value: 'container'
          }
        ]
      },
      parameters.org,
      parameters.packageVisibility
    ],
    queryFunction: (org) => `/orgs/${org}/packages`,
    keys: []
  },
  {
    title: 'Get a package for an organization',
    subtitle: 'Gets a specific package in an organization.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAPackageForAnOrganizationOrgsOrgPackagesPackageTypePackageName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.org
    ],
    queryFunction: (org,packageType,packageName) => `/orgs/${org}/packages/${packageType}/${packageName}`,
    keys: []
  },
  {
    title: 'Get all package versions for a package owned by an organization',
    subtitle: 'Returns all package versions for a package owned by an organization.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAllPackageVersionsForAPackageOwnedByAnOrganizationOrgsOrgPackagesPackageTypePackageNameVersions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.org,
      parameters.page,
      parameters.perPage,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'The state of the package, either active or deleted.',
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
            id: 'deleted',
            text: 'Deleted',
            value: 'deleted'
          }
        ]
      }
    ],
    queryFunction: (org,packageType,packageName) => `/orgs/${org}/packages/${packageType}/${packageName}/versions`,
    keys: []
  },
  {
    title: 'Get a package version for an organization',
    subtitle: 'Gets a specific package version in an organization.\n\nYou must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAPackageVersionForAnOrganizationOrgsOrgPackagesPackageTypePackageNameVersionsPackageVersionId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.org,
      parameters.packageVersionId
    ],
    queryFunction: (org,packageType,packageName,packageVersionId) => `/orgs/${org}/packages/${packageType}/${packageName}/versions/${packageVersionId}`,
    keys: []
  },
  {
    title: 'List organization projects',
    subtitle: 'Lists the projects in an organization. Returns a `404 Not Found` status if projects are disabled in the organization. If you do not have sufficient privileges to perform this action, a `401 Unauthorized` or `410 Gone` status is returned.',
    icon: githubLogo,
    id: 'listOrganizationProjectsOrgsOrgProjects',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the projects to return. Can be either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/projects`,
    keys: []
  },
  {
    title: 'List public organization members',
    subtitle: 'Members of an organization can choose to have their membership publicized or not.',
    icon: githubLogo,
    id: 'listPublicOrganizationMembersOrgsOrgPublicMembers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/public_members`,
    keys: []
  },
  {
    title: 'Check public organization membership for a user',
    subtitle: '',
    icon: githubLogo,
    id: 'checkPublicOrganizationMembershipForAUserOrgsOrgPublicMembersUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.username
    ],
    queryFunction: (org,username) => `/orgs/${org}/public_members/${username}`,
    keys: []
  },
  {
    title: 'List organization repositories',
    subtitle: 'Lists repositories for the specified organization.',
    icon: githubLogo,
    id: 'listOrganizationRepositoriesOrgsOrgRepos',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Specifies the types of repositories you want returned. If your organization is associated with an enterprise account using GitHub Enterprise Cloud or GitHub Enterprise Server 2.20+, `type` can also be `internal`. However, the `internal` value is not yet supported when a GitHub App calls this API with an installation access token.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'public',
            text: 'Public',
            value: 'public'
          },
          {
            id: 'private',
            text: 'Private',
            value: 'private'
          },
          {
            id: 'forks',
            text: 'Forks',
            value: 'forks'
          },
          {
            id: 'sources',
            text: 'Sources',
            value: 'sources'
          },
          {
            id: 'member',
            text: 'Member',
            value: 'member'
          },
          {
            id: 'internal',
            text: 'Internal',
            value: 'internal'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The property to sort the results by.',
        type: 'select',
        value: 'created',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'pushed',
            text: 'Pushed',
            value: 'pushed'
          },
          {
            id: 'fullName',
            text: 'Full Name',
            value: 'full_name'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'The order to sort by. Default: `asc` when using `full_name`, otherwise `desc`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/repos`,
    keys: []
  },
  {
    title: 'List secret scanning alerts for an organization',
    subtitle: 'Lists secret scanning alerts for eligible repositories in an organization, from newest to oldest.\nTo use this endpoint, you must be an administrator or security manager for the organization, and you must use an access token with the `repo` scope or `security_events` scope.\nFor public repositories, you may instead use the `public_repo` scope.\n\nGitHub Apps must have the `secret_scanning_alerts` read permission to use this endpoint.',
    icon: githubLogo,
    id: 'listSecretScanningAlertsForAnOrganizationOrgsOrgSecretScanningAlerts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.secretScanningAlertState,
      parameters.secretScanningAlertSecretType,
      parameters.secretScanningAlertResolution,
      parameters.secretScanningAlertSort,
      parameters.direction,
      parameters.page,
      parameters.perPage,
      parameters.secretScanningPaginationBeforeOrgRepo,
      parameters.secretScanningPaginationAfterOrgRepo
    ],
    queryFunction: (org) => `/orgs/${org}/secret-scanning/alerts`,
    keys: []
  },
  {
    title: 'Get GitHub Actions billing for an organization',
    subtitle: 'Gets the summary of the free and paid GitHub Actions minutes used.\n\nPaid minutes only apply to workflows in private repositories that use GitHub-hosted runners. Minutes used is listed for each GitHub-hosted runner operating system. Any job re-runs are also included in the usage. The usage returned includes any minute multipliers for macOS and Windows runners, and is rounded up to the nearest whole minute. For more information, see \'[Managing billing for GitHub Actions](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-actions)\'.\n\nAccess tokens must have the `repo` or `admin:org` scope.',
    icon: githubLogo,
    id: 'getGithubActionsBillingForAnOrganizationOrgsOrgSettingsBillingActions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/settings/billing/actions`,
    keys: []
  },
  {
    title: 'Get GitHub Advanced Security active committers for an organization',
    subtitle: 'Gets the GitHub Advanced Security active committers for an organization per repository.\nEach distinct user login across all repositories is counted as a single Advanced Security seat, so the total_advanced_security_committers is not the sum of advanced_security_committers for each repository.\nIf this organization defers to an enterprise for billing, the total_advanced_security_committers returned from the organization API may include some users that are in more than one organization, so they will only consume a single Advanced Security seat at the enterprise level.',
    icon: githubLogo,
    id: 'getGithubAdvancedSecurityActiveCommittersForAnOrganizationOrgsOrgSettingsBillingAdvancedSecurity',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/settings/billing/advanced-security`,
    keys: []
  },
  {
    title: 'Get GitHub Packages billing for an organization',
    subtitle: 'Gets the free and paid storage used for GitHub Packages in gigabytes.\n\nPaid minutes only apply to packages stored for private repositories. For more information, see \'[Managing billing for GitHub Packages](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-packages).\'\n\nAccess tokens must have the `repo` or `admin:org` scope.',
    icon: githubLogo,
    id: 'getGithubPackagesBillingForAnOrganizationOrgsOrgSettingsBillingPackages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/settings/billing/packages`,
    keys: []
  },
  {
    title: 'Get shared storage billing for an organization',
    subtitle: 'Gets the estimated paid and estimated total storage used for GitHub Actions and GitHub Packages.\n\nPaid minutes only apply to packages stored for private repositories. For more information, see \'[Managing billing for GitHub Packages](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-packages).\'\n\nAccess tokens must have the `repo` or `admin:org` scope.',
    icon: githubLogo,
    id: 'getSharedStorageBillingForAnOrganizationOrgsOrgSettingsBillingSharedStorage',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/orgs/${org}/settings/billing/shared-storage`,
    keys: []
  },
  {
    title: 'List IdP groups for an organization',
    subtitle: 'Team synchronization is available for organizations using GitHub Enterprise Cloud. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nList IdP groups available in an organization. You can limit your page results using the `per_page` parameter. GitHub generates a url-encoded `page` token using a cursor value for where the next page begins. For more information on cursor pagination, see \'[Offset and Cursor Pagination explained](https://dev.to/jackmarchant/offset-and-cursor-pagination-explained-b89).\'',
    icon: githubLogo,
    id: 'listIdpGroupsForAnOrganizationOrgsOrgTeamSyncGroups',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      {
        hidden: true,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'Page token',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (org) => `/orgs/${org}/team-sync/groups`,
    keys: []
  },
  {
    title: 'List teams',
    subtitle: 'Lists all teams in an organization that are visible to the authenticated user.',
    icon: githubLogo,
    id: 'listTeamsOrgsOrgTeams',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org) => `/orgs/${org}/teams`,
    keys: []
  },
  {
    title: 'Get a team by name',
    subtitle: 'Gets a team using the team\'s `slug`. GitHub generates the `slug` from the team `name`.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}`.',
    icon: githubLogo,
    id: 'getATeamByNameOrgsOrgTeamsTeamSlug',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}`,
    keys: []
  },
  {
    title: 'List discussions',
    subtitle: 'List all discussions on a team\'s page. OAuth access tokens require the `read:discussion` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/discussions`.',
    icon: githubLogo,
    id: 'listDiscussionsOrgsOrgTeamsTeamSlugDiscussions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.direction,
      parameters.perPage,
      parameters.page,
      {
        isRequired: false,
        title: 'Pinned',
        id: 'pinned',
        help: 'Pinned discussions only filter',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/discussions`,
    keys: []
  },
  {
    title: 'Get a discussion',
    subtitle: 'Get a specific discussion on a team\'s page. OAuth access tokens require the `read:discussion` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/discussions/{discussion_number}`.',
    icon: githubLogo,
    id: 'getADiscussionOrgsOrgTeamsTeamSlugDiscussionsDiscussionNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.discussionNumber
    ],
    queryFunction: (org,teamSlug,discussionNumber) => `/orgs/${org}/teams/${teamSlug}/discussions/${discussionNumber}`,
    keys: []
  },
  {
    title: 'List discussion comments',
    subtitle: 'List all comments on a team discussion. OAuth access tokens require the `read:discussion` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/discussions/{discussion_number}/comments`.',
    icon: githubLogo,
    id: 'listDiscussionCommentsOrgsOrgTeamsTeamSlugDiscussionsDiscussionNumberComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.discussionNumber,
      parameters.direction,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug,discussionNumber) => `/orgs/${org}/teams/${teamSlug}/discussions/${discussionNumber}/comments`,
    keys: []
  },
  {
    title: 'Get a discussion comment',
    subtitle: 'Get a specific comment on a team discussion. OAuth access tokens require the `read:discussion` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/discussions/{discussion_number}/comments/{comment_number}`.',
    icon: githubLogo,
    id: 'getADiscussionCommentOrgsOrgTeamsTeamSlugDiscussionsDiscussionNumberCommentsCommentNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.discussionNumber,
      parameters.commentNumber
    ],
    queryFunction: (org,teamSlug,discussionNumber,commentNumber) => `/orgs/${org}/teams/${teamSlug}/discussions/${discussionNumber}/comments/${commentNumber}`,
    keys: []
  },
  {
    title: 'List reactions for a team discussion comment',
    subtitle: 'List the reactions to a [team discussion comment](https://docs.github.com/rest/reference/teams#discussion-comments/). OAuth access tokens require the `read:discussion` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/:org_id/team/:team_id/discussions/:discussion_number/comments/:comment_number/reactions`.',
    icon: githubLogo,
    id: 'listReactionsForATeamDiscussionCommentOrgsOrgTeamsTeamSlugDiscussionsDiscussionNumberCommentsCommentNumberReactions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.discussionNumber,
      parameters.commentNumber,
      {
        isRequired: false,
        title: 'Content',
        id: 'content',
        help: 'Returns a single [reaction type](https://docs.github.com/rest/reference/reactions#reaction-types). Omit this parameter to list all reactions to a team discussion comment.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '+1',
            text: '+1',
            value: '+1'
          },
          {
            id: '',
            text: '-1',
            value: '-1'
          },
          {
            id: 'laugh',
            text: 'Laugh',
            value: 'laugh'
          },
          {
            id: 'confused',
            text: 'Confused',
            value: 'confused'
          },
          {
            id: 'heart',
            text: 'Heart',
            value: 'heart'
          },
          {
            id: 'hooray',
            text: 'Hooray',
            value: 'hooray'
          },
          {
            id: 'rocket',
            text: 'Rocket',
            value: 'rocket'
          },
          {
            id: 'eyes',
            text: 'Eyes',
            value: 'eyes'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug,discussionNumber,commentNumber) => `/orgs/${org}/teams/${teamSlug}/discussions/${discussionNumber}/comments/${commentNumber}/reactions`,
    keys: []
  },
  {
    title: 'List reactions for a team discussion',
    subtitle: 'List the reactions to a [team discussion](https://docs.github.com/rest/reference/teams#discussions). OAuth access tokens require the `read:discussion` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/:org_id/team/:team_id/discussions/:discussion_number/reactions`.',
    icon: githubLogo,
    id: 'listReactionsForATeamDiscussionOrgsOrgTeamsTeamSlugDiscussionsDiscussionNumberReactions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.discussionNumber,
      {
        isRequired: false,
        title: 'Content',
        id: 'content',
        help: 'Returns a single [reaction type](https://docs.github.com/rest/reference/reactions#reaction-types). Omit this parameter to list all reactions to a team discussion.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '+1',
            text: '+1',
            value: '+1'
          },
          {
            id: '',
            text: '-1',
            value: '-1'
          },
          {
            id: 'laugh',
            text: 'Laugh',
            value: 'laugh'
          },
          {
            id: 'confused',
            text: 'Confused',
            value: 'confused'
          },
          {
            id: 'heart',
            text: 'Heart',
            value: 'heart'
          },
          {
            id: 'hooray',
            text: 'Hooray',
            value: 'hooray'
          },
          {
            id: 'rocket',
            text: 'Rocket',
            value: 'rocket'
          },
          {
            id: 'eyes',
            text: 'Eyes',
            value: 'eyes'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug,discussionNumber) => `/orgs/${org}/teams/${teamSlug}/discussions/${discussionNumber}/reactions`,
    keys: []
  },
  {
    title: 'List a connection between an external group and a team',
    subtitle: 'Lists a connection between a team and an external group.\n\nYou can manage team membership with your identity provider using Enterprise Managed Users for GitHub Enterprise Cloud. For more information, see \'[GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products)\' in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'listAConnectionBetweenAnExternalGroupAndATeamOrgsOrgTeamsTeamSlugExternalGroups',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/external-groups`,
    keys: []
  },
  {
    title: 'List pending team invitations',
    subtitle: 'The return hash contains a `role` field which refers to the Organization Invitation role and will be one of the following values: `direct_member`, `admin`, `billing_manager`, `hiring_manager`, or `reinstate`. If the invitee is not a GitHub member, the `login` field in the return hash will be `null`.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/invitations`.',
    icon: githubLogo,
    id: 'listPendingTeamInvitationsOrgsOrgTeamsTeamSlugInvitations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/invitations`,
    keys: []
  },
  {
    title: 'List team members',
    subtitle: 'Team members will include the members of child teams.\n\nTo list members in a team, the team must be visible to the authenticated user.',
    icon: githubLogo,
    id: 'listTeamMembersOrgsOrgTeamsTeamSlugMembers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      {
        isRequired: false,
        title: 'Role',
        id: 'role',
        help: 'Filters members returned by their role in the team.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'member',
            text: 'Member',
            value: 'member'
          },
          {
            id: 'maintainer',
            text: 'Maintainer',
            value: 'maintainer'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/members`,
    keys: []
  },
  {
    title: 'Get team membership for a user',
    subtitle: 'Team members will include the members of child teams.\n\nTo get a user\'s membership with a team, the team must be visible to the authenticated user.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/memberships/{username}`.\n\n**Note:**\nThe response contains the `state` of the membership and the member\'s `role`.\n\nThe `role` for organization owners is set to `maintainer`. For more information about `maintainer` roles, see see [Create a team](https://docs.github.com/rest/reference/teams#create-a-team).',
    icon: githubLogo,
    id: 'getTeamMembershipForAUserOrgsOrgTeamsTeamSlugMembershipsUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.username
    ],
    queryFunction: (org,teamSlug,username) => `/orgs/${org}/teams/${teamSlug}/memberships/${username}`,
    keys: []
  },
  {
    title: 'List team projects',
    subtitle: 'Lists the organization projects for a team.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/projects`.',
    icon: githubLogo,
    id: 'listTeamProjectsOrgsOrgTeamsTeamSlugProjects',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/projects`,
    keys: []
  },
  {
    title: 'Check team permissions for a project',
    subtitle: 'Checks whether a team has `read`, `write`, or `admin` permissions for an organization project. The response includes projects inherited from a parent team.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/projects/{project_id}`.',
    icon: githubLogo,
    id: 'checkTeamPermissionsForAProjectOrgsOrgTeamsTeamSlugProjectsProjectId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.projectId
    ],
    queryFunction: (org,teamSlug,projectId) => `/orgs/${org}/teams/${teamSlug}/projects/${projectId}`,
    keys: []
  },
  {
    title: 'List team repositories',
    subtitle: 'Lists a team\'s repositories visible to the authenticated user.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/repos`.',
    icon: githubLogo,
    id: 'listTeamRepositoriesOrgsOrgTeamsTeamSlugRepos',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/repos`,
    keys: []
  },
  {
    title: 'Check team permissions for a repository',
    subtitle: 'Checks whether a team has `admin`, `push`, `maintain`, `triage`, or `pull` permission for a repository. Repositories inherited through a parent team will also be checked.\n\nYou can also get information about the specified repository, including what permissions the team grants on it, by passing the following custom [media type](https://docs.github.com/rest/overview/media-types/) via the `application/vnd.github.v3.repository+json` accept header.\n\nIf a team doesn\'t have permission for the repository, you will receive a `404 Not Found` response status.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/repos/{owner}/{repo}`.',
    icon: githubLogo,
    id: 'checkTeamPermissionsForARepositoryOrgsOrgTeamsTeamSlugReposOwnerRepo',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (org,teamSlug,owner,repo) => `/orgs/${org}/teams/${teamSlug}/repos/${owner}/${repo}`,
    keys: []
  },
  {
    title: 'List IdP groups for a team',
    subtitle: 'Team synchronization is available for organizations using GitHub Enterprise Cloud. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nList IdP groups connected to a team on GitHub.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/team-sync/group-mappings`.',
    icon: githubLogo,
    id: 'listIdpGroupsForATeamOrgsOrgTeamsTeamSlugTeamSyncGroupMappings',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/team-sync/group-mappings`,
    keys: []
  },
  {
    title: 'List child teams',
    subtitle: 'Lists the child teams of the team specified by `{team_slug}`.\n\n**Note:** You can also specify a team by `org_id` and `team_id` using the route `GET /organizations/{org_id}/team/{team_id}/teams`.',
    icon: githubLogo,
    id: 'listChildTeamsOrgsOrgTeamsTeamSlugTeams',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.teamSlug,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (org,teamSlug) => `/orgs/${org}/teams/${teamSlug}/teams`,
    keys: []
  },
  {
    title: 'Get a project card',
    subtitle: '',
    icon: githubLogo,
    id: 'getAProjectCardProjectsColumnsCardsCardId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.cardId
    ],
    queryFunction: (cardId) => `/projects/columns/cards/${cardId}`,
    keys: []
  },
  {
    title: 'Get a project column',
    subtitle: '',
    icon: githubLogo,
    id: 'getAProjectColumnProjectsColumnsColumnId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.columnId
    ],
    queryFunction: (columnId) => `/projects/columns/${columnId}`,
    keys: []
  },
  {
    title: 'List project cards',
    subtitle: '',
    icon: githubLogo,
    id: 'listProjectCardsProjectsColumnsColumnIdCards',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.columnId,
      {
        isRequired: false,
        title: 'Archived State',
        id: 'archived_state',
        help: 'Filters the project cards that are returned by the card\'s state.',
        type: 'select',
        value: 'not_archived',
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'archived',
            text: 'Archived',
            value: 'archived'
          },
          {
            id: 'notArchived',
            text: 'Not Archived',
            value: 'not_archived'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (columnId) => `/projects/columns/${columnId}/cards`,
    keys: []
  },
  {
    title: 'Get a project',
    subtitle: 'Gets a project by its `id`. Returns a `404 Not Found` status if projects are disabled. If you do not have sufficient privileges to perform this action, a `401 Unauthorized` or `410 Gone` status is returned.',
    icon: githubLogo,
    id: 'getAProjectProjectsProjectId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.projectId
    ],
    queryFunction: (projectId) => `/projects/${projectId}`,
    keys: []
  },
  {
    title: 'List project collaborators',
    subtitle: 'Lists the collaborators for an organization project. For a project, the list of collaborators includes outside collaborators, organization members that are direct collaborators, organization members with access through team memberships, organization members with access through default organization permissions, and organization owners. You must be an organization owner or a project `admin` to list collaborators.',
    icon: githubLogo,
    id: 'listProjectCollaboratorsProjectsProjectIdCollaborators',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.projectId,
      {
        isRequired: false,
        title: 'Affiliation',
        id: 'affiliation',
        help: 'Filters the collaborators by their affiliation. `outside` means outside collaborators of a project that are not a member of the project\'s organization. `direct` means collaborators with permissions to a project, regardless of organization membership status. `all` means all collaborators the authenticated user can see.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'outside',
            text: 'Outside',
            value: 'outside'
          },
          {
            id: 'direct',
            text: 'Direct',
            value: 'direct'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (projectId) => `/projects/${projectId}/collaborators`,
    keys: []
  },
  {
    title: 'Get project permission for a user',
    subtitle: 'Returns the collaborator\'s permission level for an organization project. Possible values for the `permission` key: `admin`, `write`, `read`, `none`. You must be an organization owner or a project `admin` to review a user\'s permission level.',
    icon: githubLogo,
    id: 'getProjectPermissionForAUserProjectsProjectIdCollaboratorsUsernamePermission',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.projectId,
      parameters.username
    ],
    queryFunction: (projectId,username) => `/projects/${projectId}/collaborators/${username}/permission`,
    keys: []
  },
  {
    title: 'List project columns',
    subtitle: '',
    icon: githubLogo,
    id: 'listProjectColumnsProjectsProjectIdColumns',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.projectId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (projectId) => `/projects/${projectId}/columns`,
    keys: []
  },
  {
    title: 'Get rate limit status for the authenticated user',
    subtitle: '**Note:** Accessing this endpoint does not count against your REST API rate limit.\n\n**Note:** The `rate` object is deprecated. If you\'re writing new API client code or updating existing code, you should use the `core` object instead of the `rate` object. The `core` object contains the same information that is present in the `rate` object.',
    icon: githubLogo,
    id: 'getRateLimitStatusForTheAuthenticatedUserRateLimit',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/rate_limit`,
    keys: []
  },
  {
    title: 'Get a repository',
    subtitle: 'The `parent` and `source` objects are present when the repository is a fork. `parent` is the repository this repository was forked from, `source` is the ultimate source for the network.',
    icon: githubLogo,
    id: 'getARepositoryReposOwnerRepo',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}`,
    keys: []
  },
  {
    title: 'List artifacts for a repository',
    subtitle: 'Lists all artifacts for a repository. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'listArtifactsForARepositoryReposOwnerRepoActionsArtifacts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/artifacts`,
    keys: []
  },
  {
    title: 'Get an artifact',
    subtitle: 'Gets a specific artifact for a workflow run. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnArtifactReposOwnerRepoActionsArtifactsArtifactId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.artifactId
    ],
    queryFunction: (owner,repo,artifactId) => `/repos/${owner}/${repo}/actions/artifacts/${artifactId}`,
    keys: []
  },
  {
    title: 'Download an artifact',
    subtitle: 'Gets a redirect URL to download an archive for a repository. This URL expires after 1 minute. Look for `Location:` in\nthe response header to find the URL for the download. The `:archive_format` must be `zip`. Anyone with read access to\nthe repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope.\nGitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'downloadAnArtifactReposOwnerRepoActionsArtifactsArtifactIdArchiveFormat',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.artifactId,
      {
        isRequired: true,
        title: 'Archive Format',
        id: 'archive_format',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,artifactId,archiveFormat) => `/repos/${owner}/${repo}/actions/artifacts/${artifactId}/${archiveFormat}`,
    keys: []
  },
  {
    title: 'Get GitHub Actions cache usage for a repository',
    subtitle: 'Gets GitHub Actions cache usage for a repository.\nThe data fetched using this API is refreshed approximately every 5 minutes, so values returned from this endpoint may take at least 5 minutes to get updated.\nAnyone with read access to the repository can use this endpoint. If the repository is private, you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getGithubActionsCacheUsageForARepositoryReposOwnerRepoActionsCacheUsage',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/cache/usage`,
    keys: []
  },
  {
    title: 'List GitHub Actions caches for a repository',
    subtitle: 'Lists the GitHub Actions caches for a repository.\nYou must authenticate using an access token with the `repo` scope to use this endpoint.\nGitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'listGithubActionsCachesForARepositoryReposOwnerRepoActionsCaches',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page,
      parameters.gitRef,
      parameters.actionsCacheKey,
      parameters.actionsCacheListSort,
      parameters.direction
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/caches`,
    keys: []
  },
  {
    title: 'Get a job for a workflow run',
    subtitle: 'Gets a specific job in a workflow run. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAJobForAWorkflowRunReposOwnerRepoActionsJobsJobId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.jobId
    ],
    queryFunction: (owner,repo,jobId) => `/repos/${owner}/${repo}/actions/jobs/${jobId}`,
    keys: []
  },
  {
    title: 'Download job logs for a workflow run',
    subtitle: 'Gets a redirect URL to download a plain text file of logs for a workflow job. This link expires after 1 minute. Look\nfor `Location:` in the response header to find the URL for the download. Anyone with read access to the repository can\nuse this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must\nhave the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'downloadJobLogsForAWorkflowRunReposOwnerRepoActionsJobsJobIdLogs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.jobId
    ],
    queryFunction: (owner,repo,jobId) => `/repos/${owner}/${repo}/actions/jobs/${jobId}/logs`,
    keys: []
  },
  {
    title: 'Get the opt-out flag of an OIDC subject claim customization for a repository',
    subtitle: 'Gets the `opt-out` flag of a GitHub Actions OpenID Connect (OIDC) subject claim customization for a repository.\nYou must authenticate using an access token with the `repo` scope to use this\nendpoint. GitHub Apps must have the `organization_administration:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getTheOptOutFlagOfAnOidcSubjectClaimCustomizationForARepositoryReposOwnerRepoActionsOidcCustomizationSub',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/oidc/customization/sub`,
    keys: []
  },
  {
    title: 'Get GitHub Actions permissions for a repository',
    subtitle: 'Gets the GitHub Actions permissions policy for a repository, including whether GitHub Actions is enabled and the actions and reusable workflows allowed to run in the repository.\n\nYou must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `administration` repository permission to use this API.',
    icon: githubLogo,
    id: 'getGithubActionsPermissionsForARepositoryReposOwnerRepoActionsPermissions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/permissions`,
    keys: []
  },
  {
    title: 'Get the level of access for workflows outside of the repository',
    subtitle: 'Gets the level of access that workflows outside of the repository have to actions and reusable workflows in the repository.\nThis endpoint only applies to internal repositories. For more information, see \'[Managing GitHub Actions settings for a repository](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository#allowing-access-to-components-in-an-internal-repository).\'\n\nYou must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the\nrepository `administration` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getTheLevelOfAccessForWorkflowsOutsideOfTheRepositoryReposOwnerRepoActionsPermissionsAccess',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/permissions/access`,
    keys: []
  },
  {
    title: 'Get allowed actions and reusable workflows for a repository',
    subtitle: 'Gets the settings for selected actions and reusable workflows that are allowed in a repository. To use this endpoint, the repository policy for `allowed_actions` must be configured to `selected`. For more information, see \'[Set GitHub Actions permissions for a repository](#set-github-actions-permissions-for-a-repository).\'\n\nYou must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `administration` repository permission to use this API.',
    icon: githubLogo,
    id: 'getAllowedActionsAndReusableWorkflowsForARepositoryReposOwnerRepoActionsPermissionsSelectedActions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/permissions/selected-actions`,
    keys: []
  },
  {
    title: 'Get default workflow permissions for a repository',
    subtitle: 'Gets the default workflow permissions granted to the `GITHUB_TOKEN` when running workflows in a repository,\nas well as if GitHub Actions can submit approving pull request reviews.\nFor more information, see \'[Setting the permissions of the GITHUB_TOKEN for your repository](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository#setting-the-permissions-of-the-github_token-for-your-repository).\'\n\nYou must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the repository `administration` permission to use this API.',
    icon: githubLogo,
    id: 'getDefaultWorkflowPermissionsForARepositoryReposOwnerRepoActionsPermissionsWorkflow',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/permissions/workflow`,
    keys: []
  },
  {
    title: 'List self-hosted runners for a repository',
    subtitle: 'Lists all self-hosted runners configured in a repository. You must authenticate using an access token with the `repo` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listSelfHostedRunnersForARepositoryReposOwnerRepoActionsRunners',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/runners`,
    keys: []
  },
  {
    title: 'List runner applications for a repository',
    subtitle: 'Lists binaries for the runner application that you can download and run.\n\nYou must authenticate using an access token with the `repo` scope to use this endpoint.',
    icon: githubLogo,
    id: 'listRunnerApplicationsForARepositoryReposOwnerRepoActionsRunnersDownloads',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/runners/downloads`,
    keys: []
  },
  {
    title: 'Get a self-hosted runner for a repository',
    subtitle: 'Gets a specific self-hosted runner configured in a repository.\n\nYou must authenticate using an access token with the `repo` scope to use this\nendpoint.',
    icon: githubLogo,
    id: 'getASelfHostedRunnerForARepositoryReposOwnerRepoActionsRunnersRunnerId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runnerId
    ],
    queryFunction: (owner,repo,runnerId) => `/repos/${owner}/${repo}/actions/runners/${runnerId}`,
    keys: []
  },
  {
    title: 'List labels for a self-hosted runner for a repository',
    subtitle: 'Lists all labels for a self-hosted runner configured in a repository.\n\nYou must authenticate using an access token with the `repo` scope to use this\nendpoint.',
    icon: githubLogo,
    id: 'listLabelsForASelfHostedRunnerForARepositoryReposOwnerRepoActionsRunnersRunnerIdLabels',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runnerId
    ],
    queryFunction: (owner,repo,runnerId) => `/repos/${owner}/${repo}/actions/runners/${runnerId}/labels`,
    keys: []
  },
  {
    title: 'List workflow runs for a repository',
    subtitle: 'Lists all workflow runs for a repository. You can use parameters to narrow the list of results. For more information about using parameters, see [Parameters](https://docs.github.com/rest/overview/resources-in-the-rest-api#parameters).\n\nAnyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'listWorkflowRunsForARepositoryReposOwnerRepoActionsRuns',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.actor,
      parameters.workflowRunBranch,
      parameters.event,
      parameters.workflowRunStatus,
      parameters.perPage,
      parameters.page,
      parameters.created,
      parameters.excludePullRequests,
      parameters.workflowRunCheckSuiteId
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/runs`,
    keys: []
  },
  {
    title: 'Get a workflow run',
    subtitle: 'Gets a specific workflow run. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAWorkflowRunReposOwnerRepoActionsRunsRunId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId,
      parameters.excludePullRequests
    ],
    queryFunction: (owner,repo,runId) => `/repos/${owner}/${repo}/actions/runs/${runId}`,
    keys: []
  },
  {
    title: 'Get the review history for a workflow run',
    subtitle: 'Anyone with read access to the repository can use this endpoint. If the repository is private, you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getTheReviewHistoryForAWorkflowRunReposOwnerRepoActionsRunsRunIdApprovals',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId
    ],
    queryFunction: (owner,repo,runId) => `/repos/${owner}/${repo}/actions/runs/${runId}/approvals`,
    keys: []
  },
  {
    title: 'List workflow run artifacts',
    subtitle: 'Lists artifacts for a workflow run. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'listWorkflowRunArtifactsReposOwnerRepoActionsRunsRunIdArtifacts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,runId) => `/repos/${owner}/${repo}/actions/runs/${runId}/artifacts`,
    keys: []
  },
  {
    title: 'Get a workflow run attempt',
    subtitle: 'Gets a specific workflow run attempt. Anyone with read access to the repository\ncan use this endpoint. If the repository is private you must use an access token\nwith the `repo` scope. GitHub Apps must have the `actions:read` permission to\nuse this endpoint.',
    icon: githubLogo,
    id: 'getAWorkflowRunAttemptReposOwnerRepoActionsRunsRunIdAttemptsAttemptNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId,
      parameters.attemptNumber,
      parameters.excludePullRequests
    ],
    queryFunction: (owner,repo,runId,attemptNumber) => `/repos/${owner}/${repo}/actions/runs/${runId}/attempts/${attemptNumber}`,
    keys: []
  },
  {
    title: 'List jobs for a workflow run attempt',
    subtitle: 'Lists jobs for a specific workflow run attempt. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint. You can use parameters to narrow the list of results. For more information about using parameters, see [Parameters](https://docs.github.com/rest/overview/resources-in-the-rest-api#parameters).',
    icon: githubLogo,
    id: 'listJobsForAWorkflowRunAttemptReposOwnerRepoActionsRunsRunIdAttemptsAttemptNumberJobs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId,
      parameters.attemptNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,runId,attemptNumber) => `/repos/${owner}/${repo}/actions/runs/${runId}/attempts/${attemptNumber}/jobs`,
    keys: []
  },
  {
    title: 'Download workflow run attempt logs',
    subtitle: 'Gets a redirect URL to download an archive of log files for a specific workflow run attempt. This link expires after\n1 minute. Look for `Location:` in the response header to find the URL for the download. Anyone with read access to\nthe repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope.\nGitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'downloadWorkflowRunAttemptLogsReposOwnerRepoActionsRunsRunIdAttemptsAttemptNumberLogs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId,
      parameters.attemptNumber
    ],
    queryFunction: (owner,repo,runId,attemptNumber) => `/repos/${owner}/${repo}/actions/runs/${runId}/attempts/${attemptNumber}/logs`,
    keys: []
  },
  {
    title: 'List jobs for a workflow run',
    subtitle: 'Lists jobs for a workflow run. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint. You can use parameters to narrow the list of results. For more information about using parameters, see [Parameters](https://docs.github.com/rest/overview/resources-in-the-rest-api#parameters).',
    icon: githubLogo,
    id: 'listJobsForAWorkflowRunReposOwnerRepoActionsRunsRunIdJobs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filters jobs by their `completed_at` timestamp. `latest` returns jobs from the most recent execution of the workflow run. `all` returns all jobs for a workflow run, including from old executions of the workflow run.',
        type: 'select',
        value: 'latest',
        isQueryParameter: true,
        options: [
          {
            id: 'latest',
            text: 'Latest',
            value: 'latest'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,runId) => `/repos/${owner}/${repo}/actions/runs/${runId}/jobs`,
    keys: []
  },
  {
    title: 'Download workflow run logs',
    subtitle: 'Gets a redirect URL to download an archive of log files for a workflow run. This link expires after 1 minute. Look for\n`Location:` in the response header to find the URL for the download. Anyone with read access to the repository can use\nthis endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have\nthe `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'downloadWorkflowRunLogsReposOwnerRepoActionsRunsRunIdLogs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId
    ],
    queryFunction: (owner,repo,runId) => `/repos/${owner}/${repo}/actions/runs/${runId}/logs`,
    keys: []
  },
  {
    title: 'Get pending deployments for a workflow run',
    subtitle: 'Get all deployment environments for a workflow run that are waiting for protection rules to pass.\n\nAnyone with read access to the repository can use this endpoint. If the repository is private, you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getPendingDeploymentsForAWorkflowRunReposOwnerRepoActionsRunsRunIdPendingDeployments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId
    ],
    queryFunction: (owner,repo,runId) => `/repos/${owner}/${repo}/actions/runs/${runId}/pending_deployments`,
    keys: []
  },
  {
    title: 'Get workflow run usage',
    subtitle: 'Gets the number of billable minutes and total run time for a specific workflow run. Billable minutes only apply to workflows in private repositories that use GitHub-hosted runners. Usage is listed for each GitHub-hosted runner operating system in milliseconds. Any job re-runs are also included in the usage. The usage does not include the multiplier for macOS and Windows runners and is not rounded up to the nearest whole minute. For more information, see \'[Managing billing for GitHub Actions](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-actions)\'.\n\nAnyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getWorkflowRunUsageReposOwnerRepoActionsRunsRunIdTiming',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.runId
    ],
    queryFunction: (owner,repo,runId) => `/repos/${owner}/${repo}/actions/runs/${runId}/timing`,
    keys: []
  },
  {
    title: 'List repository secrets',
    subtitle: 'Lists all secrets available in a repository without revealing their encrypted values. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listRepositorySecretsReposOwnerRepoActionsSecrets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/secrets`,
    keys: []
  },
  {
    title: 'Get a repository public key',
    subtitle: 'Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getARepositoryPublicKeyReposOwnerRepoActionsSecretsPublicKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/secrets/public-key`,
    keys: []
  },
  {
    title: 'Get a repository secret',
    subtitle: 'Gets a single repository secret without revealing its encrypted value. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getARepositorySecretReposOwnerRepoActionsSecretsSecretName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.secretName
    ],
    queryFunction: (owner,repo,secretName) => `/repos/${owner}/${repo}/actions/secrets/${secretName}`,
    keys: []
  },
  {
    title: 'List repository workflows',
    subtitle: 'Lists the workflows in a repository. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'listRepositoryWorkflowsReposOwnerRepoActionsWorkflows',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/actions/workflows`,
    keys: []
  },
  {
    title: 'Get a workflow',
    subtitle: 'Gets a specific workflow. You can replace `workflow_id` with the workflow file name. For example, you could use `main.yaml`. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAWorkflowReposOwnerRepoActionsWorkflowsWorkflowId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.workflowId
    ],
    queryFunction: (owner,repo,workflowId) => `/repos/${owner}/${repo}/actions/workflows/${workflowId}`,
    keys: []
  },
  {
    title: 'List workflow runs',
    subtitle: 'List all workflow runs for a workflow. You can replace `workflow_id` with the workflow file name. For example, you could use `main.yaml`. You can use parameters to narrow the list of results. For more information about using parameters, see [Parameters](https://docs.github.com/rest/overview/resources-in-the-rest-api#parameters).\n\nAnyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope.',
    icon: githubLogo,
    id: 'listWorkflowRunsReposOwnerRepoActionsWorkflowsWorkflowIdRuns',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.workflowId,
      parameters.actor,
      parameters.workflowRunBranch,
      parameters.event,
      parameters.workflowRunStatus,
      parameters.perPage,
      parameters.page,
      parameters.created,
      parameters.excludePullRequests,
      parameters.workflowRunCheckSuiteId
    ],
    queryFunction: (owner,repo,workflowId) => `/repos/${owner}/${repo}/actions/workflows/${workflowId}/runs`,
    keys: []
  },
  {
    title: 'Get workflow usage',
    subtitle: 'Gets the number of billable minutes used by a specific workflow during the current billing cycle. Billable minutes only apply to workflows in private repositories that use GitHub-hosted runners. Usage is listed for each GitHub-hosted runner operating system in milliseconds. Any job re-runs are also included in the usage. The usage does not include the multiplier for macOS and Windows runners and is not rounded up to the nearest whole minute. For more information, see \'[Managing billing for GitHub Actions](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-actions)\'.\n\nYou can replace `workflow_id` with the workflow file name. For example, you could use `main.yaml`. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getWorkflowUsageReposOwnerRepoActionsWorkflowsWorkflowIdTiming',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.workflowId
    ],
    queryFunction: (owner,repo,workflowId) => `/repos/${owner}/${repo}/actions/workflows/${workflowId}/timing`,
    keys: []
  },
  {
    title: 'List assignees',
    subtitle: 'Lists the [available assignees](https://docs.github.com/articles/assigning-issues-and-pull-requests-to-other-github-users/) for issues in a repository.',
    icon: githubLogo,
    id: 'listAssigneesReposOwnerRepoAssignees',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/assignees`,
    keys: []
  },
  {
    title: 'Check if a user can be assigned',
    subtitle: 'Checks if a user has permission to be assigned to an issue in this repository.\n\nIf the `assignee` can be assigned to issues in the repository, a `204` header with no content is returned.\n\nOtherwise a `404` status code is returned.',
    icon: githubLogo,
    id: 'checkIfAUserCanBeAssignedReposOwnerRepoAssigneesAssignee',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Assignee',
        id: 'assignee',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,assignee) => `/repos/${owner}/${repo}/assignees/${assignee}`,
    keys: []
  },
  {
    title: 'List all autolinks of a repository',
    subtitle: 'This returns a list of autolinks configured for the given repository.\n\nInformation about autolinks are only available to repository administrators.',
    icon: githubLogo,
    id: 'listAllAutolinksOfARepositoryReposOwnerRepoAutolinks',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/autolinks`,
    keys: []
  },
  {
    title: 'Get an autolink reference of a repository',
    subtitle: 'This returns a single autolink reference by ID that was configured for the given repository.\n\nInformation about autolinks are only available to repository administrators.',
    icon: githubLogo,
    id: 'getAnAutolinkReferenceOfARepositoryReposOwnerRepoAutolinksAutolinkId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.autolinkId
    ],
    queryFunction: (owner,repo,autolinkId) => `/repos/${owner}/${repo}/autolinks/${autolinkId}`,
    keys: []
  },
  {
    title: 'List branches',
    subtitle: '',
    icon: githubLogo,
    id: 'listBranchesReposOwnerRepoBranches',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Protected',
        id: 'protected',
        help: 'Setting to `true` returns only protected branches. When set to `false`, only unprotected branches are returned. Omitting this parameter returns all branches.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/branches`,
    keys: []
  },
  {
    title: 'Get a branch',
    subtitle: '',
    icon: githubLogo,
    id: 'getABranchReposOwnerRepoBranchesBranch',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}`,
    keys: []
  },
  {
    title: 'Get branch protection',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'getBranchProtectionReposOwnerRepoBranchesBranchProtection',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection`,
    keys: []
  },
  {
    title: 'Get admin branch protection',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'getAdminBranchProtectionReposOwnerRepoBranchesBranchProtectionEnforceAdmins',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/enforce_admins`,
    keys: []
  },
  {
    title: 'Get pull request review protection',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'getPullRequestReviewProtectionReposOwnerRepoBranchesBranchProtectionRequiredPullRequestReviews',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/required_pull_request_reviews`,
    keys: []
  },
  {
    title: 'Get commit signature protection',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nWhen authenticated with admin or owner permissions to the repository, you can use this endpoint to check whether a branch requires signed commits. An enabled status of `true` indicates you must sign commits on this branch. For more information, see [Signing commits with GPG](https://docs.github.com/articles/signing-commits-with-gpg) in GitHub Help.\n\n**Note**: You must enable branch protection to require signed commits.',
    icon: githubLogo,
    id: 'getCommitSignatureProtectionReposOwnerRepoBranchesBranchProtectionRequiredSignatures',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/required_signatures`,
    keys: []
  },
  {
    title: 'Get status checks protection',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'getStatusChecksProtectionReposOwnerRepoBranchesBranchProtectionRequiredStatusChecks',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/required_status_checks`,
    keys: []
  },
  {
    title: 'Get all status check contexts',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'getAllStatusCheckContextsReposOwnerRepoBranchesBranchProtectionRequiredStatusChecksContexts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/required_status_checks/contexts`,
    keys: []
  },
  {
    title: 'Get access restrictions',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nLists who has access to this protected branch.\n\n**Note**: Users, apps, and teams `restrictions` are only available for organization-owned repositories.',
    icon: githubLogo,
    id: 'getAccessRestrictionsReposOwnerRepoBranchesBranchProtectionRestrictions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/restrictions`,
    keys: []
  },
  {
    title: 'Get apps with access to the protected branch',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nLists the GitHub Apps that have push access to this branch. Only installed GitHub Apps with `write` access to the `contents` permission can be added as authorized actors on a protected branch.',
    icon: githubLogo,
    id: 'getAppsWithAccessToTheProtectedBranchReposOwnerRepoBranchesBranchProtectionRestrictionsApps',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/restrictions/apps`,
    keys: []
  },
  {
    title: 'Get teams with access to the protected branch',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nLists the teams who have push access to this branch. The list includes child teams.',
    icon: githubLogo,
    id: 'getTeamsWithAccessToTheProtectedBranchReposOwnerRepoBranchesBranchProtectionRestrictionsTeams',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/restrictions/teams`,
    keys: []
  },
  {
    title: 'Get users with access to the protected branch',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nLists the people who have push access to this branch.',
    icon: githubLogo,
    id: 'getUsersWithAccessToTheProtectedBranchReposOwnerRepoBranchesBranchProtectionRestrictionsUsers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.branch
    ],
    queryFunction: (owner,repo,branch) => `/repos/${owner}/${repo}/branches/${branch}/protection/restrictions/users`,
    keys: []
  },
  {
    title: 'Get a check run',
    subtitle: '**Note:** The Checks API only looks for pushes in the repository where the check suite or check run were created. Pushes to a branch in a forked repository are not detected and return an empty `pull_requests` array.\n\nGets a single check run using its `id`. GitHub Apps must have the `checks:read` permission on a private repository or pull access to a public repository to get check runs. OAuth Apps and authenticated users must have the `repo` scope to get check runs in a private repository.',
    icon: githubLogo,
    id: 'getACheckRunReposOwnerRepoCheckRunsCheckRunId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.checkRunId
    ],
    queryFunction: (owner,repo,checkRunId) => `/repos/${owner}/${repo}/check-runs/${checkRunId}`,
    keys: []
  },
  {
    title: 'List check run annotations',
    subtitle: 'Lists annotations for a check run using the annotation `id`. GitHub Apps must have the `checks:read` permission on a private repository or pull access to a public repository to get annotations for a check run. OAuth Apps and authenticated users must have the `repo` scope to get annotations for a check run in a private repository.',
    icon: githubLogo,
    id: 'listCheckRunAnnotationsReposOwnerRepoCheckRunsCheckRunIdAnnotations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.checkRunId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,checkRunId) => `/repos/${owner}/${repo}/check-runs/${checkRunId}/annotations`,
    keys: []
  },
  {
    title: 'Get a check suite',
    subtitle: '**Note:** The Checks API only looks for pushes in the repository where the check suite or check run were created. Pushes to a branch in a forked repository are not detected and return an empty `pull_requests` array and a `null` value for `head_branch`.\n\nGets a single check suite using its `id`. GitHub Apps must have the `checks:read` permission on a private repository or pull access to a public repository to get check suites. OAuth Apps and authenticated users must have the `repo` scope to get check suites in a private repository.',
    icon: githubLogo,
    id: 'getACheckSuiteReposOwnerRepoCheckSuitesCheckSuiteId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.checkSuiteId
    ],
    queryFunction: (owner,repo,checkSuiteId) => `/repos/${owner}/${repo}/check-suites/${checkSuiteId}`,
    keys: []
  },
  {
    title: 'List check runs in a check suite',
    subtitle: '**Note:** The Checks API only looks for pushes in the repository where the check suite or check run were created. Pushes to a branch in a forked repository are not detected and return an empty `pull_requests` array.\n\nLists check runs for a check suite using its `id`. GitHub Apps must have the `checks:read` permission on a private repository or pull access to a public repository to get check runs. OAuth Apps and authenticated users must have the `repo` scope to get check runs in a private repository.',
    icon: githubLogo,
    id: 'listCheckRunsInACheckSuiteReposOwnerRepoCheckSuitesCheckSuiteIdCheckRuns',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.checkSuiteId,
      parameters.checkName,
      parameters.status,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filters check runs by their `completed_at` timestamp. `latest` returns the most recent check runs.',
        type: 'select',
        value: 'latest',
        isQueryParameter: true,
        options: [
          {
            id: 'latest',
            text: 'Latest',
            value: 'latest'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,checkSuiteId) => `/repos/${owner}/${repo}/check-suites/${checkSuiteId}/check-runs`,
    keys: []
  },
  {
    title: 'List code scanning alerts for a repository',
    subtitle: 'Lists all open code scanning alerts for the default branch (usually `main`\nor `master`). You must use an access token with the `security_events` scope to use\nthis endpoint with private repos, the `public_repo` scope also grants permission to read\nsecurity events on public repos only. GitHub Apps must have the `security_events` read\npermission to use this endpoint.\n\nThe response includes a `most_recent_instance` object.\nThis provides details of the most recent instance of this alert\nfor the default branch or for the specified Git reference\n(if you used `ref` in the request).',
    icon: githubLogo,
    id: 'listCodeScanningAlertsForARepositoryReposOwnerRepoCodeScanningAlerts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.toolName,
      parameters.toolGuid,
      parameters.page,
      parameters.perPage,
      parameters.gitRef,
      parameters.direction,
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The property by which to sort the results.',
        type: 'select',
        value: 'number',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'number',
            text: 'Number',
            value: 'number'
          }
        ]
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Set to `open`, `closed, `fixed`, or `dismissed` to list code scanning alerts in a specific state.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/code-scanning/alerts`,
    keys: []
  },
  {
    title: 'Get a code scanning alert',
    subtitle: 'Gets a single code scanning alert. You must use an access token with the `security_events` scope to use this endpoint with private repos, the `public_repo` scope also grants permission to read security events on public repos only. GitHub Apps must have the `security_events` read permission to use this endpoint.\n\n**Deprecation notice**:\nThe instances field is deprecated and will, in future, not be included in the response for this endpoint. The example response reflects this change. The same information can now be retrieved via a GET request to the URL specified by `instances_url`.',
    icon: githubLogo,
    id: 'getACodeScanningAlertReposOwnerRepoCodeScanningAlertsAlertNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.alertNumber
    ],
    queryFunction: (owner,repo,alertNumber) => `/repos/${owner}/${repo}/code-scanning/alerts/${alertNumber}`,
    keys: []
  },
  {
    title: 'List instances of a code scanning alert',
    subtitle: 'Lists all instances of the specified code scanning alert.\nYou must use an access token with the `security_events` scope to use this endpoint with private repos,\nthe `public_repo` scope also grants permission to read security events on public repos only.\nGitHub Apps must have the `security_events` read permission to use this endpoint.',
    icon: githubLogo,
    id: 'listInstancesOfACodeScanningAlertReposOwnerRepoCodeScanningAlertsAlertNumberInstances',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.alertNumber,
      parameters.page,
      parameters.perPage,
      parameters.gitRef
    ],
    queryFunction: (owner,repo,alertNumber) => `/repos/${owner}/${repo}/code-scanning/alerts/${alertNumber}/instances`,
    keys: []
  },
  {
    title: 'List code scanning analyses for a repository',
    subtitle: 'Lists the details of all code scanning analyses for a repository,\nstarting with the most recent.\nThe response is paginated and you can use the `page` and `per_page` parameters\nto list the analyses you\'re interested in.\nBy default 30 analyses are listed per page.\n\nThe `rules_count` field in the response give the number of rules\nthat were run in the analysis.\nFor very old analyses this data is not available,\nand `0` is returned in this field.\n\nYou must use an access token with the `security_events` scope to use this endpoint with private repos,\nthe `public_repo` scope also grants permission to read security events on public repos only.\nGitHub Apps must have the `security_events` read permission to use this endpoint.\n\n**Deprecation notice**:\nThe `tool_name` field is deprecated and will, in future, not be included in the response for this endpoint. The example response reflects this change. The tool name can now be found inside the `tool` field.',
    icon: githubLogo,
    id: 'listCodeScanningAnalysesForARepositoryReposOwnerRepoCodeScanningAnalyses',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.toolName,
      parameters.toolGuid,
      parameters.page,
      parameters.perPage,
      {
        isRequired: false,
        title: 'Ref',
        id: 'ref',
        help: 'The Git reference for the analyses you want to list. The `ref` for a branch can be formatted either as `refs/heads/<branch name>` or simply `<branch name>`. To reference a pull request use `refs/pull/<number>/merge`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sarif Id',
        id: 'sarif_id',
        help: 'Filter analyses belonging to the same SARIF upload.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/code-scanning/analyses`,
    keys: []
  },
  {
    title: 'Get a code scanning analysis for a repository',
    subtitle: 'Gets a specified code scanning analysis for a repository.\nYou must use an access token with the `security_events` scope to use this endpoint with private repos,\nthe `public_repo` scope also grants permission to read security events on public repos only.\nGitHub Apps must have the `security_events` read permission to use this endpoint.\n\nThe default JSON response contains fields that describe the analysis.\nThis includes the Git reference and commit SHA to which the analysis relates,\nthe datetime of the analysis, the name of the code scanning tool,\nand the number of alerts.\n\nThe `rules_count` field in the default response give the number of rules\nthat were run in the analysis.\nFor very old analyses this data is not available,\nand `0` is returned in this field.\n\nIf you use the Accept header `application/sarif+json`,\nthe response contains the analysis data that was uploaded.\nThis is formatted as\n[SARIF version 2.1.0](https://docs.oasis-open.org/sarif/sarif/v2.1.0/cs01/sarif-v2.1.0-cs01.html).',
    icon: githubLogo,
    id: 'getACodeScanningAnalysisForARepositoryReposOwnerRepoCodeScanningAnalysesAnalysisId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Analysis Id',
        id: 'analysis_id',
        help: 'The ID of the analysis, as returned from the `GET /repos/{owner}/{repo}/code-scanning/analyses` operation.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,analysisId) => `/repos/${owner}/${repo}/code-scanning/analyses/${analysisId}`,
    keys: []
  },
  {
    title: 'Get information about a SARIF upload',
    subtitle: 'Gets information about a SARIF upload, including the status and the URL of the analysis that was uploaded so that you can retrieve details of the analysis. For more information, see \'[Get a code scanning analysis for a repository](/rest/reference/code-scanning#get-a-code-scanning-analysis-for-a-repository).\' You must use an access token with the `security_events` scope to use this endpoint with private repos, the `public_repo` scope also grants permission to read security events on public repos only. GitHub Apps must have the `security_events` read permission to use this endpoint.',
    icon: githubLogo,
    id: 'getInformationAboutASarifUploadReposOwnerRepoCodeScanningSarifsSarifId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Sarif Id',
        id: 'sarif_id',
        help: 'The SARIF ID obtained after uploading.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,sarifId) => `/repos/${owner}/${repo}/code-scanning/sarifs/${sarifId}`,
    keys: []
  },
  {
    title: 'List CODEOWNERS errors',
    subtitle: 'List any syntax errors that are detected in the CODEOWNERS\nfile.\n\nFor more information about the correct CODEOWNERS syntax,\nsee \'[About code owners](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners).\'',
    icon: githubLogo,
    id: 'listCodeownersErrorsReposOwnerRepoCodeownersErrors',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Ref',
        id: 'ref',
        help: 'A branch, tag or commit name used to determine which version of the CODEOWNERS file to use. Default: the repository\'s default branch (e.g. `main`)',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/codeowners/errors`,
    keys: []
  },
  {
    title: 'List codespaces in a repository for the authenticated user',
    subtitle: 'Lists the codespaces associated to a specified repository and the authenticated user.\n\nYou must authenticate using an access token with the `codespace` scope to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listCodespacesInARepositoryForTheAuthenticatedUserReposOwnerRepoCodespaces',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page,
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/codespaces`,
    keys: []
  },
  {
    title: 'List devcontainer configurations in a repository for the authenticated user',
    subtitle: 'Lists the devcontainer.json files associated with a specified repository and the authenticated user. These files\nspecify launchpoint configurations for codespaces created within the repository.\n\nYou must authenticate using an access token with the `codespace` scope to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces_metadata` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listDevcontainerConfigurationsInARepositoryForTheAuthenticatedUserReposOwnerRepoCodespacesDevcontainers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page,
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/codespaces/devcontainers`,
    keys: []
  },
  {
    title: 'List available machine types for a repository',
    subtitle: 'List the machine types available for a given repository based on its configuration.\n\nYou must authenticate using an access token with the `codespace` scope to use this endpoint.\n\nGitHub Apps must have write access to the `codespaces_metadata` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listAvailableMachineTypesForARepositoryReposOwnerRepoCodespacesMachines',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Location',
        id: 'location',
        help: 'The location to check for available machines. Assigned by IP if not provided.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Client Ip',
        id: 'client_ip',
        help: 'IP for location auto-detection when proxying a request',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/codespaces/machines`,
    keys: []
  },
  {
    title: 'List repository secrets',
    subtitle: 'Lists all secrets available in a repository without revealing their encrypted values. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `codespaces_secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listRepositorySecretsReposOwnerRepoCodespacesSecrets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/codespaces/secrets`,
    keys: []
  },
  {
    title: 'Get a repository public key',
    subtitle: 'Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `codespaces_secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getARepositoryPublicKeyReposOwnerRepoCodespacesSecretsPublicKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/codespaces/secrets/public-key`,
    keys: []
  },
  {
    title: 'Get a repository secret',
    subtitle: 'Gets a single repository secret without revealing its encrypted value. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `codespaces_secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getARepositorySecretReposOwnerRepoCodespacesSecretsSecretName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.secretName
    ],
    queryFunction: (owner,repo,secretName) => `/repos/${owner}/${repo}/codespaces/secrets/${secretName}`,
    keys: []
  },
  {
    title: 'List repository collaborators',
    subtitle: 'For organization-owned repositories, the list of collaborators includes outside collaborators, organization members that are direct collaborators, organization members with access through team memberships, organization members with access through default organization permissions, and organization owners.\nOrganization members with write, maintain, or admin privileges on the organization-owned repository can use this endpoint.\n\nTeam members will include the members of child teams.\n\nYou must authenticate using an access token with the `read:org` and `repo` scopes with push access to use this\nendpoint. GitHub Apps must have the `members` organization permission and `metadata` repository permission to use this\nendpoint.',
    icon: githubLogo,
    id: 'listRepositoryCollaboratorsReposOwnerRepoCollaborators',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Affiliation',
        id: 'affiliation',
        help: 'Filter collaborators returned by their affiliation. `outside` means all outside collaborators of an organization-owned repository. `direct` means all collaborators with permissions to an organization-owned repository, regardless of organization membership status. `all` means all collaborators the authenticated user can see.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'outside',
            text: 'Outside',
            value: 'outside'
          },
          {
            id: 'direct',
            text: 'Direct',
            value: 'direct'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/collaborators`,
    keys: []
  },
  {
    title: 'Check if a user is a repository collaborator',
    subtitle: 'For organization-owned repositories, the list of collaborators includes outside collaborators, organization members that are direct collaborators, organization members with access through team memberships, organization members with access through default organization permissions, and organization owners.\n\nTeam members will include the members of child teams.\n\nYou must authenticate using an access token with the `read:org` and `repo` scopes with push access to use this\nendpoint. GitHub Apps must have the `members` organization permission and `metadata` repository permission to use this\nendpoint.',
    icon: githubLogo,
    id: 'checkIfAUserIsARepositoryCollaboratorReposOwnerRepoCollaboratorsUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.username
    ],
    queryFunction: (owner,repo,username) => `/repos/${owner}/${repo}/collaborators/${username}`,
    keys: []
  },
  {
    title: 'Get repository permissions for a user',
    subtitle: 'Checks the repository permission of a collaborator. The possible repository permissions are `admin`, `write`, `read`, and `none`.',
    icon: githubLogo,
    id: 'getRepositoryPermissionsForAUserReposOwnerRepoCollaboratorsUsernamePermission',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.username
    ],
    queryFunction: (owner,repo,username) => `/repos/${owner}/${repo}/collaborators/${username}/permission`,
    keys: []
  },
  {
    title: 'List commit comments for a repository',
    subtitle: 'Commit Comments use [these custom media types](https://docs.github.com/rest/reference/repos#custom-media-types). You can read more about the use of media types in the API [here](https://docs.github.com/rest/overview/media-types/).\n\nComments are ordered by ascending ID.',
    icon: githubLogo,
    id: 'listCommitCommentsForARepositoryReposOwnerRepoComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/comments`,
    keys: []
  },
  {
    title: 'Get a commit comment',
    subtitle: '',
    icon: githubLogo,
    id: 'getACommitCommentReposOwnerRepoCommentsCommentId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commentId
    ],
    queryFunction: (owner,repo,commentId) => `/repos/${owner}/${repo}/comments/${commentId}`,
    keys: []
  },
  {
    title: 'List reactions for a commit comment',
    subtitle: 'List the reactions to a [commit comment](https://docs.github.com/rest/reference/repos#comments).',
    icon: githubLogo,
    id: 'listReactionsForACommitCommentReposOwnerRepoCommentsCommentIdReactions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commentId,
      {
        isRequired: false,
        title: 'Content',
        id: 'content',
        help: 'Returns a single [reaction type](https://docs.github.com/rest/reference/reactions#reaction-types). Omit this parameter to list all reactions to a commit comment.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '+1',
            text: '+1',
            value: '+1'
          },
          {
            id: '',
            text: '-1',
            value: '-1'
          },
          {
            id: 'laugh',
            text: 'Laugh',
            value: 'laugh'
          },
          {
            id: 'confused',
            text: 'Confused',
            value: 'confused'
          },
          {
            id: 'heart',
            text: 'Heart',
            value: 'heart'
          },
          {
            id: 'hooray',
            text: 'Hooray',
            value: 'hooray'
          },
          {
            id: 'rocket',
            text: 'Rocket',
            value: 'rocket'
          },
          {
            id: 'eyes',
            text: 'Eyes',
            value: 'eyes'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,commentId) => `/repos/${owner}/${repo}/comments/${commentId}/reactions`,
    keys: []
  },
  {
    title: 'List commits',
    subtitle: '**Signature verification object**\n\nThe response will include a `verification` object that describes the result of verifying the commit\'s signature. The following fields are included in the `verification` object:\n\n| Name | Type | Description |\n| ---- | ---- | ----------- |\n| `verified` | `boolean` | Indicates whether GitHub considers the signature in this commit to be verified. |\n| `reason` | `string` | The reason for verified value. Possible values and their meanings are enumerated in table below. |\n| `signature` | `string` | The signature that was extracted from the commit. |\n| `payload` | `string` | The value that was signed. |\n\nThese are the possible values for `reason` in the `verification` object:\n\n| Value | Description |\n| ----- | ----------- |\n| `expired_key` | The key that made the signature is expired. |\n| `not_signing_key` | The \'signing\' flag is not among the usage flags in the GPG key that made the signature. |\n| `gpgverify_error` | There was an error communicating with the signature verification service. |\n| `gpgverify_unavailable` | The signature verification service is currently unavailable. |\n| `unsigned` | The object does not include a signature. |\n| `unknown_signature_type` | A non-PGP signature was found in the commit. |\n| `no_user` | No user was associated with the `committer` email address in the commit. |\n| `unverified_email` | The `committer` email address in the commit was associated with a user, but the email address is not verified on her/his account. |\n| `bad_email` | The `committer` email address in the commit is not included in the identities of the PGP key that made the signature. |\n| `unknown_key` | The key that made the signature has not been registered with any user\'s account. |\n| `malformed_signature` | There was an error parsing the signature. |\n| `invalid` | The signature could not be cryptographically verified using the key whose key-id was found in the signature. |\n| `valid` | None of the above errors applied, so the signature is considered to be verified. |',
    icon: githubLogo,
    id: 'listCommitsReposOwnerRepoCommits',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Sha',
        id: 'sha',
        help: 'SHA or branch to start listing commits from. Default: the repository\u2019s default branch (usually `master`).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Path',
        id: 'path',
        help: 'Only commits containing this file path will be returned.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Author',
        id: 'author',
        help: 'GitHub login or email address by which to filter by commit author.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.since,
      {
        isRequired: false,
        title: 'Until',
        id: 'until',
        help: 'Only commits before this date will be returned. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/commits`,
    keys: []
  },
  {
    title: 'List branches for HEAD commit',
    subtitle: 'Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nReturns all branches where the given commit SHA is the HEAD, or latest commit for the branch.',
    icon: githubLogo,
    id: 'listBranchesForHeadCommitReposOwnerRepoCommitsCommitShaBranchesWhereHead',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commitSha
    ],
    queryFunction: (owner,repo,commitSha) => `/repos/${owner}/${repo}/commits/${commitSha}/branches-where-head`,
    keys: []
  },
  {
    title: 'List commit comments',
    subtitle: 'Use the `:commit_sha` to specify the commit that will have its comments listed.',
    icon: githubLogo,
    id: 'listCommitCommentsReposOwnerRepoCommitsCommitShaComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commitSha,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,commitSha) => `/repos/${owner}/${repo}/commits/${commitSha}/comments`,
    keys: []
  },
  {
    title: 'List pull requests associated with a commit',
    subtitle: 'Lists the merged pull request that introduced the commit to the repository. If the commit is not present in the default branch, additionally returns open pull requests associated with the commit. The results may include open and closed pull requests.',
    icon: githubLogo,
    id: 'listPullRequestsAssociatedWithACommitReposOwnerRepoCommitsCommitShaPulls',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commitSha,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,commitSha) => `/repos/${owner}/${repo}/commits/${commitSha}/pulls`,
    keys: []
  },
  {
    title: 'Get a commit',
    subtitle: 'Returns the contents of a single commit reference. You must have `read` access for the repository to use this endpoint.\n\n**Note:** If there are more than 300 files in the commit diff, the response will include pagination link headers for the remaining files, up to a limit of 3000 files. Each page contains the static commit information, and the only changes are to the file listing.\n\nYou can pass the appropriate [media type](https://docs.github.com/rest/overview/media-types/#commits-commit-comparison-and-pull-requests) to  fetch `diff` and `patch` formats. Diffs with binary data will have no `patch` property.\n\nTo return only the SHA-1 hash of the commit reference, you can provide the `sha` custom [media type](https://docs.github.com/rest/overview/media-types/#commits-commit-comparison-and-pull-requests) in the `Accept` header. You can use this endpoint to check if a remote reference\'s SHA-1 hash is the same as your local reference\'s SHA-1 hash by providing the local SHA-1 reference as the ETag.\n\n**Signature verification object**\n\nThe response will include a `verification` object that describes the result of verifying the commit\'s signature. The following fields are included in the `verification` object:\n\n| Name | Type | Description |\n| ---- | ---- | ----------- |\n| `verified` | `boolean` | Indicates whether GitHub considers the signature in this commit to be verified. |\n| `reason` | `string` | The reason for verified value. Possible values and their meanings are enumerated in table below. |\n| `signature` | `string` | The signature that was extracted from the commit. |\n| `payload` | `string` | The value that was signed. |\n\nThese are the possible values for `reason` in the `verification` object:\n\n| Value | Description |\n| ----- | ----------- |\n| `expired_key` | The key that made the signature is expired. |\n| `not_signing_key` | The \'signing\' flag is not among the usage flags in the GPG key that made the signature. |\n| `gpgverify_error` | There was an error communicating with the signature verification service. |\n| `gpgverify_unavailable` | The signature verification service is currently unavailable. |\n| `unsigned` | The object does not include a signature. |\n| `unknown_signature_type` | A non-PGP signature was found in the commit. |\n| `no_user` | No user was associated with the `committer` email address in the commit. |\n| `unverified_email` | The `committer` email address in the commit was associated with a user, but the email address is not verified on her/his account. |\n| `bad_email` | The `committer` email address in the commit is not included in the identities of the PGP key that made the signature. |\n| `unknown_key` | The key that made the signature has not been registered with any user\'s account. |\n| `malformed_signature` | There was an error parsing the signature. |\n| `invalid` | The signature could not be cryptographically verified using the key whose key-id was found in the signature. |\n| `valid` | None of the above errors applied, so the signature is considered to be verified. |',
    icon: githubLogo,
    id: 'getACommitReposOwnerRepoCommitsRef',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.page,
      parameters.perPage,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        help: 'ref parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/commits/${ref}`,
    keys: []
  },
  {
    title: 'List check runs for a Git reference',
    subtitle: '**Note:** The Checks API only looks for pushes in the repository where the check suite or check run were created. Pushes to a branch in a forked repository are not detected and return an empty `pull_requests` array.\n\nLists check runs for a commit ref. The `ref` can be a SHA, branch name, or a tag name. GitHub Apps must have the `checks:read` permission on a private repository or pull access to a public repository to get check runs. OAuth Apps and authenticated users must have the `repo` scope to get check runs in a private repository.',
    icon: githubLogo,
    id: 'listCheckRunsForAGitReferenceReposOwnerRepoCommitsRefCheckRuns',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        help: 'ref parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.checkName,
      parameters.status,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filters check runs by their `completed_at` timestamp. `latest` returns the most recent check runs.',
        type: 'select',
        value: 'latest',
        isQueryParameter: true,
        options: [
          {
            id: 'latest',
            text: 'Latest',
            value: 'latest'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page,
      {
        isRequired: false,
        title: 'App Id',
        id: 'app_id',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/commits/${ref}/check-runs`,
    keys: []
  },
  {
    title: 'List check suites for a Git reference',
    subtitle: '**Note:** The Checks API only looks for pushes in the repository where the check suite or check run were created. Pushes to a branch in a forked repository are not detected and return an empty `pull_requests` array and a `null` value for `head_branch`.\n\nLists check suites for a commit `ref`. The `ref` can be a SHA, branch name, or a tag name. GitHub Apps must have the `checks:read` permission on a private repository or pull access to a public repository to list check suites. OAuth Apps and authenticated users must have the `repo` scope to get check suites in a private repository.',
    icon: githubLogo,
    id: 'listCheckSuitesForAGitReferenceReposOwnerRepoCommitsRefCheckSuites',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        help: 'ref parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'App Id',
        id: 'app_id',
        help: 'Filters check suites by GitHub App `id`.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      parameters.checkName,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/commits/${ref}/check-suites`,
    keys: []
  },
  {
    title: 'Get the combined status for a specific reference',
    subtitle: 'Users with pull access in a repository can access a combined view of commit statuses for a given ref. The ref can be a SHA, a branch name, or a tag name.\n\n\nAdditionally, a combined `state` is returned. The `state` is one of:\n\n*   **failure** if any of the contexts report as `error` or `failure`\n*   **pending** if there are no statuses or a context is `pending`\n*   **success** if the latest status for all contexts is `success`',
    icon: githubLogo,
    id: 'getTheCombinedStatusForASpecificReferenceReposOwnerRepoCommitsRefStatus',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        help: 'ref parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/commits/${ref}/status`,
    keys: []
  },
  {
    title: 'List commit statuses for a reference',
    subtitle: 'Users with pull access in a repository can view commit statuses for a given ref. The ref can be a SHA, a branch name, or a tag name. Statuses are returned in reverse chronological order. The first status in the list will be the latest one.\n\nThis resource is also available via a legacy route: `GET /repos/:owner/:repo/statuses/:ref`.',
    icon: githubLogo,
    id: 'listCommitStatusesForAReferenceReposOwnerRepoCommitsRefStatuses',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        help: 'ref parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/commits/${ref}/statuses`,
    keys: []
  },
  {
    title: 'Get community profile metrics',
    subtitle: 'This endpoint will return all community profile metrics, including an\noverall health score, repository description, the presence of documentation, detected\ncode of conduct, detected license, and the presence of ISSUE\\_TEMPLATE, PULL\\_REQUEST\\_TEMPLATE,\nREADME, and CONTRIBUTING files.\n\nThe `health_percentage` score is defined as a percentage of how many of\nthese four documents are present: README, CONTRIBUTING, LICENSE, and\nCODE_OF_CONDUCT. For example, if all four documents are present, then\nthe `health_percentage` is `100`. If only one is present, then the\n`health_percentage` is `25`.\n\n`content_reports_enabled` is only returned for organization-owned repositories.',
    icon: githubLogo,
    id: 'getCommunityProfileMetricsReposOwnerRepoCommunityProfile',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/community/profile`,
    keys: []
  },
  {
    title: 'Compare two commits',
    subtitle: 'The `basehead` param is comprised of two parts: `base` and `head`. Both must be branch names in `repo`. To compare branches across other repositories in the same network as `repo`, use the format `<USERNAME>:branch`.\n\nThe response from the API is equivalent to running the `git log base..head` command; however, commits are returned in chronological order. Pass the appropriate [media type](https://docs.github.com/rest/overview/media-types/#commits-commit-comparison-and-pull-requests) to fetch diff and patch formats.\n\nThe response also includes details on the files that were changed between the two commits. This includes the status of the change (for example, if a file was added, removed, modified, or renamed), and details of the change itself. For example, files with a `renamed` status have a `previous_filename` field showing the previous filename of the file, and files with a `modified` status have a `patch` field showing the changes made to the file.\n\n**Working with large comparisons**\n\nTo process a response with a large number of commits, you can use (`per_page` or `page`) to paginate the results. When using paging, the list of changed files is only returned with page 1, but includes all changed files for the entire comparison. For more information on working with pagination, see \'[Traversing with pagination](/rest/guides/traversing-with-pagination).\'\n\nWhen calling this API without any paging parameters (`per_page` or `page`), the returned list is limited to 250 commits and the last commit in the list is the most recent of the entire comparison. When a paging parameter is specified, the first commit in the returned list of each page is the earliest.\n\n**Signature verification object**\n\nThe response will include a `verification` object that describes the result of verifying the commit\'s signature. The following fields are included in the `verification` object:\n\n| Name | Type | Description |\n| ---- | ---- | ----------- |\n| `verified` | `boolean` | Indicates whether GitHub considers the signature in this commit to be verified. |\n| `reason` | `string` | The reason for verified value. Possible values and their meanings are enumerated in table below. |\n| `signature` | `string` | The signature that was extracted from the commit. |\n| `payload` | `string` | The value that was signed. |\n\nThese are the possible values for `reason` in the `verification` object:\n\n| Value | Description |\n| ----- | ----------- |\n| `expired_key` | The key that made the signature is expired. |\n| `not_signing_key` | The \'signing\' flag is not among the usage flags in the GPG key that made the signature. |\n| `gpgverify_error` | There was an error communicating with the signature verification service. |\n| `gpgverify_unavailable` | The signature verification service is currently unavailable. |\n| `unsigned` | The object does not include a signature. |\n| `unknown_signature_type` | A non-PGP signature was found in the commit. |\n| `no_user` | No user was associated with the `committer` email address in the commit. |\n| `unverified_email` | The `committer` email address in the commit was associated with a user, but the email address is not verified on her/his account. |\n| `bad_email` | The `committer` email address in the commit is not included in the identities of the PGP key that made the signature. |\n| `unknown_key` | The key that made the signature has not been registered with any user\'s account. |\n| `malformed_signature` | There was an error parsing the signature. |\n| `invalid` | The signature could not be cryptographically verified using the key whose key-id was found in the signature. |\n| `valid` | None of the above errors applied, so the signature is considered to be verified. |',
    icon: githubLogo,
    id: 'compareTwoCommitsReposOwnerRepoCompareBasehead',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.page,
      parameters.perPage,
      {
        isRequired: true,
        title: 'Basehead',
        id: 'basehead',
        help: 'The base branch and head branch to compare. This parameter expects the format `{base}...{head}`.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,basehead) => `/repos/${owner}/${repo}/compare/${basehead}`,
    keys: []
  },
  {
    title: 'Get repository content',
    subtitle: 'Gets the contents of a file or directory in a repository. Specify the file path or directory in `:path`. If you omit\n`:path`, you will receive the contents of the repository\'s root directory. See the description below regarding what the API response includes for directories. \n\nFiles and symlinks support [a custom media type](https://docs.github.com/rest/reference/repos#custom-media-types) for\nretrieving the raw content or rendered HTML (when supported). All content types support [a custom media\ntype](https://docs.github.com/rest/reference/repos#custom-media-types) to ensure the content is returned in a consistent\nobject format.\n\n**Note**:\n*   To get a repository\'s contents recursively, you can [recursively get the tree](https://docs.github.com/rest/reference/git#trees).\n*   This API has an upper limit of 1,000 files for a directory. If you need to retrieve more files, use the [Git Trees\nAPI](https://docs.github.com/rest/reference/git#get-a-tree).\n\n#### Size limits\nIf the requested file\'s size is:\n* 1 MB or smaller: All features of this endpoint are supported.\n* Between 1-100 MB: Only the `raw` or `object` [custom media types](https://docs.github.com/rest/repos/contents#custom-media-types-for-repository-contents) are supported. Both will work as normal, except that when using the `object` media type, the `content` field will be an empty string and the `encoding` field will be `\'none\'`. To get the contents of these larger files, use the `raw` media type.\n * Greater than 100 MB: This endpoint is not supported.\n\n#### If the content is a directory\nThe response will be an array of objects, one object for each item in the directory.\nWhen listing the contents of a directory, submodules have their \'type\' specified as \'file\'. Logically, the value\n_should_ be \'submodule\'. This behavior exists in API v3 [for backwards compatibility purposes](https://git.io/v1YCW).\nIn the next major version of the API, the type will be returned as \'submodule\'.\n\n#### If the content is a symlink \nIf the requested `:path` points to a symlink, and the symlink\'s target is a normal file in the repository, then the\nAPI responds with the content of the file (in the format shown in the example. Otherwise, the API responds with an object \ndescribing the symlink itself.\n\n#### If the content is a submodule\nThe `submodule_git_url` identifies the location of the submodule repository, and the `sha` identifies a specific\ncommit within the submodule repository. Git uses the given URL when cloning the submodule repository, and checks out\nthe submodule at that specific commit.\n\nIf the submodule repository is not hosted on github.com, the Git URLs (`git_url` and `_links[\'git\']`) and the\ngithub.com URLs (`html_url` and `_links[\'html\']`) will have null values.',
    icon: githubLogo,
    id: 'getRepositoryContentReposOwnerRepoContentsPath',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Path',
        id: 'path',
        help: 'path parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ref',
        id: 'ref',
        help: 'The name of the commit/branch/tag. Default: the repository\u2019s default branch (usually `master`)',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo,path) => `/repos/${owner}/${repo}/contents/${path}`,
    keys: []
  },
  {
    title: 'List repository contributors',
    subtitle: 'Lists contributors to the specified repository and sorts them by the number of commits per contributor in descending order. This endpoint may return information that is a few hours old because the GitHub REST API v3 caches contributor data to improve performance.\n\nGitHub identifies contributors by author email address. This endpoint groups contribution counts by GitHub user, which includes all associated email addresses. To improve performance, only the first 500 author email addresses in the repository link to GitHub users. The rest will appear as anonymous contributors without associated GitHub user information.',
    icon: githubLogo,
    id: 'listRepositoryContributorsReposOwnerRepoContributors',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Anon',
        id: 'anon',
        help: 'Set to `1` or `true` to include anonymous contributors in results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/contributors`,
    keys: []
  },
  {
    title: 'List repository secrets',
    subtitle: 'Lists all secrets available in a repository without revealing their encrypted values. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `dependabot_secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listRepositorySecretsReposOwnerRepoDependabotSecrets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/dependabot/secrets`,
    keys: []
  },
  {
    title: 'Get a repository public key',
    subtitle: 'Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `dependabot_secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getARepositoryPublicKeyReposOwnerRepoDependabotSecretsPublicKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/dependabot/secrets/public-key`,
    keys: []
  },
  {
    title: 'Get a repository secret',
    subtitle: 'Gets a single repository secret without revealing its encrypted value. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `dependabot_secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getARepositorySecretReposOwnerRepoDependabotSecretsSecretName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.secretName
    ],
    queryFunction: (owner,repo,secretName) => `/repos/${owner}/${repo}/dependabot/secrets/${secretName}`,
    keys: []
  },
  {
    title: 'Get a diff of the dependencies between commits',
    subtitle: 'Gets the diff of the dependency changes between two commits of a repository, based on the changes to the dependency manifests made in those commits.',
    icon: githubLogo,
    id: 'getADiffOfTheDependenciesBetweenCommitsReposOwnerRepoDependencyGraphCompareBasehead',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Basehead',
        id: 'basehead',
        help: 'The base and head Git revisions to compare. The Git revisions will be resolved to commit SHAs. Named revisions will be resolved to their corresponding HEAD commits, and an appropriate merge base will be determined. This parameter expects the format `{base}...{head}`.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.manifestPath
    ],
    queryFunction: (owner,repo,basehead) => `/repos/${owner}/${repo}/dependency-graph/compare/${basehead}`,
    keys: []
  },
  {
    title: 'List deployments',
    subtitle: 'Simple filtering of deployments is available via query parameters:',
    icon: githubLogo,
    id: 'listDeploymentsReposOwnerRepoDeployments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Sha',
        id: 'sha',
        help: 'The SHA recorded at creation time.',
        type: 'text',
        value: 'none',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ref',
        id: 'ref',
        help: 'The name of the ref. This can be a branch, tag, or SHA.',
        type: 'text',
        value: 'none',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Task',
        id: 'task',
        help: 'The name of the task for the deployment (e.g., `deploy` or `deploy:migrations`).',
        type: 'text',
        value: 'none',
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Environment',
        id: 'environment',
        help: 'The name of the environment that was deployed to (e.g., `staging` or `production`).',
        type: 'text',
        value: 'none',
        isQueryParameter: true
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/deployments`,
    keys: []
  },
  {
    title: 'Get a deployment',
    subtitle: '',
    icon: githubLogo,
    id: 'getADeploymentReposOwnerRepoDeploymentsDeploymentId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.deploymentId
    ],
    queryFunction: (owner,repo,deploymentId) => `/repos/${owner}/${repo}/deployments/${deploymentId}`,
    keys: []
  },
  {
    title: 'List deployment statuses',
    subtitle: 'Users with pull access can view deployment statuses for a deployment:',
    icon: githubLogo,
    id: 'listDeploymentStatusesReposOwnerRepoDeploymentsDeploymentIdStatuses',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.deploymentId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,deploymentId) => `/repos/${owner}/${repo}/deployments/${deploymentId}/statuses`,
    keys: []
  },
  {
    title: 'Get a deployment status',
    subtitle: 'Users with pull access can view a deployment status for a deployment:',
    icon: githubLogo,
    id: 'getADeploymentStatusReposOwnerRepoDeploymentsDeploymentIdStatusesStatusId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.deploymentId,
      {
        isRequired: true,
        title: 'Status Id',
        id: 'status_id',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,deploymentId,statusId) => `/repos/${owner}/${repo}/deployments/${deploymentId}/statuses/${statusId}`,
    keys: []
  },
  {
    title: 'Get all environments',
    subtitle: 'Get all environments for a repository.\n\nAnyone with read access to the repository can use this endpoint. If the repository is private, you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAllEnvironmentsReposOwnerRepoEnvironments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/environments`,
    keys: []
  },
  {
    title: 'Get an environment',
    subtitle: 'Anyone with read access to the repository can use this endpoint. If the repository is private, you must use an access token with the `repo` scope. GitHub Apps must have the `actions:read` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnEnvironmentReposOwnerRepoEnvironmentsEnvironmentName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.environmentName
    ],
    queryFunction: (owner,repo,environmentName) => `/repos/${owner}/${repo}/environments/${environmentName}`,
    keys: []
  },
  {
    title: 'List repository events',
    subtitle: '',
    icon: githubLogo,
    id: 'listRepositoryEventsReposOwnerRepoEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/events`,
    keys: []
  },
  {
    title: 'List forks',
    subtitle: '',
    icon: githubLogo,
    id: 'listForksReposOwnerRepoForks',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The sort order. Can be either `newest`, `oldest`, or `stargazers`.',
        type: 'select',
        value: 'newest',
        isQueryParameter: true,
        options: [
          {
            id: 'newest',
            text: 'Newest',
            value: 'newest'
          },
          {
            id: 'oldest',
            text: 'Oldest',
            value: 'oldest'
          },
          {
            id: 'stargazers',
            text: 'Stargazers',
            value: 'stargazers'
          },
          {
            id: 'watchers',
            text: 'Watchers',
            value: 'watchers'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/forks`,
    keys: []
  },
  {
    title: 'Get a blob',
    subtitle: 'The `content` in the response will always be Base64 encoded.\n\n_Note_: This API supports blobs up to 100 megabytes in size.',
    icon: githubLogo,
    id: 'getABlobReposOwnerRepoGitBlobsFileSha',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'File Sha',
        id: 'file_sha',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,fileSha) => `/repos/${owner}/${repo}/git/blobs/${fileSha}`,
    keys: []
  },
  {
    title: 'Get a commit',
    subtitle: 'Gets a Git [commit object](https://git-scm.com/book/en/v1/Git-Internals-Git-Objects#Commit-Objects).\n\n**Signature verification object**\n\nThe response will include a `verification` object that describes the result of verifying the commit\'s signature. The following fields are included in the `verification` object:\n\n| Name | Type | Description |\n| ---- | ---- | ----------- |\n| `verified` | `boolean` | Indicates whether GitHub considers the signature in this commit to be verified. |\n| `reason` | `string` | The reason for verified value. Possible values and their meanings are enumerated in the table below. |\n| `signature` | `string` | The signature that was extracted from the commit. |\n| `payload` | `string` | The value that was signed. |\n\nThese are the possible values for `reason` in the `verification` object:\n\n| Value | Description |\n| ----- | ----------- |\n| `expired_key` | The key that made the signature is expired. |\n| `not_signing_key` | The \'signing\' flag is not among the usage flags in the GPG key that made the signature. |\n| `gpgverify_error` | There was an error communicating with the signature verification service. |\n| `gpgverify_unavailable` | The signature verification service is currently unavailable. |\n| `unsigned` | The object does not include a signature. |\n| `unknown_signature_type` | A non-PGP signature was found in the commit. |\n| `no_user` | No user was associated with the `committer` email address in the commit. |\n| `unverified_email` | The `committer` email address in the commit was associated with a user, but the email address is not verified on her/his account. |\n| `bad_email` | The `committer` email address in the commit is not included in the identities of the PGP key that made the signature. |\n| `unknown_key` | The key that made the signature has not been registered with any user\'s account. |\n| `malformed_signature` | There was an error parsing the signature. |\n| `invalid` | The signature could not be cryptographically verified using the key whose key-id was found in the signature. |\n| `valid` | None of the above errors applied, so the signature is considered to be verified. |',
    icon: githubLogo,
    id: 'getACommitReposOwnerRepoGitCommitsCommitSha',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commitSha
    ],
    queryFunction: (owner,repo,commitSha) => `/repos/${owner}/${repo}/git/commits/${commitSha}`,
    keys: []
  },
  {
    title: 'List matching references',
    subtitle: 'Returns an array of references from your Git database that match the supplied name. The `:ref` in the URL must be formatted as `heads/<branch name>` for branches and `tags/<tag name>` for tags. If the `:ref` doesn\'t exist in the repository, but existing refs start with `:ref`, they will be returned as an array.\n\nWhen you use this endpoint without providing a `:ref`, it will return an array of all the references from your Git database, including notes and stashes if they exist on the server. Anything in the namespace is returned, not just `heads` and `tags`.\n\n**Note:** You need to explicitly [request a pull request](https://docs.github.com/rest/reference/pulls#get-a-pull-request) to trigger a test merge commit, which checks the mergeability of pull requests. For more information, see \'[Checking mergeability of pull requests](https://docs.github.com/rest/guides/getting-started-with-the-git-database-api#checking-mergeability-of-pull-requests)\'.\n\nIf you request matching references for a branch named `feature` but the branch `feature` doesn\'t exist, the response can still include other matching head refs that start with the word `feature`, such as `featureA` and `featureB`.',
    icon: githubLogo,
    id: 'listMatchingReferencesReposOwnerRepoGitMatchingRefsRef',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        help: 'ref parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/git/matching-refs/${ref}`,
    keys: []
  },
  {
    title: 'Get a reference',
    subtitle: 'Returns a single reference from your Git database. The `:ref` in the URL must be formatted as `heads/<branch name>` for branches and `tags/<tag name>` for tags. If the `:ref` doesn\'t match an existing ref, a `404` is returned.\n\n**Note:** You need to explicitly [request a pull request](https://docs.github.com/rest/reference/pulls#get-a-pull-request) to trigger a test merge commit, which checks the mergeability of pull requests. For more information, see \'[Checking mergeability of pull requests](https://docs.github.com/rest/guides/getting-started-with-the-git-database-api#checking-mergeability-of-pull-requests)\'.',
    icon: githubLogo,
    id: 'getAReferenceReposOwnerRepoGitRefRef',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        help: 'ref parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/git/ref/${ref}`,
    keys: []
  },
  {
    title: 'Get a tag',
    subtitle: '**Signature verification object**\n\nThe response will include a `verification` object that describes the result of verifying the commit\'s signature. The following fields are included in the `verification` object:\n\n| Name | Type | Description |\n| ---- | ---- | ----------- |\n| `verified` | `boolean` | Indicates whether GitHub considers the signature in this commit to be verified. |\n| `reason` | `string` | The reason for verified value. Possible values and their meanings are enumerated in table below. |\n| `signature` | `string` | The signature that was extracted from the commit. |\n| `payload` | `string` | The value that was signed. |\n\nThese are the possible values for `reason` in the `verification` object:\n\n| Value | Description |\n| ----- | ----------- |\n| `expired_key` | The key that made the signature is expired. |\n| `not_signing_key` | The \'signing\' flag is not among the usage flags in the GPG key that made the signature. |\n| `gpgverify_error` | There was an error communicating with the signature verification service. |\n| `gpgverify_unavailable` | The signature verification service is currently unavailable. |\n| `unsigned` | The object does not include a signature. |\n| `unknown_signature_type` | A non-PGP signature was found in the commit. |\n| `no_user` | No user was associated with the `committer` email address in the commit. |\n| `unverified_email` | The `committer` email address in the commit was associated with a user, but the email address is not verified on her/his account. |\n| `bad_email` | The `committer` email address in the commit is not included in the identities of the PGP key that made the signature. |\n| `unknown_key` | The key that made the signature has not been registered with any user\'s account. |\n| `malformed_signature` | There was an error parsing the signature. |\n| `invalid` | The signature could not be cryptographically verified using the key whose key-id was found in the signature. |\n| `valid` | None of the above errors applied, so the signature is considered to be verified. |',
    icon: githubLogo,
    id: 'getATagReposOwnerRepoGitTagsTagSha',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Tag Sha',
        id: 'tag_sha',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,tagSha) => `/repos/${owner}/${repo}/git/tags/${tagSha}`,
    keys: []
  },
  {
    title: 'Get a tree',
    subtitle: 'Returns a single tree using the SHA1 value for that tree.\n\nIf `truncated` is `true` in the response then the number of items in the `tree` array exceeded our maximum limit. If you need to fetch more items, use the non-recursive method of fetching trees, and fetch one sub-tree at a time.',
    icon: githubLogo,
    id: 'getATreeReposOwnerRepoGitTreesTreeSha',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Tree Sha',
        id: 'tree_sha',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Recursive',
        id: 'recursive',
        help: 'Setting this parameter to any value returns the objects or subtrees referenced by the tree specified in `:tree_sha`. For example, setting `recursive` to any of the following will enable returning objects or subtrees: `0`, `1`, `\'true\'`, and `\'false\'`. Omit this parameter to prevent recursively returning objects or subtrees.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo,treeSha) => `/repos/${owner}/${repo}/git/trees/${treeSha}`,
    keys: []
  },
  {
    title: 'List repository webhooks',
    subtitle: '',
    icon: githubLogo,
    id: 'listRepositoryWebhooksReposOwnerRepoHooks',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/hooks`,
    keys: []
  },
  {
    title: 'Get a repository webhook',
    subtitle: 'Returns a webhook configured in a repository. To get only the webhook `config` properties, see \'[Get a webhook configuration for a repository](/rest/reference/repos#get-a-webhook-configuration-for-a-repository).\'',
    icon: githubLogo,
    id: 'getARepositoryWebhookReposOwnerRepoHooksHookId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.hookId
    ],
    queryFunction: (owner,repo,hookId) => `/repos/${owner}/${repo}/hooks/${hookId}`,
    keys: []
  },
  {
    title: 'Get a webhook configuration for a repository',
    subtitle: 'Returns the webhook configuration for a repository. To get more information about the webhook, including the `active` state and `events`, use \'[Get a repository webhook](/rest/reference/orgs#get-a-repository-webhook).\'\n\nAccess tokens must have the `read:repo_hook` or `repo` scope, and GitHub Apps must have the `repository_hooks:read` permission.',
    icon: githubLogo,
    id: 'getAWebhookConfigurationForARepositoryReposOwnerRepoHooksHookIdConfig',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.hookId
    ],
    queryFunction: (owner,repo,hookId) => `/repos/${owner}/${repo}/hooks/${hookId}/config`,
    keys: []
  },
  {
    title: 'List deliveries for a repository webhook',
    subtitle: 'Returns a list of webhook deliveries for a webhook configured in a repository.',
    icon: githubLogo,
    id: 'listDeliveriesForARepositoryWebhookReposOwnerRepoHooksHookIdDeliveries',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.hookId,
      parameters.perPage,
      parameters.cursor
    ],
    queryFunction: (owner,repo,hookId) => `/repos/${owner}/${repo}/hooks/${hookId}/deliveries`,
    keys: []
  },
  {
    title: 'Get a delivery for a repository webhook',
    subtitle: 'Returns a delivery for a webhook configured in a repository.',
    icon: githubLogo,
    id: 'getADeliveryForARepositoryWebhookReposOwnerRepoHooksHookIdDeliveriesDeliveryId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.hookId,
      parameters.deliveryId
    ],
    queryFunction: (owner,repo,hookId,deliveryId) => `/repos/${owner}/${repo}/hooks/${hookId}/deliveries/${deliveryId}`,
    keys: []
  },
  {
    title: 'Get an import status',
    subtitle: 'View the progress of an import.\n\n**Import status**\n\nThis section includes details about the possible values of the `status` field of the Import Progress response.\n\nAn import that does not have errors will progress through these steps:\n\n*   `detecting` - the \'detection\' step of the import is in progress because the request did not include a `vcs` parameter. The import is identifying the type of source control present at the URL.\n*   `importing` - the \'raw\' step of the import is in progress. This is where commit data is fetched from the original repository. The import progress response will include `commit_count` (the total number of raw commits that will be imported) and `percent` (0 - 100, the current progress through the import).\n*   `mapping` - the \'rewrite\' step of the import is in progress. This is where SVN branches are converted to Git branches, and where author updates are applied. The import progress response does not include progress information.\n*   `pushing` - the \'push\' step of the import is in progress. This is where the importer updates the repository on GitHub. The import progress response will include `push_percent`, which is the percent value reported by `git push` when it is \'Writing objects\'.\n*   `complete` - the import is complete, and the repository is ready on GitHub.\n\nIf there are problems, you will see one of these in the `status` field:\n\n*   `auth_failed` - the import requires authentication in order to connect to the original repository. To update authentication for the import, please see the [Update an import](https://docs.github.com/rest/reference/migrations#update-an-import) section.\n*   `error` - the import encountered an error. The import progress response will include the `failed_step` and an error message. Contact [GitHub Support](https://support.github.com/contact?tags=dotcom-rest-api) for more information.\n*   `detection_needs_auth` - the importer requires authentication for the originating repository to continue detection. To update authentication for the import, please see the [Update an import](https://docs.github.com/rest/reference/migrations#update-an-import) section.\n*   `detection_found_nothing` - the importer didn\'t recognize any source control at the URL. To resolve, [Cancel the import](https://docs.github.com/rest/reference/migrations#cancel-an-import) and [retry](https://docs.github.com/rest/reference/migrations#start-an-import) with the correct URL.\n*   `detection_found_multiple` - the importer found several projects or repositories at the provided URL. When this is the case, the Import Progress response will also include a `project_choices` field with the possible project choices as values. To update project choice, please see the [Update an import](https://docs.github.com/rest/reference/migrations#update-an-import) section.\n\n**The project_choices field**\n\nWhen multiple projects are found at the provided URL, the response hash will include a `project_choices` field, the value of which is an array of hashes each representing a project choice. The exact key/value pairs of the project hashes will differ depending on the version control type.\n\n**Git LFS related fields**\n\nThis section includes details about Git LFS related fields that may be present in the Import Progress response.\n\n*   `use_lfs` - describes whether the import has been opted in or out of using Git LFS. The value can be `opt_in`, `opt_out`, or `undecided` if no action has been taken.\n*   `has_large_files` - the boolean value describing whether files larger than 100MB were found during the `importing` step.\n*   `large_files_size` - the total size in gigabytes of files larger than 100MB found in the originating repository.\n*   `large_files_count` - the total number of files larger than 100MB found in the originating repository. To see a list of these files, make a \'Get Large Files\' request.',
    icon: githubLogo,
    id: 'getAnImportStatusReposOwnerRepoImport',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/import`,
    keys: []
  },
  {
    title: 'Get commit authors',
    subtitle: 'Each type of source control system represents authors in a different way. For example, a Git commit author has a display name and an email address, but a Subversion commit author just has a username. The GitHub Importer will make the author information valid, but the author might not be correct. For example, it will change the bare Subversion username `hubot` into something like `hubot <hubot@12341234-abab-fefe-8787-fedcba987654>`.\n\nThis endpoint and the [Map a commit author](https://docs.github.com/rest/reference/migrations#map-a-commit-author) endpoint allow you to provide correct Git author information.',
    icon: githubLogo,
    id: 'getCommitAuthorsReposOwnerRepoImportAuthors',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.sinceUser
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/import/authors`,
    keys: []
  },
  {
    title: 'Get large files',
    subtitle: 'List files larger than 100MB found during the import',
    icon: githubLogo,
    id: 'getLargeFilesReposOwnerRepoImportLargeFiles',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/import/large_files`,
    keys: []
  },
  {
    title: 'Get a repository installation for the authenticated app',
    subtitle: 'Enables an authenticated GitHub App to find the repository\'s installation information. The installation\'s account type will be either an organization or a user account, depending which account the repository belongs to.\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'getARepositoryInstallationForTheAuthenticatedAppReposOwnerRepoInstallation',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/installation`,
    keys: []
  },
  {
    title: 'Get interaction restrictions for a repository',
    subtitle: 'Shows which type of GitHub user can interact with this repository and when the restriction expires. If there are no restrictions, you will see an empty response.',
    icon: githubLogo,
    id: 'getInteractionRestrictionsForARepositoryReposOwnerRepoInteractionLimits',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/interaction-limits`,
    keys: []
  },
  {
    title: 'List repository invitations',
    subtitle: 'When authenticating as a user with admin rights to a repository, this endpoint will list all currently open repository invitations.',
    icon: githubLogo,
    id: 'listRepositoryInvitationsReposOwnerRepoInvitations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/invitations`,
    keys: []
  },
  {
    title: 'List repository issues',
    subtitle: 'List issues in a repository.\n\n**Note**: GitHub\'s REST API v3 considers every pull request an issue, but not every issue is a pull request. For this\nreason, \'Issues\' endpoints may return both issues and pull requests in the response. You can identify pull requests by\nthe `pull_request` key. Be aware that the `id` of a pull request returned from \'Issues\' endpoints will be an _issue id_. To find out the pull\nrequest id, use the \'[List pull requests](https://docs.github.com/rest/reference/pulls#list-pull-requests)\' endpoint.',
    icon: githubLogo,
    id: 'listRepositoryIssuesReposOwnerRepoIssues',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Milestone',
        id: 'milestone',
        help: 'If an `integer` is passed, it should refer to a milestone by its `number` field. If the string `*` is passed, issues with any milestone are accepted. If the string `none` is passed, issues without milestones are returned.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the issues to return. Can be either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Assignee',
        id: 'assignee',
        help: 'Can be the name of a user. Pass in `none` for issues with no assigned user, and `*` for issues assigned to any user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Creator',
        id: 'creator',
        help: 'The user that created the issue.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Mentioned',
        id: 'mentioned',
        help: 'A user that\'s mentioned in the issue.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.labels,
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'What to sort results by. Can be either `created`, `updated`, `comments`.',
        type: 'select',
        value: 'created',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'comments',
            text: 'Comments',
            value: 'comments'
          }
        ]
      },
      parameters.direction,
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/issues`,
    keys: []
  },
  {
    title: 'List issue comments for a repository',
    subtitle: 'By default, Issue Comments are ordered by ascending ID.',
    icon: githubLogo,
    id: 'listIssueCommentsForARepositoryReposOwnerRepoIssuesComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.sort,
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'Either `asc` or `desc`. Ignored without the `sort` parameter.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/issues/comments`,
    keys: []
  },
  {
    title: 'Get an issue comment',
    subtitle: '',
    icon: githubLogo,
    id: 'getAnIssueCommentReposOwnerRepoIssuesCommentsCommentId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commentId
    ],
    queryFunction: (owner,repo,commentId) => `/repos/${owner}/${repo}/issues/comments/${commentId}`,
    keys: []
  },
  {
    title: 'List reactions for an issue comment',
    subtitle: 'List the reactions to an [issue comment](https://docs.github.com/rest/reference/issues#comments).',
    icon: githubLogo,
    id: 'listReactionsForAnIssueCommentReposOwnerRepoIssuesCommentsCommentIdReactions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commentId,
      {
        isRequired: false,
        title: 'Content',
        id: 'content',
        help: 'Returns a single [reaction type](https://docs.github.com/rest/reference/reactions#reaction-types). Omit this parameter to list all reactions to an issue comment.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '+1',
            text: '+1',
            value: '+1'
          },
          {
            id: '',
            text: '-1',
            value: '-1'
          },
          {
            id: 'laugh',
            text: 'Laugh',
            value: 'laugh'
          },
          {
            id: 'confused',
            text: 'Confused',
            value: 'confused'
          },
          {
            id: 'heart',
            text: 'Heart',
            value: 'heart'
          },
          {
            id: 'hooray',
            text: 'Hooray',
            value: 'hooray'
          },
          {
            id: 'rocket',
            text: 'Rocket',
            value: 'rocket'
          },
          {
            id: 'eyes',
            text: 'Eyes',
            value: 'eyes'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,commentId) => `/repos/${owner}/${repo}/issues/comments/${commentId}/reactions`,
    keys: []
  },
  {
    title: 'List issue events for a repository',
    subtitle: '',
    icon: githubLogo,
    id: 'listIssueEventsForARepositoryReposOwnerRepoIssuesEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/issues/events`,
    keys: []
  },
  {
    title: 'Get an issue event',
    subtitle: '',
    icon: githubLogo,
    id: 'getAnIssueEventReposOwnerRepoIssuesEventsEventId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Event Id',
        id: 'event_id',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,eventId) => `/repos/${owner}/${repo}/issues/events/${eventId}`,
    keys: []
  },
  {
    title: 'Get an issue',
    subtitle: 'The API returns a [`301 Moved Permanently` status](https://docs.github.com/rest/overview/resources-in-the-rest-api#http-redirects-redirects) if the issue was\n[transferred](https://docs.github.com/articles/transferring-an-issue-to-another-repository/) to another repository. If\nthe issue was transferred to or deleted from a repository where the authenticated user lacks read access, the API\nreturns a `404 Not Found` status. If the issue was deleted from a repository where the authenticated user has read\naccess, the API returns a `410 Gone` status. To receive webhook events for transferred and deleted issues, subscribe\nto the [`issues`](https://docs.github.com/webhooks/event-payloads/#issues) webhook.\n\n**Note**: GitHub\'s REST API v3 considers every pull request an issue, but not every issue is a pull request. For this\nreason, \'Issues\' endpoints may return both issues and pull requests in the response. You can identify pull requests by\nthe `pull_request` key. Be aware that the `id` of a pull request returned from \'Issues\' endpoints will be an _issue id_. To find out the pull\nrequest id, use the \'[List pull requests](https://docs.github.com/rest/reference/pulls#list-pull-requests)\' endpoint.',
    icon: githubLogo,
    id: 'getAnIssueReposOwnerRepoIssuesIssueNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.issueNumber
    ],
    queryFunction: (owner,repo,issueNumber) => `/repos/${owner}/${repo}/issues/${issueNumber}`,
    keys: []
  },
  {
    title: 'List issue comments',
    subtitle: 'Issue Comments are ordered by ascending ID.',
    icon: githubLogo,
    id: 'listIssueCommentsReposOwnerRepoIssuesIssueNumberComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.issueNumber,
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,issueNumber) => `/repos/${owner}/${repo}/issues/${issueNumber}/comments`,
    keys: []
  },
  {
    title: 'List issue events',
    subtitle: '',
    icon: githubLogo,
    id: 'listIssueEventsReposOwnerRepoIssuesIssueNumberEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.issueNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,issueNumber) => `/repos/${owner}/${repo}/issues/${issueNumber}/events`,
    keys: []
  },
  {
    title: 'List labels for an issue',
    subtitle: '',
    icon: githubLogo,
    id: 'listLabelsForAnIssueReposOwnerRepoIssuesIssueNumberLabels',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.issueNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,issueNumber) => `/repos/${owner}/${repo}/issues/${issueNumber}/labels`,
    keys: []
  },
  {
    title: 'List reactions for an issue',
    subtitle: 'List the reactions to an [issue](https://docs.github.com/rest/reference/issues).',
    icon: githubLogo,
    id: 'listReactionsForAnIssueReposOwnerRepoIssuesIssueNumberReactions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.issueNumber,
      {
        isRequired: false,
        title: 'Content',
        id: 'content',
        help: 'Returns a single [reaction type](https://docs.github.com/rest/reference/reactions#reaction-types). Omit this parameter to list all reactions to an issue.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '+1',
            text: '+1',
            value: '+1'
          },
          {
            id: '',
            text: '-1',
            value: '-1'
          },
          {
            id: 'laugh',
            text: 'Laugh',
            value: 'laugh'
          },
          {
            id: 'confused',
            text: 'Confused',
            value: 'confused'
          },
          {
            id: 'heart',
            text: 'Heart',
            value: 'heart'
          },
          {
            id: 'hooray',
            text: 'Hooray',
            value: 'hooray'
          },
          {
            id: 'rocket',
            text: 'Rocket',
            value: 'rocket'
          },
          {
            id: 'eyes',
            text: 'Eyes',
            value: 'eyes'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,issueNumber) => `/repos/${owner}/${repo}/issues/${issueNumber}/reactions`,
    keys: []
  },
  {
    title: 'List timeline events for an issue',
    subtitle: '',
    icon: githubLogo,
    id: 'listTimelineEventsForAnIssueReposOwnerRepoIssuesIssueNumberTimeline',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.issueNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,issueNumber) => `/repos/${owner}/${repo}/issues/${issueNumber}/timeline`,
    keys: []
  },
  {
    title: 'List deploy keys',
    subtitle: '',
    icon: githubLogo,
    id: 'listDeployKeysReposOwnerRepoKeys',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/keys`,
    keys: []
  },
  {
    title: 'Get a deploy key',
    subtitle: '',
    icon: githubLogo,
    id: 'getADeployKeyReposOwnerRepoKeysKeyId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.keyId
    ],
    queryFunction: (owner,repo,keyId) => `/repos/${owner}/${repo}/keys/${keyId}`,
    keys: []
  },
  {
    title: 'List labels for a repository',
    subtitle: '',
    icon: githubLogo,
    id: 'listLabelsForARepositoryReposOwnerRepoLabels',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/labels`,
    keys: []
  },
  {
    title: 'Get a label',
    subtitle: '',
    icon: githubLogo,
    id: 'getALabelReposOwnerRepoLabelsName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,name) => `/repos/${owner}/${repo}/labels/${name}`,
    keys: []
  },
  {
    title: 'List repository languages',
    subtitle: 'Lists languages for the specified repository. The value shown for each language is the number of bytes of code written in that language.',
    icon: githubLogo,
    id: 'listRepositoryLanguagesReposOwnerRepoLanguages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/languages`,
    keys: []
  },
  {
    title: 'Get the license for a repository',
    subtitle: 'This method returns the contents of the repository\'s license file, if one is detected.\n\nSimilar to [Get repository content](https://docs.github.com/rest/reference/repos#get-repository-content), this method also supports [custom media types](https://docs.github.com/rest/overview/media-types) for retrieving the raw license content or rendered license HTML.',
    icon: githubLogo,
    id: 'getTheLicenseForARepositoryReposOwnerRepoLicense',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/license`,
    keys: []
  },
  {
    title: 'List milestones',
    subtitle: '',
    icon: githubLogo,
    id: 'listMilestonesReposOwnerRepoMilestones',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'The state of the milestone. Either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'What to sort results by. Either `due_on` or `completeness`.',
        type: 'select',
        value: 'due_on',
        isQueryParameter: true,
        options: [
          {
            id: 'dueOn',
            text: 'Due On',
            value: 'due_on'
          },
          {
            id: 'completeness',
            text: 'Completeness',
            value: 'completeness'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'The direction of the sort. Either `asc` or `desc`.',
        type: 'select',
        value: 'asc',
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/milestones`,
    keys: []
  },
  {
    title: 'Get a milestone',
    subtitle: '',
    icon: githubLogo,
    id: 'getAMilestoneReposOwnerRepoMilestonesMilestoneNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.milestoneNumber
    ],
    queryFunction: (owner,repo,milestoneNumber) => `/repos/${owner}/${repo}/milestones/${milestoneNumber}`,
    keys: []
  },
  {
    title: 'List labels for issues in a milestone',
    subtitle: '',
    icon: githubLogo,
    id: 'listLabelsForIssuesInAMilestoneReposOwnerRepoMilestonesMilestoneNumberLabels',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.milestoneNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,milestoneNumber) => `/repos/${owner}/${repo}/milestones/${milestoneNumber}/labels`,
    keys: []
  },
  {
    title: 'List repository notifications for the authenticated user',
    subtitle: 'List all notifications for the current user.',
    icon: githubLogo,
    id: 'listRepositoryNotificationsForTheAuthenticatedUserReposOwnerRepoNotifications',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.all,
      parameters.participating,
      parameters.since,
      parameters.before,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/notifications`,
    keys: []
  },
  {
    title: 'Get a GitHub Pages site',
    subtitle: '',
    icon: githubLogo,
    id: 'getAGithubPagesSiteReposOwnerRepoPages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/pages`,
    keys: []
  },
  {
    title: 'List GitHub Pages builds',
    subtitle: '',
    icon: githubLogo,
    id: 'listGithubPagesBuildsReposOwnerRepoPagesBuilds',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/pages/builds`,
    keys: []
  },
  {
    title: 'Get latest Pages build',
    subtitle: '',
    icon: githubLogo,
    id: 'getLatestPagesBuildReposOwnerRepoPagesBuildsLatest',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/pages/builds/latest`,
    keys: []
  },
  {
    title: 'Get GitHub Pages build',
    subtitle: '',
    icon: githubLogo,
    id: 'getGithubPagesBuildReposOwnerRepoPagesBuildsBuildId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Build Id',
        id: 'build_id',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,buildId) => `/repos/${owner}/${repo}/pages/builds/${buildId}`,
    keys: []
  },
  {
    title: 'Get a DNS health check for GitHub Pages',
    subtitle: 'Gets a health check of the DNS settings for the `CNAME` record configured for a repository\'s GitHub Pages.\n\nThe first request to this endpoint returns a `202 Accepted` status and starts an asynchronous background task to get the results for the domain. After the background task completes, subsequent requests to this endpoint return a `200 OK` status with the health check results in the response.\n\nUsers must have admin or owner permissions. GitHub Apps must have the `pages:write` and `administration:write` permission to use this endpoint.',
    icon: githubLogo,
    id: 'getADnsHealthCheckForGithubPagesReposOwnerRepoPagesHealth',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/pages/health`,
    keys: []
  },
  {
    title: 'List repository projects',
    subtitle: 'Lists the projects in a repository. Returns a `404 Not Found` status if projects are disabled in the repository. If you do not have sufficient privileges to perform this action, a `401 Unauthorized` or `410 Gone` status is returned.',
    icon: githubLogo,
    id: 'listRepositoryProjectsReposOwnerRepoProjects',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the projects to return. Can be either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/projects`,
    keys: []
  },
  {
    title: 'List pull requests',
    subtitle: 'Draft pull requests are available in public repositories with GitHub Free and GitHub Free for organizations, GitHub Pro, and legacy per-repository billing plans, and in public and private repositories with GitHub Team and GitHub Enterprise Cloud. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.',
    icon: githubLogo,
    id: 'listPullRequestsReposOwnerRepoPulls',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Either `open`, `closed`, or `all` to filter by state.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Head',
        id: 'head',
        help: 'Filter pulls by head user or head organization and branch name in the format of `user:ref-name` or `organization:ref-name`. For example: `github:new-script-format` or `octocat:test-branch`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Base',
        id: 'base',
        help: 'Filter pulls by base branch name. Example: `gh-pages`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'What to sort results by. Can be either `created`, `updated`, `popularity` (comment count) or `long-running` (age, filtering by pulls updated in the last month).',
        type: 'select',
        value: 'created',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'popularity',
            text: 'Popularity',
            value: 'popularity'
          },
          {
            id: 'longRunning',
            text: 'Long-Running',
            value: 'long-running'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'The direction of the sort. Can be either `asc` or `desc`. Default: `desc` when sort is `created` or sort is not specified, otherwise `asc`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/pulls`,
    keys: []
  },
  {
    title: 'List review comments in a repository',
    subtitle: 'Lists review comments for all pull requests in a repository. By default, review comments are in ascending order by ID.',
    icon: githubLogo,
    id: 'listReviewCommentsInARepositoryReposOwnerRepoPullsComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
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
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'createdAt',
            text: 'Created At',
            value: 'created_at'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'Can be either `asc` or `desc`. Ignored without `sort` parameter.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/pulls/comments`,
    keys: []
  },
  {
    title: 'Get a review comment for a pull request',
    subtitle: 'Provides details for a review comment.',
    icon: githubLogo,
    id: 'getAReviewCommentForAPullRequestReposOwnerRepoPullsCommentsCommentId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commentId
    ],
    queryFunction: (owner,repo,commentId) => `/repos/${owner}/${repo}/pulls/comments/${commentId}`,
    keys: []
  },
  {
    title: 'List reactions for a pull request review comment',
    subtitle: 'List the reactions to a [pull request review comment](https://docs.github.com/rest/reference/pulls#review-comments).',
    icon: githubLogo,
    id: 'listReactionsForAPullRequestReviewCommentReposOwnerRepoPullsCommentsCommentIdReactions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.commentId,
      {
        isRequired: false,
        title: 'Content',
        id: 'content',
        help: 'Returns a single [reaction type](https://docs.github.com/rest/reference/reactions#reaction-types). Omit this parameter to list all reactions to a pull request review comment.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '+1',
            text: '+1',
            value: '+1'
          },
          {
            id: '',
            text: '-1',
            value: '-1'
          },
          {
            id: 'laugh',
            text: 'Laugh',
            value: 'laugh'
          },
          {
            id: 'confused',
            text: 'Confused',
            value: 'confused'
          },
          {
            id: 'heart',
            text: 'Heart',
            value: 'heart'
          },
          {
            id: 'hooray',
            text: 'Hooray',
            value: 'hooray'
          },
          {
            id: 'rocket',
            text: 'Rocket',
            value: 'rocket'
          },
          {
            id: 'eyes',
            text: 'Eyes',
            value: 'eyes'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,commentId) => `/repos/${owner}/${repo}/pulls/comments/${commentId}/reactions`,
    keys: []
  },
  {
    title: 'Get a pull request',
    subtitle: 'Draft pull requests are available in public repositories with GitHub Free and GitHub Free for organizations, GitHub Pro, and legacy per-repository billing plans, and in public and private repositories with GitHub Team and GitHub Enterprise Cloud. For more information, see [GitHub\'s products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation.\n\nLists details of a pull request by providing its number.\n\nWhen you get, [create](https://docs.github.com/rest/reference/pulls/#create-a-pull-request), or [edit](https://docs.github.com/rest/reference/pulls#update-a-pull-request) a pull request, GitHub creates a merge commit to test whether the pull request can be automatically merged into the base branch. This test commit is not added to the base branch or the head branch. You can review the status of the test commit using the `mergeable` key. For more information, see \'[Checking mergeability of pull requests](https://docs.github.com/rest/guides/getting-started-with-the-git-database-api#checking-mergeability-of-pull-requests)\'.\n\nThe value of the `mergeable` attribute can be `true`, `false`, or `null`. If the value is `null`, then GitHub has started a background job to compute the mergeability. After giving the job time to complete, resubmit the request. When the job finishes, you will see a non-`null` value for the `mergeable` attribute in the response. If `mergeable` is `true`, then `merge_commit_sha` will be the SHA of the _test_ merge commit.\n\nThe value of the `merge_commit_sha` attribute changes depending on the state of the pull request. Before merging a pull request, the `merge_commit_sha` attribute holds the SHA of the _test_ merge commit. After merging a pull request, the `merge_commit_sha` attribute changes depending on how you merged the pull request:\n\n*   If merged as a [merge commit](https://docs.github.com/articles/about-merge-methods-on-github/), `merge_commit_sha` represents the SHA of the merge commit.\n*   If merged via a [squash](https://docs.github.com/articles/about-merge-methods-on-github/#squashing-your-merge-commits), `merge_commit_sha` represents the SHA of the squashed commit on the base branch.\n*   If [rebased](https://docs.github.com/articles/about-merge-methods-on-github/#rebasing-and-merging-your-commits), `merge_commit_sha` represents the commit that the base branch was updated to.\n\nPass the appropriate [media type](https://docs.github.com/rest/overview/media-types/#commits-commit-comparison-and-pull-requests) to fetch diff and patch formats.',
    icon: githubLogo,
    id: 'getAPullRequestReposOwnerRepoPullsPullNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber
    ],
    queryFunction: (owner,repo,pullNumber) => `/repos/${owner}/${repo}/pulls/${pullNumber}`,
    keys: []
  },
  {
    title: 'List review comments on a pull request',
    subtitle: 'Lists all review comments for a pull request. By default, review comments are in ascending order by ID.',
    icon: githubLogo,
    id: 'listReviewCommentsOnAPullRequestReposOwnerRepoPullsPullNumberComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber,
      parameters.sort,
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'Can be either `asc` or `desc`. Ignored without `sort` parameter.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,pullNumber) => `/repos/${owner}/${repo}/pulls/${pullNumber}/comments`,
    keys: []
  },
  {
    title: 'List commits on a pull request',
    subtitle: 'Lists a maximum of 250 commits for a pull request. To receive a complete commit list for pull requests with more than 250 commits, use the [List commits](https://docs.github.com/rest/reference/repos#list-commits) endpoint.',
    icon: githubLogo,
    id: 'listCommitsOnAPullRequestReposOwnerRepoPullsPullNumberCommits',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,pullNumber) => `/repos/${owner}/${repo}/pulls/${pullNumber}/commits`,
    keys: []
  },
  {
    title: 'List pull requests files',
    subtitle: '**Note:** Responses include a maximum of 3000 files. The paginated response returns 30 files per page by default.',
    icon: githubLogo,
    id: 'listPullRequestsFilesReposOwnerRepoPullsPullNumberFiles',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,pullNumber) => `/repos/${owner}/${repo}/pulls/${pullNumber}/files`,
    keys: []
  },
  {
    title: 'Check if a pull request has been merged',
    subtitle: '',
    icon: githubLogo,
    id: 'checkIfAPullRequestHasBeenMergedReposOwnerRepoPullsPullNumberMerge',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber
    ],
    queryFunction: (owner,repo,pullNumber) => `/repos/${owner}/${repo}/pulls/${pullNumber}/merge`,
    keys: []
  },
  {
    title: 'List requested reviewers for a pull request',
    subtitle: '',
    icon: githubLogo,
    id: 'listRequestedReviewersForAPullRequestReposOwnerRepoPullsPullNumberRequestedReviewers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,pullNumber) => `/repos/${owner}/${repo}/pulls/${pullNumber}/requested_reviewers`,
    keys: []
  },
  {
    title: 'List reviews for a pull request',
    subtitle: 'The list of reviews returns in chronological order.',
    icon: githubLogo,
    id: 'listReviewsForAPullRequestReposOwnerRepoPullsPullNumberReviews',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,pullNumber) => `/repos/${owner}/${repo}/pulls/${pullNumber}/reviews`,
    keys: []
  },
  {
    title: 'Get a review for a pull request',
    subtitle: '',
    icon: githubLogo,
    id: 'getAReviewForAPullRequestReposOwnerRepoPullsPullNumberReviewsReviewId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber,
      parameters.reviewId
    ],
    queryFunction: (owner,repo,pullNumber,reviewId) => `/repos/${owner}/${repo}/pulls/${pullNumber}/reviews/${reviewId}`,
    keys: []
  },
  {
    title: 'List comments for a pull request review',
    subtitle: 'List comments for a specific pull request review.',
    icon: githubLogo,
    id: 'listCommentsForAPullRequestReviewReposOwnerRepoPullsPullNumberReviewsReviewIdComments',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.pullNumber,
      parameters.reviewId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,pullNumber,reviewId) => `/repos/${owner}/${repo}/pulls/${pullNumber}/reviews/${reviewId}/comments`,
    keys: []
  },
  {
    title: 'Get a repository README',
    subtitle: 'Gets the preferred README for a repository.\n\nREADMEs support [custom media types](https://docs.github.com/rest/reference/repos#custom-media-types) for retrieving the raw content or rendered HTML.',
    icon: githubLogo,
    id: 'getARepositoryReadmeReposOwnerRepoReadme',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: false,
        title: 'Ref',
        id: 'ref',
        help: 'The name of the commit/branch/tag. Default: the repository\u2019s default branch (usually `master`)',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/readme`,
    keys: []
  },
  {
    title: 'Get a repository README for a directory',
    subtitle: 'Gets the README from a repository directory.\n\nREADMEs support [custom media types](https://docs.github.com/rest/reference/repos#custom-media-types) for retrieving the raw content or rendered HTML.',
    icon: githubLogo,
    id: 'getARepositoryReadmeForADirectoryReposOwnerRepoReadmeDir',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Dir',
        id: 'dir',
        help: 'The alternate path to look for a README file',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ref',
        id: 'ref',
        help: 'The name of the commit/branch/tag. Default: the repository\u2019s default branch (usually `master`)',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (owner,repo,dir) => `/repos/${owner}/${repo}/readme/${dir}`,
    keys: []
  },
  {
    title: 'List releases',
    subtitle: 'This returns a list of releases, which does not include regular Git tags that have not been associated with a release. To get a list of Git tags, use the [Repository Tags API](https://docs.github.com/rest/reference/repos#list-repository-tags).\n\nInformation about published releases are available to everyone. Only users with push access will receive listings for draft releases.',
    icon: githubLogo,
    id: 'listReleasesReposOwnerRepoReleases',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/releases`,
    keys: []
  },
  {
    title: 'Get a release asset',
    subtitle: 'To download the asset\'s binary content, set the `Accept` header of the request to [`application/octet-stream`](https://docs.github.com/rest/overview/media-types). The API will either redirect the client to the location, or stream it directly if possible. API clients should handle both a `200` or `302` response.',
    icon: githubLogo,
    id: 'getAReleaseAssetReposOwnerRepoReleasesAssetsAssetId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.assetId
    ],
    queryFunction: (owner,repo,assetId) => `/repos/${owner}/${repo}/releases/assets/${assetId}`,
    keys: []
  },
  {
    title: 'Get the latest release',
    subtitle: 'View the latest published full release for the repository.\n\nThe latest release is the most recent non-prerelease, non-draft release, sorted by the `created_at` attribute. The `created_at` attribute is the date of the commit used for the release, and not the date when the release was drafted or published.',
    icon: githubLogo,
    id: 'getTheLatestReleaseReposOwnerRepoReleasesLatest',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/releases/latest`,
    keys: []
  },
  {
    title: 'Get a release by tag name',
    subtitle: 'Get a published release with the specified tag.',
    icon: githubLogo,
    id: 'getAReleaseByTagNameReposOwnerRepoReleasesTagsTag',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Tag',
        id: 'tag',
        help: 'tag parameter',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,tag) => `/repos/${owner}/${repo}/releases/tags/${tag}`,
    keys: []
  },
  {
    title: 'Get a release',
    subtitle: '**Note:** This returns an `upload_url` key corresponding to the endpoint for uploading release assets. This key is a [hypermedia resource](https://docs.github.com/rest/overview/resources-in-the-rest-api#hypermedia).',
    icon: githubLogo,
    id: 'getAReleaseReposOwnerRepoReleasesReleaseId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.releaseId
    ],
    queryFunction: (owner,repo,releaseId) => `/repos/${owner}/${repo}/releases/${releaseId}`,
    keys: []
  },
  {
    title: 'List release assets',
    subtitle: '',
    icon: githubLogo,
    id: 'listReleaseAssetsReposOwnerRepoReleasesReleaseIdAssets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.releaseId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,releaseId) => `/repos/${owner}/${repo}/releases/${releaseId}/assets`,
    keys: []
  },
  {
    title: 'List reactions for a release',
    subtitle: 'List the reactions to a [release](https://docs.github.com/rest/reference/repos#releases).',
    icon: githubLogo,
    id: 'listReactionsForAReleaseReposOwnerRepoReleasesReleaseIdReactions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.releaseId,
      {
        isRequired: false,
        title: 'Content',
        id: 'content',
        help: 'Returns a single [reaction type](https://docs.github.com/rest/reference/reactions#reaction-types). Omit this parameter to list all reactions to a release.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: '+1',
            text: '+1',
            value: '+1'
          },
          {
            id: 'laugh',
            text: 'Laugh',
            value: 'laugh'
          },
          {
            id: 'heart',
            text: 'Heart',
            value: 'heart'
          },
          {
            id: 'hooray',
            text: 'Hooray',
            value: 'hooray'
          },
          {
            id: 'rocket',
            text: 'Rocket',
            value: 'rocket'
          },
          {
            id: 'eyes',
            text: 'Eyes',
            value: 'eyes'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo,releaseId) => `/repos/${owner}/${repo}/releases/${releaseId}/reactions`,
    keys: []
  },
  {
    title: 'List secret scanning alerts for a repository',
    subtitle: 'Lists secret scanning alerts for an eligible repository, from newest to oldest.\nTo use this endpoint, you must be an administrator for the repository or for the organization that owns the repository, and you must use a personal access token with the `repo` scope or `security_events` scope.\nFor public repositories, you may instead use the `public_repo` scope.\n\nGitHub Apps must have the `secret_scanning_alerts` read permission to use this endpoint.',
    icon: githubLogo,
    id: 'listSecretScanningAlertsForARepositoryReposOwnerRepoSecretScanningAlerts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.secretScanningAlertState,
      parameters.secretScanningAlertSecretType,
      parameters.secretScanningAlertResolution,
      parameters.secretScanningAlertSort,
      parameters.direction,
      parameters.page,
      parameters.perPage,
      parameters.secretScanningPaginationBeforeOrgRepo,
      parameters.secretScanningPaginationAfterOrgRepo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/secret-scanning/alerts`,
    keys: []
  },
  {
    title: 'Get a secret scanning alert',
    subtitle: 'Gets a single secret scanning alert detected in an eligible repository.\nTo use this endpoint, you must be an administrator for the repository or for the organization that owns the repository, and you must use a personal access token with the `repo` scope or `security_events` scope.\nFor public repositories, you may instead use the `public_repo` scope.\n\nGitHub Apps must have the `secret_scanning_alerts` read permission to use this endpoint.',
    icon: githubLogo,
    id: 'getASecretScanningAlertReposOwnerRepoSecretScanningAlertsAlertNumber',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.alertNumber
    ],
    queryFunction: (owner,repo,alertNumber) => `/repos/${owner}/${repo}/secret-scanning/alerts/${alertNumber}`,
    keys: []
  },
  {
    title: 'List locations for a secret scanning alert',
    subtitle: 'Lists all locations for a given secret scanning alert for an eligible repository.\nTo use this endpoint, you must be an administrator for the repository or for the organization that owns the repository, and you must use a personal access token with the `repo` scope or `security_events` scope.\nFor public repositories, you may instead use the `public_repo` scope.\n\nGitHub Apps must have the `secret_scanning_alerts` read permission to use this endpoint.',
    icon: githubLogo,
    id: 'listLocationsForASecretScanningAlertReposOwnerRepoSecretScanningAlertsAlertNumberLocations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.alertNumber,
      parameters.page,
      parameters.perPage
    ],
    queryFunction: (owner,repo,alertNumber) => `/repos/${owner}/${repo}/secret-scanning/alerts/${alertNumber}/locations`,
    keys: []
  },
  {
    title: 'List stargazers',
    subtitle: 'Lists the people that have starred the repository.\n\nYou can also find out _when_ stars were created by passing the following custom [media type](https://docs.github.com/rest/overview/media-types/) via the `Accept` header:',
    icon: githubLogo,
    id: 'listStargazersReposOwnerRepoStargazers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/stargazers`,
    keys: []
  },
  {
    title: 'Get the weekly commit activity',
    subtitle: 'Returns a weekly aggregate of the number of additions and deletions pushed to a repository.',
    icon: githubLogo,
    id: 'getTheWeeklyCommitActivityReposOwnerRepoStatsCodeFrequency',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/stats/code_frequency`,
    keys: []
  },
  {
    title: 'Get the last year of commit activity',
    subtitle: 'Returns the last year of commit activity grouped by week. The `days` array is a group of commits per day, starting on `Sunday`.',
    icon: githubLogo,
    id: 'getTheLastYearOfCommitActivityReposOwnerRepoStatsCommitActivity',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/stats/commit_activity`,
    keys: []
  },
  {
    title: 'Get all contributor commit activity',
    subtitle: '\nReturns the `total` number of commits authored by the contributor. In addition, the response includes a Weekly Hash (`weeks` array) with the following information:\n\n*   `w` - Start of the week, given as a [Unix timestamp](http://en.wikipedia.org/wiki/Unix_time).\n*   `a` - Number of additions\n*   `d` - Number of deletions\n*   `c` - Number of commits',
    icon: githubLogo,
    id: 'getAllContributorCommitActivityReposOwnerRepoStatsContributors',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/stats/contributors`,
    keys: []
  },
  {
    title: 'Get the weekly commit count',
    subtitle: 'Returns the total commit counts for the `owner` and total commit counts in `all`. `all` is everyone combined, including the `owner` in the last 52 weeks. If you\'d like to get the commit counts for non-owners, you can subtract `owner` from `all`.\n\nThe array order is oldest week (index 0) to most recent week.',
    icon: githubLogo,
    id: 'getTheWeeklyCommitCountReposOwnerRepoStatsParticipation',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/stats/participation`,
    keys: []
  },
  {
    title: 'Get the hourly commit count for each day',
    subtitle: 'Each array contains the day number, hour number, and number of commits:\n\n*   `0-6`: Sunday - Saturday\n*   `0-23`: Hour of day\n*   Number of commits\n\nFor example, `[2, 14, 25]` indicates that there were 25 total commits, during the 2:00pm hour on Tuesdays. All times are based on the time zone of individual commits.',
    icon: githubLogo,
    id: 'getTheHourlyCommitCountForEachDayReposOwnerRepoStatsPunchCard',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/stats/punch_card`,
    keys: []
  },
  {
    title: 'List watchers',
    subtitle: 'Lists the people watching the specified repository.',
    icon: githubLogo,
    id: 'listWatchersReposOwnerRepoSubscribers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/subscribers`,
    keys: []
  },
  {
    title: 'Get a repository subscription',
    subtitle: '',
    icon: githubLogo,
    id: 'getARepositorySubscriptionReposOwnerRepoSubscription',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/subscription`,
    keys: []
  },
  {
    title: 'List repository tags',
    subtitle: '',
    icon: githubLogo,
    id: 'listRepositoryTagsReposOwnerRepoTags',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/tags`,
    keys: []
  },
  {
    title: 'List tag protection states for a repository',
    subtitle: 'This returns the tag protection states of a repository.\n\nThis information is only available to repository administrators.',
    icon: githubLogo,
    id: 'listTagProtectionStatesForARepositoryReposOwnerRepoTagsProtection',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/tags/protection`,
    keys: []
  },
  {
    title: 'Download a repository archive (tar)',
    subtitle: 'Gets a redirect URL to download a tar archive for a repository. If you omit `:ref`, the repository\u2019s default branch (usually\n`master`) will be used. Please make sure your HTTP framework is configured to follow redirects or you will need to use\nthe `Location` header to make a second `GET` request.\n**Note**: For private repositories, these links are temporary and expire after five minutes.',
    icon: githubLogo,
    id: 'downloadARepositoryArchiveTarReposOwnerRepoTarballRef',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/tarball/${ref}`,
    keys: []
  },
  {
    title: 'List repository teams',
    subtitle: '',
    icon: githubLogo,
    id: 'listRepositoryTeamsReposOwnerRepoTeams',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/teams`,
    keys: []
  },
  {
    title: 'Get all repository topics',
    subtitle: '',
    icon: githubLogo,
    id: 'getAllRepositoryTopicsReposOwnerRepoTopics',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.page,
      parameters.perPage
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/topics`,
    keys: []
  },
  {
    title: 'Get repository clones',
    subtitle: 'Get the total number of clones and breakdown per day or week for the last 14 days. Timestamps are aligned to UTC midnight of the beginning of the day or week. Week begins on Monday.',
    icon: githubLogo,
    id: 'getRepositoryClonesReposOwnerRepoTrafficClones',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.per
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/traffic/clones`,
    keys: []
  },
  {
    title: 'Get top referral paths',
    subtitle: 'Get the top 10 popular contents over the last 14 days.',
    icon: githubLogo,
    id: 'getTopReferralPathsReposOwnerRepoTrafficPopularPaths',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/traffic/popular/paths`,
    keys: []
  },
  {
    title: 'Get top referral sources',
    subtitle: 'Get the top 10 referrers over the last 14 days.',
    icon: githubLogo,
    id: 'getTopReferralSourcesReposOwnerRepoTrafficPopularReferrers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/traffic/popular/referrers`,
    keys: []
  },
  {
    title: 'Get page views',
    subtitle: 'Get the total number of views and breakdown per day or week for the last 14 days. Timestamps are aligned to UTC midnight of the beginning of the day or week. Week begins on Monday.',
    icon: githubLogo,
    id: 'getPageViewsReposOwnerRepoTrafficViews',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      parameters.per
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/traffic/views`,
    keys: []
  },
  {
    title: 'Check if vulnerability alerts are enabled for a repository',
    subtitle: 'Shows whether dependency alerts are enabled or disabled for a repository. The authenticated user must have admin read access to the repository. For more information, see \'[About security alerts for vulnerable dependencies](https://docs.github.com/en/articles/about-security-alerts-for-vulnerable-dependencies)\'.',
    icon: githubLogo,
    id: 'checkIfVulnerabilityAlertsAreEnabledForARepositoryReposOwnerRepoVulnerabilityAlerts',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/repos/${owner}/${repo}/vulnerability-alerts`,
    keys: []
  },
  {
    title: 'Download a repository archive (zip)',
    subtitle: 'Gets a redirect URL to download a zip archive for a repository. If you omit `:ref`, the repository\u2019s default branch (usually\n`master`) will be used. Please make sure your HTTP framework is configured to follow redirects or you will need to use\nthe `Location` header to make a second `GET` request.\n**Note**: For private repositories, these links are temporary and expire after five minutes.',
    icon: githubLogo,
    id: 'downloadARepositoryArchiveZipReposOwnerRepoZipballRef',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo,
      {
        isRequired: true,
        title: 'Ref',
        id: 'ref',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (owner,repo,ref) => `/repos/${owner}/${repo}/zipball/${ref}`,
    keys: []
  },
  {
    title: 'List public repositories',
    subtitle: 'Lists all public repositories in the order that they were created.\n\nNote:\n- For GitHub Enterprise Server, this endpoint will only list repositories available to all users on the enterprise.\n- Pagination is powered exclusively by the `since` parameter. Use the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header) to get the URL for the next page of repositories.',
    icon: githubLogo,
    id: 'listPublicRepositoriesRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.sinceRepo
    ],
    queryFunction: () => `/repositories`,
    keys: []
  },
  {
    title: 'List environment secrets',
    subtitle: 'Lists all secrets available in an environment without revealing their encrypted values. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listEnvironmentSecretsRepositoriesRepositoryIdEnvironmentsEnvironmentNameSecrets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.repositoryId,
      parameters.environmentName,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (repositoryId,environmentName) => `/repositories/${repositoryId}/environments/${environmentName}/secrets`,
    keys: []
  },
  {
    title: 'Get an environment public key',
    subtitle: 'Get the public key for an environment, which you need to encrypt environment secrets. You need to encrypt a secret before you can create or update secrets. Anyone with read access to the repository can use this endpoint. If the repository is private you must use an access token with the `repo` scope. GitHub Apps must have the `secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnEnvironmentPublicKeyRepositoriesRepositoryIdEnvironmentsEnvironmentNameSecretsPublicKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.repositoryId,
      parameters.environmentName
    ],
    queryFunction: (repositoryId,environmentName) => `/repositories/${repositoryId}/environments/${environmentName}/secrets/public-key`,
    keys: []
  },
  {
    title: 'Get an environment secret',
    subtitle: 'Gets a single environment secret without revealing its encrypted value. You must authenticate using an access token with the `repo` scope to use this endpoint. GitHub Apps must have the `secrets` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getAnEnvironmentSecretRepositoriesRepositoryIdEnvironmentsEnvironmentNameSecretsSecretName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.repositoryId,
      parameters.environmentName,
      parameters.secretName
    ],
    queryFunction: (repositoryId,environmentName,secretName) => `/repositories/${repositoryId}/environments/${environmentName}/secrets/${secretName}`,
    keys: []
  },
  {
    title: 'List provisioned SCIM groups for an enterprise',
    subtitle: '**Note:** The SCIM API endpoints for enterprise accounts are currently in beta and are subject to change.',
    icon: githubLogo,
    id: 'listProvisionedScimGroupsForAnEnterpriseScimVEnterprisesEnterpriseGroups',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.startIndex,
      parameters.count,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'filter results',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Excluded Attributes',
        id: 'excludedAttributes',
        help: 'attributes to exclude',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (enterprise) => `/scim/v2/enterprises/${enterprise}/Groups`,
    keys: []
  },
  {
    title: 'Get SCIM provisioning information for an enterprise group',
    subtitle: '**Note:** The SCIM API endpoints for enterprise accounts are currently in beta and are subject to change.',
    icon: githubLogo,
    id: 'getScimProvisioningInformationForAnEnterpriseGroupScimVEnterprisesEnterpriseGroupsScimGroupId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.scimGroupId,
      {
        isRequired: false,
        title: 'Excluded Attributes',
        id: 'excludedAttributes',
        help: 'Attributes to exclude.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (enterprise,scimGroupId) => `/scim/v2/enterprises/${enterprise}/Groups/${scimGroupId}`,
    keys: []
  },
  {
    title: 'List SCIM provisioned identities for an enterprise',
    subtitle: '**Note:** The SCIM API endpoints for enterprise accounts are currently in beta and are subject to change.\n\nRetrieves a paginated list of all provisioned enterprise members, including pending invitations.\n\nWhen a user with a SAML-provisioned external identity leaves (or is removed from) an enterprise, the account\'s metadata is immediately removed. However, the returned list of user accounts might not always match the organization or enterprise member list you see on GitHub. This can happen in certain cases where an external identity associated with an organization will not match an organization member:\n  - When a user with a SCIM-provisioned external identity is removed from an enterprise, the account\'s metadata is preserved to allow the user to re-join the organization in the future.\n  - When inviting a user to join an organization, you can expect to see their external identity in the results before they accept the invitation, or if the invitation is cancelled (or never accepted).\n  - When a user is invited over SCIM, an external identity is created that matches with the invitee\'s email address. However, this identity is only linked to a user account when the user accepts the invitation by going through SAML SSO.\n\nThe returned list of external identities can include an entry for a `null` user. These are unlinked SAML identities that are created when a user goes through the following Single Sign-On (SSO) process but does not sign in to their GitHub account after completing SSO:\n\n1. The user is granted access by the IdP and is not a member of the GitHub enterprise.\n\n1. The user attempts to access the GitHub enterprise and initiates the SAML SSO process, and is not currently signed in to their GitHub account.\n\n1. After successfully authenticating with the SAML SSO IdP, the `null` external identity entry is created and the user is prompted to sign in to their GitHub account:\n   - If the user signs in, their GitHub account is linked to this entry.\n   - If the user does not sign in (or does not create a new account when prompted), they are not added to the GitHub enterprise, and the external identity `null` entry remains in place.',
    icon: githubLogo,
    id: 'listScimProvisionedIdentitiesForAnEnterpriseScimVEnterprisesEnterpriseUsers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.startIndex,
      parameters.count,
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'filter results',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (enterprise) => `/scim/v2/enterprises/${enterprise}/Users`,
    keys: []
  },
  {
    title: 'Get SCIM provisioning information for an enterprise user',
    subtitle: '**Note:** The SCIM API endpoints for enterprise accounts are currently in beta and are subject to change.',
    icon: githubLogo,
    id: 'getScimProvisioningInformationForAnEnterpriseUserScimVEnterprisesEnterpriseUsersScimUserId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.enterprise,
      parameters.scimUserId
    ],
    queryFunction: (enterprise,scimUserId) => `/scim/v2/enterprises/${enterprise}/Users/${scimUserId}`,
    keys: []
  },
  {
    title: 'List SCIM provisioned identities',
    subtitle: 'Retrieves a paginated list of all provisioned organization members, including pending invitations. If you provide the `filter` parameter, the resources for all matching provisions members are returned.\n\nWhen a user with a SAML-provisioned external identity leaves (or is removed from) an organization, the account\'s metadata is immediately removed. However, the returned list of user accounts might not always match the organization or enterprise member list you see on GitHub. This can happen in certain cases where an external identity associated with an organization will not match an organization member:\n  - When a user with a SCIM-provisioned external identity is removed from an organization, the account\'s metadata is preserved to allow the user to re-join the organization in the future.\n  - When inviting a user to join an organization, you can expect to see their external identity in the results before they accept the invitation, or if the invitation is cancelled (or never accepted).\n  - When a user is invited over SCIM, an external identity is created that matches with the invitee\'s email address. However, this identity is only linked to a user account when the user accepts the invitation by going through SAML SSO.\n\nThe returned list of external identities can include an entry for a `null` user. These are unlinked SAML identities that are created when a user goes through the following Single Sign-On (SSO) process but does not sign in to their GitHub account after completing SSO:\n\n1. The user is granted access by the IdP and is not a member of the GitHub organization.\n\n1. The user attempts to access the GitHub organization and initiates the SAML SSO process, and is not currently signed in to their GitHub account.\n\n1. After successfully authenticating with the SAML SSO IdP, the `null` external identity entry is created and the user is prompted to sign in to their GitHub account:\n   - If the user signs in, their GitHub account is linked to this entry.\n   - If the user does not sign in (or does not create a new account when prompted), they are not added to the GitHub organization, and the external identity `null` entry remains in place.',
    icon: githubLogo,
    id: 'listScimProvisionedIdentitiesScimVOrganizationsOrgUsers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      {
        isRequired: false,
        title: 'Start Index',
        id: 'startIndex',
        help: 'Used for pagination: the index of the first result to return.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Count',
        id: 'count',
        help: 'Used for pagination: the number of results to return.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Filters results using the equals query parameter operator (`eq`). You can filter results that are equal to `id`, `userName`, `emails`, and `external_id`. For example, to search for an identity with the `userName` Octocat, you would use this query:\n\n`?filter=userName%20eq%20\\\'Octocat\\\'`.\n\nTo filter results for the identity with the email `octocat@github.com`, you would use this query:\n\n`?filter=emails%20eq%20\\\'octocat@github.com\\\'`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (org) => `/scim/v2/organizations/${org}/Users`,
    keys: []
  },
  {
    title: 'Get SCIM provisioning information for a user',
    subtitle: '',
    icon: githubLogo,
    id: 'getScimProvisioningInformationForAUserScimVOrganizationsOrgUsersScimUserId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org,
      parameters.scimUserId
    ],
    queryFunction: (org,scimUserId) => `/scim/v2/organizations/${org}/Users/${scimUserId}`,
    keys: []
  },
  {
    title: 'Search code',
    subtitle: 'Searches for query terms inside of a file. This method returns up to 100 results [per page](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination).\n\nWhen searching for code, you can get text match metadata for the file **content** and file **path** fields when you pass the `text-match` media type. For more details about how to receive highlighted search results, see [Text match metadata](https://docs.github.com/rest/reference/search#text-match-metadata).\n\nFor example, if you want to find the definition of the `addClass` function inside [jQuery](https://github.com/jquery/jquery) repository, your query would look something like this:\n\n`q=addClass+in:file+language:js+repo:jquery/jquery`\n\nThis query searches for the keyword `addClass` within a file\'s contents. The query limits the search to files where the language is JavaScript in the `jquery/jquery` repository.\n\n#### Considerations for code search\n\nDue to the complexity of searching code, there are a few restrictions on how searches are performed:\n\n*   Only the _default branch_ is considered. In most cases, this will be the `master` branch.\n*   Only files smaller than 384 KB are searchable.\n*   You must always include at least one search term when searching source code. For example, searching for [`language:go`](https://github.com/search?utf8=%E2%9C%93&q=language%3Ago&type=Code) is not valid, while [`amazing\nlanguage:go`](https://github.com/search?utf8=%E2%9C%93&q=amazing+language%3Ago&type=Code) is.',
    icon: githubLogo,
    id: 'searchCodeSearchCode',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/reference/search#constructing-a-search-query). See \'[Searching code](https://docs.github.com/search-github/searching-on-github/searching-code)\' for a detailed list of qualifiers.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sorts the results of your query. Can only be `indexed`, which indicates how recently a file has been indexed by the GitHub search infrastructure. Default: [best match](https://docs.github.com/rest/reference/search#ranking-search-results)',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'indexed',
            text: 'Indexed',
            value: 'indexed'
          }
        ]
      },
      parameters.order,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/search/code`,
    keys: []
  },
  {
    title: 'Search commits',
    subtitle: 'Find commits via various criteria on the default branch (usually `master`). This method returns up to 100 results [per page](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination).\n\nWhen searching for commits, you can get text match metadata for the **message** field when you provide the `text-match` media type. For more details about how to receive highlighted search results, see [Text match\nmetadata](https://docs.github.com/rest/reference/search#text-match-metadata).\n\nFor example, if you want to find commits related to CSS in the [octocat/Spoon-Knife](https://github.com/octocat/Spoon-Knife) repository. Your query would look something like this:\n\n`q=repo:octocat/Spoon-Knife+css`',
    icon: githubLogo,
    id: 'searchCommitsSearchCommits',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/reference/search#constructing-a-search-query). See \'[Searching commits](https://docs.github.com/search-github/searching-on-github/searching-commits)\' for a detailed list of qualifiers.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sorts the results of your query by `author-date` or `committer-date`. Default: [best match](https://docs.github.com/rest/reference/search#ranking-search-results)',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'authorDate',
            text: 'Author-Date',
            value: 'author-date'
          },
          {
            id: 'committerDate',
            text: 'Committer-Date',
            value: 'committer-date'
          }
        ]
      },
      parameters.order,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/search/commits`,
    keys: []
  },
  {
    title: 'Search issues and pull requests',
    subtitle: 'Find issues by state and keyword. This method returns up to 100 results [per page](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination).\n\nWhen searching for issues, you can get text match metadata for the issue **title**, issue **body**, and issue **comment body** fields when you pass the `text-match` media type. For more details about how to receive highlighted\nsearch results, see [Text match metadata](https://docs.github.com/rest/reference/search#text-match-metadata).\n\nFor example, if you want to find the oldest unresolved Python bugs on Windows. Your query might look something like this.\n\n`q=windows+label:bug+language:python+state:open&sort=created&order=asc`\n\nThis query searches for the keyword `windows`, within any open issue that is labeled as `bug`. The search runs across repositories whose primary language is Python. The results are sorted by creation date in ascending order, which means the oldest issues appear first in the search results.\n\n**Note:** For [user-to-server](https://docs.github.com/developers/apps/identifying-and-authorizing-users-for-github-apps#user-to-server-requests) GitHub App requests, you can\'t retrieve a combination of issues and pull requests in a single query. Requests that don\'t include the `is:issue` or `is:pull-request` qualifier will receive an HTTP `422 Unprocessable Entity` response. To get results for both issues and pull requests, you must send separate queries for issues and pull requests. For more information about the `is` qualifier, see \'[Searching only issues or pull requests](https://docs.github.com/github/searching-for-information-on-github/searching-issues-and-pull-requests#search-only-issues-or-pull-requests).\'',
    icon: githubLogo,
    id: 'searchIssuesAndPullRequestsSearchIssues',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/reference/search#constructing-a-search-query). See \'[Searching issues and pull requests](https://docs.github.com/search-github/searching-on-github/searching-issues-and-pull-requests)\' for a detailed list of qualifiers.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sorts the results of your query by the number of `comments`, `reactions`, `reactions-+1`, `reactions--1`, `reactions-smile`, `reactions-thinking_face`, `reactions-heart`, `reactions-tada`, or `interactions`. You can also sort results by how recently the items were `created` or `updated`, Default: [best match](https://docs.github.com/rest/reference/search#ranking-search-results)',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'comments',
            text: 'Comments',
            value: 'comments'
          },
          {
            id: 'reactions',
            text: 'Reactions',
            value: 'reactions'
          },
          {
            id: 'reactions',
            text: 'Reactions-+1',
            value: 'reactions-+1'
          },
          {
            id: 'reactions',
            text: 'Reactions--1',
            value: 'reactions--1'
          },
          {
            id: 'reactionsSmile',
            text: 'Reactions-Smile',
            value: 'reactions-smile'
          },
          {
            id: 'reactionsThinkingFace',
            text: 'Reactions-Thinking Face',
            value: 'reactions-thinking_face'
          },
          {
            id: 'reactionsHeart',
            text: 'Reactions-Heart',
            value: 'reactions-heart'
          },
          {
            id: 'reactionsTada',
            text: 'Reactions-Tada',
            value: 'reactions-tada'
          },
          {
            id: 'interactions',
            text: 'Interactions',
            value: 'interactions'
          },
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          }
        ]
      },
      parameters.order,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/search/issues`,
    keys: []
  },
  {
    title: 'Search labels',
    subtitle: 'Find labels in a repository with names or descriptions that match search keywords. Returns up to 100 results [per page](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination).\n\nWhen searching for labels, you can get text match metadata for the label **name** and **description** fields when you pass the `text-match` media type. For more details about how to receive highlighted search results, see [Text match metadata](https://docs.github.com/rest/reference/search#text-match-metadata).\n\nFor example, if you want to find labels in the `linguist` repository that match `bug`, `defect`, or `enhancement`. Your query might look like this:\n\n`q=bug+defect+enhancement&repository_id=64778136`\n\nThe labels that best match the query appear first in the search results.',
    icon: githubLogo,
    id: 'searchLabelsSearchLabels',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Repository Id',
        id: 'repository_id',
        help: 'The id of the repository.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The search keywords. This endpoint does not accept qualifiers in the query. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/reference/search#constructing-a-search-query).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sorts the results of your query by when the label was `created` or `updated`. Default: [best match](https://docs.github.com/rest/reference/search#ranking-search-results)',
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
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          }
        ]
      },
      parameters.order,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/search/labels`,
    keys: []
  },
  {
    title: 'Search repositories',
    subtitle: 'Find repositories via various criteria. This method returns up to 100 results [per page](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination).\n\nWhen searching for repositories, you can get text match metadata for the **name** and **description** fields when you pass the `text-match` media type. For more details about how to receive highlighted search results, see [Text match metadata](https://docs.github.com/rest/reference/search#text-match-metadata).\n\nFor example, if you want to search for popular Tetris repositories written in assembly code, your query might look like this:\n\n`q=tetris+language:assembly&sort=stars&order=desc`\n\nThis query searches for repositories with the word `tetris` in the name, the description, or the README. The results are limited to repositories where the primary language is assembly. The results are sorted by stars in descending order, so that the most popular repositories appear first in the search results.',
    icon: githubLogo,
    id: 'searchRepositoriesSearchRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/reference/search#constructing-a-search-query). See \'[Searching for repositories](https://docs.github.com/articles/searching-for-repositories/)\' for a detailed list of qualifiers.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sorts the results of your query by number of `stars`, `forks`, or `help-wanted-issues` or how recently the items were `updated`. Default: [best match](https://docs.github.com/rest/reference/search#ranking-search-results)',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'stars',
            text: 'Stars',
            value: 'stars'
          },
          {
            id: 'forks',
            text: 'Forks',
            value: 'forks'
          },
          {
            id: 'helpWantedIssues',
            text: 'Help-Wanted-Issues',
            value: 'help-wanted-issues'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          }
        ]
      },
      parameters.order,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/search/repositories`,
    keys: []
  },
  {
    title: 'Search topics',
    subtitle: 'Find topics via various criteria. Results are sorted by best match. This method returns up to 100 results [per page](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination). See \'[Searching topics](https://docs.github.com/articles/searching-topics/)\' for a detailed list of qualifiers.\n\nWhen searching for topics, you can get text match metadata for the topic\'s **short\\_description**, **description**, **name**, or **display\\_name** field when you pass the `text-match` media type. For more details about how to receive highlighted search results, see [Text match metadata](https://docs.github.com/rest/reference/search#text-match-metadata).\n\nFor example, if you want to search for topics related to Ruby that are featured on https://github.com/topics. Your query might look like this:\n\n`q=ruby+is:featured`\n\nThis query searches for topics with the keyword `ruby` and limits the results to find only topics that are featured. The topics that are the best match for the query appear first in the search results.',
    icon: githubLogo,
    id: 'searchTopicsSearchTopics',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/reference/search#constructing-a-search-query).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/search/topics`,
    keys: []
  },
  {
    title: 'Search users',
    subtitle: 'Find users via various criteria. This method returns up to 100 results [per page](https://docs.github.com/rest/overview/resources-in-the-rest-api#pagination).\n\nWhen searching for users, you can get text match metadata for the issue **login**, **email**, and **name** fields when you pass the `text-match` media type. For more details about highlighting search results, see [Text match metadata](https://docs.github.com/rest/reference/search#text-match-metadata). For more details about how to receive highlighted search results, see [Text match metadata](https://docs.github.com/rest/reference/search#text-match-metadata).\n\nFor example, if you\'re looking for a list of popular users, you might try this query:\n\n`q=tom+repos:%3E42+followers:%3E1000`\n\nThis query searches for users with the name `tom`. The results are restricted to users with more than 42 repositories and over 1,000 followers.',
    icon: githubLogo,
    id: 'searchUsersSearchUsers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/reference/search#constructing-a-search-query). See \'[Searching users](https://docs.github.com/search-github/searching-on-github/searching-users)\' for a detailed list of qualifiers.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Sorts the results of your query by number of `followers` or `repositories`, or when the person `joined` GitHub. Default: [best match](https://docs.github.com/rest/reference/search#ranking-search-results)',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'followers',
            text: 'Followers',
            value: 'followers'
          },
          {
            id: 'repositories',
            text: 'Repositories',
            value: 'repositories'
          },
          {
            id: 'joined',
            text: 'Joined',
            value: 'joined'
          }
        ]
      },
      parameters.order,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/search/users`,
    keys: []
  },
  {
    title: 'Get the authenticated user',
    subtitle: 'If the authenticated user is authenticated through basic authentication or OAuth with the `user` scope, then the response lists public and private profile information.\n\nIf the authenticated user is authenticated through OAuth without the `user` scope, then the response lists only public profile information.',
    icon: githubLogo,
    id: 'getTheAuthenticatedUserUser',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/user`,
    keys: []
  },
  {
    title: 'List users blocked by the authenticated user',
    subtitle: 'List the users you\'ve blocked on your personal account.',
    icon: githubLogo,
    id: 'listUsersBlockedByTheAuthenticatedUserUserBlocks',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/user/blocks`,
    keys: []
  },
  {
    title: 'Check if a user is blocked by the authenticated user',
    subtitle: '',
    icon: githubLogo,
    id: 'checkIfAUserIsBlockedByTheAuthenticatedUserUserBlocksUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username
    ],
    queryFunction: (username) => `/user/blocks/${username}`,
    keys: []
  },
  {
    title: 'List codespaces for the authenticated user',
    subtitle: 'Lists the authenticated user\'s codespaces.\n\nYou must authenticate using an access token with the `codespace` scope to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listCodespacesForTheAuthenticatedUserUserCodespaces',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page,
      parameters.repositoryIdInQuery
    ],
    queryFunction: () => `/user/codespaces`,
    keys: []
  },
  {
    title: 'List secrets for the authenticated user',
    subtitle: 'Lists all secrets available for a user\'s Codespaces without revealing their\nencrypted values.\n\nYou must authenticate using an access token with the `codespace` or `codespace:secrets` scope to use this endpoint. User must have Codespaces access to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces_user_secrets` user permission to use this endpoint.',
    icon: githubLogo,
    id: 'listSecretsForTheAuthenticatedUserUserCodespacesSecrets',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/codespaces/secrets`,
    keys: []
  },
  {
    title: 'Get public key for the authenticated user',
    subtitle: 'Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets.\n\nYou must authenticate using an access token with the `codespace` or `codespace:secrets` scope to use this endpoint. User must have Codespaces access to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces_user_secrets` user permission to use this endpoint.',
    icon: githubLogo,
    id: 'getPublicKeyForTheAuthenticatedUserUserCodespacesSecretsPublicKey',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/user/codespaces/secrets/public-key`,
    keys: []
  },
  {
    title: 'Get a secret for the authenticated user',
    subtitle: 'Gets a secret available to a user\'s codespaces without revealing its encrypted value.\n\nYou must authenticate using an access token with the `codespace` or `codespace:secrets` scope to use this endpoint. User must have Codespaces access to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces_user_secrets` user permission to use this endpoint.',
    icon: githubLogo,
    id: 'getASecretForTheAuthenticatedUserUserCodespacesSecretsSecretName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.secretName
    ],
    queryFunction: (secretName) => `/user/codespaces/secrets/${secretName}`,
    keys: []
  },
  {
    title: 'List selected repositories for a user secret',
    subtitle: 'List the repositories that have been granted the ability to use a user\'s codespace secret.\n\nYou must authenticate using an access token with the `codespace` or `codespace:secrets` scope to use this endpoint. User must have Codespaces access to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces_user_secrets` user permission and write access to the `codespaces_secrets` repository permission on all referenced repositories to use this endpoint.',
    icon: githubLogo,
    id: 'listSelectedRepositoriesForAUserSecretUserCodespacesSecretsSecretNameRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.secretName
    ],
    queryFunction: (secretName) => `/user/codespaces/secrets/${secretName}/repositories`,
    keys: []
  },
  {
    title: 'Get a codespace for the authenticated user',
    subtitle: 'Gets information about a user\'s codespace.\n\nYou must authenticate using an access token with the `codespace` scope to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getACodespaceForTheAuthenticatedUserUserCodespacesCodespaceName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.codespaceName
    ],
    queryFunction: (codespaceName) => `/user/codespaces/${codespaceName}`,
    keys: []
  },
  {
    title: 'Get details about a codespace export',
    subtitle: 'Gets information about an export of a codespace.\n\nYou must authenticate using a personal access token with the `codespace` scope to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces_lifecycle_admin` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'getDetailsAboutACodespaceExportUserCodespacesCodespaceNameExportsExportId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.codespaceName,
      parameters.exportId
    ],
    queryFunction: (codespaceName,exportId) => `/user/codespaces/${codespaceName}/exports/${exportId}`,
    keys: []
  },
  {
    title: 'List machine types for a codespace',
    subtitle: 'List the machine types a codespace can transition to use.\n\nYou must authenticate using an access token with the `codespace` scope to use this endpoint.\n\nGitHub Apps must have read access to the `codespaces_metadata` repository permission to use this endpoint.',
    icon: githubLogo,
    id: 'listMachineTypesForACodespaceUserCodespacesCodespaceNameMachines',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.codespaceName
    ],
    queryFunction: (codespaceName) => `/user/codespaces/${codespaceName}/machines`,
    keys: []
  },
  {
    title: 'List email addresses for the authenticated user',
    subtitle: 'Lists all of your email addresses, and specifies which one is visible to the public. This endpoint is accessible with the `user:email` scope.',
    icon: githubLogo,
    id: 'listEmailAddressesForTheAuthenticatedUserUserEmails',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/emails`,
    keys: []
  },
  {
    title: 'List followers of the authenticated user',
    subtitle: 'Lists the people following the authenticated user.',
    icon: githubLogo,
    id: 'listFollowersOfTheAuthenticatedUserUserFollowers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/followers`,
    keys: []
  },
  {
    title: 'List the people the authenticated user follows',
    subtitle: 'Lists the people who the authenticated user follows.',
    icon: githubLogo,
    id: 'listThePeopleTheAuthenticatedUserFollowsUserFollowing',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/following`,
    keys: []
  },
  {
    title: 'Check if a person is followed by the authenticated user',
    subtitle: '',
    icon: githubLogo,
    id: 'checkIfAPersonIsFollowedByTheAuthenticatedUserUserFollowingUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username
    ],
    queryFunction: (username) => `/user/following/${username}`,
    keys: []
  },
  {
    title: 'List GPG keys for the authenticated user',
    subtitle: 'Lists the current user\'s GPG keys. Requires that you are authenticated via Basic Auth or via OAuth with at least `read:gpg_key` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).',
    icon: githubLogo,
    id: 'listGpgKeysForTheAuthenticatedUserUserGpgKeys',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/gpg_keys`,
    keys: []
  },
  {
    title: 'Get a GPG key for the authenticated user',
    subtitle: 'View extended details for a single GPG key. Requires that you are authenticated via Basic Auth or via OAuth with at least `read:gpg_key` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).',
    icon: githubLogo,
    id: 'getAGpgKeyForTheAuthenticatedUserUserGpgKeysGpgKeyId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.gpgKeyId
    ],
    queryFunction: (gpgKeyId) => `/user/gpg_keys/${gpgKeyId}`,
    keys: []
  },
  {
    title: 'List app installations accessible to the user access token',
    subtitle: 'Lists installations of your GitHub App that the authenticated user has explicit permission (`:read`, `:write`, or `:admin`) to access.\n\nYou must use a [user-to-server OAuth access token](https://docs.github.com/apps/building-github-apps/identifying-and-authorizing-users-for-github-apps/#identifying-users-on-your-site), created for a user who has authorized your GitHub App, to access this endpoint.\n\nThe authenticated user has explicit permission to access repositories they own, repositories where they are a collaborator, and repositories that they can access through an organization membership.\n\nYou can find the permissions for the installation under the `permissions` key.',
    icon: githubLogo,
    id: 'listAppInstallationsAccessibleToTheUserAccessTokenUserInstallations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/installations`,
    keys: []
  },
  {
    title: 'List repositories accessible to the user access token',
    subtitle: 'List repositories that the authenticated user has explicit permission (`:read`, `:write`, or `:admin`) to access for an installation.\n\nThe authenticated user has explicit permission to access repositories they own, repositories where they are a collaborator, and repositories that they can access through an organization membership.\n\nYou must use a [user-to-server OAuth access token](https://docs.github.com/apps/building-github-apps/identifying-and-authorizing-users-for-github-apps/#identifying-users-on-your-site), created for a user who has authorized your GitHub App, to access this endpoint.\n\nThe access the user has to each repository is included in the hash under the `permissions` key.',
    icon: githubLogo,
    id: 'listRepositoriesAccessibleToTheUserAccessTokenUserInstallationsInstallationIdRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.installationId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (installationId) => `/user/installations/${installationId}/repositories`,
    keys: []
  },
  {
    title: 'Get interaction restrictions for your public repositories',
    subtitle: 'Shows which type of GitHub user can interact with your public repositories and when the restriction expires.',
    icon: githubLogo,
    id: 'getInteractionRestrictionsForYourPublicRepositoriesUserInteractionLimits',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/user/interaction-limits`,
    keys: []
  },
  {
    title: 'List user account issues assigned to the authenticated user',
    subtitle: 'List issues across owned and member repositories assigned to the authenticated user.\n\n**Note**: GitHub\'s REST API v3 considers every pull request an issue, but not every issue is a pull request. For this\nreason, \'Issues\' endpoints may return both issues and pull requests in the response. You can identify pull requests by\nthe `pull_request` key. Be aware that the `id` of a pull request returned from \'Issues\' endpoints will be an _issue id_. To find out the pull\nrequest id, use the \'[List pull requests](https://docs.github.com/rest/reference/pulls#list-pull-requests)\' endpoint.',
    icon: githubLogo,
    id: 'listUserAccountIssuesAssignedToTheAuthenticatedUserUserIssues',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Filter',
        id: 'filter',
        help: 'Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you\'re subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation.',
        type: 'select',
        value: 'assigned',
        isQueryParameter: true,
        options: [
          {
            id: 'assigned',
            text: 'Assigned',
            value: 'assigned'
          },
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'mentioned',
            text: 'Mentioned',
            value: 'mentioned'
          },
          {
            id: 'subscribed',
            text: 'Subscribed',
            value: 'subscribed'
          },
          {
            id: 'repos',
            text: 'Repos',
            value: 'repos'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the issues to return. Can be either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.labels,
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'What to sort results by. Can be either `created`, `updated`, `comments`.',
        type: 'select',
        value: 'created',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'comments',
            text: 'Comments',
            value: 'comments'
          }
        ]
      },
      parameters.direction,
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/issues`,
    keys: []
  },
  {
    title: 'List public SSH keys for the authenticated user',
    subtitle: 'Lists the public SSH keys for the authenticated user\'s GitHub account. Requires that you are authenticated via Basic Auth or via OAuth with at least `read:public_key` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).',
    icon: githubLogo,
    id: 'listPublicSshKeysForTheAuthenticatedUserUserKeys',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/keys`,
    keys: []
  },
  {
    title: 'Get a public SSH key for the authenticated user',
    subtitle: 'View extended details for a single public SSH key. Requires that you are authenticated via Basic Auth or via OAuth with at least `read:public_key` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/).',
    icon: githubLogo,
    id: 'getAPublicSshKeyForTheAuthenticatedUserUserKeysKeyId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.keyId
    ],
    queryFunction: (keyId) => `/user/keys/${keyId}`,
    keys: []
  },
  {
    title: 'List subscriptions for the authenticated user',
    subtitle: 'Lists the active subscriptions for the authenticated user. You must use a [user-to-server OAuth access token](https://docs.github.com/apps/building-github-apps/identifying-and-authorizing-users-for-github-apps/#identifying-users-on-your-site), created for a user who has authorized your GitHub App, to access this endpoint. . OAuth Apps must authenticate using an [OAuth token](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/).',
    icon: githubLogo,
    id: 'listSubscriptionsForTheAuthenticatedUserUserMarketplacePurchases',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/marketplace_purchases`,
    keys: []
  },
  {
    title: 'List subscriptions for the authenticated user (stubbed)',
    subtitle: 'Lists the active subscriptions for the authenticated user. You must use a [user-to-server OAuth access token](https://docs.github.com/apps/building-github-apps/identifying-and-authorizing-users-for-github-apps/#identifying-users-on-your-site), created for a user who has authorized your GitHub App, to access this endpoint. . OAuth Apps must authenticate using an [OAuth token](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/).',
    icon: githubLogo,
    id: 'listSubscriptionsForTheAuthenticatedUserStubbedUserMarketplacePurchasesStubbed',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/marketplace_purchases/stubbed`,
    keys: []
  },
  {
    title: 'List organization memberships for the authenticated user',
    subtitle: '',
    icon: githubLogo,
    id: 'listOrganizationMembershipsForTheAuthenticatedUserUserMembershipsOrgs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the memberships to return. Can be either `active` or `pending`. If not specified, the API returns both active and pending memberships.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'active',
            text: 'Active',
            value: 'active'
          },
          {
            id: 'pending',
            text: 'Pending',
            value: 'pending'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/memberships/orgs`,
    keys: []
  },
  {
    title: 'Get an organization membership for the authenticated user',
    subtitle: '',
    icon: githubLogo,
    id: 'getAnOrganizationMembershipForTheAuthenticatedUserUserMembershipsOrgsOrg',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.org
    ],
    queryFunction: (org) => `/user/memberships/orgs/${org}`,
    keys: []
  },
  {
    title: 'List user migrations',
    subtitle: 'Lists all migrations a user has started.',
    icon: githubLogo,
    id: 'listUserMigrationsUserMigrations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/migrations`,
    keys: []
  },
  {
    title: 'Get a user migration status',
    subtitle: 'Fetches a single user migration. The response includes the `state` of the migration, which can be one of the following values:\n\n*   `pending` - the migration hasn\'t started yet.\n*   `exporting` - the migration is in progress.\n*   `exported` - the migration finished successfully.\n*   `failed` - the migration failed.\n\nOnce the migration has been `exported` you can [download the migration archive](https://docs.github.com/rest/reference/migrations#download-a-user-migration-archive).',
    icon: githubLogo,
    id: 'getAUserMigrationStatusUserMigrationsMigrationId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.migrationId,
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (migrationId) => `/user/migrations/${migrationId}`,
    keys: []
  },
  {
    title: 'Download a user migration archive',
    subtitle: 'Fetches the URL to download the migration archive as a `tar.gz` file. Depending on the resources your repository uses, the migration archive can contain JSON files with data for these objects:\n\n*   attachments\n*   bases\n*   commit\\_comments\n*   issue\\_comments\n*   issue\\_events\n*   issues\n*   milestones\n*   organizations\n*   projects\n*   protected\\_branches\n*   pull\\_request\\_reviews\n*   pull\\_requests\n*   releases\n*   repositories\n*   review\\_comments\n*   schema\n*   users\n\nThe archive will also contain an `attachments` directory that includes all attachment files uploaded to GitHub.com and a `repositories` directory that contains the repository\'s Git data.',
    icon: githubLogo,
    id: 'downloadAUserMigrationArchiveUserMigrationsMigrationIdArchive',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.migrationId
    ],
    queryFunction: (migrationId) => `/user/migrations/${migrationId}/archive`,
    keys: []
  },
  {
    title: 'List repositories for a user migration',
    subtitle: 'Lists all the repositories for this user migration.',
    icon: githubLogo,
    id: 'listRepositoriesForAUserMigrationUserMigrationsMigrationIdRepositories',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.migrationId,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (migrationId) => `/user/migrations/${migrationId}/repositories`,
    keys: []
  },
  {
    title: 'List organizations for the authenticated user',
    subtitle: 'List organizations for the authenticated user.\n\n**OAuth scope requirements**\n\nThis only lists organizations that your authorization allows you to operate on in some way (e.g., you can list teams with `read:org` scope, you can publicize your organization membership with `user` scope, etc.). Therefore, this API requires at least `user` or `read:org` scope. OAuth requests with insufficient scope receive a `403 Forbidden` response.',
    icon: githubLogo,
    id: 'listOrganizationsForTheAuthenticatedUserUserOrgs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/orgs`,
    keys: []
  },
  {
    title: 'List packages for the authenticated user\'s namespace',
    subtitle: 'Lists packages owned by the authenticated user within the user\'s namespace.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'listPackagesForTheAuthenticatedUserSNamespaceUserPackages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Package Type',
        id: 'package_type',
        help: 'The type of supported package. Packages in GitHub\'s Gradle registry have the type `maven`. Docker images pushed to GitHub\'s Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub\'s Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'npm',
            text: 'Npm',
            value: 'npm'
          },
          {
            id: 'maven',
            text: 'Maven',
            value: 'maven'
          },
          {
            id: 'rubygems',
            text: 'Rubygems',
            value: 'rubygems'
          },
          {
            id: 'docker',
            text: 'Docker',
            value: 'docker'
          },
          {
            id: 'nuget',
            text: 'Nuget',
            value: 'nuget'
          },
          {
            id: 'container',
            text: 'Container',
            value: 'container'
          }
        ]
      },
      parameters.packageVisibility
    ],
    queryFunction: () => `/user/packages`,
    keys: []
  },
  {
    title: 'Get a package for the authenticated user',
    subtitle: 'Gets a specific package for a package owned by the authenticated user.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAPackageForTheAuthenticatedUserUserPackagesPackageTypePackageName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName
    ],
    queryFunction: (packageType,packageName) => `/user/packages/${packageType}/${packageName}`,
    keys: []
  },
  {
    title: 'Get all package versions for a package owned by the authenticated user',
    subtitle: 'Returns all package versions for a package owned by the authenticated user.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAllPackageVersionsForAPackageOwnedByTheAuthenticatedUserUserPackagesPackageTypePackageNameVersions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.page,
      parameters.perPage,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'The state of the package, either active or deleted.',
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
            id: 'deleted',
            text: 'Deleted',
            value: 'deleted'
          }
        ]
      }
    ],
    queryFunction: (packageType,packageName) => `/user/packages/${packageType}/${packageName}/versions`,
    keys: []
  },
  {
    title: 'Get a package version for the authenticated user',
    subtitle: 'Gets a specific package version for a package owned by the authenticated user.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAPackageVersionForTheAuthenticatedUserUserPackagesPackageTypePackageNameVersionsPackageVersionId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.packageVersionId
    ],
    queryFunction: (packageType,packageName,packageVersionId) => `/user/packages/${packageType}/${packageName}/versions/${packageVersionId}`,
    keys: []
  },
  {
    title: 'List public email addresses for the authenticated user',
    subtitle: 'Lists your publicly visible email address, which you can set with the [Set primary email visibility for the authenticated user](https://docs.github.com/rest/reference/users#set-primary-email-visibility-for-the-authenticated-user) endpoint. This endpoint is accessible with the `user:email` scope.',
    icon: githubLogo,
    id: 'listPublicEmailAddressesForTheAuthenticatedUserUserPublicEmails',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/public_emails`,
    keys: []
  },
  {
    title: 'List repositories for the authenticated user',
    subtitle: 'Lists repositories that the authenticated user has explicit permission (`:read`, `:write`, or `:admin`) to access.\n\nThe authenticated user has explicit permission to access repositories they own, repositories where they are a collaborator, and repositories that they can access through an organization membership.',
    icon: githubLogo,
    id: 'listRepositoriesForTheAuthenticatedUserUserRepos',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Visibility',
        id: 'visibility',
        help: 'Limit results to repositories with the specified visibility.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'public',
            text: 'Public',
            value: 'public'
          },
          {
            id: 'private',
            text: 'Private',
            value: 'private'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Affiliation',
        id: 'affiliation',
        help: 'Comma-separated list of values. Can include:  \n\\* `owner`: Repositories that are owned by the authenticated user.  \n\\* `collaborator`: Repositories that the user has been added to as a collaborator.  \n\\* `organization_member`: Repositories that the user has access to through being a member of an organization. This includes every repository on every team that the user is on.',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'collaborator',
            text: 'Collaborator',
            value: 'collaborator'
          },
          {
            id: 'organizationMember',
            text: 'Organization Member',
            value: 'organization_member'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Limit results to repositories of the specified type. Will cause a `422` error if used in the same request as **visibility** or **affiliation**.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'public',
            text: 'Public',
            value: 'public'
          },
          {
            id: 'private',
            text: 'Private',
            value: 'private'
          },
          {
            id: 'member',
            text: 'Member',
            value: 'member'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The property to sort the results by.',
        type: 'select',
        value: 'full_name',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'pushed',
            text: 'Pushed',
            value: 'pushed'
          },
          {
            id: 'fullName',
            text: 'Full Name',
            value: 'full_name'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'The order to sort by. Default: `asc` when using `full_name`, otherwise `desc`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.perPage,
      parameters.page,
      parameters.since,
      parameters.before
    ],
    queryFunction: () => `/user/repos`,
    keys: []
  },
  {
    title: 'List repository invitations for the authenticated user',
    subtitle: 'When authenticating as a user, this endpoint will list all currently open repository invitations for that user.',
    icon: githubLogo,
    id: 'listRepositoryInvitationsForTheAuthenticatedUserUserRepositoryInvitations',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/repository_invitations`,
    keys: []
  },
  {
    title: 'List repositories starred by the authenticated user',
    subtitle: 'Lists repositories the authenticated user has starred.\n\nYou can also find out _when_ stars were created by passing the following custom [media type](https://docs.github.com/rest/overview/media-types/) via the `Accept` header:',
    icon: githubLogo,
    id: 'listRepositoriesStarredByTheAuthenticatedUserUserStarred',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.sort,
      parameters.direction,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/starred`,
    keys: []
  },
  {
    title: 'Check if a repository is starred by the authenticated user',
    subtitle: '',
    icon: githubLogo,
    id: 'checkIfARepositoryIsStarredByTheAuthenticatedUserUserStarredOwnerRepo',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.owner,
      parameters.repo
    ],
    queryFunction: (owner,repo) => `/user/starred/${owner}/${repo}`,
    keys: []
  },
  {
    title: 'List repositories watched by the authenticated user',
    subtitle: 'Lists repositories the authenticated user is watching.',
    icon: githubLogo,
    id: 'listRepositoriesWatchedByTheAuthenticatedUserUserSubscriptions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/subscriptions`,
    keys: []
  },
  {
    title: 'List teams for the authenticated user',
    subtitle: 'List all of the teams across all of the organizations to which the authenticated user belongs. This method requires `user`, `repo`, or `read:org` [scope](https://docs.github.com/apps/building-oauth-apps/understanding-scopes-for-oauth-apps/) when authenticating via [OAuth](https://docs.github.com/apps/building-oauth-apps/).',
    icon: githubLogo,
    id: 'listTeamsForTheAuthenticatedUserUserTeams',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.perPage,
      parameters.page
    ],
    queryFunction: () => `/user/teams`,
    keys: []
  },
  {
    title: 'List users',
    subtitle: 'Lists all users, in the order that they signed up on GitHub. This list includes personal user accounts and organization accounts.\n\nNote: Pagination is powered exclusively by the `since` parameter. Use the [Link header](https://docs.github.com/rest/overview/resources-in-the-rest-api#link-header) to get the URL for the next page of users.',
    icon: githubLogo,
    id: 'listUsersUsers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.sinceUser,
      parameters.perPage
    ],
    queryFunction: () => `/users`,
    keys: []
  },
  {
    title: 'Get a user',
    subtitle: 'Provides publicly available information about someone with a GitHub account.\n\nGitHub Apps with the `Plan` user permission can use this endpoint to retrieve information about a user\'s GitHub plan. The GitHub App must be authenticated as a user. See \'[Identifying and authorizing users for GitHub Apps](https://docs.github.com/apps/building-github-apps/identifying-and-authorizing-users-for-github-apps/)\' for details about authentication. For an example response, see \'Response with GitHub plan information\' below\'\n\nThe `email` key in the following response is the publicly visible email address from your GitHub [profile page](https://github.com/settings/profile). When setting up your profile, you can select a primary email address to be \u201cpublic\u201d which provides an email entry for this endpoint. If you do not set a public email address for `email`, then it will have a value of `null`. You only see publicly visible email addresses when authenticated with GitHub. For more information, see [Authentication](https://docs.github.com/rest/overview/resources-in-the-rest-api#authentication).\n\nThe Emails API enables you to list all of your email addresses, and toggle a primary email to be visible publicly. For more information, see \'[Emails API](https://docs.github.com/rest/reference/users#emails)\'.',
    icon: githubLogo,
    id: 'getAUserUsersUsername',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username
    ],
    queryFunction: (username) => `/users/${username}`,
    keys: []
  },
  {
    title: 'List events for the authenticated user',
    subtitle: 'If you are authenticated as the given user, you will see your private events. Otherwise, you\'ll only see public events.',
    icon: githubLogo,
    id: 'listEventsForTheAuthenticatedUserUsersUsernameEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/events`,
    keys: []
  },
  {
    title: 'List organization events for the authenticated user',
    subtitle: 'This is the user\'s organization dashboard. You must be authenticated as the user to view this.',
    icon: githubLogo,
    id: 'listOrganizationEventsForTheAuthenticatedUserUsersUsernameEventsOrgsOrg',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.org,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username,org) => `/users/${username}/events/orgs/${org}`,
    keys: []
  },
  {
    title: 'List public events for a user',
    subtitle: '',
    icon: githubLogo,
    id: 'listPublicEventsForAUserUsersUsernameEventsPublic',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/events/public`,
    keys: []
  },
  {
    title: 'List followers of a user',
    subtitle: 'Lists the people following the specified user.',
    icon: githubLogo,
    id: 'listFollowersOfAUserUsersUsernameFollowers',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/followers`,
    keys: []
  },
  {
    title: 'List the people a user follows',
    subtitle: 'Lists the people who the specified user follows.',
    icon: githubLogo,
    id: 'listThePeopleAUserFollowsUsersUsernameFollowing',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/following`,
    keys: []
  },
  {
    title: 'Check if a user follows another user',
    subtitle: '',
    icon: githubLogo,
    id: 'checkIfAUserFollowsAnotherUserUsersUsernameFollowingTargetUser',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      {
        isRequired: true,
        title: 'Target User',
        id: 'target_user',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (username,targetUser) => `/users/${username}/following/${targetUser}`,
    keys: []
  },
  {
    title: 'List gists for a user',
    subtitle: 'Lists public gists for the specified user:',
    icon: githubLogo,
    id: 'listGistsForAUserUsersUsernameGists',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.since,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/gists`,
    keys: []
  },
  {
    title: 'List GPG keys for a user',
    subtitle: 'Lists the GPG keys for a user. This information is accessible by anyone.',
    icon: githubLogo,
    id: 'listGpgKeysForAUserUsersUsernameGpgKeys',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/gpg_keys`,
    keys: []
  },
  {
    title: 'Get contextual information for a user',
    subtitle: 'Provides hovercard information when authenticated through basic auth or OAuth with the `repo` scope. You can find out more about someone in relation to their pull requests, issues, repositories, and organizations.\n\nThe `subject_type` and `subject_id` parameters provide context for the person\'s hovercard, which returns more information than without the parameters. For example, if you wanted to find out more about `octocat` who owns the `Spoon-Knife` repository via cURL, it would look like this:\n\n```shell\n curl -u username:token\n  https://api.github.com/users/octocat/hovercard?subject_type=repository&subject_id=1300192\n```',
    icon: githubLogo,
    id: 'getContextualInformationForAUserUsersUsernameHovercard',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      {
        isRequired: false,
        title: 'Subject Type',
        id: 'subject_type',
        help: 'Identifies which additional information you\'d like to receive about the person\'s hovercard. Can be `organization`, `repository`, `issue`, `pull_request`. **Required** when using `subject_id`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'organization',
            text: 'Organization',
            value: 'organization'
          },
          {
            id: 'repository',
            text: 'Repository',
            value: 'repository'
          },
          {
            id: 'issue',
            text: 'Issue',
            value: 'issue'
          },
          {
            id: 'pullRequest',
            text: 'Pull Request',
            value: 'pull_request'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Subject Id',
        id: 'subject_id',
        help: 'Uses the ID for the `subject_type` you specified. **Required** when using `subject_type`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (username) => `/users/${username}/hovercard`,
    keys: []
  },
  {
    title: 'Get a user installation for the authenticated app',
    subtitle: 'Enables an authenticated GitHub App to find the user\u2019s installation information.\n\nYou must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.',
    icon: githubLogo,
    id: 'getAUserInstallationForTheAuthenticatedAppUsersUsernameInstallation',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username
    ],
    queryFunction: (username) => `/users/${username}/installation`,
    keys: []
  },
  {
    title: 'List public keys for a user',
    subtitle: 'Lists the _verified_ public SSH keys for a user. This is accessible by anyone.',
    icon: githubLogo,
    id: 'listPublicKeysForAUserUsersUsernameKeys',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/keys`,
    keys: []
  },
  {
    title: 'List organizations for a user',
    subtitle: 'List [public organization memberships](https://docs.github.com/articles/publicizing-or-concealing-organization-membership) for the specified user.\n\nThis method only lists _public_ memberships, regardless of authentication. If you need to fetch all of the organization memberships (public and private) for the authenticated user, use the [List organizations for the authenticated user](https://docs.github.com/rest/reference/orgs#list-organizations-for-the-authenticated-user) API instead.',
    icon: githubLogo,
    id: 'listOrganizationsForAUserUsersUsernameOrgs',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/orgs`,
    keys: []
  },
  {
    title: 'List packages for a user',
    subtitle: 'Lists all packages in a user\'s namespace for which the requesting user has access.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'listPackagesForAUserUsersUsernamePackages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Package Type',
        id: 'package_type',
        help: 'The type of supported package. Packages in GitHub\'s Gradle registry have the type `maven`. Docker images pushed to GitHub\'s Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub\'s Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'npm',
            text: 'Npm',
            value: 'npm'
          },
          {
            id: 'maven',
            text: 'Maven',
            value: 'maven'
          },
          {
            id: 'rubygems',
            text: 'Rubygems',
            value: 'rubygems'
          },
          {
            id: 'docker',
            text: 'Docker',
            value: 'docker'
          },
          {
            id: 'nuget',
            text: 'Nuget',
            value: 'nuget'
          },
          {
            id: 'container',
            text: 'Container',
            value: 'container'
          }
        ]
      },
      parameters.packageVisibility,
      parameters.username
    ],
    queryFunction: (username) => `/users/${username}/packages`,
    keys: []
  },
  {
    title: 'Get a package for a user',
    subtitle: 'Gets a specific package metadata for a public package owned by a user.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAPackageForAUserUsersUsernamePackagesPackageTypePackageName',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.username
    ],
    queryFunction: (username,packageType,packageName) => `/users/${username}/packages/${packageType}/${packageName}`,
    keys: []
  },
  {
    title: 'Get all package versions for a package owned by a user',
    subtitle: 'Returns all package versions for a public package owned by a specified user.\n\nTo use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAllPackageVersionsForAPackageOwnedByAUserUsersUsernamePackagesPackageTypePackageNameVersions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.username
    ],
    queryFunction: (username,packageType,packageName) => `/users/${username}/packages/${packageType}/${packageName}/versions`,
    keys: []
  },
  {
    title: 'Get a package version for a user',
    subtitle: 'Gets a specific package version for a public package owned by a specified user.\n\nAt this time, to use this endpoint, you must authenticate using an access token with the `packages:read` scope.\nIf `package_type` is not `container`, your token must also include the `repo` scope.',
    icon: githubLogo,
    id: 'getAPackageVersionForAUserUsersUsernamePackagesPackageTypePackageNameVersionsPackageVersionId',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.packageType,
      parameters.packageName,
      parameters.packageVersionId,
      parameters.username
    ],
    queryFunction: (username,packageType,packageName,packageVersionId) => `/users/${username}/packages/${packageType}/${packageName}/versions/${packageVersionId}`,
    keys: []
  },
  {
    title: 'List user projects',
    subtitle: '',
    icon: githubLogo,
    id: 'listUserProjectsUsersUsernameProjects',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Indicates the state of the projects to return. Can be either `open`, `closed`, or `all`.',
        type: 'select',
        value: 'open',
        isQueryParameter: true,
        options: [
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/projects`,
    keys: []
  },
  {
    title: 'List events received by the authenticated user',
    subtitle: 'These are events that you\'ve received by watching repos and following users. If you are authenticated as the given user, you will see private events. Otherwise, you\'ll only see public events.',
    icon: githubLogo,
    id: 'listEventsReceivedByTheAuthenticatedUserUsersUsernameReceivedEvents',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/received_events`,
    keys: []
  },
  {
    title: 'List public events received by a user',
    subtitle: '',
    icon: githubLogo,
    id: 'listPublicEventsReceivedByAUserUsersUsernameReceivedEventsPublic',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/received_events/public`,
    keys: []
  },
  {
    title: 'List repositories for a user',
    subtitle: 'Lists public repositories for the specified user. Note: For GitHub AE, this endpoint will list internal repositories for the specified user.',
    icon: githubLogo,
    id: 'listRepositoriesForAUserUsersUsernameRepos',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Limit results to repositories of the specified type.',
        type: 'select',
        value: 'owner',
        isQueryParameter: true,
        options: [
          {
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'owner',
            text: 'Owner',
            value: 'owner'
          },
          {
            id: 'member',
            text: 'Member',
            value: 'member'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The property to sort the results by.',
        type: 'select',
        value: 'full_name',
        isQueryParameter: true,
        options: [
          {
            id: 'created',
            text: 'Created',
            value: 'created'
          },
          {
            id: 'updated',
            text: 'Updated',
            value: 'updated'
          },
          {
            id: 'pushed',
            text: 'Pushed',
            value: 'pushed'
          },
          {
            id: 'fullName',
            text: 'Full Name',
            value: 'full_name'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Direction',
        id: 'direction',
        help: 'The order to sort by. Default: `asc` when using `full_name`, otherwise `desc`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'asc',
            text: 'Asc',
            value: 'asc'
          },
          {
            id: 'desc',
            text: 'Desc',
            value: 'desc'
          }
        ]
      },
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/repos`,
    keys: []
  },
  {
    title: 'Get GitHub Actions billing for a user',
    subtitle: 'Gets the summary of the free and paid GitHub Actions minutes used.\n\nPaid minutes only apply to workflows in private repositories that use GitHub-hosted runners. Minutes used is listed for each GitHub-hosted runner operating system. Any job re-runs are also included in the usage. The usage returned includes any minute multipliers for macOS and Windows runners, and is rounded up to the nearest whole minute. For more information, see \'[Managing billing for GitHub Actions](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-actions)\'.\n\nAccess tokens must have the `user` scope.',
    icon: githubLogo,
    id: 'getGithubActionsBillingForAUserUsersUsernameSettingsBillingActions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username
    ],
    queryFunction: (username) => `/users/${username}/settings/billing/actions`,
    keys: []
  },
  {
    title: 'Get GitHub Packages billing for a user',
    subtitle: 'Gets the free and paid storage used for GitHub Packages in gigabytes.\n\nPaid minutes only apply to packages stored for private repositories. For more information, see \'[Managing billing for GitHub Packages](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-packages).\'\n\nAccess tokens must have the `user` scope.',
    icon: githubLogo,
    id: 'getGithubPackagesBillingForAUserUsersUsernameSettingsBillingPackages',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username
    ],
    queryFunction: (username) => `/users/${username}/settings/billing/packages`,
    keys: []
  },
  {
    title: 'Get shared storage billing for a user',
    subtitle: 'Gets the estimated paid and estimated total storage used for GitHub Actions and GitHub Packages.\n\nPaid minutes only apply to packages stored for private repositories. For more information, see \'[Managing billing for GitHub Packages](https://docs.github.com/github/setting-up-and-managing-billing-and-payments-on-github/managing-billing-for-github-packages).\'\n\nAccess tokens must have the `user` scope.',
    icon: githubLogo,
    id: 'getSharedStorageBillingForAUserUsersUsernameSettingsBillingSharedStorage',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username
    ],
    queryFunction: (username) => `/users/${username}/settings/billing/shared-storage`,
    keys: []
  },
  {
    title: 'List repositories starred by a user',
    subtitle: 'Lists repositories a user has starred.\n\nYou can also find out _when_ stars were created by passing the following custom [media type](https://docs.github.com/rest/overview/media-types/) via the `Accept` header:',
    icon: githubLogo,
    id: 'listRepositoriesStarredByAUserUsersUsernameStarred',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.sort,
      parameters.direction,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/starred`,
    keys: []
  },
  {
    title: 'List repositories watched by a user',
    subtitle: 'Lists repositories a user is watching.',
    icon: githubLogo,
    id: 'listRepositoriesWatchedByAUserUsersUsernameSubscriptions',
    backButtonId: 'github',
    hasConfig: true,
    children: [
      parameters.username,
      parameters.perPage,
      parameters.page
    ],
    queryFunction: (username) => `/users/${username}/subscriptions`,
    keys: []
  },
  {
    title: 'Get the Zen of GitHub',
    subtitle: 'Get a random sentence from the Zen of GitHub',
    icon: githubLogo,
    id: 'getTheZenOfGithubZen',
    backButtonId: 'github',
    hasConfig: true,
    children: [],
    queryFunction: () => `/zen`,
    keys: []
  }
];

export const insert = {
  title: 'GitHub',
  subtitle: 'Track commits, stargazers, PRs and more.',
  icon: githubLogo,
  id: 'github',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
