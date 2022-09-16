/* eslint-disable */
import dialpadLogo from '@/assets/logos/dialpad.svg';

const parameters = {};

export const actions = [
  {
    title: 'App Settings -- GET',
    subtitle: 'Gets the app settings of the OAuth app that is associated with the API key for the target, if target_type and target_id are provided. Otherwise, will return the app settings for the company.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'appSettingsGetApiVAppSettings',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Target Id',
        id: 'target_id',
        help: 'The target\'s id.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Target Type',
        id: 'target_type',
        help: 'The target\'s type.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'department',
            text: 'Department',
            value: 'department'
          },
          {
            id: 'office',
            text: 'Office',
            value: 'office'
          },
          {
            id: 'unknown',
            text: 'Unknown',
            value: 'unknown'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          },
          {
            id: 'room',
            text: 'Room',
            value: 'room'
          },
          {
            id: 'staffgroup',
            text: 'Staffgroup',
            value: 'staffgroup'
          },
          {
            id: 'callrouter',
            text: 'Callrouter',
            value: 'callrouter'
          },
          {
            id: 'channel',
            text: 'Channel',
            value: 'channel'
          },
          {
            id: 'coachinggroup',
            text: 'Coachinggroup',
            value: 'coachinggroup'
          },
          {
            id: 'coachingteam',
            text: 'Coachingteam',
            value: 'coachingteam'
          },
          {
            id: 'callcenter',
            text: 'Callcenter',
            value: 'callcenter'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/app/settings`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Blocked Number -- Add',
    subtitle: 'Blocks the specified numbers company-wide.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'blockedNumberAddApiVBlockednumbersAdd',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Blocked Number.Addblockednumbersproto.Numbers',
        id: 'numbers',
        help: 'A list of E164 formatted numbers.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.blocked_number.AddBlockedNumbersProto'
        ]
      }
    ],
    queryFunction: () => `/api/v2/blockednumbers/add`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Blocked Number -- Get',
    subtitle: 'Gets the specified blocked number.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'blockedNumberGetApiVBlockednumbersNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Number',
        id: 'number',
        help: 'A phone number (e164 format).',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (number) => `/api/v2/blockednumbers/${number}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Blocked Number -- Remove',
    subtitle: 'Unblocks the specified numbers company-wide.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'blockedNumberRemoveApiVBlockednumbersRemove',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Blocked Number.Removeblockednumbersproto.Numbers',
        id: 'numbers',
        help: 'A list of E164 formatted numbers.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.blocked_number.RemoveBlockedNumbersProto'
        ]
      }
    ],
    queryFunction: () => `/api/v2/blockednumbers/remove`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Blocked Numbers -- List',
    subtitle: 'Lists all numbers that have been blocked via the API.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'blockedNumbersListApiVBlockednumbers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/blockednumbers`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call -- Get',
    subtitle: 'Get Call status and other information. Added on May 25, 2021 for API v2.\n\nRate limit: 10 per minute.',
    icon: dialpadLogo,
    id: 'callGetApiVCallId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The call\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/call/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call -- Initiate via Ring',
    subtitle: 'Initiates an outbound call to ring all devices (or a single specified device).\n\nAdded on Feb 20, 2020 for API v2.\n\nRate limit: 5 per minute.',
    icon: dialpadLogo,
    id: 'callInitiateViaRingApiVCall',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Call.Ringcallmessage.Phone Number',
        id: 'phone_number',
        help: 'The e164-formatted number to call.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.RingCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Call.Ringcallmessage.User Id',
        id: 'user_id',
        help: 'The id of the user who should make the outbound call.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.RingCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Ringcallmessage.Custom Data',
        id: 'custom_data',
        help: 'Extra data to associate with the call. This will be passed through to any subscribed call events.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.RingCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Ringcallmessage.Device Id',
        id: 'device_id',
        help: 'The device\'s id.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.RingCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Ringcallmessage.Group Id',
        id: 'group_id',
        help: 'The ID of a group that will be used to initiate the call.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.RingCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Ringcallmessage.Group Type',
        id: 'group_type',
        help: 'The type of a group that will be used to initiate the call.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.RingCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Ringcallmessage.Outbound Caller Id',
        id: 'outbound_caller_id',
        help: 'The e164-formatted number shown to the call recipient (or \'blocked\').\n\nIf set to \'blocked\', the recipient will receive a call from \'unknown caller\'. The number can be the caller\'s number, or the caller\'s group number if the group is provided, or the caller\'s company reserved number.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.RingCallMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/call`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Call -- Transfer',
    subtitle: 'Transfers call to another recipient. Added on Sep 25, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callTransferApiVCallIdTransfer',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Transfercallmessage.Custom Data',
        id: 'custom_data',
        help: 'Extra data to associate with the call. This will be passed through to any subscribed call events.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.TransferCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Transfercallmessage.Transfer State',
        id: 'transfer_state',
        help: 'The state which the call should take when it\'s transferred to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.TransferCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Transfercallmessage.Transfer To Call Id',
        id: 'transfer_to_call_id',
        help: 'The id of the ongoing call which the call should be transferred to.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.TransferCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Transfercallmessage.Transfer To Number',
        id: 'transfer_to_number',
        help: 'The phone number which the call should be transferred to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.TransferCallMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/call/${id}/transfer`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Call Back -- Enqueue',
    subtitle: 'Requests a call back to a given number by an operator in a given call center. The call back is added to the queue for the call center like a regular call, and a call is initiated when the next operator becomes available. This API respects all existing call center settings,\ne.g. business / holiday hours and queue settings. This API currently does not allow international call backs. Duplicate call backs for a given number and call center are not allowed. Specific error messages will be provided in case of failure.\n\nAdded on Dec 9, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callBackEnqueueApiVCallback',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Callbackmessage.Call Center Id',
        id: 'call_center_id',
        help: 'The ID of a call center that will be used to fulfill the callback.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.CallbackMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Callbackmessage.Phone Number',
        id: 'phone_number',
        help: 'The e164-formatted number to call back',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.CallbackMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/callback`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Call Back -- Validate',
    subtitle: 'Performs a dry-run of creating a callback request, without adding it to the call center queue.\n\nThis performs the same validation logic as when actually enqueuing a callback request, allowing early identification of problems which would prevent a successful callback request.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callBackValidateApiVCallbackValidate',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Callbackmessage.Call Center Id',
        id: 'call_center_id',
        help: 'The ID of a call center that will be used to fulfill the callback.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.CallbackMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Callbackmessage.Phone Number',
        id: 'phone_number',
        help: 'The e164-formatted number to call back',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.CallbackMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/callback/validate`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Call Centers -- Get',
    subtitle: 'Gets a call center by id. Added on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callCentersGetApiVCallcentersId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The call center\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/callcenters/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Centers -- List',
    subtitle: 'Gets all the call centers for the company. Added on Feb 3, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callCentersListApiVCallcenters',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Office Id',
        id: 'office_id',
        help: 'search call center by office.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Name Search',
        id: 'name_search',
        help: 'search call centers by name or search by the substring of the name. If input example is \'Cool\', output example can be a list of call centers whose name contains the string\n\'Cool\' - [\'Cool call center 1\', \'Cool call center 2049\']',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/callcenters`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Operators -- List',
    subtitle: 'Gets operators for a call center. Added on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'operatorsListApiVCallcentersIdOperators',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The call center\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/callcenters/${id}/operators`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Operator -- Add',
    subtitle: 'Adds an operator to a call center.\n\n>  Warning\n>\n> This API may result in the usage of call center licenses if required and available. If the licenses are required and not available the operation will fail. Licenses are required when adding an operator that does not have a call center license.\n\nAdded on October 2, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'operatorAddApiVCallcentersIdOperators',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Group.Addcallcenteroperatormessage.User Id',
        id: 'user_id',
        help: 'The ID of the user.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddCallCenterOperatorMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Group.Addcallcenteroperatormessage.Keep Paid Numbers',
        id: 'keep_paid_numbers',
        help: 'Whether or not to keep phone numbers when switching to a support license.\n\nNote: Phone numbers require additional number licenses under a support license.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddCallCenterOperatorMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Group.Addcallcenteroperatormessage.License Type',
        id: 'license_type',
        help: 'The type of license to assign to the new operator if a license is required.\n(`agents` or `lite_support_agents`). Defaults to `agents`',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddCallCenterOperatorMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Group. Add Call Center Operator Message.Role',
        id: 'role',
        help: 'The role the user should assume.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddCallCenterOperatorMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Group.Addcallcenteroperatormessage.Skill Level',
        id: 'skill_level',
        help: 'Skill level of the operator. Integer value in range 1 - 100. Default 100.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddCallCenterOperatorMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/callcenters/${id}/operators`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Operator -- Get Duty Status',
    subtitle: 'Gets the operator\'s on duty status and reason.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'operatorGetDutyStatusApiVCallcentersOperatorsIdDutystatus',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The operator\'s user id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/callcenters/operators/${id}/dutystatus`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Router -- List',
    subtitle: 'Lists all of the API call routers for a given company or office.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callRouterListApiVCallrouters',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Office Id',
        id: 'office_id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/callrouters`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Router -- Create',
    subtitle: 'Creates a new API-based call router.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callRouterCreateApiVCallrouters',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Call Router.Createapicallroutermessage.Default Target Id',
        id: 'default_target_id',
        help: 'The ID of the target that should be used as a fallback destination for calls if the call router is disabled or fails.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_router.CreateApiCallRouterMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Call Router.Createapicallroutermessage.Default Target Type',
        id: 'default_target_type',
        help: 'The entity type of the default target.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_router.CreateApiCallRouterMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Call Router.Createapicallroutermessage.Name',
        id: 'name',
        help: 'A human-readable display name for the router.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_router.CreateApiCallRouterMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Call Router.Createapicallroutermessage.Office Id',
        id: 'office_id',
        help: 'The ID of the office to which this router belongs.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_router.CreateApiCallRouterMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Call Router.Createapicallroutermessage.Routing Url',
        id: 'routing_url',
        help: 'The URL that should be used to drive call routing decisions.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_router.CreateApiCallRouterMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Router.Createapicallroutermessage.Enabled',
        id: 'enabled',
        help: 'If set to False, the call router will skip the routing url and instead forward calls straight to the default target.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_router.CreateApiCallRouterMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Router.Createapicallroutermessage.Secret',
        id: 'secret',
        help: 'The call router\'s signature secret. This is a plain text string that you should generate with a minimum length of 32 characters.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_router.CreateApiCallRouterMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/callrouters`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Call Router -- Get',
    subtitle: 'Gets the API call router with the given ID.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callRouterGetApiVCallroutersId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The API call router\'s ID',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/callrouters/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Dialpad Number -- Assign',
    subtitle: 'Assigns a number to a callrouter. The number will automatically be taken from the company\'s reserved pool if there are reserved numbers, otherwise a number will be auto-assigned from the provided area code.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberAssignApiVCallroutersIdAssignNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number.Assignnumbermessage.Area Code',
        id: 'area_code',
        help: 'An area code in which to find an available phone number for assignment.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Number',
        id: 'number',
        help: 'A phone number to assign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Primary',
        id: 'primary',
        help: 'A boolean indicating whether this should become the primary phone number.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/callrouters/${id}/assign_number`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Members -- List',
    subtitle: 'List all the members from a channel\n\nAdded on May 11, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'membersListApiVChannelsIdMembers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The channel id',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (id) => `/api/v2/channels/${id}/members`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Channel -- Add',
    subtitle: 'Adds an user to a channel.\n\nAdded on May 12, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'channelAddApiVChannelsIdMembers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Member Channel.Addchannelmembermessage.User Id',
        id: 'user_id',
        help: 'The user id.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.member_channel.AddChannelMemberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/channels/${id}/members`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Channel -- List',
    subtitle: 'Lists all channels in the company.\n\nAdded on May 11, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'channelListApiVChannels',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'The state of the channel.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/channels`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Channel -- Create',
    subtitle: 'Creates a new channel.\n\nAdded on May 11, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'channelCreateApiVChannels',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Channel. Create Channel Message.Description',
        id: 'description',
        help: 'The description of the channel.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.channel.CreateChannelMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Channel. Create Channel Message.Name',
        id: 'name',
        help: 'The name of the channel.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.channel.CreateChannelMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Channel.Createchannelmessage.Privacy Type',
        id: 'privacy_type',
        help: 'The privacy type of the channel.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.channel.CreateChannelMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Channel.Createchannelmessage.User Id',
        id: 'user_id',
        help: 'The ID of the user who owns the channel. Just for company level API key.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.channel.CreateChannelMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/channels`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Channel -- Get',
    subtitle: 'Get channel by id\n\nAdded on May 11, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'channelGetApiVChannelsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The channel id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/channels/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Coaching Team -- List Members',
    subtitle: 'Get a list of members of a coaching team. Added on Jul 30th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'coachingTeamListMembersApiVCoachingteamsIdMembers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'Id of the coaching team',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/coachingteams/${id}/members`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Coaching Team -- Add Member',
    subtitle: 'Add a user to the specified coaching team as trainee or coach.\n\nAdded on July 5th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'coachingTeamAddMemberApiVCoachingteamsIdMembers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Coaching Team.Coachingteammembermessage.Member Id',
        id: 'member_id',
        help: 'The id of the user added to the coaching team.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.coaching_team.CoachingTeamMemberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Coaching Team.Coachingteammembermessage.Role',
        id: 'role',
        help: 'The role of the user added.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.coaching_team.CoachingTeamMemberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/coachingteams/${id}/members`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Coaching Team -- Get',
    subtitle: 'Get details of a specified coaching team. Added on Jul 30th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'coachingTeamGetApiVCoachingteamsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'Id of the coaching team',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/coachingteams/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Coaching Team -- List',
    subtitle: 'Get a list of all coaching teams in the company. Added on Feb 3rd, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'coachingTeamListApiVCoachingteams',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/coachingteams`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Company -- Get',
    subtitle: 'Gets company information.\n\nAdded on Feb 21, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'companyGetApiVCompany',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/company`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Meeting Room -- List',
    subtitle: 'Lists all conference rooms.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'meetingRoomListApiVConferenceRooms',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/conference/rooms`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Meeting Summary -- List',
    subtitle: 'Lists summaries of meetings that have occured in the specified meeting room.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'meetingSummaryListApiVConferenceMeetings',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Room Id',
        id: 'room_id',
        help: 'The meeting room\'s ID.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/conference/meetings`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Contact -- List',
    subtitle: 'Gets company shared contacts, or user\'s local contacts if owner_id is provided.\n\nAdded on Mar 2, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'contactListApiVContacts',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Owner Id',
        id: 'owner_id',
        help: 'The id of the user who owns the contact.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/contacts`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Contact -- Create',
    subtitle: 'Creates a new contact. Added on Mar 2, 2020 for API v2.\n\nRate limit: 100 per minute.',
    icon: dialpadLogo,
    id: 'contactCreateApiVContacts',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Contact.Createcontactmessage.First Name',
        id: 'first_name',
        help: 'The contact\'s first name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Contact.Createcontactmessage.Last Name',
        id: 'last_name',
        help: 'The contact\'s last name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact.Createcontactmessage.Company Name',
        id: 'company_name',
        help: 'The contact\'s company name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact. Create Contact Message.Emails',
        id: 'emails',
        help: 'The contact\'s emails.\n\nThe first email in the list is the contact\'s primary email.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact. Create Contact Message.Extension',
        id: 'extension',
        help: 'The contact\'s extension number.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact.Createcontactmessage.Job Title',
        id: 'job_title',
        help: 'The contact\'s job title.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact.Createcontactmessage.Owner Id',
        id: 'owner_id',
        help: 'The id of the user who will own this contact.\n\nIf provided, a local contact will be created for this user. Otherwise, the contact will be created as a shared contact in your company.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact. Create Contact Message.Phones',
        id: 'phones',
        help: 'The contact\'s phone numbers.\n\nThe phone number must be in e164 format. The first number in the list is the contact\'s primary phone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact.Createcontactmessage.Trunk Group',
        id: 'trunk_group',
        help: 'The contact\'s trunk group.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact. Create Contact Message.Urls',
        id: 'urls',
        help: 'A list of websites associated with or belonging to this contact.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact.CreateContactMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/contacts`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Contact -- Get',
    subtitle: 'Gets a contact by id. Currently, only contacts of type shared and local can be retrieved by this API.\n\nAdded on Mar 2, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'contactGetApiVContactsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The contact\'s id.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/contacts/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Custom IVR -- Get',
    subtitle: 'Gets all the custom IVRs for a target.\n\nAdded on July 14, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'customIvrGetApiVCustomivrs',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Target Id',
        id: 'target_id',
        help: 'The target\'s id.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Target Type',
        id: 'target_type',
        help: 'Target\'s type.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'department',
            text: 'Department',
            value: 'department'
          },
          {
            id: 'office',
            text: 'Office',
            value: 'office'
          },
          {
            id: 'unknown',
            text: 'Unknown',
            value: 'unknown'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          },
          {
            id: 'room',
            text: 'Room',
            value: 'room'
          },
          {
            id: 'staffgroup',
            text: 'Staffgroup',
            value: 'staffgroup'
          },
          {
            id: 'callrouter',
            text: 'Callrouter',
            value: 'callrouter'
          },
          {
            id: 'channel',
            text: 'Channel',
            value: 'channel'
          },
          {
            id: 'coachinggroup',
            text: 'Coachinggroup',
            value: 'coachinggroup'
          },
          {
            id: 'coachingteam',
            text: 'Coachingteam',
            value: 'coachingteam'
          },
          {
            id: 'callcenter',
            text: 'Callcenter',
            value: 'callcenter'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/customivrs`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Custom IVR -- Create',
    subtitle: 'Creates a new custom IVR for a target.\n\nAdded on June 15, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'customIvrCreateApiVCustomivrs',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Custom Ivr.Createcustomivrmessage.File',
        id: 'file',
        help: 'An MP3 audio file. The file needs to be Base64-encoded.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.custom_ivr.CreateCustomIvrMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Custom Ivr.Createcustomivrmessage.Ivr Type',
        id: 'ivr_type',
        help: 'Type of IVR.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.custom_ivr.CreateCustomIvrMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Custom Ivr.Createcustomivrmessage.Target Id',
        id: 'target_id',
        help: 'The ID of the target to which you want to assign this IVR.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.custom_ivr.CreateCustomIvrMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Custom Ivr.Createcustomivrmessage.Target Type',
        id: 'target_type',
        help: 'The type of the target to which you want to assign this IVR.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.custom_ivr.CreateCustomIvrMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Custom Ivr.Createcustomivrmessage.Description',
        id: 'description',
        help: 'The description of the new IVR. Max 256 characters.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.custom_ivr.CreateCustomIvrMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Custom Ivr.Createcustomivrmessage.Name',
        id: 'name',
        help: 'The name of the new IVR. Max 100 characters.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.custom_ivr.CreateCustomIvrMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/customivrs`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Department -- Get',
    subtitle: 'Gets a department by id. Added on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'departmentGetApiVDepartmentsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The department\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/departments/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Department -- List',
    subtitle: 'Gets all the departments in the company. Added on Feb 3rd, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'departmentListApiVDepartments',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Office Id',
        id: 'office_id',
        help: 'filter departments by office.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Name Search',
        id: 'name_search',
        help: 'search departments by name or search by the substring of the name. If input example is \'Happy\', output example can be a list of departments whose name contains the string Happy - [\'Happy department 1\', \'Happy department 2\']',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/departments`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Operator -- List',
    subtitle: 'Gets operators for a department. Added on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'operatorListApiVDepartmentsIdOperators',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The department\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/departments/${id}/operators`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Operator -- Add',
    subtitle: 'Adds an operator to a department.\n\nAdded on October 2, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'operatorAddApiVDepartmentsIdOperators',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Group.Addoperatormessage.Operator Id',
        id: 'operator_id',
        help: 'ID of the operator to add.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddOperatorMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Group.Addoperatormessage.Operator Type',
        id: 'operator_type',
        help: 'Type of the operator to add. (`user` or `room`)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddOperatorMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Group. Add Operator Message.Role',
        id: 'role',
        help: 'The role of the new operator. (`operator` or `admin`)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.group.AddOperatorMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/departments/${id}/operators`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Dialpad Number -- Assign',
    subtitle: 'Assigns a number to a target. Target includes user, department, office, room, callcenter,\ncallrouter, staffgroup, channel and coachinggroup. The number will automatically be taken from the company\'s reserved pool if there are reserved numbers, otherwise a number will be auto-assigned from the provided area code.\n\nAdded on May 26, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberAssignApiVNumbersNumberAssign',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Number.Assignnumbertargetmessage.Target Id',
        id: 'target_id',
        help: 'The ID of the target to reassign this number to.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Number.Assignnumbertargetmessage.Target Type',
        id: 'target_type',
        help: 'The type of the target.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Target Message.Primary',
        id: 'primary',
        help: 'A boolean indicating whether this should become the target\'s primary phone number.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetMessage'
        ]
      }
    ],
    queryFunction: (number) => `/api/v2/numbers/${number}/assign`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Dialpad Number -- Auto-Assign',
    subtitle: 'Assigns a number to a target. The number will automatically be taken from the company\'s reserved pool if there are reserved numbers, otherwise a number will be auto-assigned from the provided area code. Target includes user, department, office, room, callcenter, callrouter,\nstaffgroup, channel and coachinggroup.\n\nAdded on Novemeber 18, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberAutoAssignApiVNumbersAssign',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Number.Assignnumbertargetgenericmessage.Target Id',
        id: 'target_id',
        help: 'The ID of the target to reassign this number to.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetGenericMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Number.Assignnumbertargetgenericmessage.Target Type',
        id: 'target_type',
        help: 'The type of the target.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetGenericMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number.Assignnumbertargetgenericmessage.Area Code',
        id: 'area_code',
        help: 'An area code in which to find an available phone number for assignment.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetGenericMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Target Generic Message.Number',
        id: 'number',
        help: 'A phone number to assign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetGenericMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Target Generic Message.Primary',
        id: 'primary',
        help: 'A boolean indicating whether this should become the target\'s primary phone number.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberTargetGenericMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/numbers/assign`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Dialpad Number -- List',
    subtitle: 'Gets all numbers in your company.\n\nAdded on May 3, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberListApiVNumbers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Status to filter by.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/numbers`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Dialpad Number -- Get',
    subtitle: 'Gets number details by number.\n\nAdded on May 3, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberGetApiVNumbersNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Number',
        id: 'number',
        help: 'A phone number (e164 format).',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (number) => `/api/v2/numbers/${number}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Phone String -- Reformat',
    subtitle: 'Used to convert local number to E.164 or E.164 to local format.\n\nAdded on June 15, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'phoneStringReformatApiVNumbersFormat',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [],
    queryFunction: () => `/api/v2/numbers/format`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Token -- Deauthorize',
    subtitle: 'Revokes oauth2 tokens for a given oauth app.',
    icon: dialpadLogo,
    id: 'tokenDeauthorizeOauthDeauthorize',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [],
    queryFunction: () => `/oauth2/deauthorize`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Token -- Exchange',
    subtitle: 'Exchanges a static access token for a refresh token pair.',
    icon: dialpadLogo,
    id: 'tokenExchangeOauthExchange',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Frontend.Schemas.Oauth.Exchangetokenrequestbodyschema.Access Token',
        id: 'access_token',
        help: 'The static access token to be exchanged for a token pair.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.ExchangeTokenRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Exchangetokenrequestbodyschema.Client Id',
        id: 'client_id',
        help: 'The client_id of the oauth app.\n\nNote: must either be provided in the request body, or in a basic authorization header.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.ExchangeTokenRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Exchangetokenrequestbodyschema.Client Secret',
        id: 'client_secret',
        help: 'The client_secret of the oauth app.\n\nNote: must either be provided in the request body, or in a basic authorization header.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.ExchangeTokenRequestBodySchema'
        ]
      }
    ],
    queryFunction: () => `/oauth2/exchange`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Token -- Redeem',
    subtitle: 'Exchanges a temporary oauth code for an authorized access token.',
    icon: dialpadLogo,
    id: 'tokenRedeemOauthToken',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Frontend.Schemas.Oauth. Authorize Token Request Body Schema.Code',
        id: 'code',
        help: 'The authorization code that resulted from the oauth2 authorization redirect.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.AuthorizeTokenRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Authorizetokenrequestbodyschema.Client Id',
        id: 'client_id',
        help: 'The client_id of the oauth app.\n\nNote: must either be provided in the request body, or in a basic authorization header.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.AuthorizeTokenRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Authorizetokenrequestbodyschema.Client Secret',
        id: 'client_secret',
        help: 'The client_secret of the oauth app.\n\nNote: must either be provided in the request body, or in a basic authorization header.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.AuthorizeTokenRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Authorizetokenrequestbodyschema.Code Verifier',
        id: 'code_verifier',
        help: 'The PKCE code verifier corresponding to the initial PKCE code challenge, if applicable.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.AuthorizeTokenRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Authorizetokenrequestbodyschema.Grant Type',
        id: 'grant_type',
        help: 'The type of OAuth authorization grant which is being requested (e.g. authorization_code).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.AuthorizeTokenRequestBodySchema'
        ]
      }
    ],
    queryFunction: () => `/oauth2/token`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Token Pair -- Refresh',
    subtitle: 'Exchanges an expired access token for a fresh access token.',
    icon: dialpadLogo,
    id: 'tokenPairRefreshOauthRefresh',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Frontend.Schemas.Oauth.Tokenrefreshrequestbodyschema.Access Token',
        id: 'access_token',
        help: 'The paired access token to be refreshed.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.TokenRefreshRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Frontend.Schemas.Oauth.Tokenrefreshrequestbodyschema.Refresh Token',
        id: 'refresh_token',
        help: 'The paired refresh token that will be used to authorize the refresh.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.TokenRefreshRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Tokenrefreshrequestbodyschema.Client Id',
        id: 'client_id',
        help: 'The client_id of the oauth app.\n\nNote: must either be provided in the request body, or in a basic authorization header.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.TokenRefreshRequestBodySchema'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Frontend.Schemas.Oauth.Tokenrefreshrequestbodyschema.Client Secret',
        id: 'client_secret',
        help: 'The client_secret of the oauth app.\n\nNote: must either be provided in the request body, or in a basic authorization header.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'frontend.schemas.oauth.TokenRefreshRequestBodySchema'
        ]
      }
    ],
    queryFunction: () => `/oauth2/refresh`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Billing Plan -- Get',
    subtitle: 'Gets the plan for an office.\n\nAdded on Mar 19, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'billingPlanGetApiVOfficesOfficeIdPlan',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Office Id',
        id: 'office_id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (officeId) => `/api/v2/offices/${officeId}/plan`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Centers -- List',
    subtitle: 'Gets all the call centers for an office. Added on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callCentersListApiVOfficesOfficeIdCallcenters',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Office Id',
        id: 'office_id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (officeId) => `/api/v2/offices/${officeId}/callcenters`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Coaching Team -- List',
    subtitle: 'Get a list of coaching teams of a office. Added on Jul 30th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'coachingTeamListApiVOfficesOfficeIdTeams',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Office Id',
        id: 'office_id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (officeId) => `/api/v2/offices/${officeId}/teams`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Department -- List',
    subtitle: 'Gets all the departments for an office. Added on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'departmentListApiVOfficesOfficeIdDepartments',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Office Id',
        id: 'office_id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: (officeId) => `/api/v2/offices/${officeId}/departments`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Dialpad Number -- Assign',
    subtitle: 'Assigns a number to a office. The number will automatically be taken from the company\'s reserved pool if there are reserved numbers, otherwise a number will be auto-assigned from the provided area code.\n\nAdded on March 19, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberAssignApiVOfficesIdAssignNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number.Assignnumbermessage.Area Code',
        id: 'area_code',
        help: 'An area code in which to find an available phone number for assignment.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Number',
        id: 'number',
        help: 'A phone number to assign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Primary',
        id: 'primary',
        help: 'A boolean indicating whether this should become the primary phone number.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/offices/${id}/assign_number`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Dialpad Number -- Unassign',
    subtitle: 'Un-assigns a phone number from a office mainline. The number will be returned to the company\'s reserved pool if there is one. Otherwise the number will be released.\n\nAdded on March 19, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberUnassignApiVOfficesIdUnassignNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Number. Unassign Number Message.Number',
        id: 'number',
        help: 'A phone number to unassign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.UnassignNumberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/offices/${id}/unassign_number`,
    keys: [],
    method: 'post'
  },
  {
    title: 'E911 Address -- Get',
    subtitle: 'Gets E911 address of the office by office id.\n\nAdded on May 25, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'eAddressGetApiVOfficesIdE',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/offices/${id}/e911`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Licenses -- List Available',
    subtitle: 'Gets the available licenses for an office.\n\nAdded on July 2, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'licensesListAvailableApiVOfficesOfficeIdAvailableLicenses',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Office Id',
        id: 'office_id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (officeId) => `/api/v2/offices/${officeId}/available_licenses`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Licenses -- Update',
    subtitle: 'Increments the license counts for the office plan.\n\nAdded on Mar 19, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'licensesUpdateApiVOfficesOfficeIdPlanUpdatelicenses',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Additional Number Line Delta',
        id: 'additional_number_line_delta',
        help: 'The allocation delta to apply to the number of additional-number lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Contact Center Line Delta',
        id: 'contact_center_line_delta',
        help: 'The allocation delta to apply to the number of contact-center lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Fax Line Delta',
        id: 'fax_line_delta',
        help: 'The allocation delta to apply to the number of fax lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Room Line Delta',
        id: 'room_line_delta',
        help: 'The allocation delta to apply to the number of room lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Sell Line Delta',
        id: 'sell_line_delta',
        help: 'The allocation delta to apply to the number of sell lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Talk Line Delta',
        id: 'talk_line_delta',
        help: 'The allocation delta to apply to the number of talk lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Tollfree Additional Number Line Delta',
        id: 'tollfree_additional_number_line_delta',
        help: 'The allocation delta to apply to the number of toll-free-additional-number lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Tollfree Room Line Delta',
        id: 'tollfree_room_line_delta',
        help: 'The allocation delta to apply to the number of toll-free-room lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Tollfree Uberconference Line Delta',
        id: 'tollfree_uberconference_line_delta',
        help: 'The allocation delta to apply to the number of toll-free uberconference lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Plan.Adjustlicensesproto.Uberconference Line Delta',
        id: 'uberconference_line_delta',
        help: 'The allocation delta to apply to the number of uberconference lines available for the specified office.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.plan.AdjustLicensesProto'
        ]
      }
    ],
    queryFunction: (officeId) => `/api/v2/offices/${officeId}/plan/updateLicenses`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Off-Duty Status -- List',
    subtitle: '\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'offDutyStatusListApiVOfficesIdOffdutystatuses',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/offices/${id}/offdutystatuses`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Office -- Get',
    subtitle: 'Gets an office by id.\n\nAdded on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'officeGetApiVOfficesId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/offices/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Office -- List',
    subtitle: 'Gets all the offices that are accessible using your api key.\n\nAdded on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'officeListApiVOffices',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/offices`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Operator -- List',
    subtitle: 'Gets mainline operators for an office. Added on May 1, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'operatorListApiVOfficesIdOperators',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/offices/${id}/operators`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Recording Sharelink -- Create',
    subtitle: 'Creates a recording share link.\n\nAdded on Aug 26, 2021 for API v2.\n\nRate limit: 100 per minute.',
    icon: dialpadLogo,
    id: 'recordingSharelinkCreateApiVRecordingsharelink',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Recording Share Link.Createrecordingsharelink.Recording Id',
        id: 'recording_id',
        help: 'The recording entity\'s ID.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.recording_share_link.CreateRecordingShareLink'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Recording Share Link.Createrecordingsharelink.Recording Type',
        id: 'recording_type',
        help: 'The type of the recording entity shared via the link.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.recording_share_link.CreateRecordingShareLink'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Recording Share Link.Createrecordingsharelink.Privacy',
        id: 'privacy',
        help: 'The privacy state of the recording share link.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.recording_share_link.CreateRecordingShareLink'
        ]
      }
    ],
    queryFunction: () => `/api/v2/recordingsharelink`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Recording Sharelink -- Get',
    subtitle: 'Gets a recording share link by id.\n\nAdded on Aug 26, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'recordingSharelinkGetApiVRecordingsharelinkId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The recording share link\'s ID.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/recordingsharelink/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Dialpad Number -- Assign',
    subtitle: 'Assigns a number to a room. The number will automatically be taken from the company\'s reserved block if there are reserved numbers, otherwise a number will be auto-assigned from the provided area code.\n\nAdded on March 19, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberAssignApiVRoomsIdAssignNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number.Assignnumbermessage.Area Code',
        id: 'area_code',
        help: 'An area code in which to find an available phone number for assignment.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Number',
        id: 'number',
        help: 'A phone number to assign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Primary',
        id: 'primary',
        help: 'A boolean indicating whether this should become the primary phone number.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/rooms/${id}/assign_number`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Dialpad Number -- Unassign',
    subtitle: 'Un-assigns a phone number from a room. The number will be returned to the company\'s reserved pool if there is one. Otherwise the number will be released.\n\nAdded on March 19, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberUnassignApiVRoomsIdUnassignNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Number. Unassign Number Message.Number',
        id: 'number',
        help: 'A phone number to unassign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.UnassignNumberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/rooms/${id}/unassign_number`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Room -- List',
    subtitle: 'Gets all rooms in your company, optionally filtering by office.\n\nAdded on Aug 13, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'roomListApiVRooms',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Office Id',
        id: 'office_id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/rooms`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Room -- Create',
    subtitle: 'Creates a new room.\n\nAdded on Mar 8, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'roomCreateApiVRooms',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Room. Create Room Message.Name',
        id: 'name',
        help: 'The name of the room.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.room.CreateRoomMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Room.Createroommessage.Office Id',
        id: 'office_id',
        help: 'The office in which this room resides.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.room.CreateRoomMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/rooms`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Room -- Get',
    subtitle: 'Gets a room by id.\n\nAdded on Aug 13, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'roomGetApiVRoomsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The room\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/rooms/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Room Phone -- Assign PIN',
    subtitle: 'Assigns a PIN for making international calls from rooms\n\nWhen PIN protected international calls are enabled for the company, a PIN is required to make international calls from room phones.\n\nAdded on Aug 16, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'roomPhoneAssignPinApiVRoomsInternationalPin',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Room.Createinternationalpinproto.Customer Ref',
        id: 'customer_ref',
        help: 'An identifier to be printed in the usage summary. Typically used for identifying the person who requested the PIN.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.room.CreateInternationalPinProto'
        ]
      }
    ],
    queryFunction: () => `/api/v2/rooms/international_pin`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Room Phone -- List',
    subtitle: 'Gets all desk phones under a room. Added on May 17, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'roomPhoneListApiVRoomsParentIdDeskphones',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Parent Id',
        id: 'parent_id',
        help: 'The room\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (parentId) => `/api/v2/rooms/${parentId}/deskphones`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Room Phone -- Create',
    subtitle: 'Creates a desk phone under a room. Please note that a room can have at most one desk phone.\n\n**To access this API, please reach out to your account manager or our support team.**\n\nAdded on May 17, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'roomPhoneCreateApiVRoomsParentIdDeskphones',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Deskphone.Createdeskphone.Mac Address',
        id: 'mac_address',
        help: 'MAC address of the desk phone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.deskphone.CreateDeskPhone'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Deskphone. Create Desk Phone.Name',
        id: 'name',
        help: 'Name of the desk phone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.deskphone.CreateDeskPhone'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Deskphone. Create Desk Phone.Type',
        id: 'type',
        help: 'Type (vendor) of the desk phone. Use sip for generic types.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.deskphone.CreateDeskPhone'
        ]
      }
    ],
    queryFunction: (parentId) => `/api/v2/rooms/${parentId}/deskphones`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Room Phone -- Get',
    subtitle: 'Gets a room desk phone by id. Added on May 17, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'roomPhoneGetApiVRoomsParentIdDeskphonesId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Parent Id',
        id: 'parent_id',
        help: 'The room\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The desk phone\'s id.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (parentId,id) => `/api/v2/rooms/${parentId}/deskphones/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SMS -- Send',
    subtitle: 'Sends an SMS message to a phone number or to a Dialpad channel on behalf of a user.\n\nAdded on Dec 18, 2019 for API v2.\n\nTier 0 Rate limit: 100 per minute.\n\nTier 1 Rate limit: 800 per minute.\n\n',
    icon: dialpadLogo,
    id: 'smsSendApiVSms',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Sms.Sendsmsmessage.User Id',
        id: 'user_id',
        help: 'The ID of the user who should be the sender of the SMS.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms.Sendsmsmessage.Channel Hashtag',
        id: 'channel_hashtag',
        help: 'The hashtag of the channel which should receive the SMS.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms.Sendsmsmessage.Infer Country Code',
        id: 'infer_country_code',
        help: 'If true, to_numbers will be assumed to be from the specified user\'s country, and the E164 format requirement will be relaxed.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms. Send S M S Message.Media',
        id: 'media',
        help: 'Base64-encoded media attachment (will cause the message to be sent as MMS).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms.Sendsmsmessage.Sender Group Id',
        id: 'sender_group_id',
        help: 'The ID of an office, department, or call center that the User should send the message on behalf of.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms.Sendsmsmessage.Sender Group Type',
        id: 'sender_group_type',
        help: 'The sender group\'s type (i.e. office, department, or callcenter).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms. Send S M S Message.Text',
        id: 'text',
        help: 'The contents of the message that should be sent.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms.Sendsmsmessage.To Numbers',
        id: 'to_numbers',
        help: 'Up to 10 E164-formatted phone numbers who should receive the SMS.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms.SendSMSMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/sms`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Stats -- Get Result',
    subtitle: 'Gets the progress and result of a statistics request.\n\nAdded on May 3, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'statsGetResultApiVStatsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'Request ID returned by a POST /stats request.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/stats/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Stats -- Initiate Processing',
    subtitle: 'Begins processing statistics asynchronously, returning a request id to get the status and result of the result. The results should be queried by calling GET /stats/{request_id}. Stats for the whole company will be processed by default. An office_id can be provided to limit stats to a single office. A target_id and target_type can be provided to limit stats to a single target.\n\nAdded on May 3, 2018 for API v2.\n\nRate limit: 200 per hour.',
    icon: dialpadLogo,
    id: 'statsInitiateProcessingApiVStats',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Stats.Processstatsmessage.Export Type',
        id: 'export_type',
        help: 'Whether to return aggregated statistics (stats), or individual rows for each record\n(records).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Stats.Processstatsmessage.Stat Type',
        id: 'stat_type',
        help: 'The type of statistics to be returned.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Coaching Group',
        id: 'coaching_group',
        help: 'Whether or not the the statistics should be for trainees of the coach group with the given target_id.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Coaching Team',
        id: 'coaching_team',
        help: 'Whether or not the the statistics should be for trainees of the coach team with the given target_id.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Days Ago End',
        id: 'days_ago_end',
        help: 'End of the date range to get statistics for.\n\nThis is the number of days to look back relative to the current day. Used in conjunction with days_ago_start to specify a range.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Days Ago Start',
        id: 'days_ago_start',
        help: 'Start of the date range to get statistics for.\n\nThis is the number of days to look back relative to the current day. Used in conjunction with days_ago_end to specify a range.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Group By',
        id: 'group_by',
        help: 'This param is only applicable when the stat_type is specified as call. For call stats, group calls by user per day (default), get total metrics by day, or break down by department and call center (office only).',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Is Today',
        id: 'is_today',
        help: 'Whether or not the statistics are for the current day.\n\nNOTE: days_ago_start and days_ago_end are ignored if this is passed in.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Office Id',
        id: 'office_id',
        help: 'ID of the office to get statistics for.\n\nIf a target_id and target_type are passed in this value is ignored and instead the target is used.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Target Id',
        id: 'target_id',
        help: 'The target\'s id.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats.Processstatsmessage.Target Type',
        id: 'target_type',
        help: 'Target\'s type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Stats. Process Stats Message.Timezone',
        id: 'timezone',
        help: 'Timezone using a tz database name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.stats.ProcessStatsMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/stats`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Agent Status -- List',
    subtitle: 'Gets a list of all the agent status event subscriptions of a company.\n\nAdded on May 7th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'agentStatusListApiVSubscriptionsAgentStatus',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/agent_status`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Agent Status -- Create',
    subtitle: 'Creates an agent status event subscription for your company. A webhook_id is required so that we know to which url the events shall be sent. Please be aware that only call center agent is supported for agent event subscription now.\n\nAdded on May 7th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'agentStatusCreateApiVSubscriptionsAgentStatus',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Agent Status Event Subscription.Createagentstatuseventsubscription.Agent Type',
        id: 'agent_type',
        help: 'The agent type this event subscription subscribes to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.agent_status_event_subscription.CreateAgentStatusEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Agent Status Event Subscription.Createagentstatuseventsubscription.Enabled',
        id: 'enabled',
        help: 'Whether or not the this agent status event subscription is enabled.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.agent_status_event_subscription.CreateAgentStatusEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Agent Status Event Subscription.Createagentstatuseventsubscription.Endpoint Id',
        id: 'endpoint_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.agent_status_event_subscription.CreateAgentStatusEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Agent Status Event Subscription.Createagentstatuseventsubscription.Webhook Id',
        id: 'webhook_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.\n\nOld name of for endpoint_id backward compatibility.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.agent_status_event_subscription.CreateAgentStatusEventSubscription'
        ]
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/agent_status`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Agent Status -- Get',
    subtitle: 'Gets an agent status event subscription by id.\n\nAdded on May 7th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'agentStatusGetApiVSubscriptionsAgentStatusId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The event subscription\'s ID, which is generated after creating an event subscription successfully.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/subscriptions/agent_status/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Event -- List',
    subtitle: 'Gets a list of all the call event subscriptions of a company or of a target.\n\nAdded on April 23rd, 2021 for API v2.\n\nNOTE: See https://developers.dialpad.com/v1.0-archive/reference for APIs that can operate on subscriptions that were created via the deprecated APIs.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callEventListApiVSubscriptionsCall',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Target Id',
        id: 'target_id',
        help: 'The target\'s id.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Target Type',
        id: 'target_type',
        help: 'Target\'s type.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'department',
            text: 'Department',
            value: 'department'
          },
          {
            id: 'office',
            text: 'Office',
            value: 'office'
          },
          {
            id: 'unknown',
            text: 'Unknown',
            value: 'unknown'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          },
          {
            id: 'room',
            text: 'Room',
            value: 'room'
          },
          {
            id: 'staffgroup',
            text: 'Staffgroup',
            value: 'staffgroup'
          },
          {
            id: 'callrouter',
            text: 'Callrouter',
            value: 'callrouter'
          },
          {
            id: 'channel',
            text: 'Channel',
            value: 'channel'
          },
          {
            id: 'coachinggroup',
            text: 'Coachinggroup',
            value: 'coachinggroup'
          },
          {
            id: 'coachingteam',
            text: 'Coachingteam',
            value: 'coachingteam'
          },
          {
            id: 'callcenter',
            text: 'Callcenter',
            value: 'callcenter'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/call`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Event -- Create',
    subtitle: 'Creates a call event subscription. A webhook_id is required so that we know to which url the events shall be sent. Call states can be used to limit the states for which call events are sent. A target_type and target_id may optionally be provided to scope the events only to the calls to/from that target.\n\nNote: **To include the recording url in call events, your API key needs to have the\n\'recordings_export\' OAuth scope.**\n\nAdded on April 23rd, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callEventCreateApiVSubscriptionsCall',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Event Subscription.Createcalleventsubscription.Call States',
        id: 'call_states',
        help: 'The call event subscription\'s list of call states.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_event_subscription.CreateCallEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Event Subscription.Createcalleventsubscription.Enabled',
        id: 'enabled',
        help: 'Whether or not the call event subscription is enabled.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_event_subscription.CreateCallEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Event Subscription.Createcalleventsubscription.Endpoint Id',
        id: 'endpoint_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_event_subscription.CreateCallEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Event Subscription.Createcalleventsubscription.Group Calls Only',
        id: 'group_calls_only',
        help: 'Call event subscription for group calls only.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_event_subscription.CreateCallEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Event Subscription.Createcalleventsubscription.Target Id',
        id: 'target_id',
        help: 'The ID of the specific target for which events should be sent.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_event_subscription.CreateCallEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Event Subscription.Createcalleventsubscription.Target Type',
        id: 'target_type',
        help: 'The target type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_event_subscription.CreateCallEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call Event Subscription.Createcalleventsubscription.Webhook Id',
        id: 'webhook_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.\n\nOld name of for endpoint_id backward compatibility.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call_event_subscription.CreateCallEventSubscription'
        ]
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/call`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Call Event -- Get',
    subtitle: 'Gets a call event subscription by id.\n\nAdded on April 23rd, 2021 for API v2.\n\nNOTE: See https://developers.dialpad.com/v1.0-archive/reference for APIs that can operate on subscriptions that were created via the deprecated APIs.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callEventGetApiVSubscriptionsCallId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The event subscription\'s ID, which is generated after creating an event subscription successfully.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/subscriptions/call/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Contact Event -- List',
    subtitle: 'Gets a list of all the contact event subscriptions of a company.\n\nAdded on April 23rd, 2021 for API v2.\n\nNOTE: See https://developers.dialpad.com/v1.0-archive/reference for APIs that can operate on subscriptions that were created via the deprecated APIs.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'contactEventListApiVSubscriptionsContact',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/contact`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Contact Event -- Create',
    subtitle: 'Creates a contact event subscription for your company. A webhook_id is required so that we know to which url the events shall be sent. Be aware that only shared contacts are supported for event subscriptions now.\n\nAdded on April 23rd, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'contactEventCreateApiVSubscriptionsContact',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Contact Event Subscription.Createcontacteventsubscription.Contact Type',
        id: 'contact_type',
        help: 'The contact type this event subscription subscribes to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact_event_subscription.CreateContactEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact Event Subscription.Createcontacteventsubscription.Enabled',
        id: 'enabled',
        help: 'Whether or not the contact event subscription is enabled.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact_event_subscription.CreateContactEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact Event Subscription.Createcontacteventsubscription.Endpoint Id',
        id: 'endpoint_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact_event_subscription.CreateContactEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Contact Event Subscription.Createcontacteventsubscription.Webhook Id',
        id: 'webhook_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.\n\nOld name of for endpoint_id backward compatibility.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.contact_event_subscription.CreateContactEventSubscription'
        ]
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/contact`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Contact Event -- Get',
    subtitle: 'Gets a contact event subscription by id.\n\nAdded on April 23rd, 2021 for API v2.\n\nNOTE: See https://developers.dialpad.com/v1.0-archive/reference for APIs that can operate on subscriptions that were created via the deprecated APIs.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'contactEventGetApiVSubscriptionsContactId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The event subscription\'s ID, which is generated after creating an event subscription successfully.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/subscriptions/contact/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SMS Event -- List',
    subtitle: 'Gets a list of all the SMS event subscriptions of a company or of a target.\n\nAdded on April 9th, 2021 for API v2.\n\nNOTE: See https://developers.dialpad.com/v1.0-archive/reference for APIs that can operate on subscriptions that were created via the deprecated APIs.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'smsEventListApiVSubscriptionsSms',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Target Id',
        id: 'target_id',
        help: 'The target\'s id.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Target Type',
        id: 'target_type',
        help: 'Target\'s type.',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'department',
            text: 'Department',
            value: 'department'
          },
          {
            id: 'office',
            text: 'Office',
            value: 'office'
          },
          {
            id: 'unknown',
            text: 'Unknown',
            value: 'unknown'
          },
          {
            id: 'user',
            text: 'User',
            value: 'user'
          },
          {
            id: 'room',
            text: 'Room',
            value: 'room'
          },
          {
            id: 'staffgroup',
            text: 'Staffgroup',
            value: 'staffgroup'
          },
          {
            id: 'callrouter',
            text: 'Callrouter',
            value: 'callrouter'
          },
          {
            id: 'channel',
            text: 'Channel',
            value: 'channel'
          },
          {
            id: 'coachinggroup',
            text: 'Coachinggroup',
            value: 'coachinggroup'
          },
          {
            id: 'coachingteam',
            text: 'Coachingteam',
            value: 'coachingteam'
          },
          {
            id: 'callcenter',
            text: 'Callcenter',
            value: 'callcenter'
          }
        ]
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/sms`,
    keys: [],
    method: 'get'
  },
  {
    title: 'SMS Event -- Create',
    subtitle: 'Creates a SMS event subscription. A webhook_id is required so that we know to which url the events shall be sent. A SMS direction is also required in order to limit the direction for which SMS events are sent. Use \'all\' to get SMS events for all directions. A target_type and target_id may optionally be provided to scope the events only to SMS to/from that target.\n\nNOTE: **To include the MESSAGE CONTENT in SMS events, your API key needs to have the\n\'message_content_export\' OAuth scope.**\n\nNOTE: See https://developers.dialpad.com/v1.0-archive/reference for APIs that can operate on subscriptions that were created via the deprecated APIs.\n\nAdded on April 9th, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'smsEventCreateApiVSubscriptionsSms',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Sms Event Subscription.Createsmseventsubscription.Direction',
        id: 'direction',
        help: 'The SMS direction this event subscription subscribes to.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms_event_subscription.CreateSmsEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms Event Subscription.Createsmseventsubscription.Enabled',
        id: 'enabled',
        help: 'Whether or not the SMS event subscription is enabled.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms_event_subscription.CreateSmsEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms Event Subscription.Createsmseventsubscription.Endpoint Id',
        id: 'endpoint_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms_event_subscription.CreateSmsEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms Event Subscription.Createsmseventsubscription.Target Id',
        id: 'target_id',
        help: 'The ID of the specific target for which events should be sent.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms_event_subscription.CreateSmsEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms Event Subscription.Createsmseventsubscription.Target Type',
        id: 'target_type',
        help: 'The target\'s type.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms_event_subscription.CreateSmsEventSubscription'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Sms Event Subscription.Createsmseventsubscription.Webhook Id',
        id: 'webhook_id',
        help: 'The logging endpoint\'s ID, which is generated after creating a webhook or websocket successfully.\n\nOld name of for endpoint_id backward compatibility.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.sms_event_subscription.CreateSmsEventSubscription'
        ]
      }
    ],
    queryFunction: () => `/api/v2/subscriptions/sms`,
    keys: [],
    method: 'post'
  },
  {
    title: 'SMS Event -- Get',
    subtitle: 'Gets a SMS event subscription by id.\n\nAdded on April 9th, 2021 for API v2.\n\nNOTE: See https://developers.dialpad.com/v1.0-archive/reference for APIs that can operate on subscriptions that were created via the deprecated APIs.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'smsEventGetApiVSubscriptionsSmsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The event subscription\'s ID, which is generated after creating an event subscription successfully.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/subscriptions/sms/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Transcript -- Get',
    subtitle: 'Gets the transcript of a call.\n\nAdded on Dec 18, 2019 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callTranscriptGetApiVTranscriptsCallId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Call Id',
        id: 'call_id',
        help: 'The call\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (callId) => `/api/v2/transcripts/${callId}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call Transcript -- Get URL',
    subtitle: 'Gets the transcript url of a call.\n\nAdded on June 9, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'callTranscriptGetUrlApiVTranscriptsCallIdUrl',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Call Id',
        id: 'call_id',
        help: 'The call\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (callId) => `/api/v2/transcripts/${callId}/url`,
    keys: [],
    method: 'get'
  },
  {
    title: 'User Device -- Get',
    subtitle: 'Gets a device by ID.\n\nAdded on Feb 4, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'userDeviceGetApiVUserdevicesId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The device\'s id.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/userdevices/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'User Device -- List',
    subtitle: 'Lists the devices for a specific user.\n\nAdded on Feb 4, 2020 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'userDeviceListApiVUserdevices',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'User Id',
        id: 'user_id',
        help: 'The user\'s id. (\'me\' can be used if you are using a user level API key)',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/userdevices`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Call -- Initiate',
    subtitle: 'Causes a user\'s native Dialpad application to initiate an outbound call. Added on Nov 18, 2019 for API v2.\n\nRate limit: 5 per minute.',
    icon: dialpadLogo,
    id: 'callInitiateApiVUsersIdInitiateCall',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Initiatecallmessage.Custom Data',
        id: 'custom_data',
        help: 'Extra data to associate with the call. This will be passed through to any subscribed call events.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.InitiateCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Initiatecallmessage.Group Id',
        id: 'group_id',
        help: 'The ID of a group that will be used to initiate the call.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.InitiateCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Initiatecallmessage.Group Type',
        id: 'group_type',
        help: 'The type of a group that will be used to initiate the call.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.InitiateCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Initiatecallmessage.Outbound Caller Id',
        id: 'outbound_caller_id',
        help: 'The e164-formatted number shown to the call recipient (or \'blocked\').\n\nIf set to \'blocked\', the recipient will receive a call from \'unknown caller\'. The number can be the caller\'s number, or the caller\'s group number if the group is provided,\nor the caller\'s company reserved number.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.InitiateCallMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Call.Initiatecallmessage.Phone Number',
        id: 'phone_number',
        help: 'The e164-formatted number to call.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.call.InitiateCallMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/users/${id}/initiate_call`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Desk Phone -- List',
    subtitle: 'Gets all desk phones under a user. Added on May 17, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'deskPhoneListApiVUsersParentIdDeskphones',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Parent Id',
        id: 'parent_id',
        help: 'The user\'s id. (\'me\' can be used if you are using a user level API key)',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (parentId) => `/api/v2/users/${parentId}/deskphones`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Desk Phone -- Create',
    subtitle: 'Creates a desk phone under a user.\n\n**To access this API, please reach out to your account manager or our support team.**\n\nAdded on May 17, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'deskPhoneCreateApiVUsersParentIdDeskphones',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Deskphone.Createdeskphone.Mac Address',
        id: 'mac_address',
        help: 'MAC address of the desk phone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.deskphone.CreateDeskPhone'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Deskphone. Create Desk Phone.Name',
        id: 'name',
        help: 'Name of the desk phone.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.deskphone.CreateDeskPhone'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Deskphone. Create Desk Phone.Type',
        id: 'type',
        help: 'Type (vendor) of the desk phone. Use sip for generic types.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.deskphone.CreateDeskPhone'
        ]
      }
    ],
    queryFunction: (parentId) => `/api/v2/users/${parentId}/deskphones`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Desk Phone -- Get',
    subtitle: 'Gets a user desk phone by id. Added on May 17, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'deskPhoneGetApiVUsersParentIdDeskphonesId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Parent Id',
        id: 'parent_id',
        help: 'The user\'s id. (\'me\' can be used if you are using a user level API key)',
        type: 'number',
        value: null,
        in: 'path'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The desk phone\'s id.',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (parentId,id) => `/api/v2/users/${parentId}/deskphones/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Dialpad Number -- Assign',
    subtitle: 'Assigns a number to a user. The number will automatically be taken from the company\'s reserved block if there are reserved numbers, otherwise a number will be auto-assigned from the provided area code.\n\nAdded on May 3, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberAssignApiVUsersIdAssignNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number.Assignnumbermessage.Area Code',
        id: 'area_code',
        help: 'An area code in which to find an available phone number for assignment.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Number',
        id: 'number',
        help: 'A phone number to assign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Number. Assign Number Message.Primary',
        id: 'primary',
        help: 'A boolean indicating whether this should become the primary phone number.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.AssignNumberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/users/${id}/assign_number`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Dialpad Number -- Unassign',
    subtitle: 'Un-assigns a phone number from a user. The number will be returned to the company\'s reserved block if there is one. Otherwise the number will be released.\n\nAdded on May 3, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'dialpadNumberUnassignApiVUsersIdUnassignNumber',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Number. Unassign Number Message.Number',
        id: 'number',
        help: 'A phone number to unassign. (e164-formatted)',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.number.UnassignNumberMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/users/${id}/unassign_number`,
    keys: [],
    method: 'post'
  },
  {
    title: 'E911 Address -- Get',
    subtitle: 'Gets E911 address of the user by user id.\n\nAdded on May 25, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'eAddressGetApiVUsersIdE',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The office\'s id.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/users/${id}/e911`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Persona -- List',
    subtitle: 'Provides a list of personas for a user.\n\nA persona is a target that a user can make calls from. The receiver of the call will see the details of the persona rather than the user.\n\nAdded on February 12, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'personaListApiVUsersIdPersonas',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The user\'s id. (\'me\' can be used if you are using a user level API key)',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/users/${id}/personas`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Screen-pop -- Trigger',
    subtitle: 'Initiates screen pop for user device. Requires the \'screen_pop\' scope.\n\nRate limit: 5 per minute.',
    icon: dialpadLogo,
    id: 'screenPopTriggerApiVUsersIdScreenpop',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Screen Pop.Initiatescreenpopmessage.Screen Pop Uri',
        id: 'screen_pop_uri',
        help: 'The screen pop\'s url.\n\nUrl should start with scheme name such as http or https. Be aware that url with userinfo subcomponent, such as \'https://username:password@www.example.com\',\nis not supported for security reasons.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.screen_pop.InitiateScreenPopMessage'
        ]
      }
    ],
    queryFunction: (id) => `/api/v2/users/${id}/screenpop`,
    keys: [],
    method: 'post'
  },
  {
    title: 'User -- List',
    subtitle: 'Gets company users, optionally filtering by email.\n\nAdded on March 22, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'userListApiVUsers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'Filter results by the specified user state (e.g. active, suspended, deleted)',
        type: 'select',
        value: null,
        in: 'query',
        options: [
          {
            id: 'active',
            text: 'Active',
            value: 'active'
          },
          {
            id: 'cancelled',
            text: 'Cancelled',
            value: 'cancelled'
          },
          {
            id: 'suspended',
            text: 'Suspended',
            value: 'suspended'
          },
          {
            id: 'pending',
            text: 'Pending',
            value: 'pending'
          },
          {
            id: 'deleted',
            text: 'Deleted',
            value: 'deleted'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Email',
        id: 'email',
        help: 'The user\'s email.',
        type: 'text',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/users`,
    keys: [],
    method: 'get'
  },
  {
    title: 'User -- Create',
    subtitle: 'Creates a new user.\n\nAdded on March 22, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'userCreateApiVUsers',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.User. Create User Message.Email',
        id: 'email',
        help: 'The user\'s email.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.user.CreateUserMessage'
        ]
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.User.Createusermessage.Office Id',
        id: 'office_id',
        help: 'The user\'s office id.',
        type: 'number',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.user.CreateUserMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.User.Createusermessage.Auto Assign',
        id: 'auto_assign',
        help: 'If set to true, a number will be automatically assigned.',
        type: 'boolean',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.user.CreateUserMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.User.Createusermessage.First Name',
        id: 'first_name',
        help: 'The user\'s first name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.user.CreateUserMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.User.Createusermessage.Last Name',
        id: 'last_name',
        help: 'The user\'s last name.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.user.CreateUserMessage'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.User. Create User Message.License',
        id: 'license',
        help: 'The user\'s license type. This affects billing for the user.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.user.CreateUserMessage'
        ]
      }
    ],
    queryFunction: () => `/api/v2/users`,
    keys: [],
    method: 'post'
  },
  {
    title: 'User -- Get',
    subtitle: 'Gets a user by id.\n\nAdded on March 22, 2018 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'userGetApiVUsersId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The user\'s id. (\'me\' can be used if you are using a user level API key)',
        type: 'text',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/users/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Webhook -- List',
    subtitle: 'Gets a list of all the webhooks that are associated with the company.\n\nAdded on April 2nd, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'webhookListApiVWebhooks',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/webhooks`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Webhook -- Create',
    subtitle: 'Creates a new webhook for your company.\n\nAn unique webhook ID will be generated when successfully creating a webhook. A webhook ID is to be required when creating event subscriptions. One webhook ID can be shared between multiple event subscriptions. When triggered, events will be sent to the provided hook_url under webhook. If a secret is provided, the webhook events will be encoded and signed in the JWT format using the shared secret with the HS256 algorithm. The JWT payload should be decoded and the signature verified to ensure that the event came from Dialpad. If no secret is provided, unencoded events will be sent in the JSON format. It is recommended to provide a secret so that you can verify the authenticity of the event.\n\nAdded on April 2nd, 2021 for API v2.\n\nRate limit: 100 per minute.',
    icon: dialpadLogo,
    id: 'webhookCreateApiVWebhooks',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Protos.Webhook.Createwebhook.Hook Url',
        id: 'hook_url',
        help: 'The webhook\'s URL. Triggered events will be sent to the url provided here.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.webhook.CreateWebhook'
        ]
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Webhook. Create Webhook.Secret',
        id: 'secret',
        help: 'Webhook\'s signature secret that\'s used to confirm the validity of the request.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.webhook.CreateWebhook'
        ]
      }
    ],
    queryFunction: () => `/api/v2/webhooks`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Webhook -- Get',
    subtitle: 'Gets a webhook by id.\n\nAdded on April 2nd, 2021 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'webhookGetApiVWebhooksId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The webhook\'s ID, which is generated after creating a webhook successfully.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/webhooks/${id}`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Websocket -- List',
    subtitle: 'Gets a list of all the websockets that are associated with the company.\n\nAdded on April 5th, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'websocketListApiVWebsockets',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Cursor',
        id: 'cursor',
        help: 'A token used to return the next page of a previous request. Use the cursor provided in the previous response.',
        type: 'text',
        value: null,
        in: 'query'
      },
      {
        hidden: false,
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'The maximum number of results to return.',
        type: 'number',
        value: null,
        in: 'query'
      }
    ],
    queryFunction: () => `/api/v2/websockets`,
    keys: [],
    method: 'get'
  },
  {
    title: 'Websocket -- Create',
    subtitle: 'Creates a new websocket for your company.\n\nAn unique websocket ID will be generated when successfully creating a websocket. A websocket ID is to be required when creating event subscriptions. One websocket ID can be shared between multiple event subscriptions. When triggered, events will be sent to the provided hook_url under websocket. If a secret is provided, the websocket events will be encoded and signed in the JWT format using the shared secret with the HS256 algorithm. The JWT payload should be decoded and the signature verified to ensure that the event came from Dialpad. If no secret is provided, unencoded events will be sent in the JSON format. It is recommended to provide a secret so that you can verify the authenticity of the event.\n\nAdded on April 5th, 2022 for API v2.\n\nRate limit: 250 per minute.',
    icon: dialpadLogo,
    id: 'websocketCreateApiVWebsockets',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: false,
        title: 'Protos.Websocket. Create Websocket.Secret',
        id: 'secret',
        help: 'Websocket\'s signature secret that\'s used to confirm the validity of the request.',
        type: 'text',
        value: null,
        in: 'requestBody',
        keyPath: [
          'protos.websocket.CreateWebsocket'
        ]
      }
    ],
    queryFunction: () => `/api/v2/websockets`,
    keys: [],
    method: 'post'
  },
  {
    title: 'Websocket -- Get',
    subtitle: 'Gets a websocket by id.\n\nAdded on April 5th, 2022 for API v2.\n\nRate limit: 6000 per minute.',
    icon: dialpadLogo,
    id: 'websocketGetApiVWebsocketsId',
    backButtonId: 'dialpad',
    hasConfig: true,
    children: [
      {
        hidden: false,
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The webhook\'s ID, which is generated after creating a websocket successfully.',
        type: 'number',
        value: null,
        in: 'path'
      }
    ],
    queryFunction: (id) => `/api/v2/websockets/${id}`,
    keys: [],
    method: 'get'
  }
];

export const insert = {
  title: 'Dialpad',
  subtitle: '# Introduction\n\nAdmin API v2 for Dialpad.\n\nRequests and responses from the admin API are provided in the JSON format.\n\n# Pagination\n\nList APIs support a limit and cursor parameter.\n\nThe limit defines the number of results to return. For the first request, pass in a desired limit.\nThe API response will contain a cursor field with a special string. Pass this special string into\nthe next request to retrieve the next page.\n\n# Authentication\n\nAll requests are authenticated via an API key in the query parameter or as a bearer token in the\nAuthorization header.\n\nAn API key can be acquired from the Dialpad admin web portal.\n\nNote: If you received your API key from the Dialpad support team rather than the web portal, the\nuser associated with your key must have company administrator permissions.',
  icon: dialpadLogo,
  id: 'dialpad',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
