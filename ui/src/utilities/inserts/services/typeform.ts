/* eslint-disable */
import typeformLogo from '@/assets/logos/typeform.svg';

const parameters = {};

export const actions = [
  {
    title: 'Retrieve responses',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveResponsesFormsFormIdResponses',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        help: 'Maximum number of responses. Default value is 25. Maximum value is 1000. If your typeform has fewer than 1000 responses, you can retrieve all of the responses in a single request by adding the page_size parameter. If your typeform has more than 1000 responses, use the since/until or before/after query parameters to narrow the scope of your request.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Since',
        id: 'since',
        help: 'Limit request to responses submitted since the specified date and time. Could be passed as int (timestamp in seconds) or in ISO 8601 format, UTC time, to the second, with T as a delimiter between the date and time (2020-03-20T14:00:59).',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Until',
        id: 'until',
        help: 'Limit request to responses submitted until the specified date and time. Could be passed as int (timestamp in seconds) or in ISO 8601 format, UTC time, to the second, with T as a delimiter between the date and time (2020-03-20T14:00:59).',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'After',
        id: 'after',
        help: 'Limit request to responses submitted after the specified token. Could not be used together with sort parameter, as it sorts responses in the order that our system processed them (submitted_at). This ensures that you can traverse the complete set of responses without repeating entries.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Before',
        id: 'before',
        help: 'Limit request to responses submitted before the specified token. Could not be used together with sort parameter, as it sorts responses in the order that our system processed them (submitted_at). This ensures that you can traverse the complete set of responses without repeating entries.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Included Response Ids',
        id: 'included_response_ids',
        help: 'Limit request to the specified responseid values. Use a comma-separated list to specify more than one responseid value.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Excluded Response Ids',
        id: 'excluded_response_ids',
        help: 'Comma-separated list of response_ids  to be excluded from the response.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Completed',
        id: 'completed',
        help: 'Limit responses only to those which were submitted. This parameter changes since/until filter, so if completed=true, it will filter by submittedat, otherwise - landedat.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort',
        id: 'sort',
        help: 'Responses order in {fieldID},{asc|desc} format. You can use built-in submittedat/landedat field IDs or any field ID from your typeform, possible directions are asc/desc. Default value is submitted_at,desc.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Query',
        id: 'query',
        help: 'Limit request to only responses that include the specified string. The string will be escaped and it will be matched aganist all answers fields, hidden fields and variables values.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Fields',
        id: 'fields',
        help: 'Show only specified fields in answers section. If response does not have answers for specified fields, there will be null. Use a comma-separated list to specify more than one field value.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Answered Fields',
        id: 'answered_fields',
        help: 'Limit request to only responses that include the specified fields in answers section. Use a comma-separated list to specify more than one field value - response will contain at least one of the specified fields.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Form Id',
        id: 'form_id',
        help: 'Unique ID for the form. Find in your form URL. For example, in the URL \'https://mysite.typeform.com/to/u6nXL7\' the form_id is u6nXL7.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (formId) => `/forms/${formId}/responses`,
    keys: []
  },
  {
    title: 'Retrieve response file',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveResponseFileFormsFormIdResponsesResponseIdFieldsFieldIdFilesFilename',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Inline',
        id: 'inline',
        help: 'Request a file with HTTP header Content-Disposition: inline.  Possible values: true, false.  Default: false',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Form Id',
        id: 'form_id',
        help: 'Unique ID for the form. Find in your form URL. For example, in the URL \'https://mysite.typeform.com/to/u6nXL7\' the form_id is u6nXL7.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Response Id',
        id: 'response_id',
        help: 'Unique ID for the response.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Field Id',
        id: 'field_id',
        help: 'Unique ID for the file upload field',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Filename',
        id: 'filename',
        help: 'filename for the uploaded file',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (formId,responseId,fieldId,filename) => `/forms/${formId}/responses/${responseId}/fields/${fieldId}/files/${filename}`,
    keys: []
  },
  {
    title: 'Retrieve forms',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveFormsForms',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Returns items that contain the specified string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'The page of results to retrieve. Default 1 is the first page of results.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        help: 'Number of results to retrieve per page. Default is 10. Maximum is 200.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Workspace Id',
        id: 'workspace_id',
        help: 'Retrieve typeforms for the specified workspace.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/forms`,
    keys: []
  },
  {
    title: 'Retrieve form',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveFormFormsFormId',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Form Id',
        id: 'form_id',
        help: 'Unique ID for the form. Find in your form URL. For example, in the URL \'https://mysite.typeform.com/to/u6nXL7\' the form_id is u6nXL7.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (formId) => `/forms/${formId}`,
    keys: []
  },
  {
    title: 'Retrieve custom form messages',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveCustomFormMessagesFormsFormIdMessages',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Form Id',
        id: 'form_id',
        help: 'Unique ID for the form. Find in your form URL. For example, in the URL \'https://mysite.typeform.com/to/u6nXL7\' the form_id is u6nXL7.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (formId) => `/forms/${formId}/messages`,
    keys: []
  },
  {
    title: 'Retrieve image by size',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveImageBySizeImagesImageIdImageSize',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Image Id',
        id: 'image_id',
        help: 'Unique ID for the image to retrieve.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Size',
        id: 'size',
        help: 'Image size to retrieve.\n\ndefault is scaled to a width of 800px.\n\nmobile is scaled to a width of 460px.\n\nthumbnail is scaled so that the smallest image side equals the largest of either 80px wide or 50px in height and then cropped.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (imageId,size) => `/images/${imageId}/image/${size}`,
    keys: []
  },
  {
    title: 'Retrieve background by size',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveBackgroundBySizeImagesImageIdBackgroundSize',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Image Id',
        id: 'image_id',
        help: 'Unique ID for the image to retrieve.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Size',
        id: 'size',
        help: 'Image size to retrieve.\n\ndefault is scaled to fit within a width of 1680px and a height of 1050px.\n\ntablet is scaled to fit within a width of 1024px and a height of 768px.\n\nmobile is scaled to fit within a width of 460px and a height of 320px.\n\nthumbnail is scaled to fit within a width of 80px and a height of 50px.\n\nNOTE: Images used for typeform backgrounds are scaled and cropped from a top-left alignment to make sure they fill the screen properly.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (imageId,size) => `/images/${imageId}/background/${size}`,
    keys: []
  },
  {
    title: 'Retrieve choice image by size',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveChoiceImageBySizeImagesImageIdChoiceSize',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Image Id',
        id: 'image_id',
        help: 'Unique ID for the image to retrieve.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Size',
        id: 'size',
        help: 'Image size to retrieve.\n\ndefault is scaled to fit within a width of 230px and a height of 230px.\n\nthumbnail is scaled so that the smallest image side equals the largest of either 80px wide or 80px in height and then cropped.\n\nsupersize is scaled so that the smallest image side equals the largest of either 310px wide or 233px in height and then cropped.\n\nsupermobile is scaled so that the smallest image side equals the largest of either 238px wide or 164px in height and then cropped.\n\nsupersizefit is scaled to fit within a width of 310px and a height of 233px.\n\nsupermobilefit is scaled to fit within a width of 238px and a height of 164px.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (imageId,size) => `/images/${imageId}/choice/${size}`,
    keys: []
  },
  {
    title: 'Retrieve images collection',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveImagesCollectionImages',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [],
    queryFunction: () => `/images`,
    keys: []
  },
  {
    title: 'Retrieve image',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveImageImagesImageId',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Image Id',
        id: 'image_id',
        help: 'Unique ID for the image to retrieve.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (imageId) => `/images/${imageId}`,
    keys: []
  },
  {
    title: 'Retrieve Form Insights',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveFormInsightsInsightsFormIdSummary',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Form Id',
        id: 'form_id',
        help: 'Unique ID for the form. Find in your form URL. For example, in the URL \'https://mysite.typeform.com/to/u6nXL7\' the form_id is u6nXL7.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (formId) => `/insights/${formId}/summary`,
    keys: []
  },
  {
    title: 'Retrieve webhooks',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveWebhooksFormsFormIdWebhooks',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Form Id',
        id: 'form_id',
        help: 'Unique ID for the form. Find in your form URL. For example, in the URL \'https://mysite.typeform.com/to/u6nXL7\' the form_id is u6nXL7.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (formId) => `/forms/${formId}/webhooks`,
    keys: []
  },
  {
    title: 'Retrieve single webhook',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveSingleWebhookFormsFormIdWebhooksTag',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Form Id',
        id: 'form_id',
        help: 'Unique ID for the form. Find in your form URL. For example, in the URL \'https://mysite.typeform.com/to/u6nXL7\' the form_id is u6nXL7.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Tag',
        id: 'tag',
        help: 'Unique name you want to use for the webhook.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (formId,tag) => `/forms/${formId}/webhooks/${tag}`,
    keys: []
  },
  {
    title: 'Retrieve themes',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveThemesThemes',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'The page of results to retrieve. Default 1 is the first page of results.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        help: 'Number of results to retrieve per page. Default is 10. Maximum is 200.',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/themes`,
    keys: []
  },
  {
    title: 'Retrieve theme',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveThemeThemesThemeId',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Theme Id',
        id: 'theme_id',
        help: 'Unique ID for the theme.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (themeId) => `/themes/${themeId}`,
    keys: []
  },
  {
    title: 'Retrieve your own user',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveYourOwnUserMe',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [],
    queryFunction: () => `/me`,
    keys: []
  },
  {
    title: 'Retrieve workspaces',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveWorkspacesWorkspaces',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Returns items that contain the specified string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'The page of results to retrieve. Default 1 is the first page of results.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        help: 'Number of results to retrieve per page. Default is 10. Maximum is 200.',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/workspaces`,
    keys: []
  },
  {
    title: 'Retrieve account workspaces',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveAccountWorkspacesAccountsAccountIdWorkspaces',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Search',
        id: 'search',
        help: 'Returns items that contain the specified string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'The page of results to retrieve. Default 1 is the first page of results.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page Size',
        id: 'page_size',
        help: 'Number of results to retrieve per page. Default is 10. Maximum is 200.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Account Id',
        id: 'account_id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (accountId) => `/accounts/${accountId}/workspaces`,
    keys: []
  },
  {
    title: 'Retrieve workspace',
    subtitle: null,
    icon: typeformLogo,
    id: 'retrieveWorkspaceWorkspacesWorkspaceId',
    backButtonId: 'typeform',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Workspace Id',
        id: 'workspace_id',
        help: 'Unique ID for the workspace.',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (workspaceId) => `/workspaces/${workspaceId}`,
    keys: []
  }
];

export const insert = {
  title: 'Typeform',
  subtitle: 'Query for forms, responses and more.',
  icon: typeformLogo,
  id: 'typeform',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
