/* eslint-disable */
import sheetsLogo from '@/assets/logos/sheets.svg';

const parameters = {
  xgafv: {
    isRequired: false,
    title: '$.Xgafv',
    id: '$.xgafv',
    help: 'V1 error format.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: '1',
        text: '1',
        value: '1'
      },
      {
        id: '2',
        text: '2',
        value: '2'
      }
    ]
  },
  accessToken: {
    isRequired: false,
    title: 'Access Token',
    id: 'access_token',
    help: 'OAuth access token.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  alt: {
    isRequired: false,
    title: 'Alt',
    id: 'alt',
    help: 'Data format for response.',
    type: 'select',
    value: null,
    isQueryParameter: true,
    options: [
      {
        id: 'json',
        text: 'Json',
        value: 'json'
      },
      {
        id: 'media',
        text: 'Media',
        value: 'media'
      },
      {
        id: 'proto',
        text: 'Proto',
        value: 'proto'
      }
    ]
  },
  callback: {
    isRequired: false,
    title: 'Callback',
    id: 'callback',
    help: 'JSONP',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  fields: {
    isRequired: false,
    title: 'Fields',
    id: 'fields',
    help: 'Selector specifying which fields to include in a partial response.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  key: {
    isRequired: false,
    title: 'Key',
    id: 'key',
    help: 'API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  oauthToken: {
    isRequired: false,
    title: 'Oauth Token',
    id: 'oauth_token',
    help: 'OAuth 2.0 token for the current user.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  prettyPrint: {
    isRequired: false,
    title: 'Pretty Print',
    id: 'prettyPrint',
    help: 'Returns response with indentations and line breaks.',
    type: 'boolean',
    value: null,
    isQueryParameter: true
  },
  quotaUser: {
    isRequired: false,
    title: 'Quota User',
    id: 'quotaUser',
    help: 'Available to use for quota purposes for server-side applications. Can be any arbitrary string assigned to a user, but should not exceed 40 characters.',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  uploadType: {
    isRequired: false,
    title: 'Upload Type',
    id: 'uploadType',
    help: 'Legacy upload protocol for media (e.g. \'media\', \'multipart\').',
    type: 'text',
    value: null,
    isQueryParameter: true
  },
  uploadProtocol: {
    isRequired: false,
    title: 'Upload Protocol',
    id: 'upload_protocol',
    help: 'Upload protocol for media (e.g. \'raw\', \'multipart\').',
    type: 'text',
    value: null,
    isQueryParameter: true
  }
};

export const actions = [
  {
    title: 'Returns the spreadsheet at the given ID. The caller must specify the spreadsheet ID. By default, data within grids is not returned. You can include grid data in one of 2 ways: * Specify a field mask listing your desired fields using the `fields` URL parameter in HTTP * Set the includeGridData URL parameter to true. If a field mask is set, the `includeGridData` parameter is ignored For large spreadsheets, as a best practice, retrieve only the specific spreadsheet fields that you want. To retrieve only subsets of spreadsheet data, use the ranges URL parameter. Ranges are specified using [A1 notation](/sheets/api/guides/concepts#cell). You can define a single cell (for example, `A1`) or multiple cells (for example, `A1:D5`). You can also get cells from other sheets within the same spreadsheet (for example, `Sheet2!A1:C4`) or retrieve multiple ranges at once (for example, `?ranges=A1:D5&ranges=Sheet2!A1:C4`). Limiting the range returns only the portions of the spreadsheet that intersect the requested ranges.',
    subtitle: 'Returns the spreadsheet at the given ID. The caller must specify the spreadsheet ID. By default, data within grids is not returned. You can include grid data in one of 2 ways: * Specify a field mask listing your desired fields using the `fields` URL parameter in HTTP * Set the includeGridData URL parameter to true. If a field mask is set, the `includeGridData` parameter is ignored For large spreadsheets, as a best practice, retrieve only the specific spreadsheet fields that you want. To retrieve only subsets of spreadsheet data, use the ranges URL parameter. Ranges are specified using [A1 notation](/sheets/api/guides/concepts#cell). You can define a single cell (for example, `A1`) or multiple cells (for example, `A1:D5`). You can also get cells from other sheets within the same spreadsheet (for example, `Sheet2!A1:C4`) or retrieve multiple ranges at once (for example, `?ranges=A1:D5&ranges=Sheet2!A1:C4`). Limiting the range returns only the portions of the spreadsheet that intersect the requested ranges.',
    icon: sheetsLogo,
    id: 'noneVSpreadsheetsSpreadsheetid',
    backButtonId: 'sheets',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Spreadsheet Id',
        id: 'spreadsheetId',
        help: 'The spreadsheet to request.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Include Grid Data',
        id: 'includeGridData',
        help: 'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ranges',
        id: 'ranges',
        help: 'The ranges to retrieve from the spreadsheet.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (spreadsheetId) => `/v4/spreadsheets/${spreadsheetId}`,
    keys: []
  },
  {
    title: 'Returns the developer metadata with the specified ID. The caller must specify the spreadsheet ID and the developer metadata\'s unique metadataId.',
    subtitle: 'Returns the developer metadata with the specified ID. The caller must specify the spreadsheet ID and the developer metadata\'s unique metadataId.',
    icon: sheetsLogo,
    id: 'noneVSpreadsheetsSpreadsheetidDevelopermetadataMetadataid',
    backButtonId: 'sheets',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Spreadsheet Id',
        id: 'spreadsheetId',
        help: 'The ID of the spreadsheet to retrieve metadata from.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Metadata Id',
        id: 'metadataId',
        help: 'The ID of the developer metadata to retrieve.',
        type: 'number',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (spreadsheetId,metadataId) => `/v4/spreadsheets/${spreadsheetId}/developerMetadata/${metadataId}`,
    keys: []
  },
  {
    title: 'Returns a range of values from a spreadsheet. The caller must specify the spreadsheet ID and a range.',
    subtitle: 'Returns a range of values from a spreadsheet. The caller must specify the spreadsheet ID and a range.',
    icon: sheetsLogo,
    id: 'noneVSpreadsheetsSpreadsheetidValuesRange',
    backButtonId: 'sheets',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Spreadsheet Id',
        id: 'spreadsheetId',
        help: 'The ID of the spreadsheet to retrieve data from.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Range',
        id: 'range',
        help: 'The [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell) of the range to retrieve values from.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Date Time Render Option',
        id: 'dateTimeRenderOption',
        help: 'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'serialNumber',
            text: 'Serial Number',
            value: 'SERIAL_NUMBER'
          },
          {
            id: 'formattedString',
            text: 'Formatted String',
            value: 'FORMATTED_STRING'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Major Dimension',
        id: 'majorDimension',
        help: 'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'dimensionUnspecified',
            text: 'Dimension Unspecified',
            value: 'DIMENSION_UNSPECIFIED'
          },
          {
            id: 'rOWS',
            text: 'Rows',
            value: 'ROWS'
          },
          {
            id: 'cOLUMNS',
            text: 'Columns',
            value: 'COLUMNS'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Value Render Option',
        id: 'valueRenderOption',
        help: 'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'formattedValue',
            text: 'Formatted Value',
            value: 'FORMATTED_VALUE'
          },
          {
            id: 'unformattedValue',
            text: 'Unformatted Value',
            value: 'UNFORMATTED_VALUE'
          },
          {
            id: 'fORMULA',
            text: 'Formula',
            value: 'FORMULA'
          }
        ]
      }
    ],
    queryFunction: (spreadsheetId,range) => `/v4/spreadsheets/${spreadsheetId}/values/${range}`,
    keys: []
  },
  {
    title: 'Returns one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more ranges.',
    subtitle: 'Returns one or more ranges of values from a spreadsheet. The caller must specify the spreadsheet ID and one or more ranges.',
    icon: sheetsLogo,
    id: 'noneVSpreadsheetsSpreadsheetidValuesBatchget',
    backButtonId: 'sheets',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Spreadsheet Id',
        id: 'spreadsheetId',
        help: 'The ID of the spreadsheet to retrieve data from.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Date Time Render Option',
        id: 'dateTimeRenderOption',
        help: 'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'serialNumber',
            text: 'Serial Number',
            value: 'SERIAL_NUMBER'
          },
          {
            id: 'formattedString',
            text: 'Formatted String',
            value: 'FORMATTED_STRING'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Major Dimension',
        id: 'majorDimension',
        help: 'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `ranges=[\'A1:B2\'],majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas requesting `ranges=[\'A1:B2\'],majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'dimensionUnspecified',
            text: 'Dimension Unspecified',
            value: 'DIMENSION_UNSPECIFIED'
          },
          {
            id: 'rOWS',
            text: 'Rows',
            value: 'ROWS'
          },
          {
            id: 'cOLUMNS',
            text: 'Columns',
            value: 'COLUMNS'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Ranges',
        id: 'ranges',
        help: 'The [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell) of the range to retrieve values from.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Value Render Option',
        id: 'valueRenderOption',
        help: 'How values should be represented in the output. The default render option is ValueRenderOption.FORMATTED_VALUE.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'formattedValue',
            text: 'Formatted Value',
            value: 'FORMATTED_VALUE'
          },
          {
            id: 'unformattedValue',
            text: 'Unformatted Value',
            value: 'UNFORMATTED_VALUE'
          },
          {
            id: 'fORMULA',
            text: 'Formula',
            value: 'FORMULA'
          }
        ]
      }
    ],
    queryFunction: (spreadsheetId) => `/v4/spreadsheets/${spreadsheetId}/values:batchGet`,
    keys: []
  }
];

export const insert = {
  title: 'Sheets',
  subtitle: 'Reads and writes Google Sheets.',
  icon: sheetsLogo,
  id: 'sheets',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
