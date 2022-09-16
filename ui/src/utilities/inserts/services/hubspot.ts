/* eslint-disable */
import hubspotLogo from '@/assets/logos/hubspot.svg';

const parameters = {};

export const actions = [
  {
    title: 'Returns a collection of events matching a query.',
    subtitle: null,
    icon: hubspotLogo,
    id: 'returnsACollectionOfEventsMatchingAQueryEventsVEvents',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Occurred After',
        id: 'occurredAfter',
        help: 'The starting time as an ISO 8601 timestamp.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Occurred Before',
        id: 'occurredBefore',
        help: 'The ending time as an ISO 8601 timestamp.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Object Type',
        id: 'objectType',
        help: 'The type of object being selected. Valid values are hubspot named object types (e.g. `contact`).',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Object Id',
        id: 'objectId',
        help: 'The id of the selected object. If not present, then the `objectProperty` parameter is required.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Event Type',
        id: 'eventType',
        help: 'Limits the response to the specified event type.  For example `&eventType=e_visited_page` returns only `e_visited_page` events.  If not present all event types are returned.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'An additional parameter that may be used to get the next `limit` set of results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Before',
        id: 'before',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of events to return, defaults to 20.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Selects the sort field and order. Defaults to ascending, prefix with `-` for descending order. `occurredAt` is the only field supported for sorting.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/events/v3/events`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get subscription definitions',
    subtitle: 'Get a list of all subscription definitions for the portal',
    icon: hubspotLogo,
    id: 'getSubscriptionDefinitionsCommunicationPreferencesVDefinitions',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/communication-preferences/v3/definitions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get subscription statuses for a contact',
    subtitle: 'Returns a list of subscriptions and their status for a given contact.',
    icon: hubspotLogo,
    id: 'getSubscriptionStatusesForAContactCommunicationPreferencesVStatusEmailEmailaddress',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Email Address',
        id: 'emailAddress',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (emailAddress) => `/communication-preferences/v3/status/email/${emailAddress}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Subscribe a contact',
    subtitle: 'Subscribes a contact to the given subscription type. This API is not valid to use for subscribing a contact at a brand or portal level and will return an error.',
    icon: hubspotLogo,
    id: 'subscribeAContactCommunicationPreferencesVSubscribe',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Update Subscription Status Request.Email Address',
        id: 'emailAddress',
        help: 'Contact\'s email address.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Update Subscription Status Request.Subscription Id',
        id: 'subscriptionId',
        help: 'ID of the subscription being updated for the contact.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Update Subscription Status Request.Legal Basis',
        id: 'legalBasis',
        help: 'Legal basis for updating the contact\'s status (required for GDPR enabled portals).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Update Subscription Status Request.Legal Basis Explanation',
        id: 'legalBasisExplanation',
        help: 'A more detailed explanation to go with the legal basis (required for GDPR enabled portals).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      }
    ],
    queryFunction: () => `/communication-preferences/v3/subscribe`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Unsubscribe a contact',
    subtitle: 'Unsubscribes a contact from the given subscription type. This API is not valid to use for unsubscribing a contact at a brand or portal level and will return an error.',
    icon: hubspotLogo,
    id: 'unsubscribeAContactCommunicationPreferencesVUnsubscribe',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Update Subscription Status Request.Email Address',
        id: 'emailAddress',
        help: 'Contact\'s email address.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Update Subscription Status Request.Subscription Id',
        id: 'subscriptionId',
        help: 'ID of the subscription being updated for the contact.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Update Subscription Status Request.Legal Basis',
        id: 'legalBasis',
        help: 'Legal basis for updating the contact\'s status (required for GDPR enabled portals).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Update Subscription Status Request.Legal Basis Explanation',
        id: 'legalBasisExplanation',
        help: 'A more detailed explanation to go with the legal basis (required for GDPR enabled portals).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicUpdateSubscriptionStatusRequest'
        ]
      }
    ],
    queryFunction: () => `/communication-preferences/v3/unsubscribe`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Sends Custom Behavioral Event',
    subtitle: 'Endpoint to send an instance of a behavioral event',
    icon: hubspotLogo,
    id: 'sendsCustomBehavioralEventEventsVSend',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Behavioral Event Http Completion Request.Event Name',
        id: 'eventName',
        help: 'Internal name of the event-type to trigger',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BehavioralEventHttpCompletionRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Behavioral Event Http Completion Request.Utk',
        id: 'utk',
        help: 'User token',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BehavioralEventHttpCompletionRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Behavioral Event Http Completion Request.Email',
        id: 'email',
        help: 'Email of visitor',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BehavioralEventHttpCompletionRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Behavioral Event Http Completion Request.Occurred At',
        id: 'occurredAt',
        help: 'The time when this event occurred (if any). If this isn\'t set, the current time will be used',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BehavioralEventHttpCompletionRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Behavioral Event Http Completion Request.Object Id',
        id: 'objectId',
        help: 'The object id that this event occurred on. Could be a contact id or a visitor id.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BehavioralEventHttpCompletionRequest'
        ]
      }
    ],
    queryFunction: () => `/events/v3/send`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get current domains',
    subtitle: 'Returns all existing domains that have been created. Results can be limited and filtered by creation or updated date.',
    icon: hubspotLogo,
    id: 'getCurrentDomainsCmsVDomains',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Created At',
        id: 'createdAt',
        help: 'Only return domains created at this date.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created After',
        id: 'createdAfter',
        help: 'Only return domains created after this date.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created Before',
        id: 'createdBefore',
        help: 'Only return domains created before this date.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated At',
        id: 'updatedAt',
        help: 'Only return domains updated at this date.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated After',
        id: 'updatedAfter',
        help: 'Only return domains updated after this date.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated Before',
        id: 'updatedBefore',
        help: 'Only return domains updated before this date.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Before',
        id: 'before',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Maximum number of results per page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/domains/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a single domain',
    subtitle: 'Returns a single domains with the id specified.',
    icon: hubspotLogo,
    id: 'getASingleDomainCmsVDomainsDomainid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Domain Id',
        id: 'domainId',
        help: 'The unique ID of the domain.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (domainId) => `/cms/v3/domains/${domainId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Extracts a zip file',
    subtitle: 'Extracts a zip file in the file system. The zip file will be extracted in-place and not be deleted automatically.',
    icon: hubspotLogo,
    id: 'extractsAZipFileCmsVSourceCodeExtractPath',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (path) => `/cms/v3/source-code/extract/${path}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Download a file',
    subtitle: 'Downloads the byte contents of the file at the specified path in the specified environment.',
    icon: hubspotLogo,
    id: 'downloadAFileCmsVSourceCodeEnvironmentContentPath',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Environment',
        id: 'environment',
        help: 'The environment of the file (\'draft\' or \'published\').',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Path',
        id: 'path',
        help: 'The file system location of the file.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (environment,path) => `/cms/v3/source-code/${environment}/content/${path}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a file',
    subtitle: 'Creates a file at the specified path in the specified environment. Accepts multipart/form-data content type. Throws an error if a file already exists at the specified path.',
    icon: hubspotLogo,
    id: 'createAFileCmsVSourceCodeEnvironmentContentPath',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (environment,path) => `/cms/v3/source-code/${environment}/content/${path}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get the metadata for a file',
    subtitle: 'Gets the metadata object for the file at the specified path in the specified environment.',
    icon: hubspotLogo,
    id: 'getTheMetadataForAFileCmsVSourceCodeEnvironmentMetadataPath',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Environment',
        id: 'environment',
        help: 'The environment of the file (\'draft\' or \'published\').',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Path',
        id: 'path',
        help: 'The file system location of the file.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (environment,path) => `/cms/v3/source-code/${environment}/metadata/${path}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Validate the contents of a file',
    subtitle: 'Validates the file contents passed to the endpoint given a specified path and environment. Accepts multipart/form-data content type.',
    icon: hubspotLogo,
    id: 'validateTheContentsOfAFileCmsVSourceCodeEnvironmentValidatePath',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (environment,path) => `/cms/v3/source-code/${environment}/validate/${path}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get all Blog Posts',
    subtitle: 'Get the list of blog posts. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
    icon: hubspotLogo,
    id: 'getAllBlogPostsCmsVBlogsPosts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Created At',
        id: 'createdAt',
        help: 'Only return Blog Posts created at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created After',
        id: 'createdAfter',
        help: 'Only return Blog Posts created after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created Before',
        id: 'createdBefore',
        help: 'Only return Blog Posts created before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated At',
        id: 'updatedAt',
        help: 'Only return Blog Posts last updated at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated After',
        id: 'updatedAfter',
        help: 'Only return Blog Posts last updated after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated Before',
        id: 'updatedBefore',
        help: 'Only return Blog Posts last updated before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Specifies which fields to use for sorting results. Valid fields are `name`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy`. `createdAt` will be used by default.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is 20.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return deleted Blog Posts. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a new Blog Post',
    subtitle: 'Create a new Blog Post.',
    icon: hubspotLogo,
    id: 'createANewBlogPostCmsVBlogsPosts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Id',
        id: 'id',
        help: 'The unique ID of the Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Slug',
        id: 'slug',
        help: 'The path of the this blog post. This field is appended to the domain to construct the url of this post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Content Group Id',
        id: 'contentGroupId',
        help: 'The ID of the parent Blog this Blog Post is associated with.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Campaign',
        id: 'campaign',
        help: 'The GUID of the marketing campaign this Blog Post is a part of.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Category Id',
        id: 'categoryId',
        help: 'ID of the type of object this is. Should always .',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.State',
        id: 'state',
        help: 'An ENUM descibing the current state of this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Name',
        id: 'name',
        help: 'The internal name of the Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Mab Experiment Id',
        id: 'mabExperimentId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Archived',
        id: 'archived',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Author Name',
        id: 'authorName',
        help: 'The name of the user that updated this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Ab Test Id',
        id: 'abTestId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Created By Id',
        id: 'createdById',
        help: 'The ID of the user that created this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Updated By Id',
        id: 'updatedById',
        help: 'The ID of the user that updated this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Domain',
        id: 'domain',
        help: 'The domain this Blog Post will resolve to. If null, the Blog Post will default to the domain of the ParentBlog.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Ab Status',
        id: 'abStatus',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Folder Id',
        id: 'folderId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Language',
        id: 'language',
        help: 'The explicitly defined ISO 639 language code of the Blog Post. If null, the Blog Post will default to the language of the ParentBlog.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Translated From Id',
        id: 'translatedFromId',
        help: 'ID of the primary blog post this object was translated from.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Dynamic Page Data Source Type',
        id: 'dynamicPageDataSourceType',
        help: '',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Dynamic Page Data Source Id',
        id: 'dynamicPageDataSourceId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Blog Author Id',
        id: 'blogAuthorId',
        help: 'The ID of the Blog Author associated with this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Tag Ids',
        id: 'tagIds',
        help: 'List of IDs for the tags associated with this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Html Title',
        id: 'htmlTitle',
        help: 'The html title of this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Enable Google Amp Output Override',
        id: 'enableGoogleAmpOutputOverride',
        help: 'Boolean to allow overriding the AMP settings for the blog.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Use Featured Image',
        id: 'useFeaturedImage',
        help: 'Boolean to determine if this post should use a featuredImage.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Post Body',
        id: 'postBody',
        help: 'The HTML of the main post body.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Post Summary',
        id: 'postSummary',
        help: 'The summary of the blog post that will appear on the main listing page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Rss Body',
        id: 'rssBody',
        help: 'The contents of the RSS body for this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Rss Summary',
        id: 'rssSummary',
        help: 'The contents of the RSS summary for this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Currently Published',
        id: 'currentlyPublished',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Page Expiry Enabled',
        id: 'pageExpiryEnabled',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Page Expiry Redirect Id',
        id: 'pageExpiryRedirectId',
        help: '',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Page Expiry Redirect Url',
        id: 'pageExpiryRedirectUrl',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Page Expiry Date',
        id: 'pageExpiryDate',
        help: '',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Include Default Custom Css',
        id: 'includeDefaultCustomCss',
        help: 'Boolean to determine whether or not the Primary CSS Files should be applied.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Enable Layout Stylesheets',
        id: 'enableLayoutStylesheets',
        help: 'Boolean to determine whether or not the styles from the template should be applied.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Enable Domain Stylesheets',
        id: 'enableDomainStylesheets',
        help: 'Boolean to determine whether or not the styles from the template should be applied.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Publish Immediately',
        id: 'publishImmediately',
        help: 'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Featured Image',
        id: 'featuredImage',
        help: 'The featuredImage of this Blog Post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Featured Image Alt Text',
        id: 'featuredImageAltText',
        help: 'Alt Text of the featuredImage.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Link Rel Canonical Url',
        id: 'linkRelCanonicalUrl',
        help: 'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Content Type Category',
        id: 'contentTypeCategory',
        help: 'An ENUM descibing the type of this object. Should always be BLOG_POST.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Attached Stylesheets',
        id: 'attachedStylesheets',
        help: 'List of stylesheets to attach to this blog post. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Meta Description',
        id: 'metaDescription',
        help: 'A description that goes in <meta> tag on the page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Head Html',
        id: 'headHtml',
        help: 'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Footer Html',
        id: 'footerHtml',
        help: 'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Archived In Dashboard',
        id: 'archivedInDashboard',
        help: 'If True, the post will not show up in your dashboard, although the post could still be live.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Public Access Rules Enabled',
        id: 'publicAccessRulesEnabled',
        help: 'Boolean to determine whether or not to respect publicAccessRules.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Public Access Rules',
        id: 'publicAccessRules',
        help: 'Rules for require member registration to access private content.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Url',
        id: 'url',
        help: 'A generated field representing the URL of this blog post.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Password',
        id: 'password',
        help: 'Set this to create a password protected page. Entering the password will be required to view the page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Current State',
        id: 'currentState',
        help: 'A generated ENUM descibing the current state of this Blog Post. Should always match state.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Publish Date',
        id: 'publishDate',
        help: 'The date (ISO8601 format) the blog post is to be published at.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Created',
        id: 'created',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Updated',
        id: 'updated',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post.Deleted At',
        id: 'deletedAt',
        help: 'The timestamp (ISO8601 format) when this Blog Post was deleted.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPost'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Delete a batch of Blog Posts',
    subtitle: 'Delete the Blog Post objects identified in the request body.\nNote: This is not the same as the in-app `archive` function. To perform a dashboard `archive` send an normal update with the `archivedInDashboard` field set to true.',
    icon: hubspotLogo,
    id: 'deleteABatchOfBlogPostsCmsVBlogsPostsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of Blog Posts',
    subtitle: 'Create the Blog Post objects detailed in the request body.',
    icon: hubspotLogo,
    id: 'createABatchOfBlogPostsCmsVBlogsPostsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Blog Post.Inputs',
        id: 'inputs',
        help: 'Blog posts to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputBlogPost'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve a batch of Blog Posts',
    subtitle: 'Retrieve the Blog Post objects identified in the request body.',
    icon: hubspotLogo,
    id: 'retrieveABatchOfBlogPostsCmsVBlogsPostsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of Blog Posts',
    subtitle: 'Update the Blog Post objects identified in the request body.',
    icon: hubspotLogo,
    id: 'updateABatchOfBlogPostsCmsVBlogsPostsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Json Node.Inputs',
        id: 'inputs',
        help: 'JSON nodes to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputJsonNode'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Clone a Blog Post',
    subtitle: 'Clone a Blog Post.',
    icon: hubspotLogo,
    id: 'cloneABlogPostCmsVBlogsPostsClone',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Content Clone Request V Next.Id',
        id: 'id',
        help: 'ID of the object to be cloned.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ContentCloneRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Content Clone Request V Next.Clone Name',
        id: 'cloneName',
        help: 'Name of the cloned object.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ContentCloneRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/clone`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Attach a Blog Post to a multi-language group',
    subtitle: 'Attach a Blog Post to a multi-language group.',
    icon: hubspotLogo,
    id: 'attachABlogPostToAMultiLanguageGroupCmsVBlogsPostsMultiLanguageAttachToLangGroup',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Id',
        id: 'id',
        help: 'ID of the object to add to a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Language',
        id: 'language',
        help: 'Designated language of the object to add to a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Primary Id',
        id: 'primaryId',
        help: 'ID of primary language object in multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Attach To Lang Primary Request V Next.Primary Language',
        id: 'primaryLanguage',
        help: 'Primary language of the multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/multi-language/attach-to-lang-group`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a new language variation',
    subtitle: 'Create a new language variation from an existing Blog Post',
    icon: hubspotLogo,
    id: 'createANewLanguageVariationCmsVBlogsPostsMultiLanguageCreateLanguageVariation',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Post Language Clone Request V Next.Id',
        id: 'id',
        help: 'ID of blog post to clone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPostLanguageCloneRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Blog Post Language Clone Request V Next.Language',
        id: 'language',
        help: 'Target language of new variant.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogPostLanguageCloneRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/multi-language/create-language-variation`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Detach a Blog Post from a multi-language group',
    subtitle: 'Detach a Blog Post from a multi-language group.',
    icon: hubspotLogo,
    id: 'detachABlogPostFromAMultiLanguageGroupCmsVBlogsPostsMultiLanguageDetachFromLangGroup',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Detach From Lang Group Request V Next.Id',
        id: 'id',
        help: 'ID of the object to remove from a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'DetachFromLangGroupRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/multi-language/detach-from-lang-group`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update languages of multi-language group',
    subtitle: 'Explicitly set new languages for each Blog Post in a multi-language group.',
    icon: hubspotLogo,
    id: 'updateLanguagesOfMultiLanguageGroupCmsVBlogsPostsMultiLanguageUpdateLanguages',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Update Languages Request V Next.Primary Id',
        id: 'primaryId',
        help: 'ID of the primary object in the multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateLanguagesRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/multi-language/update-languages`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Schedule a Blog Post to be Published',
    subtitle: 'Schedule a Blog Post to be Published.',
    icon: hubspotLogo,
    id: 'scheduleABlogPostToBePublishedCmsVBlogsPostsSchedule',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Content Schedule Request V Next.Id',
        id: 'id',
        help: 'The ID of the object to be scheduled.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ContentScheduleRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Content Schedule Request V Next.Publish Date',
        id: 'publishDate',
        help: 'The date the object should transition from scheduled to published.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ContentScheduleRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/posts/schedule`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve a Blog Post',
    subtitle: 'Retrieve the Blog Post object identified by the id in the path.',
    icon: hubspotLogo,
    id: 'retrieveABlogPostCmsVBlogsPostsObjectid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        help: 'The Blog Post id.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return deleted Blog Posts. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (objectId) => `/cms/v3/blogs/posts/${objectId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Retrieve the full draft version of the Blog Post',
    subtitle: 'Retrieve the full draft version of the Blog Post.',
    icon: hubspotLogo,
    id: 'retrieveTheFullDraftVersionOfTheBlogPostCmsVBlogsPostsObjectidDraft',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        help: 'The Blog Post id.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectId) => `/cms/v3/blogs/posts/${objectId}/draft`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Push Blog Post draft edits live',
    subtitle: 'Take any changes from the draft version of the Blog Post and apply them to the live version.',
    icon: hubspotLogo,
    id: 'pushBlogPostDraftEditsLiveCmsVBlogsPostsObjectidDraftPushLive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (objectId) => `/cms/v3/blogs/posts/${objectId}/draft/push-live`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Reset the Blog Post draft to the live version',
    subtitle: 'Discards any edits and resets the draft to the live version.',
    icon: hubspotLogo,
    id: 'resetTheBlogPostDraftToTheLiveVersionCmsVBlogsPostsObjectidDraftReset',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (objectId) => `/cms/v3/blogs/posts/${objectId}/draft/reset`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieves all the previous versions of a blog post',
    subtitle: 'Retrieves all the previous versions of a blog post.',
    icon: hubspotLogo,
    id: 'retrievesAllThePreviousVersionsOfABlogPostCmsVBlogsPostsObjectidRevisions',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        help: 'The Blog Post id.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Before',
        id: 'before',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is 100.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (objectId) => `/cms/v3/blogs/posts/${objectId}/revisions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Retrieves a previous version of a blog post',
    subtitle: 'Retrieves a previous version of a blog post.',
    icon: hubspotLogo,
    id: 'retrievesAPreviousVersionOfABlogPostCmsVBlogsPostsObjectidRevisionsRevisionid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        help: 'The Blog Post id.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Revision Id',
        id: 'revisionId',
        help: 'The Blog Post version id.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectId,revisionId) => `/cms/v3/blogs/posts/${objectId}/revisions/${revisionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Restore a previous version of a blog post',
    subtitle: 'Takes a specified version of a blog post and restores it.',
    icon: hubspotLogo,
    id: 'restoreAPreviousVersionOfABlogPostCmsVBlogsPostsObjectidRevisionsRevisionidRestore',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (objectId,revisionId) => `/cms/v3/blogs/posts/${objectId}/revisions/${revisionId}/restore`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Restore a previous version of a blog post, to the draft version of the blog post',
    subtitle: 'Takes a specified version of a blog post, sets it as the new draft version of the blog post.',
    icon: hubspotLogo,
    id: 'restoreAPreviousVersionOfABlogPostToTheDraftVersionOfTheBlogPostCmsVBlogsPostsObjectidRevisionsRevisionidRestoreToDraft',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (objectId,revisionId) => `/cms/v3/blogs/posts/${objectId}/revisions/${revisionId}/restore-to-draft`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get all Blog Authors',
    subtitle: 'Get the list of blog authors. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
    icon: hubspotLogo,
    id: 'getAllBlogAuthorsCmsVBlogsAuthors',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Created At',
        id: 'createdAt',
        help: 'Only return Blog Authors created at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created After',
        id: 'createdAfter',
        help: 'Only return Blog Authors created after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created Before',
        id: 'createdBefore',
        help: 'Only return Blog Authors created before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated At',
        id: 'updatedAt',
        help: 'Only return Blog Authors last updated at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated After',
        id: 'updatedAfter',
        help: 'Only return Blog Authors last updated after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated Before',
        id: 'updatedBefore',
        help: 'Only return Blog Authors last updated before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Specifies which fields to use for sorting results. Valid fields are `name`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy`. `createdAt` will be used by default.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is 100.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return deleted Blog Authors. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a new Blog Author',
    subtitle: 'Create a new Blog Author.',
    icon: hubspotLogo,
    id: 'createANewBlogAuthorCmsVBlogsAuthors',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Id',
        id: 'id',
        help: 'The unique ID of the Blog Author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Full Name',
        id: 'fullName',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Email',
        id: 'email',
        help: 'Email address of the Blog Author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Slug',
        id: 'slug',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Language',
        id: 'language',
        help: 'The explicitly defined ISO 639 language code of the blog author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Translated From Id',
        id: 'translatedFromId',
        help: 'ID of the primary blog author this object was translated from.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Name',
        id: 'name',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Display Name',
        id: 'displayName',
        help: 'The full name of the Blog Author to be displayed.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Bio',
        id: 'bio',
        help: 'A short biography of the blog author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Website',
        id: 'website',
        help: 'URL to the website of the Blog Author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Twitter',
        id: 'twitter',
        help: 'URL or username of the Twitter account associated with the Blog Author. This will be normalized into the Twitter url for said user.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Facebook',
        id: 'facebook',
        help: 'URL to the Blog Author\'s Facebook page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Linkedin',
        id: 'linkedin',
        help: 'URL to the blog author\'s LinkedIn page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Avatar',
        id: 'avatar',
        help: 'URL to the blog author\'s avatar, if supplying a custom one.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Created',
        id: 'created',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Updated',
        id: 'updated',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author.Deleted At',
        id: 'deletedAt',
        help: 'The timestamp (ISO8601 format) when this Blog Author was deleted.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthor'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Delete a batch of Blog Authors',
    subtitle: 'Delete the Blog Author objects identified in the request body.',
    icon: hubspotLogo,
    id: 'deleteABatchOfBlogAuthorsCmsVBlogsAuthorsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of Blog Authors',
    subtitle: 'Create the Blog Author objects detailed in the request body.',
    icon: hubspotLogo,
    id: 'createABatchOfBlogAuthorsCmsVBlogsAuthorsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Blog Author.Inputs',
        id: 'inputs',
        help: 'Blog authors to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputBlogAuthor'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve a batch of Blog Authors',
    subtitle: 'Retrieve the Blog Author objects identified in the request body.',
    icon: hubspotLogo,
    id: 'retrieveABatchOfBlogAuthorsCmsVBlogsAuthorsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of Blog Authors',
    subtitle: 'Update the Blog Author objects identified in the request body.',
    icon: hubspotLogo,
    id: 'updateABatchOfBlogAuthorsCmsVBlogsAuthorsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Json Node.Inputs',
        id: 'inputs',
        help: 'JSON nodes to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputJsonNode'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Attach a Blog Author to a multi-language group',
    subtitle: 'Attach a Blog Author to a multi-language group.',
    icon: hubspotLogo,
    id: 'attachABlogAuthorToAMultiLanguageGroupCmsVBlogsAuthorsMultiLanguageAttachToLangGroup',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Id',
        id: 'id',
        help: 'ID of the object to add to a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Language',
        id: 'language',
        help: 'Designated language of the object to add to a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Primary Id',
        id: 'primaryId',
        help: 'ID of primary language object in multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Attach To Lang Primary Request V Next.Primary Language',
        id: 'primaryLanguage',
        help: 'Primary language of the multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/multi-language/attach-to-lang-group`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a new language variation',
    subtitle: 'Create a new language variation from an existing Blog Author.',
    icon: hubspotLogo,
    id: 'createANewLanguageVariationCmsVBlogsAuthorsMultiLanguageCreateLanguageVariation',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Id',
        id: 'id',
        help: 'ID of the object to be cloned.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Id',
        id: 'id',
        help: 'The unique ID of the Blog Author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Full Name',
        id: 'fullName',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Email',
        id: 'email',
        help: 'Email address of the Blog Author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Slug',
        id: 'slug',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Language',
        id: 'language',
        help: 'The explicitly defined ISO 639 language code of the blog author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Translated From Id',
        id: 'translatedFromId',
        help: 'ID of the primary blog author this object was translated from.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Name',
        id: 'name',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Display Name',
        id: 'displayName',
        help: 'The full name of the Blog Author to be displayed.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Bio',
        id: 'bio',
        help: 'A short biography of the blog author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Website',
        id: 'website',
        help: 'URL to the website of the Blog Author.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Twitter',
        id: 'twitter',
        help: 'URL or username of the Twitter account associated with the Blog Author. This will be normalized into the Twitter url for said user.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Facebook',
        id: 'facebook',
        help: 'URL to the Blog Author\'s Facebook page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Linkedin',
        id: 'linkedin',
        help: 'URL to the blog author\'s LinkedIn page.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Avatar',
        id: 'avatar',
        help: 'URL to the blog author\'s avatar, if supplying a custom one.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Created',
        id: 'created',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Updated',
        id: 'updated',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blog Author Clone Request V Next.Blog Author. Blog Author.Deleted At',
        id: 'deletedAt',
        help: 'The timestamp (ISO8601 format) when this Blog Author was deleted.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext',
          'blogAuthor',
          'BlogAuthor'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Blog Author Clone Request V Next.Language',
        id: 'language',
        help: 'Language of newly cloned object.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Blog Author Clone Request V Next.Primary Language',
        id: 'primaryLanguage',
        help: 'Primary language in multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BlogAuthorCloneRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/multi-language/create-language-variation`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Detach a Blog Author from a multi-language group',
    subtitle: 'Detach a Blog Author from a multi-language group.',
    icon: hubspotLogo,
    id: 'detachABlogAuthorFromAMultiLanguageGroupCmsVBlogsAuthorsMultiLanguageDetachFromLangGroup',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Detach From Lang Group Request V Next.Id',
        id: 'id',
        help: 'ID of the object to remove from a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'DetachFromLangGroupRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/multi-language/detach-from-lang-group`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update languages of multi-language group',
    subtitle: 'Explicitly set new languages for each Blog Author in a multi-language group.',
    icon: hubspotLogo,
    id: 'updateLanguagesOfMultiLanguageGroupCmsVBlogsAuthorsMultiLanguageUpdateLanguages',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Update Languages Request V Next.Primary Id',
        id: 'primaryId',
        help: 'ID of the primary object in the multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateLanguagesRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/authors/multi-language/update-languages`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve a Blog Author',
    subtitle: 'Retrieve the Blog Author object identified by the id in the path.',
    icon: hubspotLogo,
    id: 'retrieveABlogAuthorCmsVBlogsAuthorsObjectid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        help: 'The Blog Author id.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return deleted Blog Authors. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (objectId) => `/cms/v3/blogs/authors/${objectId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get current redirects',
    subtitle: 'Returns all existing URL redirects. Results can be limited and filtered by creation or updated date.',
    icon: hubspotLogo,
    id: 'getCurrentRedirectsCmsVUrlRedirects',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Created At',
        id: 'createdAt',
        help: 'Only return redirects created on exactly this date.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created After',
        id: 'createdAfter',
        help: 'Only return redirects created after this date.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created Before',
        id: 'createdBefore',
        help: 'Only return redirects created before this date.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated At',
        id: 'updatedAt',
        help: 'Only return redirects last updated on exactly this date.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated After',
        id: 'updatedAfter',
        help: 'Only return redirects last updated after this date.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated Before',
        id: 'updatedBefore',
        help: 'Only return redirects last updated before this date.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Maximum number of result per page',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/url-redirects/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a redirect',
    subtitle: 'Creates and configures a new URL redirect.',
    icon: hubspotLogo,
    id: 'createARedirectCmsVUrlRedirects',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Url Mapping Create Request Body.Route Prefix',
        id: 'routePrefix',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Url Mapping Create Request Body.Destination',
        id: 'destination',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Url Mapping Create Request Body.Redirect Style',
        id: 'redirectStyle',
        help: '',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Url Mapping Create Request Body.Precedence',
        id: 'precedence',
        help: '',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Url Mapping Create Request Body.Is Only After Not Found',
        id: 'isOnlyAfterNotFound',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Url Mapping Create Request Body.Is Match Full Url',
        id: 'isMatchFullUrl',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Url Mapping Create Request Body.Is Match Query String',
        id: 'isMatchQueryString',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Url Mapping Create Request Body.Is Pattern',
        id: 'isPattern',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Url Mapping Create Request Body.Is Trailing Slash Optional',
        id: 'isTrailingSlashOptional',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Url Mapping Create Request Body.Is Protocol Agnostic',
        id: 'isProtocolAgnostic',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UrlMappingCreateRequestBody'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/url-redirects/`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get details for a redirect',
    subtitle: 'Returns the details for a single existing URL redirect by ID.',
    icon: hubspotLogo,
    id: 'getDetailsForARedirectCmsVUrlRedirectsUrlredirectid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Url Redirect Id',
        id: 'urlRedirectId',
        help: 'The ID of the target redirect.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (urlRedirectId) => `/cms/v3/url-redirects/${urlRedirectId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'View your website\'s performance.',
    subtitle: 'Returns time series data website performance data for the given domain and/or path.',
    icon: hubspotLogo,
    id: 'viewYourWebsiteSPerformanceCmsVPerformance',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Domain',
        id: 'domain',
        help: 'The domain to search return data for.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Path',
        id: 'path',
        help: 'The url path of the domain to return data for.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Pad',
        id: 'pad',
        help: 'Specifies whether the time series data should have empty intervals if performance data is not present to create a continuous set.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sum',
        id: 'sum',
        help: 'Specifies whether the time series data should be summated for the given period. Defaults to false.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Period',
        id: 'period',
        help: 'A relative period to return time series data for. This value is ignored if start and/or end are provided. Valid periods: [15m, 30m, 1h, 4h, 12h, 1d, 1w]',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Interval',
        id: 'interval',
        help: 'The time series interval to group data by. Valid intervals: [1m, 5m, 15m, 30m, 1h, 4h, 12h, 1d, 1w]',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        help: 'A timestamp in milliseconds that indicates the start of the time period.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End',
        id: 'end',
        help: 'A timestamp in milliseconds that indicates the end of the time period.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/performance/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'View your website\'s uptime.',
    subtitle: 'Returns uptime time series website performance data for the given domain.',
    icon: hubspotLogo,
    id: 'viewYourWebsiteSUptimeCmsVPerformanceUptime',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Domain',
        id: 'domain',
        help: 'The domain to search return data for.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Path',
        id: 'path',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Pad',
        id: 'pad',
        help: 'Specifies whether the time series data should have empty intervals if performance data is not present to create a continuous set.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sum',
        id: 'sum',
        help: 'Specifies whether the time series data should be summated for the given period. Defaults to false.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Period',
        id: 'period',
        help: 'A relative period to return time series data for. This value is ignored if start and/or end are provided. Valid periods: [15m, 30m, 1h, 4h, 12h, 1d, 1w]',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Interval',
        id: 'interval',
        help: 'The time series interval to group data by. Valid intervals: [1m, 5m, 15m, 30m, 1h, 4h, 12h, 1d, 1w]',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        help: 'A timestamp in milliseconds that indicates the start of the time period.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End',
        id: 'end',
        help: 'A timestamp in milliseconds that indicates the end of the time period.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/performance/uptime`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all published tables',
    subtitle: 'Returns the details for the `published` version of each table defined in an account, including column definitions.',
    icon: hubspotLogo,
    id: 'getAllPublishedTablesCmsVHubdbTables',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Specifies which fields to use for sorting results. Valid fields are `name`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy`. `createdAt` will be used by default.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is 1000.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created At',
        id: 'createdAt',
        help: 'Only return tables created at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created After',
        id: 'createdAfter',
        help: 'Only return tables created after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created Before',
        id: 'createdBefore',
        help: 'Only return tables created before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated At',
        id: 'updatedAt',
        help: 'Only return tables last updated at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated After',
        id: 'updatedAfter',
        help: 'Only return tables last updated after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated Before',
        id: 'updatedBefore',
        help: 'Only return tables last updated before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return archived tables. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/hubdb/tables`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a new table',
    subtitle: 'Creates a new draft HubDB table given a JSON schema. The table name and label should be unique for each account.',
    icon: hubspotLogo,
    id: 'createANewTableCmsVHubdbTables',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Hub Db Table V3 Request.Name',
        id: 'name',
        help: 'Name of the table',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Hub Db Table V3 Request.Label',
        id: 'label',
        help: 'Label of the table',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table V3 Request.Use For Pages',
        id: 'useForPages',
        help: 'Specifies whether the table can be used for creation of dynamic pages',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table V3 Request.Allow Public Api Access',
        id: 'allowPublicApiAccess',
        help: 'Specifies whether the table can be read by public without authorization',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table V3 Request.Allow Child Tables',
        id: 'allowChildTables',
        help: 'Specifies whether child tables can be created',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table V3 Request.Enable Child Table Pages',
        id: 'enableChildTablePages',
        help: 'Specifies creation of multi-level dynamic pages using child tables',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table V3 Request.Columns',
        id: 'columns',
        help: 'List of columns in the table',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableV3Request'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/hubdb/tables`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Return all draft tables',
    subtitle: 'Returns the details for each draft table defined in the specified account, including column definitions.',
    icon: hubspotLogo,
    id: 'returnAllDraftTablesCmsVHubdbTablesDraft',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Specifies which fields to use for sorting results. Valid fields are `name`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy`. `createdAt` will be used by default.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is 1000.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created At',
        id: 'createdAt',
        help: 'Only return tables created at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created After',
        id: 'createdAfter',
        help: 'Only return tables created after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created Before',
        id: 'createdBefore',
        help: 'Only return tables created before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated At',
        id: 'updatedAt',
        help: 'Only return tables last updated at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated After',
        id: 'updatedAfter',
        help: 'Only return tables last updated after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated Before',
        id: 'updatedBefore',
        help: 'Only return tables last updated before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return archived tables. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/hubdb/tables/draft`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get details for a published table',
    subtitle: 'Returns the details for the `published` version of the specified table. This will include the definitions for the columns in the table and the number of rows in the table.\n\n**Note:** This endpoint can be accessed without any authentication if the table is set to be allowed for public access.',
    icon: hubspotLogo,
    id: 'getDetailsForAPublishedTableCmsVHubdbTablesTableidorname',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table to return.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Set this to `true` to return details for an archived table. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Foreign Ids',
        id: 'includeForeignIds',
        help: 'Set this to `true` to populate foreign ID values in the result.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get details for a draft table',
    subtitle: 'Get the details for the `draft` version of a specific HubDB table. This will include the definitions for the columns in the table and the number of rows in the table.',
    icon: hubspotLogo,
    id: 'getDetailsForADraftTableCmsVHubdbTablesTableidornameDraft',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table to return.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Set this to `true` to return an archived table. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Include Foreign Ids',
        id: 'includeForeignIds',
        help: 'Set this to `true` to populate foreign ID values in the result.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/draft`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Clone a table',
    subtitle: 'Clone an existing HubDB table. The `newName` and `newLabel` of the new table can be sent as JSON in the `body` parameter. This will create the cloned table as a `draft`.',
    icon: hubspotLogo,
    id: 'cloneATableCmsVHubdbTablesTableidornameDraftClone',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Hub Db Table Clone Request.Copy Rows',
        id: 'copyRows',
        help: 'Specifies whether to copy the rows during clone',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableCloneRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table Clone Request.New Name',
        id: 'newName',
        help: 'The new name for the cloned table',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableCloneRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table Clone Request.New Label',
        id: 'newLabel',
        help: 'The new label for the cloned table',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableCloneRequest'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/draft/clone`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Export a draft table',
    subtitle: 'Exports the `draft` version of a table to CSV / EXCEL format.',
    icon: hubspotLogo,
    id: 'exportADraftTableCmsVHubdbTablesTableidornameDraftExport',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table to export.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Format',
        id: 'format',
        help: 'The file format to export. Possible values include `CSV`, `XLSX`, and `XLS`.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/draft/export`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Import data into draft table',
    subtitle: 'Import the contents of a CSV file into an existing HubDB table. The data will always be imported into the `draft` version of the table. Use `/publish` endpoint to push these changes to `published` version.\nThis endpoint takes a multi-part POST request. The first part will be a set of JSON-formatted options for the import and you can specify this with the name as `config`.  The second part will be the CSV file you want to import and you can specify this with the name as `file`. Refer the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#importing-tables) to check the details and format of the JSON-formatted options for the import.',
    icon: hubspotLogo,
    id: 'importDataIntoDraftTableCmsVHubdbTablesTableidornameDraftImport',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/draft/import`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Publish a table from draft',
    subtitle: 'Publishes the table by copying the data and table schema changes from draft version to the published version, meaning any website pages using data from the table will be updated.',
    icon: hubspotLogo,
    id: 'publishATableFromDraftCmsVHubdbTablesTableidornameDraftPublish',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/draft/publish`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Reset a draft table',
    subtitle: 'Replaces the data in the `draft` version of the table with values from the `published` version. Any unpublished changes in the `draft` will be lost after this call is made.',
    icon: hubspotLogo,
    id: 'resetADraftTableCmsVHubdbTablesTableidornameDraftReset',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/draft/reset`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Export a published version of a table',
    subtitle: 'Exports the `published` version of a table to CSV / EXCEL format.',
    icon: hubspotLogo,
    id: 'exportAPublishedVersionOfATableCmsVHubdbTablesTableidornameExport',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table to export.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Format',
        id: 'format',
        help: 'The file format to export. Possible values include `CSV`, `XLSX`, and `XLS`.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/export`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get rows for a table',
    subtitle: 'Returns a set of rows in the `published` version of the specified table. Row results can be filtered and sorted. Filtering and sorting options will be sent as query parameters to the API request. For example, by adding the query parameters `column1__gt=5&sort=-column1`, API returns the rows with values for column `column1` greater than 5 and in the descending order of `column1` values. Refer to the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#filtering-and-sorting-table-rows) for detailed filtering and sorting options.\n**Note:** This endpoint can be accessed without any authentication, if the table is set to be allowed for public access.',
    icon: hubspotLogo,
    id: 'getRowsForATableCmsVHubdbTablesTableidornameRows',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table to query.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Specifies the column names to sort the results by. See the above description for more details.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is `1000`.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'Specify the column names to get results containing only the required columns instead of all column details.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Add a new row to a table',
    subtitle: 'Add a new row to a HubDB table. New rows will be added to the `draft` version of the table. Use `publish` endpoint to push these changes to published version.',
    icon: hubspotLogo,
    id: 'addANewRowToATableCmsVHubdbTablesTableidornameRows',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table Row V3 Request.Path',
        id: 'path',
        help: 'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableRowV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table Row V3 Request.Name',
        id: 'name',
        help: 'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableRowV3Request'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hub Db Table Row V3 Request.Child Table Id',
        id: 'childTableId',
        help: 'Specifies the value for the column child table id',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'HubDbTableRowV3Request'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a set of rows',
    subtitle: 'Returns rows in the `published` version of the specified table, given a set of row ids.\n**Note:** This endpoint can be accessed without any authentication if the table is set to be allowed for public access.',
    icon: hubspotLogo,
    id: 'getASetOfRowsCmsVHubdbTablesTableidornameRowsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get rows from draft table',
    subtitle: 'Returns rows in the `draft` version of the specified table. Row results can be filtered and sorted. Filtering and sorting options will be sent as query parameters to the API request. For example, by adding the query parameters `column1__gt=5&sort=-column1`, API returns the rows with values for column `column1` greater than 5 and in the descending order of `column1` values. Refer to the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#filtering-and-sorting-table-rows) for detailed filtering and sorting options.',
    icon: hubspotLogo,
    id: 'getRowsFromDraftTableCmsVHubdbTablesTableidornameRowsDraft',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table to query.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Specifies the column names to sort the results by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is `1000`.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'Specify the column names to get results containing only the required columns instead of all column details. If you want to include multiple columns in the result, use this query param as many times. ',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/draft`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Clone rows in batch',
    subtitle: 'Clones rows in the `draft` version of the specified table, given a set of row ids.',
    icon: hubspotLogo,
    id: 'cloneRowsInBatchCmsVHubdbTablesTableidornameRowsDraftBatchClone',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/draft/batch/clone`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create rows in batch',
    subtitle: 'Creates rows in the `draft` version of the specified table, given an array of row objects. See the overview section for more details with an example.',
    icon: hubspotLogo,
    id: 'createRowsInBatchCmsVHubdbTablesTableidornameRowsDraftBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Hub Db Table Row V3 Request.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputHubDbTableRowV3Request'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/draft/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Permanently deletes rows',
    subtitle: 'Permanently deletes rows from the `draft` version of the table, given a set of row ids.',
    icon: hubspotLogo,
    id: 'permanentlyDeletesRowsCmsVHubdbTablesTableidornameRowsDraftBatchPurge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/draft/batch/purge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a set of rows from draft table',
    subtitle: 'Returns rows in the `draft` version of the specified table, given a set of row ids.',
    icon: hubspotLogo,
    id: 'getASetOfRowsFromDraftTableCmsVHubdbTablesTableidornameRowsDraftBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/draft/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Replace rows in batch in draft table',
    subtitle: 'Replaces multiple rows as a batch in the `draft` version of the table. See the endpoint `PUT /tables/{tableIdOrName}/rows/{rowId}/draft` for details on updating a single row.',
    icon: hubspotLogo,
    id: 'replaceRowsInBatchInDraftTableCmsVHubdbTablesTableidornameRowsDraftBatchReplace',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Hub Db Table Row V3 Request.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputHubDbTableRowV3Request'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/draft/batch/replace`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update rows in batch in draft table',
    subtitle: 'Updates multiple rows as a batch in the `draft` version of the table. See the endpoint `PATCH /tables/{tableIdOrName}/rows/{rowId}/draft` for details on updating a single row.',
    icon: hubspotLogo,
    id: 'updateRowsInBatchInDraftTableCmsVHubdbTablesTableidornameRowsDraftBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Json Node.Inputs',
        id: 'inputs',
        help: 'JSON nodes to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputJsonNode'
        ]
      }
    ],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/draft/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a table row',
    subtitle: 'Get a single row by ID from a table\'s `published` version.\n**Note:** This endpoint can be accessed without any authentication, if the table is set to be allowed for public access.',
    icon: hubspotLogo,
    id: 'getATableRowCmsVHubdbTablesTableidornameRowsRowid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Row Id',
        id: 'rowId',
        help: 'The ID of the row',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (tableIdOrName,rowId) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/${rowId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a row from the draft table',
    subtitle: 'Get a single row by ID from a table\'s `draft` version.',
    icon: hubspotLogo,
    id: 'getARowFromTheDraftTableCmsVHubdbTablesTableidornameRowsRowidDraft',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Table Id Or Name',
        id: 'tableIdOrName',
        help: 'The ID or name of the table',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Row Id',
        id: 'rowId',
        help: 'The ID of the row',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (tableIdOrName,rowId) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/${rowId}/draft`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Clone a row',
    subtitle: 'Clones a single row in the `draft` version of the table.',
    icon: hubspotLogo,
    id: 'cloneARowCmsVHubdbTablesTableidornameRowsRowidDraftClone',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (tableIdOrName,rowId) => `/cms/v3/hubdb/tables/${tableIdOrName}/rows/${rowId}/draft/clone`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Unpublish a table',
    subtitle: 'Unpublishes the table, meaning any website pages using data from the table will not render any data.',
    icon: hubspotLogo,
    id: 'unpublishATableCmsVHubdbTablesTableidornameUnpublish',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (tableIdOrName) => `/cms/v3/hubdb/tables/${tableIdOrName}/unpublish`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get all Blog Tags',
    subtitle: 'Get the list of blog tags. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
    icon: hubspotLogo,
    id: 'getAllBlogTagsCmsVBlogsTags',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Created At',
        id: 'createdAt',
        help: 'Only return Blog Tags created at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created After',
        id: 'createdAfter',
        help: 'Only return Blog Tags created after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Created Before',
        id: 'createdBefore',
        help: 'Only return Blog Tags created before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated At',
        id: 'updatedAt',
        help: 'Only return Blog Tags last updated at exactly the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated After',
        id: 'updatedAfter',
        help: 'Only return Blog Tags last updated after the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updated Before',
        id: 'updatedBefore',
        help: 'Only return Blog Tags last updated before the specified time.',
        type: 'date',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Specifies which fields to use for sorting results. Valid fields are `name`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy`. `createdAt` will be used by default.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The cursor token value to get the next set of results. You can get this from the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return. Default is 100.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return deleted Blog Tags. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a new Blog Tag',
    subtitle: 'Create a new Blog Tag.',
    icon: hubspotLogo,
    id: 'createANewBlogTagCmsVBlogsTags',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Tag.Id',
        id: 'id',
        help: 'The unique ID of the Blog Tag.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag.Name',
        id: 'name',
        help: 'The name of the tag.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag.Language',
        id: 'language',
        help: 'The explicitly defined ISO 639 language code of the tag.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag.Translated From Id',
        id: 'translatedFromId',
        help: 'ID of the primary tag this object was translated from.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag.Created',
        id: 'created',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag.Updated',
        id: 'updated',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'Tag'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag.Deleted At',
        id: 'deletedAt',
        help: 'The timestamp (ISO8601 format) when this Blog Tag was deleted.',
        type: 'date',
        value: null,
        in: 'requestBody',
        keyPath: [
          'Tag'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Delete a batch of Blog Tags',
    subtitle: 'Delete the Blog Tag objects identified in the request body.',
    icon: hubspotLogo,
    id: 'deleteABatchOfBlogTagsCmsVBlogsTagsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of Blog Tags',
    subtitle: 'Create the Blog Tag objects detailed in the request body.',
    icon: hubspotLogo,
    id: 'createABatchOfBlogTagsCmsVBlogsTagsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Tag.Inputs',
        id: 'inputs',
        help: 'Blog tags to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputTag'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve a batch of Blog Tags',
    subtitle: 'Retrieve the Blog Tag objects identified in the request body.',
    icon: hubspotLogo,
    id: 'retrieveABatchOfBlogTagsCmsVBlogsTagsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input String.Inputs',
        id: 'inputs',
        help: 'Strings to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputString'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of Blog Tags',
    subtitle: 'Update the Blog Tag objects identified in the request body.',
    icon: hubspotLogo,
    id: 'updateABatchOfBlogTagsCmsVBlogsTagsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Json Node.Inputs',
        id: 'inputs',
        help: 'JSON nodes to input.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputJsonNode'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Attach a Blog Tag to a multi-language group',
    subtitle: 'Attach a Blog Tag to a multi-language group.',
    icon: hubspotLogo,
    id: 'attachABlogTagToAMultiLanguageGroupCmsVBlogsTagsMultiLanguageAttachToLangGroup',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Id',
        id: 'id',
        help: 'ID of the object to add to a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Language',
        id: 'language',
        help: 'Designated language of the object to add to a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Attach To Lang Primary Request V Next.Primary Id',
        id: 'primaryId',
        help: 'ID of primary language object in multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Attach To Lang Primary Request V Next.Primary Language',
        id: 'primaryLanguage',
        help: 'Primary language of the multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachToLangPrimaryRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/multi-language/attach-to-lang-group`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a new language variation',
    subtitle: 'Create a new language variation from an existing Blog Tag',
    icon: hubspotLogo,
    id: 'createANewLanguageVariationCmsVBlogsTagsMultiLanguageCreateLanguageVariation',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Tag Clone Request V Next.Id',
        id: 'id',
        help: 'ID of the object to be cloned.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TagCloneRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Tag Clone Request V Next.Name',
        id: 'name',
        help: 'Name of newly cloned blog tag.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TagCloneRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag Clone Request V Next.Language',
        id: 'language',
        help: 'Target language of new variant.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TagCloneRequestVNext'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tag Clone Request V Next.Primary Language',
        id: 'primaryLanguage',
        help: 'Language of primary blog tag to clone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TagCloneRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/multi-language/create-language-variation`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Detach a Blog Tag from a multi-language group',
    subtitle: 'Detach a Blog Tag from a multi-language group.',
    icon: hubspotLogo,
    id: 'detachABlogTagFromAMultiLanguageGroupCmsVBlogsTagsMultiLanguageDetachFromLangGroup',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Detach From Lang Group Request V Next.Id',
        id: 'id',
        help: 'ID of the object to remove from a multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'DetachFromLangGroupRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/multi-language/detach-from-lang-group`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update languages of multi-language group',
    subtitle: 'Explicitly set new languages for each Blog Tag in a multi-language group.',
    icon: hubspotLogo,
    id: 'updateLanguagesOfMultiLanguageGroupCmsVBlogsTagsMultiLanguageUpdateLanguages',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Update Languages Request V Next.Primary Id',
        id: 'primaryId',
        help: 'ID of the primary object in the multi-language group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateLanguagesRequestVNext'
        ]
      }
    ],
    queryFunction: () => `/cms/v3/blogs/tags/multi-language/update-languages`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve a Blog Tag',
    subtitle: 'Retrieve the Blog Tag object identified by the id in the path.',
    icon: hubspotLogo,
    id: 'retrieveABlogTagCmsVBlogsTagsObjectid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        help: 'The Blog Tag id.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Specifies whether to return deleted Blog Tags. Defaults to `false`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (objectId) => `/cms/v3/blogs/tags/${objectId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Query audit logs',
    subtitle: 'Returns audit logs based on filters.',
    icon: hubspotLogo,
    id: 'queryAuditLogsCmsVAuditLogs',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Object Id',
        id: 'objectId',
        help: 'Comma separated list of object ids to filter by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User Id',
        id: 'userId',
        help: 'Comma separated list of user ids to filter by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'Timestamp after which audit logs will be returned',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Before',
        id: 'before',
        help: 'Timestamp before which audit logs will be returned',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'The sort direction for the audit logs. (Can only sort by timestamp).',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Event Type',
        id: 'eventType',
        help: 'Comma separated list of event types to filter by (CREATED, UPDATED, PUBLISHED, DELETED, UNPUBLISHED).',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The number of logs to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Object Type',
        id: 'objectType',
        help: 'Comma separated list of object types to filter by (BLOG, LANDING_PAGE, DOMAIN, HUBDB_TABLE etc.)',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/audit-logs/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get indexed properties.',
    subtitle: 'For a given account and document ID (page ID, blog post ID, HubDB row ID, etc.), return all indexed data for that document. This is useful when debugging why a particular document is not returned from a custom search.',
    icon: hubspotLogo,
    id: 'getIndexedPropertiesCmsVSiteSearchIndexedDataContentid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Content Id',
        id: 'contentId',
        help: 'ID of the target document when searching for indexed properties.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'The type of document. Can be one of `SITE_PAGE`, `BLOG_POST`, or `KNOWLEDGE_ARTICLE`.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'landingPage',
            text: 'Landing Page',
            value: 'LANDING_PAGE'
          },
          {
            id: 'blogPost',
            text: 'Blog Post',
            value: 'BLOG_POST'
          },
          {
            id: 'sitePage',
            text: 'Site Page',
            value: 'SITE_PAGE'
          },
          {
            id: 'knowledgeArticle',
            text: 'Knowledge Article',
            value: 'KNOWLEDGE_ARTICLE'
          },
          {
            id: 'listingPage',
            text: 'Listing Page',
            value: 'LISTING_PAGE'
          }
        ]
      }
    ],
    queryFunction: (contentId) => `/cms/v3/site-search/indexed-data/${contentId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search your site.',
    subtitle: 'Returns any website content matching the given search criteria for a given HubSpot account. Searches can be filtered by content type, domain, or URL path.',
    icon: hubspotLogo,
    id: 'searchYourSiteCmsVSiteSearchSearch',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'The term to search for.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Specifies the number of results to be returned in a single response. Defaults to `10`. Maximum value is `100`.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Offset',
        id: 'offset',
        help: 'Used to page through the results. If there are more results than specified by the `limit` parameter, you will need to use the value of offset returned in the previous request to get the next set of results.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Language',
        id: 'language',
        help: 'Specifies the language of content to be searched. This value must be a valid [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) (e.g. `es` for Spanish)',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'af',
            text: 'Af',
            value: 'af'
          },
          {
            id: 'afNa',
            text: 'Af-Na',
            value: 'af-na'
          },
          {
            id: 'afZa',
            text: 'Af-Za',
            value: 'af-za'
          },
          {
            id: 'agq',
            text: 'Agq',
            value: 'agq'
          },
          {
            id: 'agqCm',
            text: 'Agq-Cm',
            value: 'agq-cm'
          },
          {
            id: 'ak',
            text: 'Ak',
            value: 'ak'
          },
          {
            id: 'akGh',
            text: 'Ak-Gh',
            value: 'ak-gh'
          },
          {
            id: 'am',
            text: 'Am',
            value: 'am'
          },
          {
            id: 'amEt',
            text: 'Am-Et',
            value: 'am-et'
          },
          {
            id: 'ar',
            text: 'Ar',
            value: 'ar'
          },
          {
            id: 'ar',
            text: 'Ar-001',
            value: 'ar-001'
          },
          {
            id: 'arAe',
            text: 'Ar-Ae',
            value: 'ar-ae'
          },
          {
            id: 'arBh',
            text: 'Ar-Bh',
            value: 'ar-bh'
          },
          {
            id: 'arDj',
            text: 'Ar-Dj',
            value: 'ar-dj'
          },
          {
            id: 'arDz',
            text: 'Ar-Dz',
            value: 'ar-dz'
          },
          {
            id: 'arEg',
            text: 'Ar-Eg',
            value: 'ar-eg'
          },
          {
            id: 'arEh',
            text: 'Ar-Eh',
            value: 'ar-eh'
          },
          {
            id: 'arEr',
            text: 'Ar-Er',
            value: 'ar-er'
          },
          {
            id: 'arIl',
            text: 'Ar-Il',
            value: 'ar-il'
          },
          {
            id: 'arIq',
            text: 'Ar-Iq',
            value: 'ar-iq'
          },
          {
            id: 'arJo',
            text: 'Ar-Jo',
            value: 'ar-jo'
          },
          {
            id: 'arKm',
            text: 'Ar-Km',
            value: 'ar-km'
          },
          {
            id: 'arKw',
            text: 'Ar-Kw',
            value: 'ar-kw'
          },
          {
            id: 'arLb',
            text: 'Ar-Lb',
            value: 'ar-lb'
          },
          {
            id: 'arLy',
            text: 'Ar-Ly',
            value: 'ar-ly'
          },
          {
            id: 'arMa',
            text: 'Ar-Ma',
            value: 'ar-ma'
          },
          {
            id: 'arMr',
            text: 'Ar-Mr',
            value: 'ar-mr'
          },
          {
            id: 'arOm',
            text: 'Ar-Om',
            value: 'ar-om'
          },
          {
            id: 'arPs',
            text: 'Ar-Ps',
            value: 'ar-ps'
          },
          {
            id: 'arQa',
            text: 'Ar-Qa',
            value: 'ar-qa'
          },
          {
            id: 'arSa',
            text: 'Ar-Sa',
            value: 'ar-sa'
          },
          {
            id: 'arSd',
            text: 'Ar-Sd',
            value: 'ar-sd'
          },
          {
            id: 'arSo',
            text: 'Ar-So',
            value: 'ar-so'
          },
          {
            id: 'arSs',
            text: 'Ar-Ss',
            value: 'ar-ss'
          },
          {
            id: 'arSy',
            text: 'Ar-Sy',
            value: 'ar-sy'
          },
          {
            id: 'arTd',
            text: 'Ar-Td',
            value: 'ar-td'
          },
          {
            id: 'arTn',
            text: 'Ar-Tn',
            value: 'ar-tn'
          },
          {
            id: 'arYe',
            text: 'Ar-Ye',
            value: 'ar-ye'
          },
          {
            id: 'as',
            text: 'As',
            value: 'as'
          },
          {
            id: 'asIn',
            text: 'As-In',
            value: 'as-in'
          },
          {
            id: 'asa',
            text: 'Asa',
            value: 'asa'
          },
          {
            id: 'asaTz',
            text: 'Asa-Tz',
            value: 'asa-tz'
          },
          {
            id: 'ast',
            text: 'Ast',
            value: 'ast'
          },
          {
            id: 'astEs',
            text: 'Ast-Es',
            value: 'ast-es'
          },
          {
            id: 'az',
            text: 'Az',
            value: 'az'
          },
          {
            id: 'azAz',
            text: 'Az-Az',
            value: 'az-az'
          },
          {
            id: 'bas',
            text: 'Bas',
            value: 'bas'
          },
          {
            id: 'basCm',
            text: 'Bas-Cm',
            value: 'bas-cm'
          },
          {
            id: 'be',
            text: 'Be',
            value: 'be'
          },
          {
            id: 'beBy',
            text: 'Be-By',
            value: 'be-by'
          },
          {
            id: 'bem',
            text: 'Bem',
            value: 'bem'
          },
          {
            id: 'bemZm',
            text: 'Bem-Zm',
            value: 'bem-zm'
          },
          {
            id: 'bez',
            text: 'Bez',
            value: 'bez'
          },
          {
            id: 'bezTz',
            text: 'Bez-Tz',
            value: 'bez-tz'
          },
          {
            id: 'bg',
            text: 'Bg',
            value: 'bg'
          },
          {
            id: 'bgBg',
            text: 'Bg-Bg',
            value: 'bg-bg'
          },
          {
            id: 'bm',
            text: 'Bm',
            value: 'bm'
          },
          {
            id: 'bmMl',
            text: 'Bm-Ml',
            value: 'bm-ml'
          },
          {
            id: 'bn',
            text: 'Bn',
            value: 'bn'
          },
          {
            id: 'bnBd',
            text: 'Bn-Bd',
            value: 'bn-bd'
          },
          {
            id: 'bnIn',
            text: 'Bn-In',
            value: 'bn-in'
          },
          {
            id: 'bo',
            text: 'Bo',
            value: 'bo'
          },
          {
            id: 'boCn',
            text: 'Bo-Cn',
            value: 'bo-cn'
          },
          {
            id: 'boIn',
            text: 'Bo-In',
            value: 'bo-in'
          },
          {
            id: 'br',
            text: 'Br',
            value: 'br'
          },
          {
            id: 'brFr',
            text: 'Br-Fr',
            value: 'br-fr'
          },
          {
            id: 'brx',
            text: 'Brx',
            value: 'brx'
          },
          {
            id: 'brxIn',
            text: 'Brx-In',
            value: 'brx-in'
          },
          {
            id: 'bs',
            text: 'Bs',
            value: 'bs'
          },
          {
            id: 'bsBa',
            text: 'Bs-Ba',
            value: 'bs-ba'
          },
          {
            id: 'ca',
            text: 'Ca',
            value: 'ca'
          },
          {
            id: 'caAd',
            text: 'Ca-Ad',
            value: 'ca-ad'
          },
          {
            id: 'caEs',
            text: 'Ca-Es',
            value: 'ca-es'
          },
          {
            id: 'caFr',
            text: 'Ca-Fr',
            value: 'ca-fr'
          },
          {
            id: 'caIt',
            text: 'Ca-It',
            value: 'ca-it'
          },
          {
            id: 'ccp',
            text: 'Ccp',
            value: 'ccp'
          },
          {
            id: 'ccpBd',
            text: 'Ccp-Bd',
            value: 'ccp-bd'
          },
          {
            id: 'ccpIn',
            text: 'Ccp-In',
            value: 'ccp-in'
          },
          {
            id: 'ce',
            text: 'Ce',
            value: 'ce'
          },
          {
            id: 'ceRu',
            text: 'Ce-Ru',
            value: 'ce-ru'
          },
          {
            id: 'ceb',
            text: 'Ceb',
            value: 'ceb'
          },
          {
            id: 'cebPh',
            text: 'Ceb-Ph',
            value: 'ceb-ph'
          },
          {
            id: 'cgg',
            text: 'Cgg',
            value: 'cgg'
          },
          {
            id: 'cggUg',
            text: 'Cgg-Ug',
            value: 'cgg-ug'
          },
          {
            id: 'chr',
            text: 'Chr',
            value: 'chr'
          },
          {
            id: 'chrUs',
            text: 'Chr-Us',
            value: 'chr-us'
          },
          {
            id: 'ckb',
            text: 'Ckb',
            value: 'ckb'
          },
          {
            id: 'ckbIq',
            text: 'Ckb-Iq',
            value: 'ckb-iq'
          },
          {
            id: 'ckbIr',
            text: 'Ckb-Ir',
            value: 'ckb-ir'
          },
          {
            id: 'cs',
            text: 'Cs',
            value: 'cs'
          },
          {
            id: 'csCz',
            text: 'Cs-Cz',
            value: 'cs-cz'
          },
          {
            id: 'cu',
            text: 'Cu',
            value: 'cu'
          },
          {
            id: 'cuRu',
            text: 'Cu-Ru',
            value: 'cu-ru'
          },
          {
            id: 'cy',
            text: 'Cy',
            value: 'cy'
          },
          {
            id: 'cyGb',
            text: 'Cy-Gb',
            value: 'cy-gb'
          },
          {
            id: 'da',
            text: 'Da',
            value: 'da'
          },
          {
            id: 'daDk',
            text: 'Da-Dk',
            value: 'da-dk'
          },
          {
            id: 'daGl',
            text: 'Da-Gl',
            value: 'da-gl'
          },
          {
            id: 'dav',
            text: 'Dav',
            value: 'dav'
          },
          {
            id: 'davKe',
            text: 'Dav-Ke',
            value: 'dav-ke'
          },
          {
            id: 'de',
            text: 'De',
            value: 'de'
          },
          {
            id: 'deAt',
            text: 'De-At',
            value: 'de-at'
          },
          {
            id: 'deBe',
            text: 'De-Be',
            value: 'de-be'
          },
          {
            id: 'deCh',
            text: 'De-Ch',
            value: 'de-ch'
          },
          {
            id: 'deDe',
            text: 'De-De',
            value: 'de-de'
          },
          {
            id: 'deGr',
            text: 'De-Gr',
            value: 'de-gr'
          },
          {
            id: 'deIt',
            text: 'De-It',
            value: 'de-it'
          },
          {
            id: 'deLi',
            text: 'De-Li',
            value: 'de-li'
          },
          {
            id: 'deLu',
            text: 'De-Lu',
            value: 'de-lu'
          },
          {
            id: 'dje',
            text: 'Dje',
            value: 'dje'
          },
          {
            id: 'djeNe',
            text: 'Dje-Ne',
            value: 'dje-ne'
          },
          {
            id: 'doi',
            text: 'Doi',
            value: 'doi'
          },
          {
            id: 'doiIn',
            text: 'Doi-In',
            value: 'doi-in'
          },
          {
            id: 'dsb',
            text: 'Dsb',
            value: 'dsb'
          },
          {
            id: 'dsbDe',
            text: 'Dsb-De',
            value: 'dsb-de'
          },
          {
            id: 'dua',
            text: 'Dua',
            value: 'dua'
          },
          {
            id: 'duaCm',
            text: 'Dua-Cm',
            value: 'dua-cm'
          },
          {
            id: 'dyo',
            text: 'Dyo',
            value: 'dyo'
          },
          {
            id: 'dyoSn',
            text: 'Dyo-Sn',
            value: 'dyo-sn'
          },
          {
            id: 'dz',
            text: 'Dz',
            value: 'dz'
          },
          {
            id: 'dzBt',
            text: 'Dz-Bt',
            value: 'dz-bt'
          },
          {
            id: 'ebu',
            text: 'Ebu',
            value: 'ebu'
          },
          {
            id: 'ebuKe',
            text: 'Ebu-Ke',
            value: 'ebu-ke'
          },
          {
            id: 'ee',
            text: 'Ee',
            value: 'ee'
          },
          {
            id: 'eeGh',
            text: 'Ee-Gh',
            value: 'ee-gh'
          },
          {
            id: 'eeTg',
            text: 'Ee-Tg',
            value: 'ee-tg'
          },
          {
            id: 'el',
            text: 'El',
            value: 'el'
          },
          {
            id: 'elCy',
            text: 'El-Cy',
            value: 'el-cy'
          },
          {
            id: 'elGr',
            text: 'El-Gr',
            value: 'el-gr'
          },
          {
            id: 'en',
            text: 'En',
            value: 'en'
          },
          {
            id: 'en',
            text: 'En-001',
            value: 'en-001'
          },
          {
            id: 'en',
            text: 'En-150',
            value: 'en-150'
          },
          {
            id: 'enAe',
            text: 'En-Ae',
            value: 'en-ae'
          },
          {
            id: 'enAg',
            text: 'En-Ag',
            value: 'en-ag'
          },
          {
            id: 'enAi',
            text: 'En-Ai',
            value: 'en-ai'
          },
          {
            id: 'enAs',
            text: 'En-As',
            value: 'en-as'
          },
          {
            id: 'enAt',
            text: 'En-At',
            value: 'en-at'
          },
          {
            id: 'enAu',
            text: 'En-Au',
            value: 'en-au'
          },
          {
            id: 'enBb',
            text: 'En-Bb',
            value: 'en-bb'
          },
          {
            id: 'enBe',
            text: 'En-Be',
            value: 'en-be'
          },
          {
            id: 'enBi',
            text: 'En-Bi',
            value: 'en-bi'
          },
          {
            id: 'enBm',
            text: 'En-Bm',
            value: 'en-bm'
          },
          {
            id: 'enBs',
            text: 'En-Bs',
            value: 'en-bs'
          },
          {
            id: 'enBw',
            text: 'En-Bw',
            value: 'en-bw'
          },
          {
            id: 'enBz',
            text: 'En-Bz',
            value: 'en-bz'
          },
          {
            id: 'enCa',
            text: 'En-Ca',
            value: 'en-ca'
          },
          {
            id: 'enCc',
            text: 'En-Cc',
            value: 'en-cc'
          },
          {
            id: 'enCh',
            text: 'En-Ch',
            value: 'en-ch'
          },
          {
            id: 'enCk',
            text: 'En-Ck',
            value: 'en-ck'
          },
          {
            id: 'enCm',
            text: 'En-Cm',
            value: 'en-cm'
          },
          {
            id: 'enCx',
            text: 'En-Cx',
            value: 'en-cx'
          },
          {
            id: 'enCy',
            text: 'En-Cy',
            value: 'en-cy'
          },
          {
            id: 'enDe',
            text: 'En-De',
            value: 'en-de'
          },
          {
            id: 'enDg',
            text: 'En-Dg',
            value: 'en-dg'
          },
          {
            id: 'enDk',
            text: 'En-Dk',
            value: 'en-dk'
          },
          {
            id: 'enDm',
            text: 'En-Dm',
            value: 'en-dm'
          },
          {
            id: 'enEr',
            text: 'En-Er',
            value: 'en-er'
          },
          {
            id: 'enFi',
            text: 'En-Fi',
            value: 'en-fi'
          },
          {
            id: 'enFj',
            text: 'En-Fj',
            value: 'en-fj'
          },
          {
            id: 'enFk',
            text: 'En-Fk',
            value: 'en-fk'
          },
          {
            id: 'enFm',
            text: 'En-Fm',
            value: 'en-fm'
          },
          {
            id: 'enGb',
            text: 'En-Gb',
            value: 'en-gb'
          },
          {
            id: 'enGd',
            text: 'En-Gd',
            value: 'en-gd'
          },
          {
            id: 'enGg',
            text: 'En-Gg',
            value: 'en-gg'
          },
          {
            id: 'enGh',
            text: 'En-Gh',
            value: 'en-gh'
          },
          {
            id: 'enGi',
            text: 'En-Gi',
            value: 'en-gi'
          },
          {
            id: 'enGm',
            text: 'En-Gm',
            value: 'en-gm'
          },
          {
            id: 'enGu',
            text: 'En-Gu',
            value: 'en-gu'
          },
          {
            id: 'enGy',
            text: 'En-Gy',
            value: 'en-gy'
          },
          {
            id: 'enHk',
            text: 'En-Hk',
            value: 'en-hk'
          },
          {
            id: 'enIe',
            text: 'En-Ie',
            value: 'en-ie'
          },
          {
            id: 'enIl',
            text: 'En-Il',
            value: 'en-il'
          },
          {
            id: 'enIm',
            text: 'En-Im',
            value: 'en-im'
          },
          {
            id: 'enIn',
            text: 'En-In',
            value: 'en-in'
          },
          {
            id: 'enIo',
            text: 'En-Io',
            value: 'en-io'
          },
          {
            id: 'enJe',
            text: 'En-Je',
            value: 'en-je'
          },
          {
            id: 'enJm',
            text: 'En-Jm',
            value: 'en-jm'
          },
          {
            id: 'enKe',
            text: 'En-Ke',
            value: 'en-ke'
          },
          {
            id: 'enKi',
            text: 'En-Ki',
            value: 'en-ki'
          },
          {
            id: 'enKn',
            text: 'En-Kn',
            value: 'en-kn'
          },
          {
            id: 'enKy',
            text: 'En-Ky',
            value: 'en-ky'
          },
          {
            id: 'enLc',
            text: 'En-Lc',
            value: 'en-lc'
          },
          {
            id: 'enLr',
            text: 'En-Lr',
            value: 'en-lr'
          },
          {
            id: 'enLs',
            text: 'En-Ls',
            value: 'en-ls'
          },
          {
            id: 'enLu',
            text: 'En-Lu',
            value: 'en-lu'
          },
          {
            id: 'enMg',
            text: 'En-Mg',
            value: 'en-mg'
          },
          {
            id: 'enMh',
            text: 'En-Mh',
            value: 'en-mh'
          },
          {
            id: 'enMo',
            text: 'En-Mo',
            value: 'en-mo'
          },
          {
            id: 'enMp',
            text: 'En-Mp',
            value: 'en-mp'
          },
          {
            id: 'enMs',
            text: 'En-Ms',
            value: 'en-ms'
          },
          {
            id: 'enMt',
            text: 'En-Mt',
            value: 'en-mt'
          },
          {
            id: 'enMu',
            text: 'En-Mu',
            value: 'en-mu'
          },
          {
            id: 'enMw',
            text: 'En-Mw',
            value: 'en-mw'
          },
          {
            id: 'enMy',
            text: 'En-My',
            value: 'en-my'
          },
          {
            id: 'enNa',
            text: 'En-Na',
            value: 'en-na'
          },
          {
            id: 'enNf',
            text: 'En-Nf',
            value: 'en-nf'
          },
          {
            id: 'enNg',
            text: 'En-Ng',
            value: 'en-ng'
          },
          {
            id: 'enNl',
            text: 'En-Nl',
            value: 'en-nl'
          },
          {
            id: 'enNr',
            text: 'En-Nr',
            value: 'en-nr'
          },
          {
            id: 'enNu',
            text: 'En-Nu',
            value: 'en-nu'
          },
          {
            id: 'enNz',
            text: 'En-Nz',
            value: 'en-nz'
          },
          {
            id: 'enPg',
            text: 'En-Pg',
            value: 'en-pg'
          },
          {
            id: 'enPh',
            text: 'En-Ph',
            value: 'en-ph'
          },
          {
            id: 'enPk',
            text: 'En-Pk',
            value: 'en-pk'
          },
          {
            id: 'enPn',
            text: 'En-Pn',
            value: 'en-pn'
          },
          {
            id: 'enPr',
            text: 'En-Pr',
            value: 'en-pr'
          },
          {
            id: 'enPw',
            text: 'En-Pw',
            value: 'en-pw'
          },
          {
            id: 'enRw',
            text: 'En-Rw',
            value: 'en-rw'
          },
          {
            id: 'enSb',
            text: 'En-Sb',
            value: 'en-sb'
          },
          {
            id: 'enSc',
            text: 'En-Sc',
            value: 'en-sc'
          },
          {
            id: 'enSd',
            text: 'En-Sd',
            value: 'en-sd'
          },
          {
            id: 'enSe',
            text: 'En-Se',
            value: 'en-se'
          },
          {
            id: 'enSg',
            text: 'En-Sg',
            value: 'en-sg'
          },
          {
            id: 'enSh',
            text: 'En-Sh',
            value: 'en-sh'
          },
          {
            id: 'enSi',
            text: 'En-Si',
            value: 'en-si'
          },
          {
            id: 'enSl',
            text: 'En-Sl',
            value: 'en-sl'
          },
          {
            id: 'enSs',
            text: 'En-Ss',
            value: 'en-ss'
          },
          {
            id: 'enSx',
            text: 'En-Sx',
            value: 'en-sx'
          },
          {
            id: 'enSz',
            text: 'En-Sz',
            value: 'en-sz'
          },
          {
            id: 'enTc',
            text: 'En-Tc',
            value: 'en-tc'
          },
          {
            id: 'enTk',
            text: 'En-Tk',
            value: 'en-tk'
          },
          {
            id: 'enTo',
            text: 'En-To',
            value: 'en-to'
          },
          {
            id: 'enTt',
            text: 'En-Tt',
            value: 'en-tt'
          },
          {
            id: 'enTv',
            text: 'En-Tv',
            value: 'en-tv'
          },
          {
            id: 'enTz',
            text: 'En-Tz',
            value: 'en-tz'
          },
          {
            id: 'enUg',
            text: 'En-Ug',
            value: 'en-ug'
          },
          {
            id: 'enUm',
            text: 'En-Um',
            value: 'en-um'
          },
          {
            id: 'enUs',
            text: 'En-Us',
            value: 'en-us'
          },
          {
            id: 'enVc',
            text: 'En-Vc',
            value: 'en-vc'
          },
          {
            id: 'enVg',
            text: 'En-Vg',
            value: 'en-vg'
          },
          {
            id: 'enVi',
            text: 'En-Vi',
            value: 'en-vi'
          },
          {
            id: 'enVu',
            text: 'En-Vu',
            value: 'en-vu'
          },
          {
            id: 'enWs',
            text: 'En-Ws',
            value: 'en-ws'
          },
          {
            id: 'enZa',
            text: 'En-Za',
            value: 'en-za'
          },
          {
            id: 'enZm',
            text: 'En-Zm',
            value: 'en-zm'
          },
          {
            id: 'enZw',
            text: 'En-Zw',
            value: 'en-zw'
          },
          {
            id: 'eo',
            text: 'Eo',
            value: 'eo'
          },
          {
            id: 'eo',
            text: 'Eo-001',
            value: 'eo-001'
          },
          {
            id: 'es',
            text: 'Es',
            value: 'es'
          },
          {
            id: 'es',
            text: 'Es-419',
            value: 'es-419'
          },
          {
            id: 'esAr',
            text: 'Es-Ar',
            value: 'es-ar'
          },
          {
            id: 'esBo',
            text: 'Es-Bo',
            value: 'es-bo'
          },
          {
            id: 'esBr',
            text: 'Es-Br',
            value: 'es-br'
          },
          {
            id: 'esBz',
            text: 'Es-Bz',
            value: 'es-bz'
          },
          {
            id: 'esCl',
            text: 'Es-Cl',
            value: 'es-cl'
          },
          {
            id: 'esCo',
            text: 'Es-Co',
            value: 'es-co'
          },
          {
            id: 'esCr',
            text: 'Es-Cr',
            value: 'es-cr'
          },
          {
            id: 'esCu',
            text: 'Es-Cu',
            value: 'es-cu'
          },
          {
            id: 'esDo',
            text: 'Es-Do',
            value: 'es-do'
          },
          {
            id: 'esEa',
            text: 'Es-Ea',
            value: 'es-ea'
          },
          {
            id: 'esEc',
            text: 'Es-Ec',
            value: 'es-ec'
          },
          {
            id: 'esEs',
            text: 'Es-Es',
            value: 'es-es'
          },
          {
            id: 'esGq',
            text: 'Es-Gq',
            value: 'es-gq'
          },
          {
            id: 'esGt',
            text: 'Es-Gt',
            value: 'es-gt'
          },
          {
            id: 'esHn',
            text: 'Es-Hn',
            value: 'es-hn'
          },
          {
            id: 'esIc',
            text: 'Es-Ic',
            value: 'es-ic'
          },
          {
            id: 'esMx',
            text: 'Es-Mx',
            value: 'es-mx'
          },
          {
            id: 'esNi',
            text: 'Es-Ni',
            value: 'es-ni'
          },
          {
            id: 'esPa',
            text: 'Es-Pa',
            value: 'es-pa'
          },
          {
            id: 'esPe',
            text: 'Es-Pe',
            value: 'es-pe'
          },
          {
            id: 'esPh',
            text: 'Es-Ph',
            value: 'es-ph'
          },
          {
            id: 'esPr',
            text: 'Es-Pr',
            value: 'es-pr'
          },
          {
            id: 'esPy',
            text: 'Es-Py',
            value: 'es-py'
          },
          {
            id: 'esSv',
            text: 'Es-Sv',
            value: 'es-sv'
          },
          {
            id: 'esUs',
            text: 'Es-Us',
            value: 'es-us'
          },
          {
            id: 'esUy',
            text: 'Es-Uy',
            value: 'es-uy'
          },
          {
            id: 'esVe',
            text: 'Es-Ve',
            value: 'es-ve'
          },
          {
            id: 'et',
            text: 'Et',
            value: 'et'
          },
          {
            id: 'etEe',
            text: 'Et-Ee',
            value: 'et-ee'
          },
          {
            id: 'eu',
            text: 'Eu',
            value: 'eu'
          },
          {
            id: 'euEs',
            text: 'Eu-Es',
            value: 'eu-es'
          },
          {
            id: 'ewo',
            text: 'Ewo',
            value: 'ewo'
          },
          {
            id: 'ewoCm',
            text: 'Ewo-Cm',
            value: 'ewo-cm'
          },
          {
            id: 'fa',
            text: 'Fa',
            value: 'fa'
          },
          {
            id: 'faAf',
            text: 'Fa-Af',
            value: 'fa-af'
          },
          {
            id: 'faIr',
            text: 'Fa-Ir',
            value: 'fa-ir'
          },
          {
            id: 'ff',
            text: 'Ff',
            value: 'ff'
          },
          {
            id: 'ffBf',
            text: 'Ff-Bf',
            value: 'ff-bf'
          },
          {
            id: 'ffCm',
            text: 'Ff-Cm',
            value: 'ff-cm'
          },
          {
            id: 'ffGh',
            text: 'Ff-Gh',
            value: 'ff-gh'
          },
          {
            id: 'ffGm',
            text: 'Ff-Gm',
            value: 'ff-gm'
          },
          {
            id: 'ffGn',
            text: 'Ff-Gn',
            value: 'ff-gn'
          },
          {
            id: 'ffGw',
            text: 'Ff-Gw',
            value: 'ff-gw'
          },
          {
            id: 'ffLr',
            text: 'Ff-Lr',
            value: 'ff-lr'
          },
          {
            id: 'ffMr',
            text: 'Ff-Mr',
            value: 'ff-mr'
          },
          {
            id: 'ffNe',
            text: 'Ff-Ne',
            value: 'ff-ne'
          },
          {
            id: 'ffNg',
            text: 'Ff-Ng',
            value: 'ff-ng'
          },
          {
            id: 'ffSl',
            text: 'Ff-Sl',
            value: 'ff-sl'
          },
          {
            id: 'ffSn',
            text: 'Ff-Sn',
            value: 'ff-sn'
          },
          {
            id: 'fi',
            text: 'Fi',
            value: 'fi'
          },
          {
            id: 'fiFi',
            text: 'Fi-Fi',
            value: 'fi-fi'
          },
          {
            id: 'fil',
            text: 'Fil',
            value: 'fil'
          },
          {
            id: 'filPh',
            text: 'Fil-Ph',
            value: 'fil-ph'
          },
          {
            id: 'fo',
            text: 'Fo',
            value: 'fo'
          },
          {
            id: 'foDk',
            text: 'Fo-Dk',
            value: 'fo-dk'
          },
          {
            id: 'foFo',
            text: 'Fo-Fo',
            value: 'fo-fo'
          },
          {
            id: 'fr',
            text: 'Fr',
            value: 'fr'
          },
          {
            id: 'frBe',
            text: 'Fr-Be',
            value: 'fr-be'
          },
          {
            id: 'frBf',
            text: 'Fr-Bf',
            value: 'fr-bf'
          },
          {
            id: 'frBi',
            text: 'Fr-Bi',
            value: 'fr-bi'
          },
          {
            id: 'frBj',
            text: 'Fr-Bj',
            value: 'fr-bj'
          },
          {
            id: 'frBl',
            text: 'Fr-Bl',
            value: 'fr-bl'
          },
          {
            id: 'frCa',
            text: 'Fr-Ca',
            value: 'fr-ca'
          },
          {
            id: 'frCd',
            text: 'Fr-Cd',
            value: 'fr-cd'
          },
          {
            id: 'frCf',
            text: 'Fr-Cf',
            value: 'fr-cf'
          },
          {
            id: 'frCg',
            text: 'Fr-Cg',
            value: 'fr-cg'
          },
          {
            id: 'frCh',
            text: 'Fr-Ch',
            value: 'fr-ch'
          },
          {
            id: 'frCi',
            text: 'Fr-Ci',
            value: 'fr-ci'
          },
          {
            id: 'frCm',
            text: 'Fr-Cm',
            value: 'fr-cm'
          },
          {
            id: 'frDj',
            text: 'Fr-Dj',
            value: 'fr-dj'
          },
          {
            id: 'frDz',
            text: 'Fr-Dz',
            value: 'fr-dz'
          },
          {
            id: 'frFr',
            text: 'Fr-Fr',
            value: 'fr-fr'
          },
          {
            id: 'frGa',
            text: 'Fr-Ga',
            value: 'fr-ga'
          },
          {
            id: 'frGf',
            text: 'Fr-Gf',
            value: 'fr-gf'
          },
          {
            id: 'frGn',
            text: 'Fr-Gn',
            value: 'fr-gn'
          },
          {
            id: 'frGp',
            text: 'Fr-Gp',
            value: 'fr-gp'
          },
          {
            id: 'frGq',
            text: 'Fr-Gq',
            value: 'fr-gq'
          },
          {
            id: 'frHt',
            text: 'Fr-Ht',
            value: 'fr-ht'
          },
          {
            id: 'frKm',
            text: 'Fr-Km',
            value: 'fr-km'
          },
          {
            id: 'frLu',
            text: 'Fr-Lu',
            value: 'fr-lu'
          },
          {
            id: 'frMa',
            text: 'Fr-Ma',
            value: 'fr-ma'
          },
          {
            id: 'frMc',
            text: 'Fr-Mc',
            value: 'fr-mc'
          },
          {
            id: 'frMf',
            text: 'Fr-Mf',
            value: 'fr-mf'
          },
          {
            id: 'frMg',
            text: 'Fr-Mg',
            value: 'fr-mg'
          },
          {
            id: 'frMl',
            text: 'Fr-Ml',
            value: 'fr-ml'
          },
          {
            id: 'frMq',
            text: 'Fr-Mq',
            value: 'fr-mq'
          },
          {
            id: 'frMr',
            text: 'Fr-Mr',
            value: 'fr-mr'
          },
          {
            id: 'frMu',
            text: 'Fr-Mu',
            value: 'fr-mu'
          },
          {
            id: 'frNc',
            text: 'Fr-Nc',
            value: 'fr-nc'
          },
          {
            id: 'frNe',
            text: 'Fr-Ne',
            value: 'fr-ne'
          },
          {
            id: 'frPf',
            text: 'Fr-Pf',
            value: 'fr-pf'
          },
          {
            id: 'frPm',
            text: 'Fr-Pm',
            value: 'fr-pm'
          },
          {
            id: 'frRe',
            text: 'Fr-Re',
            value: 'fr-re'
          },
          {
            id: 'frRw',
            text: 'Fr-Rw',
            value: 'fr-rw'
          },
          {
            id: 'frSc',
            text: 'Fr-Sc',
            value: 'fr-sc'
          },
          {
            id: 'frSn',
            text: 'Fr-Sn',
            value: 'fr-sn'
          },
          {
            id: 'frSy',
            text: 'Fr-Sy',
            value: 'fr-sy'
          },
          {
            id: 'frTd',
            text: 'Fr-Td',
            value: 'fr-td'
          },
          {
            id: 'frTg',
            text: 'Fr-Tg',
            value: 'fr-tg'
          },
          {
            id: 'frTn',
            text: 'Fr-Tn',
            value: 'fr-tn'
          },
          {
            id: 'frVu',
            text: 'Fr-Vu',
            value: 'fr-vu'
          },
          {
            id: 'frWf',
            text: 'Fr-Wf',
            value: 'fr-wf'
          },
          {
            id: 'frYt',
            text: 'Fr-Yt',
            value: 'fr-yt'
          },
          {
            id: 'fur',
            text: 'Fur',
            value: 'fur'
          },
          {
            id: 'furIt',
            text: 'Fur-It',
            value: 'fur-it'
          },
          {
            id: 'fy',
            text: 'Fy',
            value: 'fy'
          },
          {
            id: 'fyNl',
            text: 'Fy-Nl',
            value: 'fy-nl'
          },
          {
            id: 'ga',
            text: 'Ga',
            value: 'ga'
          },
          {
            id: 'gaGb',
            text: 'Ga-Gb',
            value: 'ga-gb'
          },
          {
            id: 'gaIe',
            text: 'Ga-Ie',
            value: 'ga-ie'
          },
          {
            id: 'gd',
            text: 'Gd',
            value: 'gd'
          },
          {
            id: 'gdGb',
            text: 'Gd-Gb',
            value: 'gd-gb'
          },
          {
            id: 'gl',
            text: 'Gl',
            value: 'gl'
          },
          {
            id: 'glEs',
            text: 'Gl-Es',
            value: 'gl-es'
          },
          {
            id: 'gsw',
            text: 'Gsw',
            value: 'gsw'
          },
          {
            id: 'gswCh',
            text: 'Gsw-Ch',
            value: 'gsw-ch'
          },
          {
            id: 'gswFr',
            text: 'Gsw-Fr',
            value: 'gsw-fr'
          },
          {
            id: 'gswLi',
            text: 'Gsw-Li',
            value: 'gsw-li'
          },
          {
            id: 'gu',
            text: 'Gu',
            value: 'gu'
          },
          {
            id: 'guIn',
            text: 'Gu-In',
            value: 'gu-in'
          },
          {
            id: 'guz',
            text: 'Guz',
            value: 'guz'
          },
          {
            id: 'guzKe',
            text: 'Guz-Ke',
            value: 'guz-ke'
          },
          {
            id: 'gv',
            text: 'Gv',
            value: 'gv'
          },
          {
            id: 'gvIm',
            text: 'Gv-Im',
            value: 'gv-im'
          },
          {
            id: 'ha',
            text: 'Ha',
            value: 'ha'
          },
          {
            id: 'haGh',
            text: 'Ha-Gh',
            value: 'ha-gh'
          },
          {
            id: 'haNe',
            text: 'Ha-Ne',
            value: 'ha-ne'
          },
          {
            id: 'haNg',
            text: 'Ha-Ng',
            value: 'ha-ng'
          },
          {
            id: 'haw',
            text: 'Haw',
            value: 'haw'
          },
          {
            id: 'hawUs',
            text: 'Haw-Us',
            value: 'haw-us'
          },
          {
            id: 'he',
            text: 'He',
            value: 'he'
          },
          {
            id: 'hi',
            text: 'Hi',
            value: 'hi'
          },
          {
            id: 'hiIn',
            text: 'Hi-In',
            value: 'hi-in'
          },
          {
            id: 'hr',
            text: 'Hr',
            value: 'hr'
          },
          {
            id: 'hrBa',
            text: 'Hr-Ba',
            value: 'hr-ba'
          },
          {
            id: 'hrHr',
            text: 'Hr-Hr',
            value: 'hr-hr'
          },
          {
            id: 'hsb',
            text: 'Hsb',
            value: 'hsb'
          },
          {
            id: 'hsbDe',
            text: 'Hsb-De',
            value: 'hsb-de'
          },
          {
            id: 'hu',
            text: 'Hu',
            value: 'hu'
          },
          {
            id: 'huHu',
            text: 'Hu-Hu',
            value: 'hu-hu'
          },
          {
            id: 'hy',
            text: 'Hy',
            value: 'hy'
          },
          {
            id: 'hyAm',
            text: 'Hy-Am',
            value: 'hy-am'
          },
          {
            id: 'ia',
            text: 'Ia',
            value: 'ia'
          },
          {
            id: 'ia',
            text: 'Ia-001',
            value: 'ia-001'
          },
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'ig',
            text: 'Ig',
            value: 'ig'
          },
          {
            id: 'igNg',
            text: 'Ig-Ng',
            value: 'ig-ng'
          },
          {
            id: 'ii',
            text: 'Ii',
            value: 'ii'
          },
          {
            id: 'iiCn',
            text: 'Ii-Cn',
            value: 'ii-cn'
          },
          {
            id: 'idId',
            text: 'Id-Id',
            value: 'id-id'
          },
          {
            id: 'is',
            text: 'Is',
            value: 'is'
          },
          {
            id: 'isIs',
            text: 'Is-Is',
            value: 'is-is'
          },
          {
            id: 'it',
            text: 'It',
            value: 'it'
          },
          {
            id: 'itCh',
            text: 'It-Ch',
            value: 'it-ch'
          },
          {
            id: 'itIt',
            text: 'It-It',
            value: 'it-it'
          },
          {
            id: 'itSm',
            text: 'It-Sm',
            value: 'it-sm'
          },
          {
            id: 'itVa',
            text: 'It-Va',
            value: 'it-va'
          },
          {
            id: 'heIl',
            text: 'He-Il',
            value: 'he-il'
          },
          {
            id: 'ja',
            text: 'Ja',
            value: 'ja'
          },
          {
            id: 'jaJp',
            text: 'Ja-Jp',
            value: 'ja-jp'
          },
          {
            id: 'jgo',
            text: 'Jgo',
            value: 'jgo'
          },
          {
            id: 'jgoCm',
            text: 'Jgo-Cm',
            value: 'jgo-cm'
          },
          {
            id: 'yi',
            text: 'Yi',
            value: 'yi'
          },
          {
            id: 'yi',
            text: 'Yi-001',
            value: 'yi-001'
          },
          {
            id: 'jmc',
            text: 'Jmc',
            value: 'jmc'
          },
          {
            id: 'jmcTz',
            text: 'Jmc-Tz',
            value: 'jmc-tz'
          },
          {
            id: 'jv',
            text: 'Jv',
            value: 'jv'
          },
          {
            id: 'jvId',
            text: 'Jv-Id',
            value: 'jv-id'
          },
          {
            id: 'ka',
            text: 'Ka',
            value: 'ka'
          },
          {
            id: 'kaGe',
            text: 'Ka-Ge',
            value: 'ka-ge'
          },
          {
            id: 'kab',
            text: 'Kab',
            value: 'kab'
          },
          {
            id: 'kabDz',
            text: 'Kab-Dz',
            value: 'kab-dz'
          },
          {
            id: 'kam',
            text: 'Kam',
            value: 'kam'
          },
          {
            id: 'kamKe',
            text: 'Kam-Ke',
            value: 'kam-ke'
          },
          {
            id: 'kde',
            text: 'Kde',
            value: 'kde'
          },
          {
            id: 'kdeTz',
            text: 'Kde-Tz',
            value: 'kde-tz'
          },
          {
            id: 'kea',
            text: 'Kea',
            value: 'kea'
          },
          {
            id: 'keaCv',
            text: 'Kea-Cv',
            value: 'kea-cv'
          },
          {
            id: 'khq',
            text: 'Khq',
            value: 'khq'
          },
          {
            id: 'khqMl',
            text: 'Khq-Ml',
            value: 'khq-ml'
          },
          {
            id: 'ki',
            text: 'Ki',
            value: 'ki'
          },
          {
            id: 'kiKe',
            text: 'Ki-Ke',
            value: 'ki-ke'
          },
          {
            id: 'kk',
            text: 'Kk',
            value: 'kk'
          },
          {
            id: 'kkKz',
            text: 'Kk-Kz',
            value: 'kk-kz'
          },
          {
            id: 'kkj',
            text: 'Kkj',
            value: 'kkj'
          },
          {
            id: 'kkjCm',
            text: 'Kkj-Cm',
            value: 'kkj-cm'
          },
          {
            id: 'kl',
            text: 'Kl',
            value: 'kl'
          },
          {
            id: 'klGl',
            text: 'Kl-Gl',
            value: 'kl-gl'
          },
          {
            id: 'kln',
            text: 'Kln',
            value: 'kln'
          },
          {
            id: 'klnKe',
            text: 'Kln-Ke',
            value: 'kln-ke'
          },
          {
            id: 'km',
            text: 'Km',
            value: 'km'
          },
          {
            id: 'kmKh',
            text: 'Km-Kh',
            value: 'km-kh'
          },
          {
            id: 'kn',
            text: 'Kn',
            value: 'kn'
          },
          {
            id: 'knIn',
            text: 'Kn-In',
            value: 'kn-in'
          },
          {
            id: 'ko',
            text: 'Ko',
            value: 'ko'
          },
          {
            id: 'koKp',
            text: 'Ko-Kp',
            value: 'ko-kp'
          },
          {
            id: 'koKr',
            text: 'Ko-Kr',
            value: 'ko-kr'
          },
          {
            id: 'kok',
            text: 'Kok',
            value: 'kok'
          },
          {
            id: 'kokIn',
            text: 'Kok-In',
            value: 'kok-in'
          },
          {
            id: 'ks',
            text: 'Ks',
            value: 'ks'
          },
          {
            id: 'ksIn',
            text: 'Ks-In',
            value: 'ks-in'
          },
          {
            id: 'ksb',
            text: 'Ksb',
            value: 'ksb'
          },
          {
            id: 'ksbTz',
            text: 'Ksb-Tz',
            value: 'ksb-tz'
          },
          {
            id: 'ksf',
            text: 'Ksf',
            value: 'ksf'
          },
          {
            id: 'ksfCm',
            text: 'Ksf-Cm',
            value: 'ksf-cm'
          },
          {
            id: 'ksh',
            text: 'Ksh',
            value: 'ksh'
          },
          {
            id: 'kshDe',
            text: 'Ksh-De',
            value: 'ksh-de'
          },
          {
            id: 'kw',
            text: 'Kw',
            value: 'kw'
          },
          {
            id: 'kwGb',
            text: 'Kw-Gb',
            value: 'kw-gb'
          },
          {
            id: 'ku',
            text: 'Ku',
            value: 'ku'
          },
          {
            id: 'kuTr',
            text: 'Ku-Tr',
            value: 'ku-tr'
          },
          {
            id: 'ky',
            text: 'Ky',
            value: 'ky'
          },
          {
            id: 'kyKg',
            text: 'Ky-Kg',
            value: 'ky-kg'
          },
          {
            id: 'lag',
            text: 'Lag',
            value: 'lag'
          },
          {
            id: 'lagTz',
            text: 'Lag-Tz',
            value: 'lag-tz'
          },
          {
            id: 'lb',
            text: 'Lb',
            value: 'lb'
          },
          {
            id: 'lbLu',
            text: 'Lb-Lu',
            value: 'lb-lu'
          },
          {
            id: 'lg',
            text: 'Lg',
            value: 'lg'
          },
          {
            id: 'lgUg',
            text: 'Lg-Ug',
            value: 'lg-ug'
          },
          {
            id: 'lkt',
            text: 'Lkt',
            value: 'lkt'
          },
          {
            id: 'lktUs',
            text: 'Lkt-Us',
            value: 'lkt-us'
          },
          {
            id: 'ln',
            text: 'Ln',
            value: 'ln'
          },
          {
            id: 'lnAo',
            text: 'Ln-Ao',
            value: 'ln-ao'
          },
          {
            id: 'lnCd',
            text: 'Ln-Cd',
            value: 'ln-cd'
          },
          {
            id: 'lnCf',
            text: 'Ln-Cf',
            value: 'ln-cf'
          },
          {
            id: 'lnCg',
            text: 'Ln-Cg',
            value: 'ln-cg'
          },
          {
            id: 'lo',
            text: 'Lo',
            value: 'lo'
          },
          {
            id: 'loLa',
            text: 'Lo-La',
            value: 'lo-la'
          },
          {
            id: 'lrc',
            text: 'Lrc',
            value: 'lrc'
          },
          {
            id: 'lrcIq',
            text: 'Lrc-Iq',
            value: 'lrc-iq'
          },
          {
            id: 'lrcIr',
            text: 'Lrc-Ir',
            value: 'lrc-ir'
          },
          {
            id: 'lt',
            text: 'Lt',
            value: 'lt'
          },
          {
            id: 'ltLt',
            text: 'Lt-Lt',
            value: 'lt-lt'
          },
          {
            id: 'lu',
            text: 'Lu',
            value: 'lu'
          },
          {
            id: 'luCd',
            text: 'Lu-Cd',
            value: 'lu-cd'
          },
          {
            id: 'luo',
            text: 'Luo',
            value: 'luo'
          },
          {
            id: 'luoKe',
            text: 'Luo-Ke',
            value: 'luo-ke'
          },
          {
            id: 'luy',
            text: 'Luy',
            value: 'luy'
          },
          {
            id: 'luyKe',
            text: 'Luy-Ke',
            value: 'luy-ke'
          },
          {
            id: 'lv',
            text: 'Lv',
            value: 'lv'
          },
          {
            id: 'lvLv',
            text: 'Lv-Lv',
            value: 'lv-lv'
          },
          {
            id: 'mai',
            text: 'Mai',
            value: 'mai'
          },
          {
            id: 'maiIn',
            text: 'Mai-In',
            value: 'mai-in'
          },
          {
            id: 'mas',
            text: 'Mas',
            value: 'mas'
          },
          {
            id: 'masKe',
            text: 'Mas-Ke',
            value: 'mas-ke'
          },
          {
            id: 'masTz',
            text: 'Mas-Tz',
            value: 'mas-tz'
          },
          {
            id: 'mer',
            text: 'Mer',
            value: 'mer'
          },
          {
            id: 'merKe',
            text: 'Mer-Ke',
            value: 'mer-ke'
          },
          {
            id: 'mfe',
            text: 'Mfe',
            value: 'mfe'
          },
          {
            id: 'mfeMu',
            text: 'Mfe-Mu',
            value: 'mfe-mu'
          },
          {
            id: 'mg',
            text: 'Mg',
            value: 'mg'
          },
          {
            id: 'mgMg',
            text: 'Mg-Mg',
            value: 'mg-mg'
          },
          {
            id: 'mgh',
            text: 'Mgh',
            value: 'mgh'
          },
          {
            id: 'mghMz',
            text: 'Mgh-Mz',
            value: 'mgh-mz'
          },
          {
            id: 'mgo',
            text: 'Mgo',
            value: 'mgo'
          },
          {
            id: 'mgoCm',
            text: 'Mgo-Cm',
            value: 'mgo-cm'
          },
          {
            id: 'mi',
            text: 'Mi',
            value: 'mi'
          },
          {
            id: 'miNz',
            text: 'Mi-Nz',
            value: 'mi-nz'
          },
          {
            id: 'mk',
            text: 'Mk',
            value: 'mk'
          },
          {
            id: 'mkMk',
            text: 'Mk-Mk',
            value: 'mk-mk'
          },
          {
            id: 'ml',
            text: 'Ml',
            value: 'ml'
          },
          {
            id: 'mlIn',
            text: 'Ml-In',
            value: 'ml-in'
          },
          {
            id: 'mn',
            text: 'Mn',
            value: 'mn'
          },
          {
            id: 'mnMn',
            text: 'Mn-Mn',
            value: 'mn-mn'
          },
          {
            id: 'mni',
            text: 'Mni',
            value: 'mni'
          },
          {
            id: 'mniIn',
            text: 'Mni-In',
            value: 'mni-in'
          },
          {
            id: 'mr',
            text: 'Mr',
            value: 'mr'
          },
          {
            id: 'mrIn',
            text: 'Mr-In',
            value: 'mr-in'
          },
          {
            id: 'ms',
            text: 'Ms',
            value: 'ms'
          },
          {
            id: 'msBn',
            text: 'Ms-Bn',
            value: 'ms-bn'
          },
          {
            id: 'msId',
            text: 'Ms-Id',
            value: 'ms-id'
          },
          {
            id: 'msMy',
            text: 'Ms-My',
            value: 'ms-my'
          },
          {
            id: 'msSg',
            text: 'Ms-Sg',
            value: 'ms-sg'
          },
          {
            id: 'mt',
            text: 'Mt',
            value: 'mt'
          },
          {
            id: 'mtMt',
            text: 'Mt-Mt',
            value: 'mt-mt'
          },
          {
            id: 'mua',
            text: 'Mua',
            value: 'mua'
          },
          {
            id: 'muaCm',
            text: 'Mua-Cm',
            value: 'mua-cm'
          },
          {
            id: 'my',
            text: 'My',
            value: 'my'
          },
          {
            id: 'myMm',
            text: 'My-Mm',
            value: 'my-mm'
          },
          {
            id: 'mzn',
            text: 'Mzn',
            value: 'mzn'
          },
          {
            id: 'mznIr',
            text: 'Mzn-Ir',
            value: 'mzn-ir'
          },
          {
            id: 'naq',
            text: 'Naq',
            value: 'naq'
          },
          {
            id: 'naqNa',
            text: 'Naq-Na',
            value: 'naq-na'
          },
          {
            id: 'nb',
            text: 'Nb',
            value: 'nb'
          },
          {
            id: 'nbNo',
            text: 'Nb-No',
            value: 'nb-no'
          },
          {
            id: 'nbSj',
            text: 'Nb-Sj',
            value: 'nb-sj'
          },
          {
            id: 'nd',
            text: 'Nd',
            value: 'nd'
          },
          {
            id: 'ndZw',
            text: 'Nd-Zw',
            value: 'nd-zw'
          },
          {
            id: 'nds',
            text: 'Nds',
            value: 'nds'
          },
          {
            id: 'ndsDe',
            text: 'Nds-De',
            value: 'nds-de'
          },
          {
            id: 'ndsNl',
            text: 'Nds-Nl',
            value: 'nds-nl'
          },
          {
            id: 'ne',
            text: 'Ne',
            value: 'ne'
          },
          {
            id: 'neIn',
            text: 'Ne-In',
            value: 'ne-in'
          },
          {
            id: 'neNp',
            text: 'Ne-Np',
            value: 'ne-np'
          },
          {
            id: 'nl',
            text: 'Nl',
            value: 'nl'
          },
          {
            id: 'nlAw',
            text: 'Nl-Aw',
            value: 'nl-aw'
          },
          {
            id: 'nlBe',
            text: 'Nl-Be',
            value: 'nl-be'
          },
          {
            id: 'nlCh',
            text: 'Nl-Ch',
            value: 'nl-ch'
          },
          {
            id: 'nlBq',
            text: 'Nl-Bq',
            value: 'nl-bq'
          },
          {
            id: 'nlCw',
            text: 'Nl-Cw',
            value: 'nl-cw'
          },
          {
            id: 'nlLu',
            text: 'Nl-Lu',
            value: 'nl-lu'
          },
          {
            id: 'nlNl',
            text: 'Nl-Nl',
            value: 'nl-nl'
          },
          {
            id: 'nlSr',
            text: 'Nl-Sr',
            value: 'nl-sr'
          },
          {
            id: 'nlSx',
            text: 'Nl-Sx',
            value: 'nl-sx'
          },
          {
            id: 'nmg',
            text: 'Nmg',
            value: 'nmg'
          },
          {
            id: 'nmgCm',
            text: 'Nmg-Cm',
            value: 'nmg-cm'
          },
          {
            id: 'nn',
            text: 'Nn',
            value: 'nn'
          },
          {
            id: 'nnNo',
            text: 'Nn-No',
            value: 'nn-no'
          },
          {
            id: 'nnh',
            text: 'Nnh',
            value: 'nnh'
          },
          {
            id: 'nnhCm',
            text: 'Nnh-Cm',
            value: 'nnh-cm'
          },
          {
            id: 'no',
            text: 'No',
            value: 'no'
          },
          {
            id: 'noNo',
            text: 'No-No',
            value: 'no-no'
          },
          {
            id: 'nus',
            text: 'Nus',
            value: 'nus'
          },
          {
            id: 'nusSs',
            text: 'Nus-Ss',
            value: 'nus-ss'
          },
          {
            id: 'nyn',
            text: 'Nyn',
            value: 'nyn'
          },
          {
            id: 'nynUg',
            text: 'Nyn-Ug',
            value: 'nyn-ug'
          },
          {
            id: 'om',
            text: 'Om',
            value: 'om'
          },
          {
            id: 'omEt',
            text: 'Om-Et',
            value: 'om-et'
          },
          {
            id: 'omKe',
            text: 'Om-Ke',
            value: 'om-ke'
          },
          {
            id: 'or',
            text: 'Or',
            value: 'or'
          },
          {
            id: 'orIn',
            text: 'Or-In',
            value: 'or-in'
          },
          {
            id: 'os',
            text: 'Os',
            value: 'os'
          },
          {
            id: 'osGe',
            text: 'Os-Ge',
            value: 'os-ge'
          },
          {
            id: 'osRu',
            text: 'Os-Ru',
            value: 'os-ru'
          },
          {
            id: 'pa',
            text: 'Pa',
            value: 'pa'
          },
          {
            id: 'paIn',
            text: 'Pa-In',
            value: 'pa-in'
          },
          {
            id: 'paPk',
            text: 'Pa-Pk',
            value: 'pa-pk'
          },
          {
            id: 'pcm',
            text: 'Pcm',
            value: 'pcm'
          },
          {
            id: 'pcmNg',
            text: 'Pcm-Ng',
            value: 'pcm-ng'
          },
          {
            id: 'pl',
            text: 'Pl',
            value: 'pl'
          },
          {
            id: 'plPl',
            text: 'Pl-Pl',
            value: 'pl-pl'
          },
          {
            id: 'prg',
            text: 'Prg',
            value: 'prg'
          },
          {
            id: 'prg',
            text: 'Prg-001',
            value: 'prg-001'
          },
          {
            id: 'ps',
            text: 'Ps',
            value: 'ps'
          },
          {
            id: 'psAf',
            text: 'Ps-Af',
            value: 'ps-af'
          },
          {
            id: 'psPk',
            text: 'Ps-Pk',
            value: 'ps-pk'
          },
          {
            id: 'pt',
            text: 'Pt',
            value: 'pt'
          },
          {
            id: 'ptAo',
            text: 'Pt-Ao',
            value: 'pt-ao'
          },
          {
            id: 'ptBr',
            text: 'Pt-Br',
            value: 'pt-br'
          },
          {
            id: 'ptCh',
            text: 'Pt-Ch',
            value: 'pt-ch'
          },
          {
            id: 'ptCv',
            text: 'Pt-Cv',
            value: 'pt-cv'
          },
          {
            id: 'ptGq',
            text: 'Pt-Gq',
            value: 'pt-gq'
          },
          {
            id: 'ptGw',
            text: 'Pt-Gw',
            value: 'pt-gw'
          },
          {
            id: 'ptLu',
            text: 'Pt-Lu',
            value: 'pt-lu'
          },
          {
            id: 'ptMo',
            text: 'Pt-Mo',
            value: 'pt-mo'
          },
          {
            id: 'ptMz',
            text: 'Pt-Mz',
            value: 'pt-mz'
          },
          {
            id: 'ptPt',
            text: 'Pt-Pt',
            value: 'pt-pt'
          },
          {
            id: 'ptSt',
            text: 'Pt-St',
            value: 'pt-st'
          },
          {
            id: 'ptTl',
            text: 'Pt-Tl',
            value: 'pt-tl'
          },
          {
            id: 'qu',
            text: 'Qu',
            value: 'qu'
          },
          {
            id: 'quBo',
            text: 'Qu-Bo',
            value: 'qu-bo'
          },
          {
            id: 'quEc',
            text: 'Qu-Ec',
            value: 'qu-ec'
          },
          {
            id: 'quPe',
            text: 'Qu-Pe',
            value: 'qu-pe'
          },
          {
            id: 'rm',
            text: 'Rm',
            value: 'rm'
          },
          {
            id: 'rmCh',
            text: 'Rm-Ch',
            value: 'rm-ch'
          },
          {
            id: 'rn',
            text: 'Rn',
            value: 'rn'
          },
          {
            id: 'rnBi',
            text: 'Rn-Bi',
            value: 'rn-bi'
          },
          {
            id: 'ro',
            text: 'Ro',
            value: 'ro'
          },
          {
            id: 'roMd',
            text: 'Ro-Md',
            value: 'ro-md'
          },
          {
            id: 'roRo',
            text: 'Ro-Ro',
            value: 'ro-ro'
          },
          {
            id: 'rof',
            text: 'Rof',
            value: 'rof'
          },
          {
            id: 'rofTz',
            text: 'Rof-Tz',
            value: 'rof-tz'
          },
          {
            id: 'ru',
            text: 'Ru',
            value: 'ru'
          },
          {
            id: 'ruBy',
            text: 'Ru-By',
            value: 'ru-by'
          },
          {
            id: 'ruKg',
            text: 'Ru-Kg',
            value: 'ru-kg'
          },
          {
            id: 'ruKz',
            text: 'Ru-Kz',
            value: 'ru-kz'
          },
          {
            id: 'ruMd',
            text: 'Ru-Md',
            value: 'ru-md'
          },
          {
            id: 'ruRu',
            text: 'Ru-Ru',
            value: 'ru-ru'
          },
          {
            id: 'ruUa',
            text: 'Ru-Ua',
            value: 'ru-ua'
          },
          {
            id: 'rw',
            text: 'Rw',
            value: 'rw'
          },
          {
            id: 'rwRw',
            text: 'Rw-Rw',
            value: 'rw-rw'
          },
          {
            id: 'rwk',
            text: 'Rwk',
            value: 'rwk'
          },
          {
            id: 'rwkTz',
            text: 'Rwk-Tz',
            value: 'rwk-tz'
          },
          {
            id: 'sa',
            text: 'Sa',
            value: 'sa'
          },
          {
            id: 'saIn',
            text: 'Sa-In',
            value: 'sa-in'
          },
          {
            id: 'sah',
            text: 'Sah',
            value: 'sah'
          },
          {
            id: 'sahRu',
            text: 'Sah-Ru',
            value: 'sah-ru'
          },
          {
            id: 'saq',
            text: 'Saq',
            value: 'saq'
          },
          {
            id: 'saqKe',
            text: 'Saq-Ke',
            value: 'saq-ke'
          },
          {
            id: 'sat',
            text: 'Sat',
            value: 'sat'
          },
          {
            id: 'satIn',
            text: 'Sat-In',
            value: 'sat-in'
          },
          {
            id: 'sbp',
            text: 'Sbp',
            value: 'sbp'
          },
          {
            id: 'sbpTz',
            text: 'Sbp-Tz',
            value: 'sbp-tz'
          },
          {
            id: 'sd',
            text: 'Sd',
            value: 'sd'
          },
          {
            id: 'sdIn',
            text: 'Sd-In',
            value: 'sd-in'
          },
          {
            id: 'sdPk',
            text: 'Sd-Pk',
            value: 'sd-pk'
          },
          {
            id: 'se',
            text: 'Se',
            value: 'se'
          },
          {
            id: 'seFi',
            text: 'Se-Fi',
            value: 'se-fi'
          },
          {
            id: 'seNo',
            text: 'Se-No',
            value: 'se-no'
          },
          {
            id: 'seSe',
            text: 'Se-Se',
            value: 'se-se'
          },
          {
            id: 'seh',
            text: 'Seh',
            value: 'seh'
          },
          {
            id: 'sehMz',
            text: 'Seh-Mz',
            value: 'seh-mz'
          },
          {
            id: 'ses',
            text: 'Ses',
            value: 'ses'
          },
          {
            id: 'sesMl',
            text: 'Ses-Ml',
            value: 'ses-ml'
          },
          {
            id: 'sg',
            text: 'Sg',
            value: 'sg'
          },
          {
            id: 'sgCf',
            text: 'Sg-Cf',
            value: 'sg-cf'
          },
          {
            id: 'shi',
            text: 'Shi',
            value: 'shi'
          },
          {
            id: 'shiMa',
            text: 'Shi-Ma',
            value: 'shi-ma'
          },
          {
            id: 'si',
            text: 'Si',
            value: 'si'
          },
          {
            id: 'siLk',
            text: 'Si-Lk',
            value: 'si-lk'
          },
          {
            id: 'sk',
            text: 'Sk',
            value: 'sk'
          },
          {
            id: 'skSk',
            text: 'Sk-Sk',
            value: 'sk-sk'
          },
          {
            id: 'sl',
            text: 'Sl',
            value: 'sl'
          },
          {
            id: 'slSi',
            text: 'Sl-Si',
            value: 'sl-si'
          },
          {
            id: 'smn',
            text: 'Smn',
            value: 'smn'
          },
          {
            id: 'smnFi',
            text: 'Smn-Fi',
            value: 'smn-fi'
          },
          {
            id: 'sn',
            text: 'Sn',
            value: 'sn'
          },
          {
            id: 'snZw',
            text: 'Sn-Zw',
            value: 'sn-zw'
          },
          {
            id: 'so',
            text: 'So',
            value: 'so'
          },
          {
            id: 'soDj',
            text: 'So-Dj',
            value: 'so-dj'
          },
          {
            id: 'soEt',
            text: 'So-Et',
            value: 'so-et'
          },
          {
            id: 'soKe',
            text: 'So-Ke',
            value: 'so-ke'
          },
          {
            id: 'soSo',
            text: 'So-So',
            value: 'so-so'
          },
          {
            id: 'sq',
            text: 'Sq',
            value: 'sq'
          },
          {
            id: 'sqAl',
            text: 'Sq-Al',
            value: 'sq-al'
          },
          {
            id: 'sqMk',
            text: 'Sq-Mk',
            value: 'sq-mk'
          },
          {
            id: 'sqXk',
            text: 'Sq-Xk',
            value: 'sq-xk'
          },
          {
            id: 'sr',
            text: 'Sr',
            value: 'sr'
          },
          {
            id: 'srBa',
            text: 'Sr-Ba',
            value: 'sr-ba'
          },
          {
            id: 'srCs',
            text: 'Sr-Cs',
            value: 'sr-cs'
          },
          {
            id: 'srMe',
            text: 'Sr-Me',
            value: 'sr-me'
          },
          {
            id: 'srRs',
            text: 'Sr-Rs',
            value: 'sr-rs'
          },
          {
            id: 'srXk',
            text: 'Sr-Xk',
            value: 'sr-xk'
          },
          {
            id: 'su',
            text: 'Su',
            value: 'su'
          },
          {
            id: 'suId',
            text: 'Su-Id',
            value: 'su-id'
          },
          {
            id: 'sv',
            text: 'Sv',
            value: 'sv'
          },
          {
            id: 'svAx',
            text: 'Sv-Ax',
            value: 'sv-ax'
          },
          {
            id: 'svFi',
            text: 'Sv-Fi',
            value: 'sv-fi'
          },
          {
            id: 'svSe',
            text: 'Sv-Se',
            value: 'sv-se'
          },
          {
            id: 'sw',
            text: 'Sw',
            value: 'sw'
          },
          {
            id: 'swCd',
            text: 'Sw-Cd',
            value: 'sw-cd'
          },
          {
            id: 'swKe',
            text: 'Sw-Ke',
            value: 'sw-ke'
          },
          {
            id: 'swTz',
            text: 'Sw-Tz',
            value: 'sw-tz'
          },
          {
            id: 'swUg',
            text: 'Sw-Ug',
            value: 'sw-ug'
          },
          {
            id: 'sy',
            text: 'Sy',
            value: 'sy'
          },
          {
            id: 'ta',
            text: 'Ta',
            value: 'ta'
          },
          {
            id: 'taIn',
            text: 'Ta-In',
            value: 'ta-in'
          },
          {
            id: 'taLk',
            text: 'Ta-Lk',
            value: 'ta-lk'
          },
          {
            id: 'taMy',
            text: 'Ta-My',
            value: 'ta-my'
          },
          {
            id: 'taSg',
            text: 'Ta-Sg',
            value: 'ta-sg'
          },
          {
            id: 'te',
            text: 'Te',
            value: 'te'
          },
          {
            id: 'teIn',
            text: 'Te-In',
            value: 'te-in'
          },
          {
            id: 'teo',
            text: 'Teo',
            value: 'teo'
          },
          {
            id: 'teoKe',
            text: 'Teo-Ke',
            value: 'teo-ke'
          },
          {
            id: 'teoUg',
            text: 'Teo-Ug',
            value: 'teo-ug'
          },
          {
            id: 'tg',
            text: 'Tg',
            value: 'tg'
          },
          {
            id: 'tgTj',
            text: 'Tg-Tj',
            value: 'tg-tj'
          },
          {
            id: 'th',
            text: 'Th',
            value: 'th'
          },
          {
            id: 'thTh',
            text: 'Th-Th',
            value: 'th-th'
          },
          {
            id: 'ti',
            text: 'Ti',
            value: 'ti'
          },
          {
            id: 'tiEr',
            text: 'Ti-Er',
            value: 'ti-er'
          },
          {
            id: 'tiEt',
            text: 'Ti-Et',
            value: 'ti-et'
          },
          {
            id: 'tk',
            text: 'Tk',
            value: 'tk'
          },
          {
            id: 'tkTm',
            text: 'Tk-Tm',
            value: 'tk-tm'
          },
          {
            id: 'tl',
            text: 'Tl',
            value: 'tl'
          },
          {
            id: 'to',
            text: 'To',
            value: 'to'
          },
          {
            id: 'toTo',
            text: 'To-To',
            value: 'to-to'
          },
          {
            id: 'tr',
            text: 'Tr',
            value: 'tr'
          },
          {
            id: 'trCy',
            text: 'Tr-Cy',
            value: 'tr-cy'
          },
          {
            id: 'trTr',
            text: 'Tr-Tr',
            value: 'tr-tr'
          },
          {
            id: 'tt',
            text: 'Tt',
            value: 'tt'
          },
          {
            id: 'ttRu',
            text: 'Tt-Ru',
            value: 'tt-ru'
          },
          {
            id: 'twq',
            text: 'Twq',
            value: 'twq'
          },
          {
            id: 'twqNe',
            text: 'Twq-Ne',
            value: 'twq-ne'
          },
          {
            id: 'tzm',
            text: 'Tzm',
            value: 'tzm'
          },
          {
            id: 'tzmMa',
            text: 'Tzm-Ma',
            value: 'tzm-ma'
          },
          {
            id: 'ug',
            text: 'Ug',
            value: 'ug'
          },
          {
            id: 'ugCn',
            text: 'Ug-Cn',
            value: 'ug-cn'
          },
          {
            id: 'uk',
            text: 'Uk',
            value: 'uk'
          },
          {
            id: 'ukUa',
            text: 'Uk-Ua',
            value: 'uk-ua'
          },
          {
            id: 'ur',
            text: 'Ur',
            value: 'ur'
          },
          {
            id: 'urIn',
            text: 'Ur-In',
            value: 'ur-in'
          },
          {
            id: 'urPk',
            text: 'Ur-Pk',
            value: 'ur-pk'
          },
          {
            id: 'uz',
            text: 'Uz',
            value: 'uz'
          },
          {
            id: 'uzAf',
            text: 'Uz-Af',
            value: 'uz-af'
          },
          {
            id: 'uzUz',
            text: 'Uz-Uz',
            value: 'uz-uz'
          },
          {
            id: 'vai',
            text: 'Vai',
            value: 'vai'
          },
          {
            id: 'vaiLr',
            text: 'Vai-Lr',
            value: 'vai-lr'
          },
          {
            id: 'vi',
            text: 'Vi',
            value: 'vi'
          },
          {
            id: 'viVn',
            text: 'Vi-Vn',
            value: 'vi-vn'
          },
          {
            id: 'vo',
            text: 'Vo',
            value: 'vo'
          },
          {
            id: 'vo',
            text: 'Vo-001',
            value: 'vo-001'
          },
          {
            id: 'vun',
            text: 'Vun',
            value: 'vun'
          },
          {
            id: 'vunTz',
            text: 'Vun-Tz',
            value: 'vun-tz'
          },
          {
            id: 'wae',
            text: 'Wae',
            value: 'wae'
          },
          {
            id: 'waeCh',
            text: 'Wae-Ch',
            value: 'wae-ch'
          },
          {
            id: 'wo',
            text: 'Wo',
            value: 'wo'
          },
          {
            id: 'woSn',
            text: 'Wo-Sn',
            value: 'wo-sn'
          },
          {
            id: 'xh',
            text: 'Xh',
            value: 'xh'
          },
          {
            id: 'xhZa',
            text: 'Xh-Za',
            value: 'xh-za'
          },
          {
            id: 'xog',
            text: 'Xog',
            value: 'xog'
          },
          {
            id: 'xogUg',
            text: 'Xog-Ug',
            value: 'xog-ug'
          },
          {
            id: 'yav',
            text: 'Yav',
            value: 'yav'
          },
          {
            id: 'yavCm',
            text: 'Yav-Cm',
            value: 'yav-cm'
          },
          {
            id: 'yo',
            text: 'Yo',
            value: 'yo'
          },
          {
            id: 'yoBj',
            text: 'Yo-Bj',
            value: 'yo-bj'
          },
          {
            id: 'yoNg',
            text: 'Yo-Ng',
            value: 'yo-ng'
          },
          {
            id: 'yue',
            text: 'Yue',
            value: 'yue'
          },
          {
            id: 'yueCn',
            text: 'Yue-Cn',
            value: 'yue-cn'
          },
          {
            id: 'yueHk',
            text: 'Yue-Hk',
            value: 'yue-hk'
          },
          {
            id: 'zgh',
            text: 'Zgh',
            value: 'zgh'
          },
          {
            id: 'zghMa',
            text: 'Zgh-Ma',
            value: 'zgh-ma'
          },
          {
            id: 'zh',
            text: 'Zh',
            value: 'zh'
          },
          {
            id: 'zhCn',
            text: 'Zh-Cn',
            value: 'zh-cn'
          },
          {
            id: 'zhHk',
            text: 'Zh-Hk',
            value: 'zh-hk'
          },
          {
            id: 'zhMo',
            text: 'Zh-Mo',
            value: 'zh-mo'
          },
          {
            id: 'zhSg',
            text: 'Zh-Sg',
            value: 'zh-sg'
          },
          {
            id: 'zhTw',
            text: 'Zh-Tw',
            value: 'zh-tw'
          },
          {
            id: 'zhHans',
            text: 'Zh-Hans',
            value: 'zh-hans'
          },
          {
            id: 'zhHant',
            text: 'Zh-Hant',
            value: 'zh-hant'
          },
          {
            id: 'zu',
            text: 'Zu',
            value: 'zu'
          },
          {
            id: 'zuZa',
            text: 'Zu-Za',
            value: 'zu-za'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Match Prefix',
        id: 'matchPrefix',
        help: 'Inverts the behavior of the pathPrefix filter when set to `false`. Defaults to `true`.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Autocomplete',
        id: 'autocomplete',
        help: 'Specifies whether or not you are showing autocomplete results. Defaults to false.',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Popularity Boost',
        id: 'popularityBoost',
        help: 'Specifies how strongly a result is boosted based on its view count. Defaults to 1.0.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Boost Limit',
        id: 'boostLimit',
        help: 'Specifies the maximum amount a result will be boosted based on its view count. Defaults to 5.0. Read more about elasticsearch boosting [here](https://www.elastic.co/guide/en/elasticsearch/reference/current/mapping-boost.html).',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Boost Recent',
        id: 'boostRecent',
        help: 'Specifies a relative time window where scores of documents published outside this time window decay. This can only be used for blog posts. For example, boostRecent=10d will boost documents published within the last 10 days. Supported timeunits are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days).',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Table Id',
        id: 'tableId',
        help: 'Specifies a specific HubDB table to search. Only returns results from the specified table. Can be used in tandem with the `hubdbQuery` parameter to further filter results.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Hubdb Query',
        id: 'hubdbQuery',
        help: 'Specify a HubDB query to further filter the search results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Domain',
        id: 'domain',
        help: 'A domain to match search results for. Multiple domains can be provided with &.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Specifies the type of content to search. Can be one or more of SITE_PAGE, LANDING_PAGE, BLOG_POST, LISTING_PAGE, and KNOWLEDGE_ARTICLE. Defaults to all content types except LANDING_PAGE and KNOWLEDGE_ARTICLE',
        type: 'multiSelect',
        value: null,
        in: 'query',
        options: [
          {
            id: 'landingPage',
            text: 'Landing Page',
            value: 'LANDING_PAGE'
          },
          {
            id: 'blogPost',
            text: 'Blog Post',
            value: 'BLOG_POST'
          },
          {
            id: 'sitePage',
            text: 'Site Page',
            value: 'SITE_PAGE'
          },
          {
            id: 'knowledgeArticle',
            text: 'Knowledge Article',
            value: 'KNOWLEDGE_ARTICLE'
          },
          {
            id: 'listingPage',
            text: 'Listing Page',
            value: 'LISTING_PAGE'
          }
        ],
        constraints: {
          format: 'csv'
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Path Prefix',
        id: 'pathPrefix',
        help: 'Specifies a path prefix to filter search results. Will only return results with URL paths that start with the specified parameter. Can be used multiple times.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property',
        id: 'property',
        help: 'Specifies which properties to include in the search. Options include `title`, `description`, and `html`. All properties will be searched by default.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Length',
        id: 'length',
        help: 'Specifies the length of the search results. Can be set to `LONG` or `SHORT`. `SHORT` will return the first 128 characters of the content\'s meta description. `LONG` will build a more detailed content snippet based on the html/content of the page.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'sHORT',
            text: 'Short',
            value: 'SHORT'
          },
          {
            id: 'lONG',
            text: 'Long',
            value: 'LONG'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Group Id',
        id: 'groupId',
        help: 'Specifies which blog(s) to be searched by blog ID. Can be used multiple times to search more than one blog.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/cms/v3/site-search/search`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a marketing event',
    subtitle: 'Creates a new marketing event in HubSpot',
    icon: hubspotLogo,
    id: 'createAMarketingEventMarketingVMarketingEventsEvents',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Marketing Event Create Request Params.Event Name',
        id: 'eventName',
        help: 'The name of the marketing event.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Marketing Event Create Request Params.Event Organizer',
        id: 'eventOrganizer',
        help: 'The name of the organizer of the marketing event.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Marketing Event Create Request Params.External Account Id',
        id: 'externalAccountId',
        help: 'The accountId that is associated with this marketing event in the external event application.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Marketing Event Create Request Params.External Event Id',
        id: 'externalEventId',
        help: 'The id of the marketing event in the external event application.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Marketing Event Create Request Params.Event Type',
        id: 'eventType',
        help: 'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Marketing Event Create Request Params.Start Date Time',
        id: 'startDateTime',
        help: 'The start date and time of the marketing event.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Marketing Event Create Request Params.End Date Time',
        id: 'endDateTime',
        help: 'The end date and time of the marketing event.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Marketing Event Create Request Params.Event Description',
        id: 'eventDescription',
        help: 'The description of the marketing event.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Marketing Event Create Request Params.Event Url',
        id: 'eventUrl',
        help: 'A URL in the external event application where the marketing event can be managed.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Marketing Event Create Request Params.Event Cancelled',
        id: 'eventCancelled',
        help: 'Indicates if the marketing event has been cancelled.  Defaults to `false`',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Marketing Event Create Request Params.Custom Properties',
        id: 'customProperties',
        help: 'A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account\'s definition of the MarketingEvent Object. If they don\'t they will be filtered out and not set.\nIn order to do this you\'ll need to create a new PropertyGroup on the HubSpot account\'s MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MarketingEventCreateRequestParams'
        ]
      }
    ],
    queryFunction: () => `/marketing/v3/marketing-events/events`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Delete multiple marketing events',
    subtitle: 'Bulk delete a number of marketing events in HubSpot',
    icon: hubspotLogo,
    id: 'deleteMultipleMarketingEventsMarketingVMarketingEventsEventsDelete',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Marketing Event External Unique Identifier.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputMarketingEventExternalUniqueIdentifier'
        ]
      }
    ],
    queryFunction: () => `/marketing/v3/marketing-events/events/delete`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Search for marketing events',
    subtitle: 'Search for marketing events that have an event id that starts with the query string',
    icon: hubspotLogo,
    id: 'searchForMarketingEventsMarketingVMarketingEventsEventsSearch',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Q',
        id: 'q',
        help: 'The partial event id to search for',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/marketing/v3/marketing-events/events/search`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create or update multiple marketing events',
    subtitle: 'Upset multiple Marketing Event. If there is an existing Marketing event with the specified id, it will be updated; otherwise a new event will be created.',
    icon: hubspotLogo,
    id: 'createOrUpdateMultipleMarketingEventsMarketingVMarketingEventsEventsUpsert',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Marketing Event Create Request Params.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputMarketingEventCreateRequestParams'
        ]
      }
    ],
    queryFunction: () => `/marketing/v3/marketing-events/events/upsert`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a marketing event',
    subtitle: 'Returns the details of the Marketing Event with the specified id, if one exists.',
    icon: hubspotLogo,
    id: 'getAMarketingEventMarketingVMarketingEventsEventsExternaleventid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'External Event Id',
        id: 'externalEventId',
        help: 'The id of the marketing event to return',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'External Account Id',
        id: 'externalAccountId',
        help: 'The account id associated with the marketing event',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (externalEventId) => `/marketing/v3/marketing-events/events/${externalEventId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Mark a marketing event as cancelled',
    subtitle: 'Mark a marketing event as cancelled.',
    icon: hubspotLogo,
    id: 'markAMarketingEventAsCancelledMarketingVMarketingEventsEventsExternaleventidCancel',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (externalEventId) => `/marketing/v3/marketing-events/events/${externalEventId}/cancel`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Record',
    subtitle: 'Record a subscription state between multiple HubSpot contacts and a marketing event, using contact email addresses.',
    icon: hubspotLogo,
    id: 'recordMarketingVMarketingEventsEventsExternaleventidSubscriberstateEmailUpsert',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Marketing Event Email Subscriber.Inputs',
        id: 'inputs',
        help: 'List of marketing event details to create or update',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputMarketingEventEmailSubscriber'
        ]
      }
    ],
    queryFunction: (externalEventId,subscriberState) => `/marketing/v3/marketing-events/events/${externalEventId}/${subscriberState}/email-upsert`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Record',
    subtitle: 'Record a subscription state between multiple HubSpot contacts and a marketing event, using HubSpot contact ids.',
    icon: hubspotLogo,
    id: 'recordMarketingVMarketingEventsEventsExternaleventidSubscriberstateUpsert',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Marketing Event Subscriber.Inputs',
        id: 'inputs',
        help: 'List of HubSpot contacts to subscribe to the marketing event',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputMarketingEventSubscriber'
        ]
      }
    ],
    queryFunction: (externalEventId,subscriberState) => `/marketing/v3/marketing-events/events/${externalEventId}/${subscriberState}/upsert`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve the application settings',
    subtitle: 'Retrieve the current settings for the application.',
    icon: hubspotLogo,
    id: 'retrieveTheApplicationSettingsMarketingVMarketingEventsAppidSettings',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The id of the application to retrieve the settings for.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId) => `/marketing/v3/marketing-events/${appId}/settings`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Update the application settings',
    subtitle: 'Create or update the current settings for the application.',
    icon: hubspotLogo,
    id: 'updateTheApplicationSettingsMarketingVMarketingEventsAppidSettings',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Event Detail Settings Url.Event Details Url',
        id: 'eventDetailsUrl',
        help: 'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'EventDetailSettingsUrl'
        ]
      }
    ],
    queryFunction: (appId) => `/marketing/v3/marketing-events/${appId}/settings`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Send a single transactional email asynchronously.',
    subtitle: 'Asynchronously send a transactional email. Returns the status of the email send with a statusId that can be used to continuously query for the status using the Email Send Status API.',
    icon: hubspotLogo,
    id: 'sendASingleTransactionalEmailAsynchronouslyMarketingVTransactionalSingleEmailSend',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Single Send Request Egg.Email Id',
        id: 'emailId',
        help: 'The content ID for the transactional email, which can be found in email tool UI.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicSingleSendRequestEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Single Send Request Egg.Message. Public Single Send Email.To',
        id: 'to',
        help: 'The recipient of the email.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicSingleSendRequestEgg',
          'message',
          'PublicSingleSendEmail'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Single Send Request Egg.Message. Public Single Send Email.From',
        id: 'from',
        help: 'The From header for the email.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicSingleSendRequestEgg',
          'message',
          'PublicSingleSendEmail'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Single Send Request Egg.Message. Public Single Send Email.Send Id',
        id: 'sendId',
        help: 'ID for a particular send. No more than one email will be sent per sendId.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicSingleSendRequestEgg',
          'message',
          'PublicSingleSendEmail'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Single Send Request Egg.Message. Public Single Send Email.Reply To',
        id: 'replyTo',
        help: 'List of Reply-To header values for the email.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicSingleSendRequestEgg',
          'message',
          'PublicSingleSendEmail'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Single Send Request Egg.Message. Public Single Send Email.Cc',
        id: 'cc',
        help: 'List of email addresses to send as Cc.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicSingleSendRequestEgg',
          'message',
          'PublicSingleSendEmail'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Single Send Request Egg.Message. Public Single Send Email.Bcc',
        id: 'bcc',
        help: 'List of email addresses to send as Bcc.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicSingleSendRequestEgg',
          'message',
          'PublicSingleSendEmail'
        ]
      }
    ],
    queryFunction: () => `/marketing/v3/transactional/single-email/send`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Query SMTP API tokens by campaign name or an emailCampaignId.',
    subtitle: 'Query multiple SMTP API tokens by campaign name or a single token by emailCampaignId.',
    icon: hubspotLogo,
    id: 'querySmtpApiTokensByCampaignNameOrAnEmailcampaignidMarketingVTransactionalSmtpTokens',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Campaign Name',
        id: 'campaignName',
        help: 'A name for the campaign tied to the SMTP API token.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Email Campaign Id',
        id: 'emailCampaignId',
        help: 'Identifier assigned to the campaign provided during the token creation.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'Starting point to get the next set of results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Maximum number of tokens to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/marketing/v3/transactional/smtp-tokens`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a SMTP API token',
    subtitle: 'Create a SMTP API token.',
    icon: hubspotLogo,
    id: 'createASmtpApiTokenMarketingVTransactionalSmtpTokens',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Smtp Api Token Request Egg.Create Contact',
        id: 'createContact',
        help: 'Indicates whether a contact should be created for email recipients.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SmtpApiTokenRequestEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Smtp Api Token Request Egg.Campaign Name',
        id: 'campaignName',
        help: 'A name for the campaign tied to the SMTP API token.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SmtpApiTokenRequestEgg'
        ]
      }
    ],
    queryFunction: () => `/marketing/v3/transactional/smtp-tokens`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Query a single token by ID',
    subtitle: 'Query a single token by ID.',
    icon: hubspotLogo,
    id: 'queryASingleTokenByIdMarketingVTransactionalSmtpTokensTokenid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Token Id',
        id: 'tokenId',
        help: 'Identifier generated when a token is created.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (tokenId) => `/marketing/v3/transactional/smtp-tokens/${tokenId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Reset the password of an existing token.',
    subtitle: 'Allows the creation of a replacement password for a given token. Once the password is successfully reset, the old password for the token will be invalid.',
    icon: hubspotLogo,
    id: 'resetThePasswordOfAnExistingTokenMarketingVTransactionalSmtpTokensTokenidPasswordReset',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (tokenId) => `/marketing/v3/transactional/smtp-tokens/${tokenId}/password-reset`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Complete a batch of callbacks',
    subtitle: 'Completes the given action callbacks.',
    icon: hubspotLogo,
    id: 'completeABatchOfCallbacksAutomationVActionsCallbacksComplete',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Callback Completion Batch Request.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputCallbackCompletionBatchRequest'
        ]
      }
    ],
    queryFunction: () => `/automation/v4/actions/callbacks/complete`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Complete a callback',
    subtitle: 'Completes the given action callback.',
    icon: hubspotLogo,
    id: 'completeACallbackAutomationVActionsCallbacksCallbackidComplete',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (callbackId) => `/automation/v4/actions/callbacks/${callbackId}/complete`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get all custom actions',
    subtitle: 'Returns a list of all custom workflow actions.',
    icon: hubspotLogo,
    id: 'getAllCustomActionsAutomationVActionsAppid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Maximum number of results per page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to include archived custom actions.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId) => `/automation/v4/actions/${appId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create new custom action',
    subtitle: 'Creates a new custom workflow action.',
    icon: hubspotLogo,
    id: 'createNewCustomActionAutomationVActionsAppid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Extension Action Definition Input.Functions',
        id: 'functions',
        help: 'A list of functions associated with the custom workflow action.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Extension Action Definition Input.Action Url',
        id: 'actionUrl',
        help: 'The URL that will accept an HTTPS request each time workflows executes the custom action.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Extension Action Definition Input.Published',
        id: 'published',
        help: 'Whether this custom action is published to customers.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Extension Action Definition Input.Input Fields',
        id: 'inputFields',
        help: 'The list of input fields to display in this custom action.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Extension Action Definition Input.Object Request Options. Object Request Options.Properties',
        id: 'properties',
        help: 'A list of properties of the CRM object to include with the request to the `actionUrl`.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput',
          'objectRequestOptions',
          'ObjectRequestOptions'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Extension Action Definition Input.Object Types',
        id: 'objectTypes',
        help: 'The object types that this custom action supports.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension Action Definition Input.Archived At',
        id: 'archivedAt',
        help: 'The date that this custom action was archived, if the custom action is archived.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Extension Action Definition Input.Input Field Dependencies',
        id: 'inputFieldDependencies',
        help: 'A list of dependencies between the input fields. These configure when the input fields should be visible.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExtensionActionDefinitionInput'
        ]
      }
    ],
    queryFunction: (appId) => `/automation/v4/actions/${appId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a custom action',
    subtitle: 'Returns a single custom workflow action with the specified ID.',
    icon: hubspotLogo,
    id: 'getACustomActionAutomationVActionsAppidDefinitionid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Definition Id',
        id: 'definitionId',
        help: 'The ID of the custom workflow action.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to include archived custom actions.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,definitionId) => `/automation/v4/actions/${appId}/${definitionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all custom action functions',
    subtitle: 'Returns a list of all functions that are associated with the given custom workflow action.',
    icon: hubspotLogo,
    id: 'getAllCustomActionFunctionsAutomationVActionsAppidDefinitionidFunctions',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Definition Id',
        id: 'definitionId',
        help: 'The ID of the custom workflow action.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,definitionId) => `/automation/v4/actions/${appId}/${definitionId}/functions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a custom action function',
    subtitle: 'Returns the given function for a custom workflow action.',
    icon: hubspotLogo,
    id: 'getACustomActionFunctionAutomationVActionsAppidDefinitionidFunctionsFunctiontype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Definition Id',
        id: 'definitionId',
        help: 'The ID of the custom workflow action.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Function Type',
        id: 'functionType',
        help: 'The type of function. This determines when the function will be called.',
        type: 'select',
        value: null,
        in: 'path',
        options: [
          {
            id: 'preActionExecution',
            text: 'Pre Action Execution',
            value: 'PRE_ACTION_EXECUTION'
          },
          {
            id: 'preFetchOptions',
            text: 'Pre Fetch Options',
            value: 'PRE_FETCH_OPTIONS'
          },
          {
            id: 'postFetchOptions',
            text: 'Post Fetch Options',
            value: 'POST_FETCH_OPTIONS'
          }
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,definitionId,functionType) => `/automation/v4/actions/${appId}/${definitionId}/functions/${functionType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a custom action function',
    subtitle: 'Returns the given function for a custom workflow action.',
    icon: hubspotLogo,
    id: 'getACustomActionFunctionAutomationVActionsAppidDefinitionidFunctionsFunctiontypeFunctionid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Definition Id',
        id: 'definitionId',
        help: 'The ID of the custom workflow action.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Function Type',
        id: 'functionType',
        help: 'The type of function. This determines when the function will be called.',
        type: 'select',
        value: null,
        in: 'path',
        options: [
          {
            id: 'preActionExecution',
            text: 'Pre Action Execution',
            value: 'PRE_ACTION_EXECUTION'
          },
          {
            id: 'preFetchOptions',
            text: 'Pre Fetch Options',
            value: 'PRE_FETCH_OPTIONS'
          },
          {
            id: 'postFetchOptions',
            text: 'Post Fetch Options',
            value: 'POST_FETCH_OPTIONS'
          }
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Function Id',
        id: 'functionId',
        help: 'The ID qualifier for the function. This is used to specify which input field a function is associated with for `PRE_FETCH_OPTIONS` and `POST_FETCH_OPTIONS` function types.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,definitionId,functionType,functionId) => `/automation/v4/actions/${appId}/${definitionId}/functions/${functionType}/${functionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all revisions for a custom action',
    subtitle: 'Returns a list of revisions for a custom workflow action.',
    icon: hubspotLogo,
    id: 'getAllRevisionsForACustomActionAutomationVActionsAppidDefinitionidRevisions',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Definition Id',
        id: 'definitionId',
        help: 'The ID of the custom workflow action',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'Maximum number of results per page.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,definitionId) => `/automation/v4/actions/${appId}/${definitionId}/revisions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a revision for a custom action',
    subtitle: 'Returns the given version of a custom workflow action.',
    icon: hubspotLogo,
    id: 'getARevisionForACustomActionAutomationVActionsAppidDefinitionidRevisionsRevisionid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Definition Id',
        id: 'definitionId',
        help: 'The ID of the custom workflow action.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Revision Id',
        id: 'revisionId',
        help: 'The version of the custom workflow action.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,definitionId,revisionId) => `/automation/v4/actions/${appId}/${definitionId}/revisions/${revisionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Generate a token',
    subtitle: 'Generates a new visitor identification token. This token will be unique every time this endpoint is called, even if called with the same email address. This token is temporary and will expire after 12 hours',
    icon: hubspotLogo,
    id: 'generateATokenConversationsVVisitorIdentificationTokensCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Identification Token Generation Request.Email',
        id: 'email',
        help: 'The email of the visitor that you wish to identify',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'IdentificationTokenGenerationRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Identification Token Generation Request.First Name',
        id: 'firstName',
        help: 'The first name of the visitor that you wish to identify. This value will only be set in HubSpot for new contacts and existing contacts where first name is unknown. Optional.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'IdentificationTokenGenerationRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Identification Token Generation Request.Last Name',
        id: 'lastName',
        help: 'The last name of the visitor that you wish to identify. This value will only be set in HubSpot for new contacts and existing contacts where last name is unknown. Optional.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'IdentificationTokenGenerationRequest'
        ]
      }
    ],
    queryFunction: () => `/conversations/v3/visitor-identification/tokens/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get sample card detail response',
    subtitle: 'Returns an example card detail response. This is the payload with displayed details for a card that will be shown to a user. An app should send this in response to the data fetch request.',
    icon: hubspotLogo,
    id: 'getSampleCardDetailResponseCrmVExtensionsCardsSampleResponse',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/extensions/cards/sample-response`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get all cards',
    subtitle: 'Returns a list of cards for a given app.',
    icon: hubspotLogo,
    id: 'getAllCardsCrmVExtensionsCardsAppid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The ID of the target app.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/cards/${appId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a new card',
    subtitle: 'Defines a new card that will become active on an account when this app is installed.',
    icon: hubspotLogo,
    id: 'createANewCardCrmVExtensionsCardsAppid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Card Create Request.Title',
        id: 'title',
        help: 'The top-level title for this card. Displayed to users in the CRM UI.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CardCreateRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Card Create Request.Fetch. Card Fetch Body.Target Url',
        id: 'targetUrl',
        help: 'URL to a service endpoints that will respond with card details. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CardCreateRequest',
          'fetch',
          'CardFetchBody'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Card Create Request.Fetch. Card Fetch Body.Object Types',
        id: 'objectTypes',
        help: 'An array of CRM object types where this card should be displayed. HubSpot will call your data fetch URL whenever a user visits a record page of the types defined here.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CardCreateRequest',
          'fetch',
          'CardFetchBody'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Card Create Request.Display. Card Display Body.Properties',
        id: 'properties',
        help: 'Card display properties. These will will be rendered as \'label : value\' pairs in the card UI. See the [example card](#) in the overview docs for more details.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CardCreateRequest',
          'display',
          'CardDisplayBody'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Card Create Request.Actions. Card Actions.Base Urls',
        id: 'baseUrls',
        help: 'A list of URL prefixes that will be accepted for card action URLs. If your data fetch response includes an action URL that doesn\'t begin with one of these values, it will result in an error and the card will not be displayed.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CardCreateRequest',
          'actions',
          'CardActions'
        ]
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/cards/${appId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get a card.',
    subtitle: 'Returns the definition for a card with the given ID.',
    icon: hubspotLogo,
    id: 'getACardCrmVExtensionsCardsAppidCardid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The ID of the target app.',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Card Id',
        id: 'cardId',
        help: 'The ID of the target card.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,cardId) => `/crm/v3/extensions/cards/${appId}/${cardId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List',
    subtitle: 'Read a page of products. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsProducts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/products`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a product with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard products is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsProducts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/products`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of products by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfProductsByIdCrmVObjectsProductsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/products/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of products',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfProductsCrmVObjectsProductsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/products/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of products by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfProductsByInternalIdOrUniquePropertyValuesCrmVObjectsProductsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/products/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of products',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfProductsCrmVObjectsProductsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/products/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two products with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoProductsWithSameTypeCrmVObjectsProductsMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/products/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{productId}`. `{productId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsProductsProductid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Product Id',
        id: 'productId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (productId) => `/crm/v3/objects/products/${productId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a product by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfAProductByTypeCrmVObjectsProductsProductidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Product Id',
        id: 'productId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (productId,toObjectType) => `/crm/v3/objects/products/${productId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Retrieve all pipelines',
    subtitle: 'Return all pipelines for the object type specified by `{objectType}`.',
    icon: hubspotLogo,
    id: 'retrieveAllPipelinesCrmVPipelinesObjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType) => `/crm/v3/pipelines/${objectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a pipeline',
    subtitle: 'Create a new pipeline with the provided property values. The entire pipeline object, including its unique ID, will be returned in the response.',
    icon: hubspotLogo,
    id: 'createAPipelineCrmVPipelinesObjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Input.Label',
        id: 'label',
        help: 'A unique label used to organize pipelines in HubSpot\'s UI',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PipelineInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Input.Display Order',
        id: 'displayOrder',
        help: 'The order for displaying this pipeline. If two pipelines have a matching `displayOrder`, they will be sorted alphabetically by label.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PipelineInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Input.Stages',
        id: 'stages',
        help: 'Pipeline stage inputs used to create the new or replacement pipeline.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PipelineInput'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/pipelines/${objectType}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Return a pipeline by ID',
    subtitle: 'Return a single pipeline object identified by its unique `{pipelineId}`.',
    icon: hubspotLogo,
    id: 'returnAPipelineByIdCrmVPipelinesObjecttypePipelineid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Id',
        id: 'pipelineId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType,pipelineId) => `/crm/v3/pipelines/${objectType}/${pipelineId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Return an audit of all changes to the pipeline',
    subtitle: 'Return a reverse chronological list of all mutations that have occurred on the pipeline identified by `{pipelineId}`.',
    icon: hubspotLogo,
    id: 'returnAnAuditOfAllChangesToThePipelineCrmVPipelinesObjecttypePipelineidAudit',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Id',
        id: 'pipelineId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType,pipelineId) => `/crm/v3/pipelines/${objectType}/${pipelineId}/audit`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Return all stages of a pipeline',
    subtitle: 'Return all the stages associated with the pipeline identified by `{pipelineId}`.',
    icon: hubspotLogo,
    id: 'returnAllStagesOfAPipelineCrmVPipelinesObjecttypePipelineidStages',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Id',
        id: 'pipelineId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType,pipelineId) => `/crm/v3/pipelines/${objectType}/${pipelineId}/stages`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a pipeline stage',
    subtitle: 'Create a new stage associated with the pipeline identified by `{pipelineId}`. The entire stage object, including its unique ID, will be returned in the response.',
    icon: hubspotLogo,
    id: 'createAPipelineStageCrmVPipelinesObjecttypePipelineidStages',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Stage Input.Label',
        id: 'label',
        help: 'A label used to organize pipeline stages in HubSpot\'s UI. Each pipeline stage\'s label must be unique within that pipeline.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PipelineStageInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Stage Input.Display Order',
        id: 'displayOrder',
        help: 'The order for displaying this pipeline stage. If two pipeline stages have a matching `displayOrder`, they will be sorted alphabetically by label.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PipelineStageInput'
        ]
      }
    ],
    queryFunction: (objectType,pipelineId) => `/crm/v3/pipelines/${objectType}/${pipelineId}/stages`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Return a pipeline stage by ID',
    subtitle: 'Return the stage identified by `{stageId}` associated with the pipeline identified by `{pipelineId}`.',
    icon: hubspotLogo,
    id: 'returnAPipelineStageByIdCrmVPipelinesObjecttypePipelineidStagesStageid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Pipeline Id',
        id: 'pipelineId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Stage Id',
        id: 'stageId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType,pipelineId,stageId) => `/crm/v3/pipelines/${objectType}/${pipelineId}/stages/${stageId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Return an audit of all changes to the pipeline stage',
    subtitle: 'Return a reverse chronological list of all mutations that have occurred on the pipeline stage identified by `{stageId}`.',
    icon: hubspotLogo,
    id: 'returnAnAuditOfAllChangesToThePipelineStageCrmVPipelinesObjecttypePipelineidStagesStageidAudit',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Stage Id',
        id: 'stageId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType,pipelineId,stageId) => `/crm/v3/pipelines/${objectType}/${pipelineId}/stages/${stageId}/audit`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Endpoint for customer creation response',
    subtitle: 'Call this endpoint with the response to a customer creation request.',
    icon: hubspotLogo,
    id: 'endpointForCustomerCreationResponseCrmVExtensionsAccountingCallbackCustomerCreateRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Result Id Accounting Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ResultIdAccountingResponse'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Result Id Accounting Response.Id',
        id: 'id',
        help: 'The ID of created entity.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ResultIdAccountingResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/customer-create/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for customer search response',
    subtitle: 'Call this endpoint with the response to a customer search request.',
    icon: hubspotLogo,
    id: 'endpointForCustomerSearchResponseCrmVExtensionsAccountingCallbackCustomerSearchRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Customer Search Response External.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CustomerSearchResponseExternal'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Customer Search Response External.Customers',
        id: 'customers',
        help: 'The list of customers that matched the search criteria.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CustomerSearchResponseExternal'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/customer-search/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for exchange rate response',
    subtitle: 'Call this endpoint with the response to an exchange rate request.',
    icon: hubspotLogo,
    id: 'endpointForExchangeRateResponseCrmVExtensionsAccountingCallbackExchangeRateRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Exchange Rate Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExchangeRateResponse'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Exchange Rate Response.Exchange Rate',
        id: 'exchangeRate',
        help: 'The exchange rate between the 2 currencies',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExchangeRateResponse'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Exchange Rate Response.Source Currency Code',
        id: 'sourceCurrencyCode',
        help: 'The ISO 4217 currency code that represents the source currency of the exchange rate.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExchangeRateResponse'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Exchange Rate Response.Target Currency Code',
        id: 'targetCurrencyCode',
        help: 'The ISO 4217 currency code that represents the target currency of the exchange rate.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ExchangeRateResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/exchange-rate/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for invoice creation response',
    subtitle: 'Call this endpoint with the response to a invoice creation request.',
    icon: hubspotLogo,
    id: 'endpointForInvoiceCreationResponseCrmVExtensionsAccountingCallbackInvoiceCreateRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Result Id Accounting Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ResultIdAccountingResponse'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Result Id Accounting Response.Id',
        id: 'id',
        help: 'The ID of created entity.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ResultIdAccountingResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/invoice-create/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for PDF content of invoice',
    subtitle: 'Call this endpoint with the PDF content of a requested invoice.',
    icon: hubspotLogo,
    id: 'endpointForPdfContentOfInvoiceCrmVExtensionsAccountingCallbackInvoicePdfRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Invoice Pdf Response.Invoice',
        id: 'invoice',
        help: 'The bytes of the invoice PDF.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoicePdfResponse'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Invoice Pdf Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoicePdfResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/invoice-pdf/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for invoice search response',
    subtitle: 'Call this endpoint with the response to a invoice search request.',
    icon: hubspotLogo,
    id: 'endpointForInvoiceSearchResponseCrmVExtensionsAccountingCallbackInvoiceSearchRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Invoice Search Response.Invoices',
        id: 'invoices',
        help: 'The list of invoices that matched the search criteria.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoiceSearchResponse'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Invoice Search Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoiceSearchResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/invoice-search/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for invoice get-by-id response',
    subtitle: 'Call this endpoint with the response to a invoice get-by-id request.',
    icon: hubspotLogo,
    id: 'endpointForInvoiceGetByIdResponseCrmVExtensionsAccountingCallbackInvoicesRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Invoices Response External.Invoices',
        id: 'invoices',
        help: 'The list of invoices that were found for the request.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoicesResponseExternal'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Invoices Response External.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoicesResponseExternal'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/invoices/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for product search response',
    subtitle: 'Call this endpoint with the response to a product search request.',
    icon: hubspotLogo,
    id: 'endpointForProductSearchResponseCrmVExtensionsAccountingCallbackProductSearchRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Product Search Response.Products',
        id: 'products',
        help: 'The list of products that matched the search criteria.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ProductSearchResponse'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Product Search Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ProductSearchResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/product-search/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for taxes search response',
    subtitle: 'Call this endpoint with the response to a taxes search request.',
    icon: hubspotLogo,
    id: 'endpointForTaxesSearchResponseCrmVExtensionsAccountingCallbackTaxSearchRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Tax Search Response.Taxes',
        id: 'taxes',
        help: 'The list of taxes that matched the search criteria',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TaxSearchResponse'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Tax Search Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TaxSearchResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/tax-search/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Endpoint for terms search response',
    subtitle: 'Call this endpoint with the response to a terms search request.',
    icon: hubspotLogo,
    id: 'endpointForTermsSearchResponseCrmVExtensionsAccountingCallbackTermsRequestid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Terms Response.Terms',
        id: 'terms',
        help: 'The list of payment terms that matched the search criteria.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TermsResponse'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Terms Response.@Result',
        id: '@result',
        help: 'Designates if the response is a success (\'OK\') or failure (\'ERR\').',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TermsResponse'
        ]
      }
    ],
    queryFunction: (requestId) => `/crm/v3/extensions/accounting/callback/terms/${requestId}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get invoice data',
    subtitle: 'Returns invoice data for an Accounting account from the specified ID',
    icon: hubspotLogo,
    id: 'getInvoiceDataCrmVExtensionsAccountingInvoiceInvoiceid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Invoice Id',
        id: 'invoiceId',
        help: 'The ID of the invoice. This is the invoice ID from the external accounting system.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Account Id',
        id: 'accountId',
        help: 'The ID of the account that the invoice belongs to. This is the account ID from the external accounting system.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (invoiceId) => `/crm/v3/extensions/accounting/invoice/${invoiceId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Records an invoice payment',
    subtitle: 'Records an payment against an invoice.',
    icon: hubspotLogo,
    id: 'recordsAnInvoicePaymentCrmVExtensionsAccountingInvoiceInvoiceidPayment',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Invoice Create Payment Request.Amount Paid',
        id: 'amountPaid',
        help: 'The amount that this payment is for.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoiceCreatePaymentRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Invoice Create Payment Request.Currency Code',
        id: 'currencyCode',
        help: 'The ISO 4217 currency code that represents the currency of the payment.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoiceCreatePaymentRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Invoice Create Payment Request.Payment Date Time',
        id: 'paymentDateTime',
        help: 'The datetime that this payment was received.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoiceCreatePaymentRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Invoice Create Payment Request.External Payment Id',
        id: 'externalPaymentId',
        help: 'The id of this payment in the external accounting system.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'InvoiceCreatePaymentRequest'
        ]
      }
    ],
    queryFunction: (invoiceId) => `/crm/v3/extensions/accounting/invoice/${invoiceId}/payment`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get URL settings',
    subtitle: 'Returns the URL settings for an accounting app with the specified ID.',
    icon: hubspotLogo,
    id: 'getUrlSettingsCrmVExtensionsAccountingSettingsAppid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The ID of the accounting app. This is the identifier of the application created in your HubSpot developer portal.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/accounting/settings/${appId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Import contacts',
    subtitle: 'Imports contacts\' properties from an external accounting system to HubSpot. Import details, including property mappings, must be configured previously in HubSpot infrastructure.',
    icon: hubspotLogo,
    id: 'importContactsCrmVExtensionsAccountingSyncAppidContacts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Sync Contacts Request.Account Id',
        id: 'accountId',
        help: 'The ID of the account in the external accounting system. This is the value that will be passed as `accountId` for all outbound calls for the user from HubSpot to the external accounting system.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SyncContactsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sync Contacts Request.Contacts',
        id: 'contacts',
        help: 'A list of contacts to be imported.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SyncContactsRequest'
        ]
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/accounting/sync/${appId}/contacts`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Import products',
    subtitle: 'Imports products\' properties from an external accounting system to HubSpot. Import details, including property mappings, must be configured previously in HubSpot infrastructure.',
    icon: hubspotLogo,
    id: 'importProductsCrmVExtensionsAccountingSyncAppidProducts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Sync Products Request.Account Id',
        id: 'accountId',
        help: 'The ID of the account in the external accounting system. This is the value that will be passed as `accountId` for all outbound calls for the user from HubSpot to the external accounting system.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SyncProductsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sync Products Request.Products',
        id: 'products',
        help: 'A list of products to be imported.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SyncProductsRequest'
        ]
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/accounting/sync/${appId}/products`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List',
    subtitle: 'Read a page of companies. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsCompanies',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/companies`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a company with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard companies is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsCompanies',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/companies`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of companies by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfCompaniesByIdCrmVObjectsCompaniesBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/companies/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of companies',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfCompaniesCrmVObjectsCompaniesBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/companies/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of companies by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfCompaniesByInternalIdOrUniquePropertyValuesCrmVObjectsCompaniesBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/companies/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of companies',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfCompaniesCrmVObjectsCompaniesBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/companies/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two companies with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoCompaniesWithSameTypeCrmVObjectsCompaniesMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/companies/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{companyId}`. `{companyId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsCompaniesCompanyid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Company Id',
        id: 'companyId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (companyId) => `/crm/v3/objects/companies/${companyId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a company by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfACompanyByTypeCrmVObjectsCompaniesCompanyidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Company Id',
        id: 'companyId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (companyId,toObjectType) => `/crm/v3/objects/companies/${companyId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get calling settings',
    subtitle: 'Returns the calling extension settings configured for your app.',
    icon: hubspotLogo,
    id: 'getCallingSettingsCrmVExtensionsCallingAppidSettings',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The ID of the target app.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/calling/${appId}/settings`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Configure a calling extension',
    subtitle: 'Used to set the menu label, target iframe URL, and dimensions for your calling extension.',
    icon: hubspotLogo,
    id: 'configureACallingExtensionCrmVExtensionsCallingAppidSettings',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Settings Request.Name',
        id: 'name',
        help: 'The name of your calling service to display to users.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SettingsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Settings Request.Url',
        id: 'url',
        help: 'The URL to your phone/calling UI, built with the [Calling SDK](#).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SettingsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Settings Request.Height',
        id: 'height',
        help: 'The target height of the iframe that will contain your phone/calling UI.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SettingsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Settings Request.Width',
        id: 'width',
        help: 'The target width of the iframe that will contain your phone/calling UI.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SettingsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Settings Request.Is Ready',
        id: 'isReady',
        help: 'When true, your service will appear as an option under the *Call* action in contact records of connected accounts.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SettingsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Settings Request.Supports Custom Objects',
        id: 'supportsCustomObjects',
        help: 'When true, you are indicating that your service is compatible with engagement v2 service and can be used with custom objects.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'SettingsRequest'
        ]
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/calling/${appId}/settings`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List',
    subtitle: 'Read a page of quotes. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsQuotes',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/quotes`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a quote with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard quotes is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsQuotes',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/quotes`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of quotes by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfQuotesByIdCrmVObjectsQuotesBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/quotes/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of quotes',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfQuotesCrmVObjectsQuotesBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/quotes/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of quotes by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfQuotesByInternalIdOrUniquePropertyValuesCrmVObjectsQuotesBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/quotes/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of quotes',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfQuotesCrmVObjectsQuotesBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/quotes/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two quotes with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoQuotesWithSameTypeCrmVObjectsQuotesMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/quotes/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{quoteId}`. `{quoteId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsQuotesQuoteid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Quote Id',
        id: 'quoteId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (quoteId) => `/crm/v3/objects/quotes/${quoteId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a quote by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfAQuoteByTypeCrmVObjectsQuotesQuoteidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Quote Id',
        id: 'quoteId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (quoteId,toObjectType) => `/crm/v3/objects/quotes/${quoteId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List',
    subtitle: 'Read a page of deals. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsDeals',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/deals`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a deal with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard deals is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsDeals',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/deals`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of deals by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfDealsByIdCrmVObjectsDealsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/deals/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of deals',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfDealsCrmVObjectsDealsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/deals/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of deals by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfDealsByInternalIdOrUniquePropertyValuesCrmVObjectsDealsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/deals/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of deals',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfDealsCrmVObjectsDealsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/deals/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two deals with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoDealsWithSameTypeCrmVObjectsDealsMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/deals/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{dealId}`. `{dealId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsDealsDealid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Deal Id',
        id: 'dealId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (dealId) => `/crm/v3/objects/deals/${dealId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a deal by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfADealByTypeCrmVObjectsDealsDealidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Deal Id',
        id: 'dealId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (dealId,toObjectType) => `/crm/v3/objects/deals/${dealId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get active imports',
    subtitle: 'Returns a paged list of active imports for this account.',
    icon: hubspotLogo,
    id: 'getActiveImportsCrmVImports',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Before',
        id: 'before',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/imports/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Start a new import',
    subtitle: 'Begins importing data from the specified file resources. This uploads the corresponding file and uses the import request object to convert rows in the files to objects.',
    icon: hubspotLogo,
    id: 'startANewImportCrmVImports',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/imports/`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get the information on any import',
    subtitle: 'A complete summary of an import record, including any updates.',
    icon: hubspotLogo,
    id: 'getTheInformationOnAnyImportCrmVImportsImportid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Import Id',
        id: 'importId',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (importId) => `/crm/v3/imports/${importId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Cancel an active import',
    subtitle: 'This allows a developer to cancel an active import.',
    icon: hubspotLogo,
    id: 'cancelAnActiveImportCrmVImportsImportidCancel',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (importId) => `/crm/v3/imports/${importId}/cancel`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get all schemas',
    subtitle: 'Returns all object schemas that have been defined for your account.',
    icon: hubspotLogo,
    id: 'getAllSchemasCrmVSchemas',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/schemas`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a new schema',
    subtitle: 'Define a new object schema, along with custom properties and associations. The entire object schema, including its object type ID, properties, and associations will be returned in the response.',
    icon: hubspotLogo,
    id: 'createANewSchemaCrmVSchemas',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Schema Egg.Required Properties',
        id: 'requiredProperties',
        help: 'The names of properties that should be **required** when creating an object of this type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Object Schema Egg.Searchable Properties',
        id: 'searchableProperties',
        help: 'Names of properties that will be indexed for this object type in by HubSpot\'s product search.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Object Schema Egg.Secondary Display Properties',
        id: 'secondaryDisplayProperties',
        help: 'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Object Schema Egg.Properties',
        id: 'properties',
        help: 'Properties defined for this object type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Object Schema Egg.Associated Objects',
        id: 'associatedObjects',
        help: 'Associations defined for this object type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Object Schema Egg.Name',
        id: 'name',
        help: 'A unique name for this object. For internal use only.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Object Schema Egg.Labels. Object Type Definition Labels.Singular',
        id: 'singular',
        help: 'The word for one object. (There\u2019s no way to change this later.)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg',
          'labels',
          'ObjectTypeDefinitionLabels'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Object Schema Egg.Labels. Object Type Definition Labels.Plural',
        id: 'plural',
        help: 'The word for multiple objects. (There\u2019s no way to change this later.)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg',
          'labels',
          'ObjectTypeDefinitionLabels'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Object Schema Egg.Primary Display Property',
        id: 'primaryDisplayProperty',
        help: 'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'ObjectSchemaEgg'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/schemas`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get an existing schema',
    subtitle: 'Returns an existing object schema.',
    icon: hubspotLogo,
    id: 'getAnExistingSchemaCrmVSchemasObjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        help: 'Fully qualified name or object type ID of your schema.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType) => `/crm/v3/schemas/${objectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an association',
    subtitle: 'Defines a new association between the primary schema\'s object type and other object types.',
    icon: hubspotLogo,
    id: 'createAnAssociationCrmVSchemasObjecttypeAssociations',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Association Definition Egg.From Object Type Id',
        id: 'fromObjectTypeId',
        help: 'ID of the primary object type to link from.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AssociationDefinitionEgg'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Association Definition Egg.To Object Type Id',
        id: 'toObjectTypeId',
        help: 'ID of the target object type ID to link to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AssociationDefinitionEgg'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Association Definition Egg.Name',
        id: 'name',
        help: 'A unique name for this association.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AssociationDefinitionEgg'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/schemas/${objectType}/associations`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read all properties',
    subtitle: 'Read all existing properties for the specified object type and HubSpot account.',
    icon: hubspotLogo,
    id: 'readAllPropertiesCrmVPropertiesObjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: (objectType) => `/crm/v3/properties/${objectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a property',
    subtitle: 'Create and return a copy of a new property for the specified object type.',
    icon: hubspotLogo,
    id: 'createAPropertyCrmVPropertiesObjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Property Create.Name',
        id: 'name',
        help: 'The internal property name, which must be used when referencing the property via the API.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Property Create.Label',
        id: 'label',
        help: 'A human-readable property label that will be shown in HubSpot.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Property Create.Type',
        id: 'type',
        help: 'The data type of the property.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Property Create.Field Type',
        id: 'fieldType',
        help: 'Controls how the property appears in HubSpot.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Property Create.Group Name',
        id: 'groupName',
        help: 'The name of the property group the property belongs to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property Create.Description',
        id: 'description',
        help: 'A description of the property that will be shown as help text in HubSpot.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property Create.Options',
        id: 'options',
        help: 'A list of valid options for the property. This field is required for enumerated properties.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property Create.Display Order',
        id: 'displayOrder',
        help: 'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property Create.Has Unique Value',
        id: 'hasUniqueValue',
        help: 'Whether or not the property\'s value must be unique. Once set, this can\'t be changed.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property Create.Hidden',
        id: 'hidden',
        help: 'If true, the property won\'t be visible and can\'t be used in HubSpot.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property Create.Form Field',
        id: 'formField',
        help: 'Whether or not the property can be used in a HubSpot form.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyCreate'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/properties/${objectType}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of properties',
    subtitle: 'Archive a provided list of properties. This method will return a 204 No Content response on success regardless of the initial state of the property (e.g. active, already archived, non-existent).',
    icon: hubspotLogo,
    id: 'archiveABatchOfPropertiesCrmVPropertiesObjecttypeBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Property Name.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputPropertyName'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/properties/${objectType}/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of properties',
    subtitle: 'Create a batch of properties using the same rules as when creating an individual property.',
    icon: hubspotLogo,
    id: 'createABatchOfPropertiesCrmVPropertiesObjecttypeBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Property Create.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputPropertyCreate'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/properties/${objectType}/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of properties',
    subtitle: 'Read a provided list of properties.',
    icon: hubspotLogo,
    id: 'readABatchOfPropertiesCrmVPropertiesObjecttypeBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Property Name.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputPropertyName'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Property Name.Archived',
        id: 'archived',
        help: '',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputPropertyName'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/properties/${objectType}/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read all property groups',
    subtitle: 'Read all existing property groups for the specified object type and HubSpot account.',
    icon: hubspotLogo,
    id: 'readAllPropertyGroupsCrmVPropertiesObjecttypeGroups',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType) => `/crm/v3/properties/${objectType}/groups`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a property group',
    subtitle: 'Create and return a copy of a new property group.',
    icon: hubspotLogo,
    id: 'createAPropertyGroupCrmVPropertiesObjecttypeGroups',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Property Group Create.Name',
        id: 'name',
        help: 'The internal property group name, which must be used when referencing the property group via the API.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyGroupCreate'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Property Group Create.Label',
        id: 'label',
        help: 'A human-readable label that will be shown in HubSpot.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyGroupCreate'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Property Group Create.Display Order',
        id: 'displayOrder',
        help: 'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PropertyGroupCreate'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/properties/${objectType}/groups`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a property group',
    subtitle: 'Read a property group identified by {groupName}.',
    icon: hubspotLogo,
    id: 'readAPropertyGroupCrmVPropertiesObjecttypeGroupsGroupname',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Group Name',
        id: 'groupName',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (objectType,groupName) => `/crm/v3/properties/${objectType}/groups/${groupName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Read a property',
    subtitle: 'Read a property identified by {propertyName}.',
    icon: hubspotLogo,
    id: 'readAPropertyCrmVPropertiesObjecttypePropertyname',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Property Name',
        id: 'propertyName',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: (objectType,propertyName) => `/crm/v3/properties/${objectType}/${propertyName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Archive a batch of associations',
    subtitle: 'Remove the associations between all pairs of objects identified in the request body.',
    icon: hubspotLogo,
    id: 'archiveABatchOfAssociationsCrmVAssociationsFromobjecttypeToobjecttypeBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Public Association.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputPublicAssociation'
        ]
      }
    ],
    queryFunction: (fromObjectType,toObjectType) => `/crm/v3/associations/${fromObjectType}/${toObjectType}/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of associations',
    subtitle: 'Associate all pairs of objects identified in the request body.',
    icon: hubspotLogo,
    id: 'createABatchOfAssociationsCrmVAssociationsFromobjecttypeToobjecttypeBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Public Association.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputPublicAssociation'
        ]
      }
    ],
    queryFunction: (fromObjectType,toObjectType) => `/crm/v3/associations/${fromObjectType}/${toObjectType}/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of associations',
    subtitle: 'Get the IDs of all `{toObjectType}` objects associated with those specified in the request body.',
    icon: hubspotLogo,
    id: 'readABatchOfAssociationsCrmVAssociationsFromobjecttypeToobjecttypeBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputPublicObjectId'
        ]
      }
    ],
    queryFunction: (fromObjectType,toObjectType) => `/crm/v3/associations/${fromObjectType}/${toObjectType}/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List association types',
    subtitle: 'List all the valid association types available between two object types',
    icon: hubspotLogo,
    id: 'listAssociationTypesCrmVAssociationsFromobjecttypeToobjecttypeTypes',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'From Object Type',
        id: 'fromObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (fromObjectType,toObjectType) => `/crm/v3/associations/${fromObjectType}/${toObjectType}/types`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a page of owners',
    subtitle: null,
    icon: hubspotLogo,
    id: 'getAPageOfOwnersCrmVOwners',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Email',
        id: 'email',
        help: 'Filter by email address (optional)',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '100',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/owners/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Read an owner by given `id` or `userId`',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readAnOwnerByGivenIdOrUseridCrmVOwnersOwnerid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Owner Id',
        id: 'ownerId',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        type: 'select',
        value: 'id',
        in: 'query',
        options: [
          {
            id: 'id',
            text: 'Id',
            value: 'id'
          },
          {
            id: 'userId',
            text: 'User Id',
            value: 'userId'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: (ownerId) => `/crm/v3/owners/${ownerId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a single event',
    subtitle: 'Creates an instance of a timeline event based on an event template. Once created, this event is immutable on the object timeline and cannot be modified. If the event template was configured to update object properties via `objectPropertyName`, this call will also attempt to updates those properties, or add them if they don\'t exist.',
    icon: hubspotLogo,
    id: 'createASingleEventCrmVTimelineEvents',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event.Event Template Id',
        id: 'eventTemplateId',
        help: 'The event template ID.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event.Timeline I Frame. Timeline Event I Frame.Link Label',
        id: 'linkLabel',
        help: 'The text displaying the link that will display the iframe.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent',
          'timelineIFrame',
          'TimelineEventIFrame'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event.Timeline I Frame. Timeline Event I Frame.Header Label',
        id: 'headerLabel',
        help: 'The label of the modal window that displays the iframe contents.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent',
          'timelineIFrame',
          'TimelineEventIFrame'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event.Timeline I Frame. Timeline Event I Frame.Url',
        id: 'url',
        help: 'The URI of the iframe contents.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent',
          'timelineIFrame',
          'TimelineEventIFrame'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event.Timeline I Frame. Timeline Event I Frame.Width',
        id: 'width',
        help: 'The width of the modal window in pixels.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent',
          'timelineIFrame',
          'TimelineEventIFrame'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event.Timeline I Frame. Timeline Event I Frame.Height',
        id: 'height',
        help: 'The height of the modal window in pixels.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent',
          'timelineIFrame',
          'TimelineEventIFrame'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event.Email',
        id: 'email',
        help: 'The email address used for contact-specific events. This can be used to identify existing contacts, create new ones, or change the email for an existing contact (if paired with the `objectId`).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event.Object Id',
        id: 'objectId',
        help: 'The CRM object identifier. This is required for every event other than contacts (where utk or email can be used).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event.Utk',
        id: 'utk',
        help: 'Use the `utk` parameter to associate an event with a contact by `usertoken`. This is recommended if you don\'t know a user\'s email, but have an identifying user token in your cookie.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event.Domain',
        id: 'domain',
        help: 'The event domain (often paired with utk).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event.Timestamp',
        id: 'timestamp',
        help: 'The time the event occurred. If not passed in, the curren time will be assumed. This is used to determine where an event is shown on a CRM object\'s timeline.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event.Id',
        id: 'id',
        help: 'Identifier for the event. This is optional, and we recommend you do not pass this in. We will create one for you if you omit this. You can also use `{{uuid}}` anywhere in the ID to generate a unique string, guaranteeing uniqueness.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEvent'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/timeline/events`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Creates multiple events',
    subtitle: 'Creates multiple instances of timeline events based on an event template. Once created, these event are immutable on the object timeline and cannot be modified. If the event template was configured to update object properties via `objectPropertyName`, this call will also attempt to updates those properties, or add them if they don\'t exist.',
    icon: hubspotLogo,
    id: 'createsMultipleEventsCrmVTimelineEventsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Timeline Event.Inputs',
        id: 'inputs',
        help: 'A collection of timeline events we want to create.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputTimelineEvent'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/timeline/events/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Gets the event',
    subtitle: 'This returns the previously created event. It contains all existing info for the event, but not necessarily the CRM object.',
    icon: hubspotLogo,
    id: 'getsTheEventCrmVTimelineEventsEventtemplateidEventid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Event Template Id',
        id: 'eventTemplateId',
        help: 'The event template ID.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Event Id',
        id: 'eventId',
        help: 'The event ID.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (eventTemplateId,eventId) => `/crm/v3/timeline/events/${eventTemplateId}/${eventId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Gets the detailTemplate as rendered',
    subtitle: 'This will take the `detailTemplate` from the event template and return an object rendering the specified event. If the template references `extraData` that isn\'t found in the event, it will be ignored and we\'ll render without it.',
    icon: hubspotLogo,
    id: 'getsTheDetailtemplateAsRenderedCrmVTimelineEventsEventtemplateidEventidDetail',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Event Template Id',
        id: 'eventTemplateId',
        help: 'The event template ID.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Event Id',
        id: 'eventId',
        help: 'The event ID.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (eventTemplateId,eventId) => `/crm/v3/timeline/events/${eventTemplateId}/${eventId}/detail`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Renders the header or detail as HTML',
    subtitle: 'This will take either the `headerTemplate` or `detailTemplate` from the event template and render for the specified event as HTML. If the template references `extraData` that isn\'t found in the event, it will be ignored and we\'ll render without it.',
    icon: hubspotLogo,
    id: 'rendersTheHeaderOrDetailAsHtmlCrmVTimelineEventsEventtemplateidEventidRender',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Event Template Id',
        id: 'eventTemplateId',
        help: 'The event template ID.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Event Id',
        id: 'eventId',
        help: 'The event ID.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Detail',
        id: 'detail',
        help: 'Set to \'true\', we want to render the `detailTemplate` instead of the `headerTemplate`.',
        type: 'boolean',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (eventTemplateId,eventId) => `/crm/v3/timeline/events/${eventTemplateId}/${eventId}/render`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all event templates for your app',
    subtitle: 'Use this to list all event templates owned by your app.',
    icon: hubspotLogo,
    id: 'listAllEventTemplatesForYourAppCrmVTimelineAppidEventTemplates',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The ID of the target app.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId) => `/crm/v3/timeline/${appId}/event-templates`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create an event template for your app',
    subtitle: 'Event templates define the general structure for a custom timeline event. This includes formatted copy for its heading and details, as well as any custom property definitions. The event could be something like viewing a video, registering for a webinar, or filling out a survey. A single app can define multiple event templates.\n\nEvent templates will be created for contacts by default, but they can be created for companies, tickets, and deals as well.\n\nEach event template contains its own set of tokens and `Markdown` templates. These tokens can be associated with any CRM object properties via the `objectPropertyName` field to fully build out CRM objects.\n\nYou must create an event template before you can create events.',
    icon: hubspotLogo,
    id: 'createAnEventTemplateForYourAppCrmVTimelineAppidEventTemplates',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event Template Create Request.Name',
        id: 'name',
        help: 'The template name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateCreateRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event Template Create Request.Tokens',
        id: 'tokens',
        help: 'A collection of tokens that can be used as custom properties on the event and to create fully fledged CRM objects.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateCreateRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event Template Create Request.Object Type',
        id: 'objectType',
        help: 'The type of CRM object this template is for. [Contacts, companies, tickets, and deals] are supported.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateCreateRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event Template Create Request.Header Template',
        id: 'headerTemplate',
        help: 'This uses Markdown syntax with Handlebars and event-specific data to render HTML on a timeline as a header.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateCreateRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event Template Create Request.Detail Template',
        id: 'detailTemplate',
        help: 'This uses Markdown syntax with Handlebars and event-specific data to render HTML on a timeline when you expand the details.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateCreateRequest'
        ]
      }
    ],
    queryFunction: (appId) => `/crm/v3/timeline/${appId}/event-templates`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Gets a specific event template for your app',
    subtitle: 'View the current state of a specific template and its tokens.',
    icon: hubspotLogo,
    id: 'getsASpecificEventTemplateForYourAppCrmVTimelineAppidEventTemplatesEventtemplateid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Event Template Id',
        id: 'eventTemplateId',
        help: 'The event template ID.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The ID of the target app.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId,eventTemplateId) => `/crm/v3/timeline/${appId}/event-templates/${eventTemplateId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Adds a token to an existing event template',
    subtitle: 'Once you\'ve defined an event template, it\'s likely that you\'ll want to define tokens for it as well. You can do this on the event template itself or update individual tokens here.\n\nEvent type tokens allow you to attach custom data to events displayed in a timeline or used for list segmentation.\n\nYou can also use `objectPropertyName` to associate any CRM object properties. This will allow you to fully build out CRM objects.\n\nToken names should be unique across the template.',
    icon: hubspotLogo,
    id: 'addsATokenToAnExistingEventTemplateCrmVTimelineAppidEventTemplatesEventtemplateidTokens',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event Template Token.Label',
        id: 'label',
        help: 'Used for list segmentation and reporting.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateToken'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event Template Token.Options',
        id: 'options',
        help: 'If type is `enumeration`, we should have a list of options to choose from.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateToken'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event Template Token.Name',
        id: 'name',
        help: 'The name of the token referenced in the templates. This must be unique for the specific template. It may only contain alphanumeric characters, periods, dashes, or underscores (. - _).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateToken'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Timeline Event Template Token.Type',
        id: 'type',
        help: 'The data type of the token. You can currently choose from [string, number, date, enumeration].',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateToken'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event Template Token.Object Property Name',
        id: 'objectPropertyName',
        help: 'The name of the CRM object property. This will populate the CRM object property associated with the event. With enough of these, you can fully build CRM objects via the Timeline API.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateToken'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event Template Token.Created At',
        id: 'createdAt',
        help: 'The date and time that the Event Template Token was created, as an ISO 8601 timestamp. Will be null if the template was created before Feb 18th, 2020.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateToken'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Timeline Event Template Token.Updated At',
        id: 'updatedAt',
        help: 'The date and time that the Event Template Token was last updated, as an ISO 8601 timestamp. Will be null if the template was created before Feb 18th, 2020.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'TimelineEventTemplateToken'
        ]
      }
    ],
    queryFunction: (appId,eventTemplateId) => `/crm/v3/timeline/${appId}/event-templates/${eventTemplateId}/tokens`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List',
    subtitle: 'Read a page of contacts. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsContacts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/contacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a contact with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard contacts is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsContacts',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/contacts`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of contacts by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfContactsByIdCrmVObjectsContactsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/contacts/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of contacts',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfContactsCrmVObjectsContactsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/contacts/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of contacts by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfContactsByInternalIdOrUniquePropertyValuesCrmVObjectsContactsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/contacts/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of contacts',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfContactsCrmVObjectsContactsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/contacts/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'GDPR DELETE',
    subtitle: 'Permanently delete a contact and all associated content to follow GDPR. Use optional property \'idProperty\' set to \'email\' to identify contact by email address. If email address is not found, the email address will be added to a blocklist and prevent it from being used in the future.',
    icon: hubspotLogo,
    id: 'gdprDeleteCrmVObjectsContactsGdprDelete',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Gdpr Delete Input.Object Id',
        id: 'objectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicGdprDeleteInput'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Gdpr Delete Input.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicGdprDeleteInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/contacts/gdpr-delete`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two contacts with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoContactsWithSameTypeCrmVObjectsContactsMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/contacts/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{contactId}`. `{contactId}` refers to the internal object ID.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsContactsContactid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Contact Id',
        id: 'contactId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: (contactId) => `/crm/v3/objects/contacts/${contactId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a contact by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfAContactByTypeCrmVObjectsContactsContactidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Contact Id',
        id: 'contactId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (contactId,toObjectType) => `/crm/v3/objects/contacts/${contactId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List',
    subtitle: 'Read a page of feedback submissions. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsFeedbackSubmissions',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/feedback_submissions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a feedback submission with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard feedback submissions is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsFeedbackSubmissions',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/feedback_submissions`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of feedback submissions by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfFeedbackSubmissionsByIdCrmVObjectsFeedbackSubmissionsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/feedback_submissions/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of feedback submissions',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfFeedbackSubmissionsCrmVObjectsFeedbackSubmissionsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/feedback_submissions/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of feedback submissions by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfFeedbackSubmissionsByInternalIdOrUniquePropertyValuesCrmVObjectsFeedbackSubmissionsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/feedback_submissions/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of feedback submissions',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfFeedbackSubmissionsCrmVObjectsFeedbackSubmissionsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/feedback_submissions/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two feedback submissions with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoFeedbackSubmissionsWithSameTypeCrmVObjectsFeedbackSubmissionsMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/feedback_submissions/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{feedbackSubmissionId}`. `{feedbackSubmissionId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsFeedbackSubmissionsFeedbacksubmissionid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Feedback Submission Id',
        id: 'feedbackSubmissionId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (feedbackSubmissionId) => `/crm/v3/objects/feedback_submissions/${feedbackSubmissionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a feedback submission by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfAFeedbackSubmissionByTypeCrmVObjectsFeedbackSubmissionsFeedbacksubmissionidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Feedback Submission Id',
        id: 'feedbackSubmissionId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (feedbackSubmissionId,toObjectType) => `/crm/v3/objects/feedback_submissions/${feedbackSubmissionId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List',
    subtitle: 'Read a page of objects. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsObjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a CRM object with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard objects is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsObjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of objects by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfObjectsByIdCrmVObjectsObjecttypeBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of objects',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfObjectsCrmVObjectsObjecttypeBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of objects by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfObjectsByInternalIdOrUniquePropertyValuesCrmVObjectsObjecttypeBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of objects',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfObjectsCrmVObjectsObjecttypeBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'GDPR DELETE',
    subtitle: 'Permanently delete a contact and all associated content to follow GDPR. Use optional property \'idProperty\' set to \'email\' to identify contact by email address. If email address is not found, the email address will be added to a blocklist and prevent it from being used in the future.',
    icon: hubspotLogo,
    id: 'gdprDeleteCrmVObjectsObjecttypeGdprDelete',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Gdpr Delete Input.Object Id',
        id: 'objectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicGdprDeleteInput'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Public Gdpr Delete Input.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicGdprDeleteInput'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}/gdpr-delete`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two objects with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoObjectsWithSameTypeCrmVObjectsObjecttypeMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: (objectType) => `/crm/v3/objects/${objectType}/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsObjecttypeObjectid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (objectType,objectId) => `/crm/v3/objects/${objectType}/${objectId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of an object by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfAnObjectByTypeCrmVObjectsObjecttypeObjectidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Object Type',
        id: 'objectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Object Id',
        id: 'objectId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (objectType,objectId,toObjectType) => `/crm/v3/objects/${objectType}/${objectId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get settings',
    subtitle: 'Return the settings for a video conference application with the specified ID.',
    icon: hubspotLogo,
    id: 'getSettingsCrmVExtensionsVideoconferencingSettingsAppid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'appId',
        help: 'The ID of the video conference application. This is the identifier of the application created in your HubSpot developer portal.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (appId) => `/crm/v3/extensions/videoconferencing/settings/${appId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List',
    subtitle: 'Read a page of tickets. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsTickets',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/tickets`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a ticket with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard tickets is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsTickets',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/tickets`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of tickets by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfTicketsByIdCrmVObjectsTicketsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/tickets/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of tickets',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfTicketsCrmVObjectsTicketsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/tickets/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of tickets by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfTicketsByInternalIdOrUniquePropertyValuesCrmVObjectsTicketsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/tickets/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of tickets',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfTicketsCrmVObjectsTicketsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/tickets/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two tickets with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoTicketsWithSameTypeCrmVObjectsTicketsMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/tickets/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{ticketId}`. `{ticketId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsTicketsTicketid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticketId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (ticketId) => `/crm/v3/objects/tickets/${ticketId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a ticket by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfATicketByTypeCrmVObjectsTicketsTicketidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Ticket Id',
        id: 'ticketId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (ticketId,toObjectType) => `/crm/v3/objects/tickets/${ticketId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List',
    subtitle: 'Read a page of line items. Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'listCrmVObjectsLineItems',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '10',
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      }
    ],
    queryFunction: () => `/crm/v3/objects/line_items`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create',
    subtitle: 'Create a line item with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard line items is provided.',
    icon: hubspotLogo,
    id: 'createCrmVObjectsLineItems',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [],
    queryFunction: () => `/crm/v3/objects/line_items`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Archive a batch of line items by ID',
    subtitle: null,
    icon: hubspotLogo,
    id: 'archiveABatchOfLineItemsByIdCrmVObjectsLineItemsBatchArchive',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/line_items/batch/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Create a batch of line items',
    subtitle: null,
    icon: hubspotLogo,
    id: 'createABatchOfLineItemsCrmVObjectsLineItemsBatchCreate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/line_items/batch/create`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read a batch of line items by internal ID, or unique property values',
    subtitle: null,
    icon: hubspotLogo,
    id: 'readABatchOfLineItemsByInternalIdOrUniquePropertyValuesCrmVObjectsLineItemsBatchRead',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties',
        id: 'properties',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Properties With History',
        id: 'propertiesWithHistory',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Read Input Simple Public Object Id.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Batch Read Input Simple Public Object Id.Id Property',
        id: 'idProperty',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchReadInputSimplePublicObjectId'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/line_items/batch/read`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Update a batch of line items',
    subtitle: null,
    icon: hubspotLogo,
    id: 'updateABatchOfLineItemsCrmVObjectsLineItemsBatchUpdate',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Input Simple Public Object Batch Input.Inputs',
        id: 'inputs',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'BatchInputSimplePublicObjectBatchInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/line_items/batch/update`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two line items with same type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'mergeTwoLineItemsWithSameTypeCrmVObjectsLineItemsMerge',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Primary Object Id',
        id: 'primaryObjectId',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Public Merge Input.Object Id To Merge',
        id: 'objectIdToMerge',
        help: '',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'PublicMergeInput'
        ]
      }
    ],
    queryFunction: () => `/crm/v3/objects/line_items/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read',
    subtitle: 'Read an Object identified by `{lineItemId}`. `{lineItemId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    icon: hubspotLogo,
    id: 'readCrmVObjectsLineItemsLineitemid',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Line Item Id',
        id: 'lineItemId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties',
        id: 'properties',
        help: 'A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Properties With History',
        id: 'propertiesWithHistory',
        help: 'A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Associations',
        id: 'associations',
        help: 'A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Archived',
        id: 'archived',
        help: 'Whether to return only results that have been archived.',
        type: 'boolean',
        value: false,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Id Property',
        id: 'idProperty',
        help: 'The name of a property whose values are unique for this object type',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (lineItemId) => `/crm/v3/objects/line_items/${lineItemId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List associations of a line item by type',
    subtitle: null,
    icon: hubspotLogo,
    id: 'listAssociationsOfALineItemByTypeCrmVObjectsLineItemsLineitemidAssociationsToobjecttype',
    backButtonId: 'hubspot',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Line Item Id',
        id: 'lineItemId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'To Object Type',
        id: 'toObjectType',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to display per page.',
        type: 'number',
        value: '500',
        in: 'query'
      }
    ],
    queryFunction: (lineItemId,toObjectType) => `/crm/v3/objects/line_items/${lineItemId}/associations/${toObjectType}`,
    keys: [],
    method: 'get'
  }
];

export const insert = {
  title: 'Hubspot',
  subtitle: 'These APIs allow you to specify URLs that can be used to interact with a video conferencing application, to allow HubSpot to add video conference links to meeting requests with contacts.',
  icon: hubspotLogo,
  id: 'hubspot',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
