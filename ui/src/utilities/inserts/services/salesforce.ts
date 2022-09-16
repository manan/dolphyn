/* eslint-disable */
import salesforceLogo from '@/assets/logos/salesforce.svg';

const parameters = {};

export const actions = [
  {
    title: 'Create Async Query',
    subtitle: null,
    icon: salesforceLogo,
    id: 'createAsyncQueryServicesDataVVersionAsyncQueries',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/async-queries`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Async Query Info',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getAsyncQueryInfoServicesDataVVersionAsyncQueriesJobid',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/data/v${version}/async-queries/${jobid}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Refresh Token',
    subtitle: null,
    icon: salesforceLogo,
    id: 'refreshTokenServicesOauthToken',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/oauth2/token`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Web Server Flow 1',
    subtitle: null,
    icon: salesforceLogo,
    id: 'webServerFlowServicesOauthAuthorize',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Response Type',
        id: 'response_type',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Client Id',
        id: 'client_id',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Redirect Uri',
        id: 'redirect_uri',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Scope',
        id: 'scope',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/services/oauth2/authorize`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Revoke Token',
    subtitle: null,
    icon: salesforceLogo,
    id: 'revokeTokenServicesOauthRevoke',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/oauth2/revoke`,
    keys: [],
    method: 'post'
  },
  {
    title: 'OpenID Connect Discovery Endpoint',
    subtitle: null,
    icon: salesforceLogo,
    id: 'openidConnectDiscoveryEndpointWellKnownOpenidConfiguration',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/.well-known/openid-configuration`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Authentication Configuration Endpoint',
    subtitle: null,
    icon: salesforceLogo,
    id: 'authenticationConfigurationEndpointWellKnownAuthConfiguration',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/.well-known/auth-configuration`,
    keys: [],
    method: 'get'
  },
  {
    title: 'User Info',
    subtitle: null,
    icon: salesforceLogo,
    id: 'userInfoServicesOauthUserinfo',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/oauth2/userinfo`,
    keys: [],
    method: 'get'
  },
  {
    title: 'OpenID Connect Token Introspection Endpoint',
    subtitle: null,
    icon: salesforceLogo,
    id: 'openidConnectTokenIntrospectionEndpointServicesOauthIntrospect',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/oauth2/introspect`,
    keys: [],
    method: 'post'
  },
  {
    title: 'OpenID Connect Dynamic Client Registration Endpoint',
    subtitle: null,
    icon: salesforceLogo,
    id: 'openidConnectDynamicClientRegistrationEndpointServicesOauthRegister',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/oauth2/register`,
    keys: [],
    method: 'post'
  },
  {
    title: 'SOAP Login',
    subtitle: 'Logs in to the login server and starts a client session.\n\nMake sure to set the `url`, `username`, `password` and `secretToken` environment variables before sending this request.\nOn success, the request will automatically collect your authentication token for later use.',
    icon: salesforceLogo,
    id: 'soapLoginServicesSoapUVersion',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/Soap/u/${version}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Salesforce Keys',
    subtitle: null,
    icon: salesforceLogo,
    id: 'salesforceKeysIdKeys',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/id/keys`,
    keys: [],
    method: 'get'
  },
  {
    title: 'ID Token',
    subtitle: null,
    icon: salesforceLogo,
    id: 'idTokenIdOrgidUserid',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: ' Orgid',
        id: '_orgId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Userid',
        id: '_userId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (orgid,userid) => `/id/${orgid}/${userid}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Job Info Query',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getJobInfoQueryServicesDataVVersionJobsQueryJobid',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/data/v${version}/jobs/query/${jobid}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Job Query Result',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getJobQueryResultServicesDataVVersionJobsQueryJobidResults',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/data/v${version}/jobs/query/${jobid}/results`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get All Query Jobs',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getAllQueryJobsServicesDataVVersionJobsQuery',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Is Pk Chunking Enabled',
        id: 'isPkChunkingEnabled',
        help: 'If set to true, the request only returns information about jobs where PK Chunking is enabled',
        type: 'boolean',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Job Type',
        id: 'jobType',
        help: 'BigObjectIngest Classic V2Query',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Concurrency Mode',
        id: 'concurrencyMode',
        help: 'serial parallel',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Query Locator',
        id: 'queryLocator',
        help: 'use the value from the nextRecordsUrl from the previous set',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/jobs/query`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create job Query',
    subtitle: null,
    icon: salesforceLogo,
    id: 'createJobQueryServicesDataVVersionJobsQuery',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/jobs/query`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Bulk Create Job',
    subtitle: null,
    icon: salesforceLogo,
    id: 'bulkCreateJobServicesAsyncVersionJob',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/async/${version}/job`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Bulk Spec',
    subtitle: null,
    icon: salesforceLogo,
    id: 'bulkSpecServicesAsyncVersionJobJobidSpec',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,jobid) => `/services/async/${version}/job/${jobid}/spec`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Bulk Create Batch',
    subtitle: null,
    icon: salesforceLogo,
    id: 'bulkCreateBatchServicesAsyncVersionJobJobidBatch',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,jobid) => `/services/async/${version}/job/${jobid}/batch`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Bulk Check Batch Status',
    subtitle: null,
    icon: salesforceLogo,
    id: 'bulkCheckBatchStatusServicesAsyncVersionJobJobidBatch',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/async/${version}/job/${jobid}/batch`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Bulk Close Job',
    subtitle: null,
    icon: salesforceLogo,
    id: 'bulkCloseJobServicesAsyncVersionJobJobid',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,jobid) => `/services/async/${version}/job/${jobid}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Bulk Retrieve Batch Result',
    subtitle: null,
    icon: salesforceLogo,
    id: 'bulkRetrieveBatchResultServicesAsyncVersionJobJobidBatchBatchidResult',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Batchid',
        id: '_batchId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid,batchid) => `/services/async/${version}/job/${jobid}/batch/${batchid}/result`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Bulk Retrieve Batch Result Data',
    subtitle: null,
    icon: salesforceLogo,
    id: 'bulkRetrieveBatchResultDataServicesAsyncVersionJobJobidBatchBatchidResultBatchresultid',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Batchid',
        id: '_batchId',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Batch Result Id',
        id: 'batchResultId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid,batchid,batchResultId) => `/services/async/${version}/job/${jobid}/batch/${batchid}/result/${batchResultId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create job',
    subtitle: null,
    icon: salesforceLogo,
    id: 'createJobServicesDataVVersionJobsIngest',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/jobs/ingest`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get All Jobs',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getAllJobsServicesDataVVersionJobsIngest',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/jobs/ingest`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Job Info',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getJobInfoServicesDataVVersionJobsIngestJobid',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/data/v${version}/jobs/ingest/${jobid}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Job Successful Record Results',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getJobSuccessfulRecordResultsServicesDataVVersionJobsIngestJobidSuccessfulresults',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/data/v${version}/jobs/ingest/${jobid}/successfulResults`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Job Failed Record Results',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getJobFailedRecordResultsServicesDataVVersionJobsIngestJobidFailedresults',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/data/v${version}/jobs/ingest/${jobid}/failedResults`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Job Unprocessed Record Results',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getJobUnprocessedRecordResultsServicesDataVVersionJobsIngestJobidUnprocessedrecords',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: ' Jobid',
        id: '_jobId',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,jobid) => `/services/data/v${version}/jobs/ingest/${jobid}/unprocessedrecords`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Composite',
    subtitle: 'Executes a series of REST API requests in a single call. You can use the output of one request as the input to a subsequent request. The response bodies and HTTP statuses of the requests are returned in a single response body. The entire request counts as a single call toward your API limits.\nThe requests in a composite call are called subrequests. All subrequests are executed in the context of the same user. In a subrequest\u2019s body, you specify a reference ID that maps to the subrequest\u2019s response. You can then refer to the ID in the url or body fields of later subrequests by using a JavaScript-like reference notation.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm',
    icon: salesforceLogo,
    id: 'compositeServicesDataVVersionComposite',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/composite/`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Composite Graph',
    subtitle: 'Composite graphs provide an enhanced way to perform composite requests, which execute a series of REST API requests in a single call.\nRegular composite requests allow you to execute a series of REST API requests in a single call. And you can use the output of one request as the input to a subsequent request.\n\nComposite graphs extend this by allowing you to assemble a more complicated and complete series of related objects and records.\n\nComposite graphs also enable you to ensure that the steps in a given set of operations are either all completed or all not completed. This avoids requiring you to check for a mix of successful and unsuccessful results.\n\nRegular composite requests have a limit of 25 subrequests. Composite graphs increase this limit to 500. This gives a single API call much greater power.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_graph_introduction.htm',
    icon: salesforceLogo,
    id: 'compositeGraphServicesDataVVersionCompositeGraph',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/composite/graph`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Batch',
    subtitle: 'Executes up to 25 subrequests in a single request. The response bodies and HTTP statuses of the subrequests in the batch are returned in a single response body. Each subrequest counts against rate limits.\nThe requests in a batch are called subrequests. All subrequests are executed in the context of the same user. Subrequests are independent, and you can\u2019t pass information between them. Subrequests execute serially in their order in the request body. When a subrequest executes successfully, it commits its data. Commits are reflected in the output of later subrequests. If a subrequest fails, commits made by previous subrequests are not rolled back. If a batch request doesn\u2019t complete within 10 minutes, the batch times out and the remaining subrequests aren\u2019t executed.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_batch.htm',
    icon: salesforceLogo,
    id: 'batchServicesDataVVersionCompositeBatch',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/composite/batch`,
    keys: [],
    method: 'post'
  },
  {
    title: 'SObject Tree',
    subtitle: 'Creates one or more sObject trees with root records of the specified type. An sObject tree is a collection of nested, parent-child records with a single root record.\nIn the request data, you supply the record hierarchies, required and optional field values, each record\u2019s type, and a reference ID for each record. Upon success, the response contains the IDs of the created records. If an error occurs while creating a record, the entire request fails. In this case, the response contains only the reference ID of the record that caused the error and the error information.\n\nThe request can contain the following:\nUp to a total of 200 records across all trees\nUp to five records of different types\nSObject trees up to five levels deep\nBecause an sObject tree can contain a single record, you can use this resource to create up to 200 unrelated records of the same type.\n\nWhen the request is processed and records are created, triggers, processes, and workflow rules fire separately for each of the following groups of records.\nRoot records across all sObject trees in the request\nAll second-level records of the same type\u2014for example, second-level Contacts across all sObject trees in the request\nAll third-level records of the same type\nAll fourth-level records of the same type\nAll fifth-level records of the same type\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobject_tree.htm',
    icon: salesforceLogo,
    id: 'sobjectTreeServicesDataVVersionCompositeTreeSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/composite/tree/${sobjectApiName}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'SObject Collections Create',
    subtitle: 'Executes actions on multiple records in one request. Use SObject Collections to reduce the number of round-trips between the client and server. This resource is available in API version 42.0 and later.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobjects_collections.htm',
    icon: salesforceLogo,
    id: 'sobjectCollectionsCreateServicesDataVVersionCompositeSobjects',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/composite/sobjects`,
    keys: [],
    method: 'post'
  },
  {
    title: 'SObject Collections Retrieve',
    subtitle: 'Executes actions on multiple records in one request. Use SObject Collections to reduce the number of round-trips between the client and server. This resource is available in API version 42.0 and later.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobjects_collections.htm',
    icon: salesforceLogo,
    id: 'sobjectCollectionsRetrieveServicesDataVVersionCompositeSobjectsSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Fields',
        id: 'fields',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/composite/sobjects/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'User Photo Copy',
    subtitle: 'Get, post, and crop a user photo.\nTo use an image from the Files page as a user photo, pass the file ID in the fileId property of the request body or in the fileId request parameter. Images uploaded on the User page don\u2019t have a file ID and can\u2019t be used as the fileId.\n\nTo upload a binary file as the user photo, you must send it in a multipart/form-data message. For information about how to create the multipart/form-data message, see Uploading Binary Files.\n\nTo display user profile photos in a feed, cache the user photos. Then use the photoVersionId property of the Photo response body to determine when you need to update a photo. This technique helps you avoid running over limits and may improve mobile client performance.',
    icon: salesforceLogo,
    id: 'userPhotoCopyServicesDataVVersionConnectUserProfilesMePhoto',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/connect/user-profiles/me/photo`,
    keys: [],
    method: 'post'
  },
  {
    title: 'User Messages, General',
    subtitle: 'Returns all the messages for all the private conversations for the context user. Also used to search across all messages and post a message.\nTo return all private conversations for the context user, see User Conversations, General.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_users_messages_general.htm',
    icon: salesforceLogo,
    id: 'userMessagesGeneralServicesDataVVersionChatterUsersMeMessages',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/chatter/users/me/messages`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Following',
    subtitle: 'Returns a list of people, groups, records, topics, and files that the specified user is following. Also used to follow records.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_users_FollowingUsers.htm?search_text=following',
    icon: salesforceLogo,
    id: 'followingServicesDataVVersionChatterUsersUserIdFollowing',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'USER_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,userId) => `/services/data/v${version}/chatter/users/${userId}/following`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Following - POST',
    subtitle: 'Returns a list of people, groups, records, topics, and files that the specified user is following. Also used to follow records.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_users_FollowingUsers.htm?search_text=following',
    icon: salesforceLogo,
    id: 'followingPostServicesDataVVersionChatterUsersUserIdFollowing',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,userId) => `/services/data/v${version}/chatter/users/${userId}/following`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Users Files, General',
    subtitle: 'Upload a file, including references to external files, to the Files home or get information about files a user owns. These files don\u2019t include files shared with a user, files a user follows, or general organization files.\nWhen you upload a file to the Files home, it is private and available only to the file owner.\n\nTo upload a file, send it in a multipart/form-data request. You can include the description and title of the file in the multipart/form-data request as a JSON or XML request body. You can also send the information as request parameters. For information about how to create the multipart/form-data message, see Uploading Binary Files.\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_users_files_general.htm',
    icon: salesforceLogo,
    id: 'usersFilesGeneralServicesDataVVersionConnectFilesUsersMe',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/connect/files/users/me`,
    keys: [],
    method: 'post'
  },
  {
    title: 'File Information',
    subtitle: 'Get information about a specified file, including references to external files. Upload a new version of an existing file, including references to external files. Rename a file, move a file to a different folder, and delete a file.\nTo upload a new version of an existing file, make a POST request. Upload the new version as a binary part in a multipart/form-data request. See Uploading Binary Files. To upload a new file to the Files home, use /connect/files/users/me.Get information about a specified file, including references to external files.\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_files_information.htm',
    icon: salesforceLogo,
    id: 'fileInformationServicesDataVVersionConnectFilesFileId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'File Id',
        id: 'FILE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,fileId) => `/services/data/v${version}/connect/files/${fileId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'File Content',
    subtitle: 'Returns the binary content of the file, including references to external files. The content is streamed as the body of the response.\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_files_content.htm',
    icon: salesforceLogo,
    id: 'fileContentServicesDataVVersionConnectFilesFileIdContent',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'File Id',
        id: 'FILE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,fileId) => `/services/data/v${version}/connect/files/${fileId}/content`,
    keys: [],
    method: 'get'
  },
  {
    title: 'File Shares',
    subtitle: 'Returns information about the objects with which the specified file has been shared. Objects can be users, groups, or records.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_files_shares.htm',
    icon: salesforceLogo,
    id: 'fileSharesServicesDataVVersionConnectFilesFileIdFileShares',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'File Id',
        id: 'FILE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,fileId) => `/services/data/v${version}/connect/files/${fileId}/file-shares`,
    keys: [],
    method: 'get'
  },
  {
    title: 'News Feed Elements',
    subtitle: 'All feed elements from all groups the context user either owns or is a member of, as well as all files, records, and users the context user follows. Use this resource to get information about feed elements and to post feed elements.\n\nFor information about posting a feed element, see Feed Elements, Post and Search.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resource_feeds_news.htm#cc_news_feed_elements',
    icon: salesforceLogo,
    id: 'newsFeedElementsServicesDataVVersionChatterFeedsNewsMeFeedElements',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/chatter/feeds/news/me/feed-elements`,
    keys: [],
    method: 'get'
  },
  {
    title: 'User Profile Feed Elements',
    subtitle: 'Returns feed elements created when a user changes records that can be tracked in a feed, feed elements whose parent is the user, and feed elements that mention the user. This feed is different than the news feed, which returns more feed items, including group updates. You can post feed items to the user-profile feed. You can get another user\u2019s user profile feed.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resource_feeds_user_profile.htm',
    icon: salesforceLogo,
    id: 'userProfileFeedElementsServicesDataVVersionChatterFeedsUserProfileUserIdFeedElements',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'USER_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,userId) => `/services/data/v${version}/chatter/feeds/user-profile/${userId}/feed-elements`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Record Feed Elements',
    subtitle: 'Returns the feed elements for all the records the context user is following, or all the feed elements of the specified recordId. Use this resource to search a feed or to get the feed elements for a specific feed, including another user\u2019s feed. To use this resource to get the feed elements for a group, specify the group ID as the recordId.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resource_feeds_record.htm',
    icon: salesforceLogo,
    id: 'recordFeedElementsServicesDataVVersionChatterFeedsRecordRecordGroupIdFeedElements',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Group Id',
        id: 'RECORD_GROUP_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordGroupId) => `/services/data/v${version}/chatter/feeds/record/${recordGroupId}/feed-elements`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Feed Elements, Post and Search',
    subtitle: 'https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_feed_element.htm\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_feed_element.htm',
    icon: salesforceLogo,
    id: 'feedElementsPostAndSearchServicesDataVVersionChatterFeedElements',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/chatter/feed-elements`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Feed Elements, Batch Post',
    subtitle: 'Post a batch of up to 500 feed elements.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_feed_element_batch_post.htm',
    icon: salesforceLogo,
    id: 'feedElementsBatchPostServicesDataVVersionChatterFeedElementsBatch',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/chatter/feed-elements/batch`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Feed Elements Capability, Comments Items',
    subtitle: 'Access comments for a feed element, or add a comment to a feed element.\nTo upload a binary file to attach to a comment, you must send it in a multipart/form-data request. To send the text of the comment, you can choose to include a JSON or XML rich input body part in the multipart/form-data request. Alternately, you can choose to pass the information in request parameter parts. For information about how to create the multipart/form-data message, see Uploading Binary Files.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_feed_element_capability_comments_items.htm#connect_resources_feed_element_capability_comments_items',
    icon: salesforceLogo,
    id: 'feedElementsCapabilityCommentsItemsServicesDataVVersionChatterFeedElementsFeedElementIdCapabilitiesCommentsItems',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,feedElementId) => `/services/data/v${version}/chatter/feed-elements/${feedElementId}/capabilities/comments/items`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List of Groups',
    subtitle: 'A list of all the groups in the organization. Get information about groups or create a group.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_groups_ListOfGroups.htm',
    icon: salesforceLogo,
    id: 'listOfGroupsServicesDataVVersionChatterGroups',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/chatter/groups`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List of Groups - POST',
    subtitle: 'A list of all the groups in the organization. Get information about groups or create a group.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_groups_ListOfGroups.htm',
    icon: salesforceLogo,
    id: 'listOfGroupsPostServicesDataVVersionChatterGroups',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/chatter/groups`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Group Members\u2014Private',
    subtitle: 'Request membership in a private group or get the status of requests to a join a private group.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_groups_GroupMembersRequests.htm',
    icon: salesforceLogo,
    id: 'groupMembers\u2014PrivateServicesDataVVersionChatterGroupsGroupIdMembersRequests',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Group Id',
        id: 'GROUP_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,groupId) => `/services/data/v${version}/chatter/groups/${groupId}/members/requests`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Group Members\u2014Private - POST',
    subtitle: 'Request membership in a private group or get the status of requests to a join a private group.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_groups_GroupMembersRequests.htm',
    icon: salesforceLogo,
    id: 'groupMembers\u2014PrivatePostServicesDataVVersionChatterGroupsGroupIdMembersRequests',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,groupId) => `/services/data/v${version}/chatter/groups/${groupId}/members/requests`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Group Invites',
    subtitle: 'Invite internal and external users to join a group.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_groups_invites.htm#connect_resources_groups_invites',
    icon: salesforceLogo,
    id: 'groupInvitesServicesDataVVersionChatterGroupsGroupGroupIdInvite',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,groupId) => `/services/data/v${version}/chatter/groups/group/${groupId}/invite`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Group Members',
    subtitle: 'Members of a specified group. Get the members and add a member to a group. To add a member, the context user must be the group owner or moderator.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_groups_GroupMembers.htm',
    icon: salesforceLogo,
    id: 'groupMembersServicesDataVVersionChatterGroupsGroupIdMembers',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,groupId) => `/services/data/v${version}/chatter/groups/${groupId}/members`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Add an item to a cart',
    subtitle: null,
    icon: salesforceLogo,
    id: 'addAnItemToACartServicesDataVVersionCommerceWebstoresWebstoreidCartsWebcartidCartItems',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,webstoreId,webCartId) => `/services/data/v${version}/commerce/webstores/${webstoreId}/carts/${webCartId}/cart-items`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Generate Quote Document API',
    subtitle: 'Creates and saves a CPQ quote document.\nAvailable in: Salesforce CPQ Winter \u201919 and later\n\nhttps://developer.salesforce.com/docs/atlas.en-us.cpq_dev_api.meta/cpq_dev_api/cpq_api_generate_proposal.htm',
    icon: salesforceLogo,
    id: 'generateQuoteDocumentApiServicesApexrestSbqqServicerouter',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/apexrest/SBQQ/ServiceRouter`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Read Quote API',
    subtitle: 'The Read Quote API reads a quote from a CPQ quote ID.\nAvailable in: Salesforce CPQ Summer \u201916 and later\n\nhttps://developer.salesforce.com/docs/atlas.en-us.cpq_dev_api.meta/cpq_dev_api/cpq_api_read_quote.htm',
    icon: salesforceLogo,
    id: 'readQuoteApiServicesApexrestSbqqServicerouter',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Reader',
        id: 'reader',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Uid',
        id: 'uid',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/services/apexrest/SBQQ/ServiceRouter`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SOAP List Metadata',
    subtitle: '`type`: Replace the value of `type` with the metadata type you\'re interested in\n\n`folder`: If your type requires a folder add it here. Null values are ignored\n\ne.g. \n\n```<type>CustomObject</type>\n<folder></folder>```\n\nor\n\n```<type>Dashboard</type>\n<folder>Service_Dashboards</folder>```',
    icon: salesforceLogo,
    id: 'soapListMetadataServicesSoapMVersion',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/Soap/m/${version}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Standard Invocable Actions',
    subtitle: 'Returns the list of actions that can be statically invoked. You can also get basic information for each type of action.\nThis resource is available in REST API version 32.0 and later.',
    icon: salesforceLogo,
    id: 'standardInvocableActionsServicesDataVVersionActionsStandard',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/actions/standard`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Custom Invocable Actions',
    subtitle: 'Returns the list of all custom actions. You can also get basic information for each type of action.\nThis resource is available in REST API version 32.0 and later.',
    icon: salesforceLogo,
    id: 'customInvocableActionsServicesDataVVersionActionsCustom',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/actions/custom`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Launch Flow',
    subtitle: 'Launches an Autolaunched Flow with the supplied input parameters.',
    icon: salesforceLogo,
    id: 'launchFlowServicesDataVVersionActionsCustomFlowFlowapiname',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,flowApiName) => `/services/data/v${version}/actions/custom/flow/${flowApiName}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Quick Actions',
    subtitle: 'Returns a list of global actions and object-specific actions. This resource is available in REST API version 28.0 and later. When working with actions, also refer to SObject Quick Actions.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_quickactions.htm',
    icon: salesforceLogo,
    id: 'quickActionsServicesDataVVersionQuickactions',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/quickActions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Describe Global',
    subtitle: 'Lists the available objects and their metadata for your organization\u2019s data. In addition, it provides the organization encoding, as well as the maximum batch size permitted in queries.\n\nYou can use the If-Modified-Since header with this resource, with the date format EEE, dd MMM yyyy HH:mm:ss z. When using this header, if no available object\u2019s metadata has changed since the provided date, a 304 Not Modified status code is returned with no response body.',
    icon: salesforceLogo,
    id: 'describeGlobalServicesDataVVersionSobjects',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Download file',
    subtitle: 'Lists the available objects and their metadata for your organization\u2019s data. In addition, it provides the organization encoding, as well as the maximum batch size permitted in queries.\n\nYou can use the If-Modified-Since header with this resource, with the date format EEE, dd MMM yyyy HH:mm:ss z. When using this header, if no available object\u2019s metadata has changed since the provided date, a 304 Not Modified status code is returned with no response body.',
    icon: salesforceLogo,
    id: 'downloadFileServicesDataVSobjectsContentversionKWlfaayVersiondata',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/data/v54.0/sobjects/ContentVersion/0681k0000020wLFAAY/VersionData`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Basic Information',
    subtitle: 'Describes the individual metadata for the specified object. Can also be used to create a new record for a given object. For example, this can be used to retrieve the metadata for the Account object using the GET method, or create a new Account object using the POST method.',
    icon: salesforceLogo,
    id: 'sobjectBasicInformationServicesDataVVersionSobjectsSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Create',
    subtitle: null,
    icon: salesforceLogo,
    id: 'sobjectCreateServicesDataVVersionSobjectsSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'SObject Describe',
    subtitle: 'Describes the individual metadata for the specified object. Can also be used to create a new record for a given object. For example, this can be used to retrieve the metadata for the Account object using the GET method, or create a new Account object using the POST method.',
    icon: salesforceLogo,
    id: 'sobjectDescribeServicesDataVVersionSobjectsSobjectApiNameDescribe',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        help: 'Object API name',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/describe`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Get Deleted',
    subtitle: 'Retrieves the list of individual records that have been deleted within the given timespan for the specified object. SObject Get Deleted is available in API version 29.0 and later.\n\nThis resource is commonly used in data replication applications. Note the following considerations:\nDeleted records are written to a delete log which this resource accesses. A background process that runs every two hours purges records that have been in an organization\'s delete log for more than two hours if the number of records is above a certain limit. Starting with the oldest records, the process purges delete log entries until the delete log is back below the limit. This is done to protect Salesforce from performance issues related to massive delete logs\nInformation on deleted records are returned only if the current session user has access to them.\nResults are returned for no more than 15 days previous to the day the call is executed (or earlier if an administrator has purged the Recycle Bin).',
    icon: salesforceLogo,
    id: 'sobjectGetDeletedServicesDataVVersionSobjectsSobjectApiNameDeleted',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End',
        id: 'end',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/deleted/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Get Updated',
    subtitle: 'Retrieves the list of individual records that have been updated (added or changed) within the given timespan for the specified object. SObject Get Updated is available in API version 29.0 and later.\n\nThis resource is commonly used in data replication applications. Note the following considerations:\nResults are returned for no more than 30 days previous to the day the call is executed.\nYour client application can replicate any objects to which it has sufficient permissions. For example, to replicate all data for your organization, your client application must be logged in with \u201cView All Data\u201d access rights to the specified object. Similarly, the objects must be within your sharing rules.\nThere is a limit of 600,000 IDs returned from this resource. If more than 600,000 IDs would be returned, EXCEEDED_ID_LIMIT is returned. You can correct the error by choosing start and end dates that are closer together.',
    icon: salesforceLogo,
    id: 'sobjectGetUpdatedServicesDataVVersionSobjectsSobjectApiNameUpdated',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Start',
        id: 'start',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'End',
        id: 'end',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/updated/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Named Layouts',
    subtitle: 'Retrieves information about alternate named layouts for a given object.',
    icon: salesforceLogo,
    id: 'sobjectNamedLayoutsServicesDataVVersionSobjectsSobjectApiNameDescribeNamedlayoutsLayoutName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Layout Name',
        id: 'LAYOUT_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,layoutName) => `/services/data/v${version}/sobjects/${sobjectApiName}/describe/namedLayouts/${layoutName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Rows',
    subtitle: 'Accesses records based on the specified object ID. Retrieves, updates, or deletes records. This resource can also be used to retrieve field values. Use the GET method to retrieve records or fields, the DELETE method to delete records, and the PATCH method to update records.',
    icon: salesforceLogo,
    id: 'sobjectRowsServicesDataVVersionSobjectsSobjectApiNameRecordId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,recordId) => `/services/data/v${version}/sobjects/${sobjectApiName}/${recordId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Rows by External ID',
    subtitle: 'Creates new records or updates existing records (upserts records) based on the value of a specified external ID field.\n\nIf the specified value doesn\'t exist, a new record is created.\nIf a record does exist with that value, the field values specified in the request body are updated.\nIf the value is not unique, the REST API returns a 300 response with the list of matching records.\n\nHEAD, GET, PATCH, DELETE, POST',
    icon: salesforceLogo,
    id: 'sobjectRowsByExternalIdServicesDataVVersionSobjectsSobjectApiNameFieldNameFieldValue',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Field Name',
        id: 'FIELD_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Field Value',
        id: 'FIELD_VALUE',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,fieldName,fieldValue) => `/services/data/v${version}/sobjects/${sobjectApiName}/${fieldName}/${fieldValue}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Blob Retrieve',
    subtitle: 'Retrieves the specified blob field from an individual record.',
    icon: salesforceLogo,
    id: 'sobjectBlobRetrieveServicesDataVVersionSobjectsSobjectApiNameRecordIdBlobField',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Blob Field',
        id: 'BLOB_FIELD',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,recordId,blobField) => `/services/data/v${version}/sobjects/${sobjectApiName}/${recordId}/${blobField}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject ApprovalLayouts',
    subtitle: 'Returns a list of approval layouts for a specified object. Specify a particular approval process name to limit the return value to one specific approval layout. This resource is available in REST API version 30.0 and later.\n\napprovalProcessName parameter is optional',
    icon: salesforceLogo,
    id: 'sobjectApprovallayoutsServicesDataVVersionSobjectsSobjectApiNameDescribeApprovallayoutsApprovalProcessName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Approval Process Name',
        id: 'APPROVAL_PROCESS_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,approvalProcessName) => `/services/data/v${version}/sobjects/${sobjectApiName}/describe/approvalLayouts/${approvalProcessName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject CompactLayouts',
    subtitle: 'Returns a list of compact layouts for a specific object. This resource is available in REST API version 29.0 and later.',
    icon: salesforceLogo,
    id: 'sobjectCompactlayoutsServicesDataVVersionSobjectsSobjectApiNameDescribeDescribeCompactlayouts',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/describe/describe/compactLayouts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Describe Global Layouts',
    subtitle: 'Returns a list of layouts and descriptions. The list of fields and the layout name are returned.',
    icon: salesforceLogo,
    id: 'describeGlobalLayoutsServicesDataVVersionSobjectsGlobalDescribeLayouts',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/Global/describe/layouts/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Describe SObject Layouts',
    subtitle: 'Returns a list of layouts and descriptions. The list of fields and the layout name are returned.',
    icon: salesforceLogo,
    id: 'describeSobjectLayoutsServicesDataVVersionSobjectsSobjectApiNameDescribeLayouts',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/describe/layouts/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Describe SObject Layouts Per Record Type',
    subtitle: 'Returns a list of layouts and descriptions. The list of fields and the layout name are returned.',
    icon: salesforceLogo,
    id: 'describeSobjectLayoutsPerRecordTypeServicesDataVVersionSobjectsSobjectApiNameDescribeLayoutsRecordTypeId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Type Id',
        id: 'RECORD_TYPE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,recordTypeId) => `/services/data/v${version}/sobjects/${sobjectApiName}/describe/layouts/${recordTypeId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject PlatformAction',
    subtitle: 'PlatformAction is a virtual read-only object. It enables you to query for actions displayed in the UI, given a user, a context, device format, and a record ID. Examples include standard and custom buttons, quick actions, and productivity actions.\nReturns the description of the PlatformAction.',
    icon: salesforceLogo,
    id: 'sobjectPlatformactionServicesDataVVersionSobjectsPlatformaction',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/PlatformAction`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Quick Actions',
    subtitle: 'Returns a list of actions and their details. This resource is available in REST API version 28.0 and later. When working with actions, also refer to Quick Actions.\n\nTo return a specific object\u2019s actions as well as global actions, use: /vXX.X/sobjects/object/quickActions/\nTo return a specific action, use /vXX.X/sobjects/object/quickActions/{action name}\nTo return a specific action\u2019s descriptive detail, use /vXX.X/sobjects/object/quickActions/{action name}/describe/\nTo return a specific action\u2019s default values, including default field values, use services/data/vXX.X/sobjects/object/quickActions/{action name}/defaultValues/\nIn API version 28.0, to evaluate the default values for an action, use vXX.X/sobjects/object/quickActions/{action name}/defaultValues/{parent id}\nIn API version 29.0 and greater, to evaluate the default values for an action, use vXX.X/sobjects/object/quickActions/{action name}/defaultValues/{context id}\nThis returns the default values specific to the {context id} object.',
    icon: salesforceLogo,
    id: 'sobjectQuickActionsServicesDataVVersionSobjectsSobjectApiNameQuickactions',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/quickActions/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Rich Text Image Retrieve',
    subtitle: 'Retrieves the specified image data from a specific rich text area field in a given record.\ncontentReferenceId\tThe reference ID that uniquely identifies an image within a rich text area field.\nYou can obtain the reference by retrieving information for the object. The description will show the contents of the rich text area field',
    icon: salesforceLogo,
    id: 'sobjectRichTextImageRetrieveServicesDataVVersionSobjectsSobjectApiNameRecordIdRichtextimagefieldsFieldNameContentReferenceId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Field Name',
        id: 'FIELD_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Content Reference Id',
        id: 'CONTENT_REFERENCE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,recordId,fieldName,contentReferenceId) => `/services/data/v${version}/sobjects/${sobjectApiName}/${recordId}/richTextImageFields/${fieldName}/${contentReferenceId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Relationships',
    subtitle: 'Accesses records by traversing object relationships via friendly URLs. You can retrieve, update, or delete the record associated with the traversed relationship field. If there are multiple related records, you can retrieve the complete set of associated records. This resource is available in REST API version 36.0 and later.\n\nGET, PATCH, DELETE',
    icon: salesforceLogo,
    id: 'sobjectRelationshipsServicesDataVVersionSobjectsSobjectApiNameRecordIdRelationshipFieldName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Relationship Field Name',
        id: 'RELATIONSHIP_FIELD_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,recordId,relationshipFieldName) => `/services/data/v${version}/sobjects/${sobjectApiName}/${recordId}/${relationshipFieldName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Suggested Articles',
    subtitle: 'Returns a list of suggested Salesforce Knowledge articles for a case, work order, or work order line item.',
    icon: salesforceLogo,
    id: 'sobjectSuggestedArticlesServicesDataVVersionSobjectsSobjectApiNameSuggestedarticles',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Description',
        id: 'description',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Language',
        id: 'language',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Subject',
        id: 'subject',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/suggestedArticles`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject User Password',
    subtitle: 'Set, reset, or get information about a user password. This resource is available in REST API version 24.0 and later.',
    icon: salesforceLogo,
    id: 'sobjectUserPasswordServicesDataVVersionSobjectsUserUserIdPassword',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'USER_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,userId) => `/services/data/v${version}/sobjects/User/${userId}/password`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SObject Self Service User Password',
    subtitle: 'Set, reset, or get information about a user password. This resource is available in REST API version 24.0 and later.',
    icon: salesforceLogo,
    id: 'sobjectSelfServiceUserPasswordServicesDataVVersionSobjectsSelfserviceuserUserIdPassword',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'User Id',
        id: 'USER_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,userId) => `/services/data/v${version}/sobjects/SelfServiceUser/${userId}/password`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Compact Layouts',
    subtitle: 'Returns a list of compact layouts for multiple objects. This resource is available in REST API version 31.0 and later.',
    icon: salesforceLogo,
    id: 'compactLayoutsServicesDataVVersionCompactlayouts',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'object list',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/compactLayouts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Lightning Toggle Metrics',
    subtitle: 'Return details about users who switched between Salesforce Classic and Lightning Experience.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_lightning_togglemetrics.htm',
    icon: salesforceLogo,
    id: 'lightningToggleMetricsServicesDataVVersionSobjectsLightningtogglemetrics',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/LightningToggleMetrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Lightning Usage by Browser',
    subtitle: 'Return Lightning Experience usage results grouped by browser instance.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_lightning_usagebybrowsermetrics.htm',
    icon: salesforceLogo,
    id: 'lightningUsageByBrowserServicesDataVVersionSobjectsLightningusagebybrowsermetrics',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/LightningUsageByBrowserMetrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Lightning Usage by App Type',
    subtitle: 'Return the total number of Lightning Experience and Salesforce Mobile users.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_lightning_usagebyapptypemetrics.htm',
    icon: salesforceLogo,
    id: 'lightningUsageByAppTypeServicesDataVVersionSobjectsLightningusagebyapptypemetrics',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/LightningUsageByAppTypeMetrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Lightning Usage by FlexiPage',
    subtitle: 'Return details about the custom pages viewed most frequently in Lightning Experience.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_lightning_usagebyflexipagemetrics.htm',
    icon: salesforceLogo,
    id: 'lightningUsageByFlexipageServicesDataVVersionSobjectsLightningusagebyflexipagemetrics',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/LightningUsageByFlexiPageMetrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Lightning Exit by Page Metrics',
    subtitle: 'Return frequency metrics about the standard pages within which users switched from Lightning Experience to Salesforce Classic.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_lightning_exitbypagemetrics.htm',
    icon: salesforceLogo,
    id: 'lightningExitByPageMetricsServicesDataVVersionSobjectsLightningexitbypagemetrics',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/LightningExitByPageMetrics`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List Views',
    subtitle: 'Returns the list of list views for the specified sObject, including the ID and other basic information about each list view. You can also get basic information for a specific list view by ID.',
    icon: salesforceLogo,
    id: 'listViewsServicesDataVVersionSobjectsSobjectApiNameListviews',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/listviews/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List View Describe',
    subtitle: 'Returns detailed information about a list view, including the ID, the columns, and the SOQL query.',
    icon: salesforceLogo,
    id: 'listViewDescribeServicesDataVVersionSobjectsSobjectApiNameListviewsQueryLocatorDescribe',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Query Locator',
        id: 'QUERY_LOCATOR',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,queryLocator) => `/services/data/v${version}/sobjects/${sobjectApiName}/listviews/${queryLocator}/describe`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List View Results',
    subtitle: 'Returns detailed information about a list view, including the ID, the columns, and the SOQL query.',
    icon: salesforceLogo,
    id: 'listViewResultsServicesDataVVersionSobjectsSobjectApiNameListviewsListViewIdResults',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'List View Id',
        id: 'LIST_VIEW_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,listViewId) => `/services/data/v${version}/sobjects/${sobjectApiName}/listviews/${listViewId}/results`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Recently Viewed Items',
    subtitle: 'Gets the most recently accessed items that were viewed or referenced by the current user. Salesforce stores information about record views in the interface and uses it to generate a list of recently viewed and referenced records, such as in the sidebar and for the auto-complete options in search.\n\nThis resource only accesses most recently used item information. If you want to modify the list of recently viewed items, you\u2019ll need to update recently viewed information directly by using a SOQL Query with a FOR VIEW or FOR REFERENCE clause.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_recent_items.htm',
    icon: salesforceLogo,
    id: 'recentlyViewedItemsServicesDataVVersionSobjectsSobjectApiNameListviewsRecent',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/sobjects/${sobjectApiName}/listviews/recent`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Query',
    subtitle: 'Executes the specified SOQL query.\n\nIf the query results are too large, the response contains the first batch of results and a query identifier in the nextRecordsUrl field of the response. The identifier can be used in an additional request to retrieve the next batch.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_query.htm',
    icon: salesforceLogo,
    id: 'queryServicesDataVVersionQuery',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'A SOQL query. Note that you will need to replace spaces with \u201c+\u201d characters in your query string to create a valid URI. An example query parameter string might look like: \u201cSELECT+Name+FROM+MyObject\u201d. If the SOQL query string is invalid, a MALFORMED_QUERY response is returned.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/query/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get event log file',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getEventLogFileServicesDataVVersionSobjectsEventlogfileIdLogfile',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'Log event Id',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,id) => `/services/data/v${version}/sobjects/EventLogFile/${id}/LogFile`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Scheduling',
    subtitle: 'Return frequency metrics about the standard pages within which users switched from Lightning Experience to Salesforce Classic.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_lightning_exitbypagemetrics.htm',
    icon: salesforceLogo,
    id: 'schedulingServicesDataVVersionScheduling',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/scheduling`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Appointment Slots',
    subtitle: 'Returns a list of available appointment time slots for a resource based on given work type group and territories.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentslots.htm',
    icon: salesforceLogo,
    id: 'getAppointmentSlotsServicesDataVVersionSchedulingGetappointmentslots',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/scheduling/getAppointmentSlots`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Appointment Candidates',
    subtitle: 'Returns a list of available service resources (appointment candidates) based on work type group and service territories.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentcandidates.htm',
    icon: salesforceLogo,
    id: 'getAppointmentCandidatesServicesDataVVersionSchedulingGetappointmentcandidates',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/scheduling/getAppointmentCandidates`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Search',
    subtitle: 'Executes the specified SOSL search. The search string must be URL-encoded.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search.htm',
    icon: salesforceLogo,
    id: 'searchServicesDataVVersionSearch',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'A SOSL statement that is properly URL-encoded.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/search`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search Scope and Order',
    subtitle: 'Returns an ordered list of objects in the default global search scope of a logged-in user. Global search keeps track of which objects the user interacts with and how often and arranges the search results accordingly. Objects used most frequently appear at the top of the list.\nThe returned list reflects the object order in the user\u2019s default search scope, including any pinned objects on the user\u2019s search results page. This call is useful if you want to implement a custom search results page using the optimized global search scope. The search string must be URL-encoded.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search_scope_order.htm',
    icon: salesforceLogo,
    id: 'searchScopeAndOrderServicesDataVVersionSearchScopeorder',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/search/scopeOrder`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search Result Layouts',
    subtitle: 'Returns search result layout information for the objects in the query string. For each object, this call returns the list of fields displayed on the search results page as columns, the number of rows displayed on the first page, and the label used on the search results page.\nThis call supports bulk fetch for up to 100 objects in a query.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search_layouts.htm',
    icon: salesforceLogo,
    id: 'searchResultLayoutsServicesDataVVersionSearchLayout',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'Comma delimited object list',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/search/layout/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search Suggested Article Title Matches',
    subtitle: 'Returns a list of Salesforce Knowledge article titles that match the user\u2019s search query string. Provides a shortcut to navigate directly to likely relevant articles before the user performs a search.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search_suggest_title_matches.htm',
    icon: salesforceLogo,
    id: 'searchSuggestedArticleTitleMatchesServicesDataVVersionSearchSuggestions',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Publish Status',
        id: 'publishStatus',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Language',
        id: 'language',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/search/suggestions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Search Suggested Queries',
    subtitle: 'Returns a list of suggested searches based on the user\u2019s query string text matching searches that other users have performed in Salesforce Knowledge. Provides a way to improve search effectiveness, before the user performs a search.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search_suggest_queries.htm',
    icon: salesforceLogo,
    id: 'searchSuggestedQueriesServicesDataVVersionSearchSuggestsearchqueries',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Language',
        id: 'language',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/search/suggestSearchQueries`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Parameterized Search',
    subtitle: 'Executes a simple RESTful search using parameters instead of a SOSL clause. Indicate parameters in a URL in the GET method. Or, use POST for more complex JSON searches.',
    icon: salesforceLogo,
    id: 'parameterizedSearchServicesDataVVersionParameterizedsearch',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'A search string that is properly URL-encoded',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/parameterizedSearch/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Relevant Items',
    subtitle: 'Gets the current user\u2019s most relevant items. Relevant items include records for objects in the user\u2019s global search scope and also most recently used (MRU) objects.\nRelevant items include up to 50 of the most recently viewed or updated records for each object in the user\u2019s global search scope.\nNote\nThe user\u2019s global search scope includes the objects the user interacted with most in the last 30 days, including objects the user pinned from the search results page in the Salesforce Classic.\n\nThen, the resource finds more recent records for each most recently used (MRU) object until the maximum number of records, which is 2,000, is returned.\nThis resource only accesses the relevant item information. Modifying the list of relevant items is not currently supported\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_relevant_items.htm',
    icon: salesforceLogo,
    id: 'relevantItemsServicesDataVVersionSobjectsRelevantitems',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/sobjects/relevantItems`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Platform Event Schema by Event Name',
    subtitle: 'Set, reset, or get information about a user password. This resource is available in REST API version 24.0 and later.',
    icon: salesforceLogo,
    id: 'platformEventSchemaByEventNameServicesDataVVersionSobjectsEventNameEventschema',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Event Name',
        id: 'EVENT_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,eventName) => `/services/data/v${version}/sobjects/${eventName}/eventSchema`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Platform Event Schema by Schema ID',
    subtitle: 'Set, reset, or get information about a user password. This resource is available in REST API version 24.0 and later.',
    icon: salesforceLogo,
    id: 'platformEventSchemaBySchemaIdServicesDataVVersionEventEventschemaSchemaId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Schema Id',
        id: 'SCHEMA_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,schemaId) => `/services/data/v${version}/event/eventSchema/${schemaId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Process Approvals',
    subtitle: 'Returns a list of all approval processes. Can also be used to submit a particular record if that entity supports an approval process and one has already been defined. Records can be approved and rejected if the current user is an assigned approver. When using a POST request to do bulk approvals, the requests that succeed are committed and the requests that don\u2019t succeed send back an error.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_process_approvals.htm',
    icon: salesforceLogo,
    id: 'processApprovalsServicesDataVVersionProcessApprovals',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/process/approvals`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Process Approvals Submit',
    subtitle: 'Returns a list of all approval processes. Can also be used to submit a particular record if that entity supports an approval process and one has already been defined. Records can be approved and rejected if the current user is an assigned approver. When using a POST request to do bulk approvals, the requests that succeed are committed and the requests that don\u2019t succeed send back an error.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_process_approvals.htm',
    icon: salesforceLogo,
    id: 'processApprovalsSubmitServicesDataVVersionProcessApprovals',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/process/approvals`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Process Rules',
    subtitle: 'Returns a list of all active workflow rules. If a rule has actions, the actions will be listed under the rule. Can also be used to trigger all workflow rules that are associated with a specified record. The actions for a rule are only fired if the rule\u2019s criteria is met. When using a POST request, if anything fails, the whole transaction is rolled back.\n\nCross-object workflow rules cannot be invoked using the REST API.\n\nTo get a list of the workflow rules or to trigger one or more workflow rules, the URI is: /vXX.X/process/rules/\nTo get the rules for a particular object: /vXX.X/process/rules/SObjectName\nTo get the metadata for a particular rule: /vXX.X/process/rules/SObjectName/workflowRuleId\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_process_rules.htm',
    icon: salesforceLogo,
    id: 'processRulesServicesDataVVersionProcessRules',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/process/rules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Embedded Service Configuration Describe',
    subtitle: 'Retrieves the values for your Embedded Service deployment configuration, including the branding colors, font, and site URL.\n\nYou must be logged in to the account that owns the EmbeddedServiceConfigDeveloperName you are querying.',
    icon: salesforceLogo,
    id: 'embeddedServiceConfigurationDescribeServicesDataVVersionSupportEmbeddedserviceConfigurationEmbeddedServiceConfigDevelopername',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Embedded Service Config Developername',
        id: 'EMBEDDED_SERVICE_CONFIG_DEVELOPERNAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,embeddedServiceConfigDevelopername) => `/services/data/v${version}/support/embeddedservice/configuration/${embeddedServiceConfigDevelopername}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Data Category Groups',
    subtitle: 'Returns the list of list views for the specified sObject, including the ID and other basic information about each list view. You can also get basic information for a specific list view by ID.',
    icon: salesforceLogo,
    id: 'dataCategoryGroupsServicesDataVVersionSupportDatacategorygroups',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'S Object Name',
        id: 'sObjectName',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/support/dataCategoryGroups`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Data Category Detail',
    subtitle: 'Get data category details and the child categories by a given category.',
    icon: salesforceLogo,
    id: 'dataCategoryDetailServicesDataVVersionSupportDatacategorygroupsGroupDatacategoriesCategory',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Group',
        id: 'GROUP',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Category',
        id: 'CATEGORY',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,gROUP,cATEGORY) => `/services/data/v${version}/support/dataCategoryGroups/${gROUP}/dataCategories/${cATEGORY}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Articles List',
    subtitle: 'Get a page of online articles for the given language and category through either search or query.',
    icon: salesforceLogo,
    id: 'articlesListServicesDataVVersionSupportKnowledgearticles',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/support/knowledgeArticles`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Articles Details',
    subtitle: 'Get all online article fields, accessible to the user.',
    icon: salesforceLogo,
    id: 'articlesDetailsServicesDataVVersionSupportKnowledgearticlesArticleId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Article Id',
        id: 'ARTICLE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,articleId) => `/services/data/v${version}/support/knowledgeArticles/${articleId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Retrieve Knowledge Language Settings',
    subtitle: 'Returns the existing Knowledge language settings, including the default knowledge language and a list of supported Knowledge language information.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_knowledge_retrieve_language.htm',
    icon: salesforceLogo,
    id: 'retrieveKnowledgeLanguageSettingsServicesDataVVersionKnowledgemanagementSettings',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/knowledgeManagement/settings`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Apex REST',
    subtitle: 'Gets the list of icons and colors used by themes in the Salesforce application. Theme information is provided for objects in your organization that use icons and colors in the Salesforce UI.\n\nThe If-Modified-Since header can be used with this resource, with a date format of EEE, dd MMM yyyy HH:mm:ss z. When this header is used, if the object metadata has not changed since the provided date, a 304 Not Modified status code is returned, with no response body.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_themes.htm',
    icon: salesforceLogo,
    id: 'apexRestServicesApexrestUrlmapping',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Url Mapping',
        id: 'urlMapping',
        help: 'Value of urlMapping as defined in the Apex class.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (urlMapping) => `/services/apexrest/${urlMapping}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Versions',
    subtitle: 'Lists summary information about each Salesforce version currently available, including the version, label, and a link to each version\'s root.',
    icon: salesforceLogo,
    id: 'versionsServicesData',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: () => `/services/data`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Resources by Version',
    subtitle: 'Lists available resources for the specified API version, including resource name and URI.',
    icon: salesforceLogo,
    id: 'resourcesByVersionServicesDataVVersion',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Limits',
    subtitle: 'Lists information about limits in your org. For each limit, this resource returns the maximum allocation and the remaining allocation based on usage. This resource is available in REST API version 29.0 and later for API users with the View Setup and Configuration permission',
    icon: salesforceLogo,
    id: 'limitsServicesDataVVersionLimits',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/limits`,
    keys: [],
    method: 'get'
  },
  {
    title: 'AppMenu',
    subtitle: 'Returns a list of items in either the Salesforce app drop-down menu or the Salesforce for Android, iOS, and mobile web navigation menu.',
    icon: salesforceLogo,
    id: 'appmenuServicesDataVVersionAppmenu',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/appMenu/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Consent',
    subtitle: 'Your users can store consent preferences in different locations and possibly inconsistently. You can locate your customers\u2019 preferences for consent across multiple records when using API version 44.0 and later. Tracking consent preferences helps you and your users respect the most restrictive requests.\nConsent API aggregates consent settings across the Contact, Contact Point Type Consent, Data Use Purpose, Individual, Lead, Person Account, and User objects when the records have a lookup relationship. The Consent API can\'t locate records in which the email address field is protected by Platform Encryption.\n\nThe API returns consent details based on a single action, like email or track, or\u2014starting with API version 45.0\u2014the multiaction endpoint allows you to request multiple actions in a single API call.',
    icon: salesforceLogo,
    id: 'consentServicesDataVVersionConsentActionAction',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Actions',
        id: 'actions',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/consent/action/action`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Product Schedules',
    subtitle: 'Work with revenue and quantity schedules for opportunity products. Establish or reestablish a product schedule with multiple installments for an opportunity product. Delete all installments in a schedule.\nThis resource is available in REST API version 43.0 and later.\n\nIn API version 46.0 and later, established and re-established schedules support custom fields, validation rules, and Apex triggers. Deleting all schedules now also fires delete triggers.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_opportunitylineitemschedules.htm',
    icon: salesforceLogo,
    id: 'productSchedulesServicesDataVVersionSobjectsOpportunitylineitemOpportunityLineItemIdOpportunitylineitemschedules',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Opportunity Line Item Id',
        id: 'OPPORTUNITY_LINE_ITEM_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,opportunityLineItemId) => `/services/data/v${version}/sobjects/OpportunityLineItem/${opportunityLineItemId}/OpportunityLineItemSchedules`,
    keys: [],
    method: 'get'
  },
  {
    title: 'QueryAll',
    subtitle: 'Executes the specified SOQL query. Unlike the Query resource, QueryAll will return records that have been deleted because of a merge or delete. QueryAll will also return information about archived Task and Event records. QueryAll is available in API version 29.0 and later.\n\nIf the query results are too large, the response contains the first batch of results and a query identifier in the nextRecordsUrl field of the response. The identifier can be used in an additional request to retrieve the next batch. Note that even though nextRecordsUrl has query in the URL, it will still provide remaining results from the initial QueryAll request. The remaining results will include deleted records that matched the initial query.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_queryall.htm',
    icon: salesforceLogo,
    id: 'queryallServicesDataVVersionQueryall',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/queryAll/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Record Count',
    subtitle: 'Lists information about object record counts in your organization.\nThis resource is available in REST API version 40.0 and later for API users with the \u201cView Setup and Configuration\u201d permission. The returned record count is approximate, and does not include the following types of records:\n\nDeleted records in the recycle bin.\nArchived records.\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_record_count.htm',
    icon: salesforceLogo,
    id: 'recordCountServicesDataVVersionLimitsRecordcount',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'S Objects',
        id: 'sObjects',
        help: 'A comma-delimited list of object names. If a listed object is not found in the org, it is ignored and not returned in the response.\nThis parameter is optional. If this parameter is not provided, the resource returns record counts for all objects in the org.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/limits/recordCount`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Tabs',
    subtitle: 'f a survey field can be translated or is already translated into a particular language, you can add or change the translated value of the survey field.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/request_survey_translate_add_change.htm',
    icon: salesforceLogo,
    id: 'tabsServicesDataVVersionTabs',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/tabs`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Themes',
    subtitle: 'Gets the list of icons and colors used by themes in the Salesforce application. Theme information is provided for objects in your organization that use icons and colors in the Salesforce UI.\n\nThe If-Modified-Since header can be used with this resource, with a date format of EEE, dd MMM yyyy HH:mm:ss z. When this header is used, if the object metadata has not changed since the provided date, a 304 Not Modified status code is returned, with no response body.\n\nhttps://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_themes.htm',
    icon: salesforceLogo,
    id: 'themesServicesDataVVersionTheme',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/theme`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Tooling Query',
    subtitle: 'Executes a query against an object and returns data that matches the specified criteria. Tooling API exposes objects like EntityDefinition and FieldDefinition that use the external object framework. That is, they don\u2019t exist in the database but are constructed dynamically. Special query rules apply to virtual entities.\nIf the query result is too large, it\u2019s broken up into batches. The response contains the first batch of results and a query identifier. The identifier can be used in a request to retrieve the next batch.',
    icon: salesforceLogo,
    id: 'toolingQueryServicesDataVVersionToolingQuery',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'SOQL Query',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/tooling/query/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create/Clone Sandbox',
    subtitle: 'Creates or clones a sandbox. If you wish to clone, fill the SourceId body field with the org Id of the source sandbox.',
    icon: salesforceLogo,
    id: 'createCloneSandboxServicesDataVVersionToolingSobjectsSandboxinfo',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/tooling/sobjects/SandboxInfo`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Sandbox',
    subtitle: 'Retrieves a sandbox record.',
    icon: salesforceLogo,
    id: 'getSandboxServicesDataVVersionToolingSobjectsSandboxinfoSandboxInfoId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sandbox Info Id',
        id: 'SANDBOX_INFO_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sandboxInfoId) => `/services/data/v${version}/tooling/sobjects/SandboxInfo/${sandboxInfoId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Tooling Completion',
    subtitle: 'Retrieves available code completions of the referenced type for Apex system method symbols (type=apex). Available from API version 28.0 or later.',
    icon: salesforceLogo,
    id: 'toolingCompletionServicesDataVVersionToolingCompletions',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'apex or visualforce',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/tooling/completions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Tooling ExecuteAnonymous',
    subtitle: 'Executes Apex code anonymously. Available from API version 29.0 or later.',
    icon: salesforceLogo,
    id: 'toolingExecuteanonymousServicesDataVVersionToolingExecuteanonymous',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Anonymous Body',
        id: 'anonymousBody',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/tooling/executeAnonymous/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Tooling Run Tests Async',
    subtitle: 'Runs one or more methods within one or more Apex classes, using the asynchronous test execution mechanism. In the request body, you can specify test class names and IDs, suite names and IDs, the maximum number of failed tests to allow, and the test level, as comma-separated lists or as an array. You can also indicate whether to opt out of collecting code coverage information during the test run (available in API version 43.0 and later).',
    icon: salesforceLogo,
    id: 'toolingRunTestsAsyncServicesDataVVersionToolingRuntestsasynchronous',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/tooling/runTestsAsynchronous`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Tooling Run Tests Sync',
    subtitle: 'Runs one or more methods within one or more Apex classes, using the asynchronous test execution mechanism. In the request body, you can specify test class names and IDs, suite names and IDs, the maximum number of failed tests to allow, and the test level, as comma-separated lists or as an array. You can also indicate whether to opt out of collecting code coverage information during the test run (available in API version 43.0 and later).',
    icon: salesforceLogo,
    id: 'toolingRunTestsSyncServicesDataVVersionToolingRuntestssynchronous',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/tooling/runTestsSynchronous`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Tooling Search',
    subtitle: 'Runs one or more methods within one or more Apex classes, using the asynchronous test execution mechanism. In the request body, you can specify test class names and IDs, suite names and IDs, the maximum number of failed tests to allow, and the test level, as comma-separated lists or as an array. You can also indicate whether to opt out of collecting code coverage information during the test run (available in API version 43.0 and later).',
    icon: salesforceLogo,
    id: 'toolingSearchServicesDataVVersionToolingSearch',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Q',
        id: 'q',
        help: 'SOSL_Search_Statement',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/tooling/search`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Tooling Describe',
    subtitle: 'Lists the available Tooling API objects and their metadata.',
    icon: salesforceLogo,
    id: 'getToolingDescribeServicesDataVVersionToolingSobjects',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/tooling/sobjects/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Tooling Metadata SObject',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getToolingMetadataSobjectServicesDataVVersionToolingSobjectsSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/tooling/sobjects/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Post Tooling SObject',
    subtitle: null,
    icon: salesforceLogo,
    id: 'postToolingSobjectServicesDataVVersionToolingSobjectsSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/tooling/sobjects/${sobjectApiName}`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Tooling Describe SObject',
    subtitle: null,
    icon: salesforceLogo,
    id: 'getToolingDescribeSobjectServicesDataVVersionToolingSobjectsSobjectApiNameDescribe',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/tooling/sobjects/${sobjectApiName}/describe`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Access Records',
    subtitle: null,
    icon: salesforceLogo,
    id: 'accessRecordsServicesDataVVersionToolingSobjectsRecordId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordId) => `/services/data/v${version}/tooling/sobjects/${recordId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Record Data and Object Metadata',
    subtitle: 'Get layout information, metadata, and data to build UI for a single record or for a collection of records.\nThe response contains layout information for whichever layout types are specified in the layoutTypes parameter.\n\nIt contains data for the records specified in the recordIds parameter.\n\nThe response contains object metadata for the object types of the records specified in the recordIds parameter, and for any nested objects. For example, a request to /ui-api/record-ui/001RM000003RsOHYA0, which is an Account, returns object metadata for Account and User, because the OwnerId field on the Account object contains a reference to the User object.',
    icon: salesforceLogo,
    id: 'getRecordDataAndObjectMetadataServicesDataVVersionUiApiRecordUiRecordIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Ids',
        id: 'RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordIds) => `/services/data/v${version}/ui-api/record-ui/${recordIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Record Layout Metadata',
    subtitle: 'Get metadata about page layouts for the specified object type.',
    icon: salesforceLogo,
    id: 'getRecordLayoutMetadataServicesDataVVersionUiApiLayoutSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/ui-api/layout/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a Directory of Supported Objects',
    subtitle: 'Get a Salesforce org\u2019s active theme. A theme uses colors, images, and banners to change the overall appearance of Salesforce. Administrators can define themes and switch themes to provide a different look. The User Interface API response matches the Admin\u2019s selection.',
    icon: salesforceLogo,
    id: 'getADirectoryOfSupportedObjectsServicesDataVVersionUiApiObjectInfo',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/ui-api/object-info`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Object Metadata',
    subtitle: 'Get metadata about a specific object. The response includes metadata describing fields, child relationships, record type, and theme.',
    icon: salesforceLogo,
    id: 'getObjectMetadataServicesDataVVersionUiApiObjectInfoSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/ui-api/object-info/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Values for a Picklist Field',
    subtitle: 'Get metadata about a specific object. The response includes metadata describing fields, child relationships, record type, and theme.',
    icon: salesforceLogo,
    id: 'getValuesForAPicklistFieldServicesDataVVersionUiApiObjectInfoSobjectApiNamePicklistValuesRecordTypeIdFieldApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        help: 'Object API Name',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Type Id',
        id: 'RECORD_TYPE_ID',
        help: 'Record type Id. Use `012000000000000AAA` as default when there are no custom record types.',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Field Api Name',
        id: 'FIELD_API_NAME',
        help: 'Field API Name (optional)',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,recordTypeId,fieldApiName) => `/services/data/v${version}/ui-api/object-info/${sobjectApiName}/picklist-values/${recordTypeId}/${fieldApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Values for All Picklist Fields of a Record Type',
    subtitle: 'Get metadata about a specific object. The response includes metadata describing fields, child relationships, record type, and theme.',
    icon: salesforceLogo,
    id: 'getValuesForAllPicklistFieldsOfARecordTypeServicesDataVVersionUiApiObjectInfoSobjectApiNamePicklistValuesRecordTypeId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Type Id',
        id: 'RECORD_TYPE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,recordTypeId) => `/services/data/v${version}/ui-api/object-info/${sobjectApiName}/picklist-values/${recordTypeId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Child Records',
    subtitle: 'Get child records for a specified record and child relationship name. Relationships are connections between records. On a record detail page, each record in a related list has a child relationship to the parent record.',
    icon: salesforceLogo,
    id: 'getChildRecordsServicesDataVVersionUiApiRecordsRecordIdChildRelationshipsRelationshipName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Relationship Name',
        id: 'RELATIONSHIP_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordId,relationshipName) => `/services/data/v${version}/ui-api/records/${recordId}/child-relationships/${relationshipName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a Record',
    subtitle: 'Get a record\u2019s data.',
    icon: salesforceLogo,
    id: 'getARecordServicesDataVVersionUiApiRecordsRecordId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordId) => `/services/data/v${version}/ui-api/records/${recordId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a Batch of Records',
    subtitle: 'Get data for a batch of records.',
    icon: salesforceLogo,
    id: 'getABatchOfRecordsServicesDataVVersionUiApiRecordsBatchRecordIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Ids',
        id: 'RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordIds) => `/services/data/v${version}/ui-api/records/batch/${recordIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a Record',
    subtitle: 'Create a record. First, make a request to the Clone Record Default or Create Record Default resources to get the default metadata and data for the record.\nAs of API version 43.0, if you pass read-only fields in a request body, the response is an Error with Output.',
    icon: salesforceLogo,
    id: 'createARecordServicesDataVVersionUiApiRecords',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/ui-api/records`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Default Values to Clone a Record',
    subtitle: 'Get the default layout information, object information, and data for cloning a record. After getting the default values, make a request to POST /ui-api/records to create the record.\nThe response contains the default field values for a record cloned from the record specified in <RECORD_ID>, optionally of the specified recordTypeId.\n\nIt also contains the corresponding layout information for edit mode. In the Salesforce user interface, an admin with \u201cCustomize Application\u201d permission can mark a field as required in a layout. When you\u2019re building UI, to determine which fields to mark as required in a layout for edit mode, use the RecordLayoutItem.required property.\n\nThe response contains object metadata for the object type of the record specified in <RECORD_ID> and for any nested objects. For example, /ui-api/record-defaults/clone/001d000000AtfRIAAZ is a request to clone an Account record. It returns object metadata for Account and User, because the OwnerId field on the Account object contains a reference to the User object.',
    icon: salesforceLogo,
    id: 'getDefaultValuesToCloneARecordServicesDataVVersionUiApiRecordDefaultsCloneRecordId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordId) => `/services/data/v${version}/ui-api/record-defaults/clone/${recordId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Default Values to Create a Record',
    subtitle: 'Get the default values for fields for a new record of a specified object and optional record type. After getting the default values, make a request to POST /ui-api/records to create the record.\nThe response contains the default field values for the Full layout type for a new record of the object type specified in <SOBJECT_API_NAME>.\n\nIt also contains the corresponding layout for create mode. In the Salesforce user interface, an admin with \u201cCustomize Application\u201d permission can mark a field as required in a layout. When you\u2019re building UI, to determine which fields to mark as required in a layout for create mode, use the RecordLayoutItem.required property.\n\nThe response contains object metadata for the object specified in <SOBJECT_API_NAME> and for any nested objects. For example, a request to /ui-api/record-defaults/create/Account returns object metadata for Account and User, because the OwnerId field on the Account object contains a reference to the User object.',
    icon: salesforceLogo,
    id: 'getDefaultValuesToCreateARecordServicesDataVVersionUiApiRecordDefaultsCreateRecordId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordId) => `/services/data/v${version}/ui-api/record-defaults/create/${recordId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Lookup Field Suggestions',
    subtitle: 'When a user edits a lookup field, use this resource to search for and display suggestions. You can search for most recently used matches, for matching names, or for any match in a searchable field. You can also specify lookup filter bindings for dependent lookups.',
    icon: salesforceLogo,
    id: 'getLookupFieldSuggestionsServicesDataVVersionUiApiLookupsSobjectApiNameFieldApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Field Api Name',
        id: 'FIELD_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,fieldApiName) => `/services/data/v${version}/ui-api/lookups/${sobjectApiName}/${fieldApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Lookup Field Suggestions for a Specified Object',
    subtitle: 'When a user edits a lookup field, use this resource to search for and display suggestions for a specified object. You can search for most recently used matches, for matching names, or for any match in a searchable field. You can also specify lookup filter bindings for dependent lookups.',
    icon: salesforceLogo,
    id: 'getLookupFieldSuggestionsForASpecifiedObjectServicesDataVVersionUiApiLookupsSobjectApiNameFieldApiNameTargetApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Field Api Name',
        id: 'FIELD_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Target Api Name',
        id: 'TARGET_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,fieldApiName,targetApiName) => `/services/data/v${version}/ui-api/lookups/${sobjectApiName}/${fieldApiName}/${targetApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Global Actions',
    subtitle: 'Get the actions on record detail pages.',
    icon: salesforceLogo,
    id: 'getGlobalActionsServicesDataVVersionUiApiActionsGlobal',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/ui-api/actions/global`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Record Detail Page Actions',
    subtitle: 'Get the actions on record detail pages.',
    icon: salesforceLogo,
    id: 'getRecordDetailPageActionsServicesDataVVersionUiApiActionsRecordRecordIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Ids',
        id: 'RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordIds) => `/services/data/v${version}/ui-api/actions/record/${recordIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Record Edit Page Actions',
    subtitle: 'Get the actions on record detail pages.',
    icon: salesforceLogo,
    id: 'getRecordEditPageActionsServicesDataVVersionUiApiActionsRecordRecordIdsRecordEdit',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Ids',
        id: 'RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordIds) => `/services/data/v${version}/ui-api/actions/record/${recordIds}/record-edit`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Related List Actions',
    subtitle: 'Get the actions on record detail pages.',
    icon: salesforceLogo,
    id: 'getRelatedListActionsServicesDataVVersionUiApiActionsRecordRecordIdsRelatedListRelatedListIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Ids',
        id: 'RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Related List Ids',
        id: 'RELATED_LIST_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordIds,relatedListIds) => `/services/data/v${version}/ui-api/actions/record/${recordIds}/related-list/${relatedListIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Related List Record Actions',
    subtitle: 'Get the actions on records in related lists.',
    icon: salesforceLogo,
    id: 'getRelatedListRecordActionsServicesDataVVersionUiApiActionsRecordRecordIdRelatedListRecordRelatedListRecordIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Id',
        id: 'RECORD_ID',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Related List Record Ids',
        id: 'RELATED_LIST_RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordId,relatedListRecordIds) => `/services/data/v${version}/ui-api/actions/record/${recordId}/related-list-record/${relatedListRecordIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Header Actions',
    subtitle: 'Get the actions on records in related lists.',
    icon: salesforceLogo,
    id: 'getListViewHeaderActionsServicesDataVVersionUiApiActionsListViewListViewIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'List View Ids',
        id: 'LIST_VIEW_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,listViewIds) => `/services/data/v${version}/ui-api/actions/list-view/${listViewIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Record Actions',
    subtitle: 'Get the record actions on list views.',
    icon: salesforceLogo,
    id: 'getListViewRecordActionsServicesDataVVersionUiApiActionsListViewRecordRecordIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Ids',
        id: 'RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordIds) => `/services/data/v${version}/ui-api/actions/list-view-record/${recordIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Chart Actions',
    subtitle: 'Get the record actions on list views.',
    icon: salesforceLogo,
    id: 'getListViewChartActionsServicesDataVVersionUiApiActionsListViewChartSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/ui-api/actions/list-view-chart/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Lightning Page Actions',
    subtitle: 'Get the actions on Lightning pages (FlexiPages).',
    icon: salesforceLogo,
    id: 'getLightningPageActionsServicesDataVVersionUiApiActionsFlexipageFlexipageNames',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Flexipage Names',
        id: 'FLEXIPAGE_NAMES',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,flexipageNames) => `/services/data/v${version}/ui-api/actions/flexipage/${flexipageNames}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Lookup Field Actions',
    subtitle: 'Get the actions on Lightning pages (FlexiPages).',
    icon: salesforceLogo,
    id: 'getLookupFieldActionsServicesDataVVersionUiApiActionsLookupSobjectApiNames',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Names',
        id: 'SOBJECT_API_NAMES',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiNames) => `/services/data/v${version}/ui-api/actions/lookup/${sobjectApiNames}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get MRU List View Actions',
    subtitle: 'Get the header actions on the most recently used (MRU) list view for objects.',
    icon: salesforceLogo,
    id: 'getMruListViewActionsServicesDataVVersionUiApiActionsMruListSobjectApiNames',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Names',
        id: 'SOBJECT_API_NAMES',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiNames) => `/services/data/v${version}/ui-api/actions/mru-list/${sobjectApiNames}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Photo Actions',
    subtitle: 'Get the photo actions for pages. Currently, only group and user pages support photo actions.',
    icon: salesforceLogo,
    id: 'getPhotoActionsServicesDataVVersionUiApiActionsPhotoRecordIds',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Record Ids',
        id: 'RECORD_IDS',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,recordIds) => `/services/data/v${version}/ui-api/actions/photo/${recordIds}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a Favorite',
    subtitle: 'Create a Favorite',
    icon: salesforceLogo,
    id: 'createAFavoriteServicesDataVVersionUiApiFavorites',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/ui-api/favorites`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Get Favorites',
    subtitle: 'Get all of a user\u2019s favorites.',
    icon: salesforceLogo,
    id: 'getFavoritesServicesDataVVersionUiApiFavorites',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/ui-api/favorites`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get a Favorite',
    subtitle: 'Get a favorite.',
    icon: salesforceLogo,
    id: 'getAFavoriteServicesDataVVersionUiApiFavoritesFavoriteId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Favorite Id',
        id: 'FAVORITE_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,favoriteId) => `/services/data/v${version}/ui-api/favorites/${favoriteId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View for an Object',
    subtitle: 'Returns a collection of list views associated with an object.',
    icon: salesforceLogo,
    id: 'getListViewForAnObjectServicesDataVVersionUiApiListUiSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/ui-api/list-ui/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Records per Id',
    subtitle: 'Returns record data for a list view.',
    icon: salesforceLogo,
    id: 'getListViewRecordsPerIdServicesDataVVersionUiApiListRecordsListViewId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'List View Id',
        id: 'LIST_VIEW_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,listViewId) => `/services/data/v${version}/ui-api/list-records/${listViewId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Records per API Name',
    subtitle: 'Returns a collection of list views associated with an object.',
    icon: salesforceLogo,
    id: 'getListViewRecordsPerApiNameServicesDataVVersionUiApiListRecordsSobjectApiNameListViewApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'List View Api Name',
        id: 'LIST_VIEW_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,listViewApiName) => `/services/data/v${version}/ui-api/list-records/${sobjectApiName}/${listViewApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Metadata per Id',
    subtitle: 'Returns list view metadata.',
    icon: salesforceLogo,
    id: 'getListViewMetadataPerIdServicesDataVVersionUiApiListInfoListViewId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'List View Id',
        id: 'LIST_VIEW_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,listViewId) => `/services/data/v${version}/ui-api/list-info/${listViewId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Records and Metadata API Name',
    subtitle: 'Returns record data and metadata for a list view.',
    icon: salesforceLogo,
    id: 'getListViewRecordsAndMetadataApiNameServicesDataVVersionUiApiListInfoSobjectApiNameListViewApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'List View Api Name',
        id: 'LIST_VIEW_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName,listViewApiName) => `/services/data/v${version}/ui-api/list-info/${sobjectApiName}/${listViewApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get List View Records and Metadata per Id',
    subtitle: 'Returns record data and metadata for a list view.',
    icon: salesforceLogo,
    id: 'getListViewRecordsAndMetadataPerIdServicesDataVVersionUiApiListUiListViewId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'List View Id',
        id: 'LIST_VIEW_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,listViewId) => `/services/data/v${version}/ui-api/list-ui/${listViewId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Most Recently Used List View Records',
    subtitle: 'Returns record data for an object\u2019s most recently used (MRU) list view.',
    icon: salesforceLogo,
    id: 'getMostRecentlyUsedListViewRecordsServicesDataVVersionUiApiMruListRecordsSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/ui-api/mru-list-records/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Most Recently Used List View Metadata',
    subtitle: 'Returns metadata for an object\u2019s most recently viewed (MRU) list view.',
    icon: salesforceLogo,
    id: 'getMostRecentlyUsedListViewMetadataServicesDataVVersionUiApiMruListInfoSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/ui-api/mru-list-info/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Most Recently Used List View Records and Metadata',
    subtitle: 'Returns record data and metadata for an object\u2019s most recently used (MRU) list view.',
    icon: salesforceLogo,
    id: 'getMostRecentlyUsedListViewRecordsAndMetadataServicesDataVVersionUiApiMruListUiSobjectApiName',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Sobject Api Name',
        id: 'SOBJECT_API_NAME',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,sobjectApiName) => `/services/data/v${version}/ui-api/mru-list-ui/${sobjectApiName}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Apps',
    subtitle: 'Get metadata for all the apps a user has access to. Metadata for the selected app includes tabs on the app\u2019s navigation bar. Metadata for other apps doesn\u2019t include tabs on the navigation bar.',
    icon: salesforceLogo,
    id: 'getAppsServicesDataVVersionUiApiApps',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/ui-api/apps`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get an App',
    subtitle: 'Get metadata about an app.',
    icon: salesforceLogo,
    id: 'getAnAppServicesDataVVersionUiApiAppsAppId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'APP_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,appId) => `/services/data/v${version}/ui-api/apps/${appId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Last Selected App',
    subtitle: 'Retrieves the app the current user last selected or the app the user sees by default.',
    icon: salesforceLogo,
    id: 'getLastSelectedAppServicesDataVVersionUiApiAppsSelected',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/ui-api/apps/selected`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Personalized Navigation Items',
    subtitle: 'Get a user\u2019s personalized navigation items (tabs).',
    icon: salesforceLogo,
    id: 'getPersonalizedNavigationItemsServicesDataVVersionUiApiAppsAppIdUserNavItems',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'App Id',
        id: 'APP_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,appId) => `/services/data/v${version}/ui-api/apps/${appId}/user-nav-items`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get All Navigation Items',
    subtitle: 'Gets all navigation items (tabs) that the user has access to.',
    icon: salesforceLogo,
    id: 'getAllNavigationItemsServicesDataVVersionUiApiNavItems',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/ui-api/nav-items`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Get Active Theme',
    subtitle: 'Get a Salesforce org\u2019s active theme. A theme uses colors, images, and banners to change the overall appearance of Salesforce. Administrators can define themes and switch themes to provide a different look. The User Interface API response matches the Admin\u2019s selection.',
    icon: salesforceLogo,
    id: 'getActiveThemeServicesDataVVersionUiApiThemesActive',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/ui-api/themes/active`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Predict',
    subtitle: 'Get available prediction definitions.',
    icon: salesforceLogo,
    id: 'predictServicesDataVVersionSmartdatadiscoveryPredict',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/smartdatadiscovery/predict`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Prediction definitions',
    subtitle: 'Get available prediction definitions.',
    icon: salesforceLogo,
    id: 'predictionDefinitionsServicesDataVVersionSmartdatadiscoveryPredictiondefinitions',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version) => `/services/data/v${version}/smartdatadiscovery/predictionDefinitions`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Prediction definition metadata',
    subtitle: 'Get available prediction definitions.',
    icon: salesforceLogo,
    id: 'predictionDefinitionMetadataServicesDataVVersionSmartdatadiscoveryPredictiondefinitionsPredictionDefinitionId',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Prediction Definition Id',
        id: 'PREDICTION_DEFINITION_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,predictionDefinitionId) => `/services/data/v${version}/smartdatadiscovery/predictionDefinitions/${predictionDefinitionId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Prediction models',
    subtitle: 'Get available prediction definitions.',
    icon: salesforceLogo,
    id: 'predictionModelsServicesDataVVersionSmartdatadiscoveryPredictiondefinitionsPredictionDefinitionIdModels',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Version',
        id: 'version',
        type: 'text',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Prediction Definition Id',
        id: 'PREDICTION_DEFINITION_ID',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (version,predictionDefinitionId) => `/services/data/v${version}/smartdatadiscovery/predictionDefinitions/${predictionDefinitionId}/models`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Introspection Query',
    subtitle: null,
    icon: salesforceLogo,
    id: 'introspectionQueryServicesDataVVersionGraphql',
    backButtonId: 'salesforce',
    hasConfig: true,
    children: [],
    queryFunction: (version) => `/services/data/v${version}/graphql`,
    keys: [],
    method: 'post'
  }
];

export const insert = {
  title: 'Salesforce',
  subtitle: 'The Salesforce Platform APIs collection contains 230+ requests for the following Salesforce APIs:\n\n<table><tbody><tr><td>Async Query<br>Auth<br>Bulk (v1 &amp; v2)<br>Composite<br>Connect (Chatter)<br>CPQ<br>Einstein Prediction Service</td><td>GraphQL<br>Metadata<br>Rest<br>Tooling<br>UI</td></tr></tbody></table>\n\n**\u26a0\ufe0f Disclaimers:**\n\n*   This collection is provided as-is. It\'s not officially supported by Salesforce or covered by SLAs.\n*   API documentation is not provided with the collection. Please refer to the [official documentation](https://developer.salesforce.com/docs).\n    \n\n\u2139\ufe0f Report issues and ask questions [here](https://github.com/forcedotcom/postman-salesforce-apis/issues).\n\n## Get started\n\nFollow [this documentation](https://github.com/forcedotcom/postman-salesforce-apis) to get started with the collection.\n\n## Variables Reference\n\nThe collection relies on the following variables:\n\n| Variable | Description |\n| --- | --- |\n| `url` | The base URL for all requests. Either:  <br>\\- `https://test.salesforce.com` for sandboxes or Scratch orgs  <br>\\- `https://login.salesforce.com` for production, Trailhead Playground and Developer Edition orgs  <br>\\- your custom My Domain base URL. |\n| `version` | The Salesforce API version (e.g.: 50.0). |\n| `username` | Your username. |\n| `password` | Your password. |\n| `secretToken` | Your personal [security token](https://help.salesforce.com/articleView?id=user_security_token.htm). |\n| `clientId` | Connected App client Id. |\n| `clientSecret` | Connected App client secret. |\n| `redirectUrl` | Connected App redirect URL for OAuth 2.0. |\n| `initAccessToken` | Initial access token for dynamic Connected App registration. |\n| `site` | Community suffix when connecting with an Experience Cloud user. |\n\nOnly a few of these variables are mandatory. The authentication requests will automatically register and set extra \'private\' variables identified with a `_` prefix (e.g.: `_accessToken`, `_endpoint`, `_orgId`, `_userId`...).',
  icon: salesforceLogo,
  id: 'salesforce',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
