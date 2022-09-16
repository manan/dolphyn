/* eslint-disable */
import intercomLogo from '@/assets/logos/intercom.svg';

const parameters = {};

export const actions = [
  {
    title: 'List all contacts',
    subtitle: 'Fetch a list of all contacts.',
    icon: intercomLogo,
    id: 'listAllContactsContacts',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'The number of items returned in a single response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'The cursor used for pagination in order to fetch the next page of results.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/contacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a contact',
    subtitle: 'Create a new contact (ie. user or lead).',
    icon: intercomLogo,
    id: 'createAContactContacts',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Update Contact Request.Role',
        id: 'role',
        help: 'The role of the contact. Accepted values are user or lead.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updatecontactrequest.External Id',
        id: 'external_id',
        help: 'A unique identifier for the contact which is given to Intercom. Required if role is user and email is blank',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Contact Request.Email',
        id: 'email',
        help: 'The contacts email. Required if role is user and external_id is blank.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Contact Request.Phone',
        id: 'phone',
        help: 'The contacts phone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Contact Request.Name',
        id: 'name',
        help: 'The contacts name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Contact Request.Avatar',
        id: 'avatar',
        help: 'An image URL containing the avatar of a contact.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updatecontactrequest.Last Seen At',
        id: 'last_seen_at',
        help: 'The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually). Unix Timestamp.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updatecontactrequest.Signed Up At',
        id: 'signed_up_at',
        help: 'The time specified for when a contact signed up. Unix Timestamp.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updatecontactrequest.Owner Id',
        id: 'owner_id',
        help: 'The id of an admin that has been assigned account ownership of the contact.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updatecontactrequest.Unsubscribed From Emails',
        id: 'unsubscribed_from_emails',
        help: 'Whether the contact is unsubscribed from emails.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateContactRequest'
        ]
      }
    ],
    queryFunction: () => `/contacts`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Search for contacts',
    subtitle: 'You can search for multiple contacts by the value of their attributes in order to fetch exactly who you want.\n\nTo search for contacts, you need to send a POST request to this endpoint. This will accept a query object in the body which will define your filters in order to search for contacts.\n\nLook at the examples for creating a single filter, multiple filters or nested filters.',
    icon: intercomLogo,
    id: 'searchForContactsContactsSearch',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: () => `/contacts/search`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Retrieve a contact',
    subtitle: 'Fetch the details of a single contact.',
    icon: intercomLogo,
    id: 'retrieveAContactContactsId',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/contacts/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Archive a contact',
    subtitle: 'Archive a single contact.',
    icon: intercomLogo,
    id: 'archiveAContactContactsIdArchive',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/contacts/${id}/archive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Unarchive a contact',
    subtitle: 'Unarchive a single contact.',
    icon: intercomLogo,
    id: 'unarchiveAContactContactsIdUnarchive',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/contacts/${id}/unarchive`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Merge two contacts',
    subtitle: 'Merge a contact with a role of lead into a contact with a role of user.',
    icon: intercomLogo,
    id: 'mergeTwoContactsContactsMerge',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Merge Contacts Request.From',
        id: 'from',
        help: 'The unique identifier for the contact to merge away from. Must be a lead.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MergeContactsRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Merge Contacts Request.Into',
        id: 'into',
        help: '\t\nThe unique identifier for the contact to merge into. Must be a user.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'MergeContactsRequest'
        ]
      }
    ],
    queryFunction: () => `/contacts/merge`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List attached companies',
    subtitle: 'Fetch a list of companies that are associated to a contact.',
    icon: intercomLogo,
    id: 'listAttachedCompaniesContactsIdCompanies',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/contacts/${id}/companies`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Attach a contact',
    subtitle: 'Attach a company to a single contact.',
    icon: intercomLogo,
    id: 'attachAContactContactsIdCompanies',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Attach Company To Contact Request.Id',
        id: 'id',
        help: '\t\nThe unique identifier for the company which is given by Intercom',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'AttachCompanyToContactRequest'
        ]
      }
    ],
    queryFunction: (id) => `/contacts/${id}/companies`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List attached tags',
    subtitle: 'Fetch a list of tags that are associated to a contact.',
    icon: intercomLogo,
    id: 'listAttachedTagsContactsIdTags',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/contacts/${id}/tags`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List attached segments',
    subtitle: 'Fetch a list of segments that are associated to a contact.',
    icon: intercomLogo,
    id: 'listAttachedSegmentsContactsIdSegments',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/contacts/${id}/segments`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List all notes for contact',
    subtitle: 'Fetch a list of notes that are associated to a contact.',
    icon: intercomLogo,
    id: 'listAllNotesForContactContactsIdNotes',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/contacts/${id}/notes`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create a note',
    subtitle: 'Create a note on a single contact.',
    icon: intercomLogo,
    id: 'createANoteContactsIdNotes',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Create Note Request.Body',
        id: 'body',
        help: 'The text of the note.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CreateNoteRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Createnoterequest.Admin Id',
        id: 'admin_id',
        help: 'The unique identifier for the admin which is given by Intercom.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'CreateNoteRequest'
        ]
      }
    ],
    queryFunction: (id) => `/contacts/${id}/notes`,
    keys: [],
    method: 'post'
  },
  {
    title: 'List all companies',
    subtitle: 'You can list companies. The company list is sorted by the last_request_at field and by default is ordered descending, most recently requested first.\n\nNote that the API does not include companies who have no associated users in list responses.',
    icon: intercomLogo,
    id: 'listAllCompaniesCompanies',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'what page of results to fetch defaults to first page.',
        type: 'number',
        value: '1',
        in: 'query',
        constraints: {
          minimum: 1
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Per Page',
        id: 'per_page',
        help: 'how many results per page defaults to 50.',
        type: 'number',
        value: '50',
        in: 'query',
        constraints: {
          minimum: 1,
          maximum: 150
        }
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Order',
        id: 'order',
        help: 'asc or desc. Return the companies in ascending or descending order. defaults to desc.',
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
    queryFunction: () => `/companies`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Create or update a company',
    subtitle: 'You can create or update a company.\n\nCompanies are looked up via company_id in a POST request, if not found via company_id, the new company will be created, if found, that company will be updated.',
    icon: intercomLogo,
    id: 'createOrUpdateACompanyCompanies',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Update Company Request.Name',
        id: 'name',
        help: 'The name of the company.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Updatecompanyrequest.Company Id',
        id: 'company_id',
        help: 'The company id you have defined for the company. Can\'t be updated.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Company Request.Plan',
        id: 'plan',
        help: 'The name of the plan you have associated with the company.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updatecompanyrequest.Remote Created At',
        id: 'remote_created_at',
        help: 'The time the company was created by you.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Company Request.Size',
        id: 'size',
        help: 'The number of employees in this company.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Company Request.Website',
        id: 'website',
        help: 'The URL for this company\'s website. Please note that the value specified here is not validated. Accepts any string.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Update Company Request.Industry',
        id: 'industry',
        help: 'The industry that this company operates in.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Updatecompanyrequest.Monthly Spend',
        id: 'monthly_spend',
        help: 'How much revenue the company generates for your business. Note that this will truncate floats. i.e. it only allow for whole integers, 155.98 will be truncated to 155. Note that this has an upper limit of 2**31-1 or 2147483647..',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'UpdateCompanyRequest'
        ]
      }
    ],
    queryFunction: () => `/companies`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Scroll over all companies',
    subtitle: 'The Company listing functionality does not work well for huge datasets, and can result in errors and performance problems when paging deeply. The Scroll API provides an efficient mechanism for iterating over all companies in a dataset.\n\n* Each app can only have 1 scroll open at a time. You\'ll get an error message if you try to have more than one open per app.\n* If the scroll isn\'t used for 1 minute, it expires and calls with that scroll param will fail\n* If the end of the scroll is reached, \'companies\' will be empty and the scroll parameter will expire',
    icon: intercomLogo,
    id: 'scrollOverAllCompaniesCompaniesScroll',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Scroll Param',
        id: 'scroll_param',
        help: 'You can get the first page of companies by simply sending a GET request to the scroll endpoint. For subsequent requests you will need to use the scroll parameter from the response.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/companies/scroll`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Retrieve a company',
    subtitle: 'Fetch a single company.',
    icon: intercomLogo,
    id: 'retrieveACompanyCompanies',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Name',
        id: 'name',
        help: 'The name of the company. The parameter should be url encoded.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Company Id',
        id: 'company_id',
        help: 'The company_id you have given to the company.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/companies/`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List attached contacts',
    subtitle: 'Fetch a list of all contacts that belong to a company.',
    icon: intercomLogo,
    id: 'listAttachedContactsCompaniesIdContacts',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'The cursor used for pagination in order to fetch the next page of results.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (id) => `/companies/${id}/contacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'List attached segments',
    subtitle: 'Fetch a list of all segments that belong to a company.',
    icon: intercomLogo,
    id: 'listAttachedSegmentsCompaniesIdSegments',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/companies/${id}/segments`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Retrieve a note',
    subtitle: 'Fetch the details of a single note.',
    icon: intercomLogo,
    id: 'retrieveANoteNotesId',
    backButtonId: 'intercom',
    hasConfig: true,
    children: [],
    queryFunction: (id) => `/notes/${id}`,
    keys: [],
    method: 'get'
  }
];

export const insert = {
  title: 'Intercom',
  subtitle: 'Retrieve information, keep your data in sync, or take actions programmatically through Intercom\'s API.',
  icon: intercomLogo,
  id: 'intercom',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
