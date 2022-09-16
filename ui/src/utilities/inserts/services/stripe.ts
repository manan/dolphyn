/* eslint-disable */
import stripeLogo from '@/assets/logos/stripe.svg';

const parameters = {};

export const actions = [
  {
    title: 'Retrieves a 3D Secure object',
    subtitle: 'Retrieves a 3D Secure object.',
    icon: stripeLogo,
    id: 'noneVDSecureThreeDSecure',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Three D Secure',
        id: 'three_d_secure',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (threeDSecure) => `/v1/3d_secure/${threeDSecure}`,
    keys: []
  },
  {
    title: 'Retrieves the details of an account',
    subtitle: 'Retrieves the details of an account.',
    icon: stripeLogo,
    id: 'noneVAccount',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/account`,
    keys: []
  },
  {
    title: 'Retrieve a specified external account for a given account',
    subtitle: 'Retrieve a specified external account for a given account.',
    icon: stripeLogo,
    id: 'noneVAccountBankAccountsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/account/bank_accounts/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of capabilities associated with the account',
    subtitle: 'Returns a list of capabilities associated with the account. The capabilities are returned sorted by creation date, with the most recent capability appearing first.',
    icon: stripeLogo,
    id: 'noneVAccountCapabilities',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/account/capabilities`,
    keys: []
  },
  {
    title: 'Retrieves information about the specified Account Capability',
    subtitle: 'Retrieves information about the specified Account Capability.',
    icon: stripeLogo,
    id: 'noneVAccountCapabilitiesCapability',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Capability',
        id: 'capability',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (capability) => `/v1/account/capabilities/${capability}`,
    keys: []
  },
  {
    title: 'List external accounts for an account',
    subtitle: 'List external accounts for an account.',
    icon: stripeLogo,
    id: 'noneVAccountExternalAccounts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/account/external_accounts`,
    keys: []
  },
  {
    title: 'Retrieve a specified external account for a given account',
    subtitle: 'Retrieve a specified external account for a given account.',
    icon: stripeLogo,
    id: 'noneVAccountExternalAccountsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/account/external_accounts/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of people associated with the account\u2019s legal entity',
    subtitle: 'Returns a list of people associated with the account\u2019s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.',
    icon: stripeLogo,
    id: 'noneVAccountPeople',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Relationship',
        id: 'relationship',
        help: 'Filters on the list of people returned based on the person\'s relationship to the account\'s company.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/account/people`,
    keys: []
  },
  {
    title: 'Retrieves an existing person',
    subtitle: 'Retrieves an existing person.',
    icon: stripeLogo,
    id: 'noneVAccountPeoplePerson',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Person',
        id: 'person',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (person) => `/v1/account/people/${person}`,
    keys: []
  },
  {
    title: 'Returns a list of people associated with the account\u2019s legal entity',
    subtitle: 'Returns a list of people associated with the account\u2019s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.',
    icon: stripeLogo,
    id: 'noneVAccountPersons',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Relationship',
        id: 'relationship',
        help: 'Filters on the list of people returned based on the person\'s relationship to the account\'s company.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/account/persons`,
    keys: []
  },
  {
    title: 'Retrieves an existing person',
    subtitle: 'Retrieves an existing person.',
    icon: stripeLogo,
    id: 'noneVAccountPersonsPerson',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Person',
        id: 'person',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (person) => `/v1/account/persons/${person}`,
    keys: []
  },
  {
    title: 'Returns a list of accounts connected to your platform via Connect',
    subtitle: 'Returns a list of accounts connected to your platform via Connect. If you\u2019re not a platform, the list is empty.',
    icon: stripeLogo,
    id: 'noneVAccounts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/accounts`,
    keys: []
  },
  {
    title: 'Retrieves the details of an account',
    subtitle: 'Retrieves the details of an account.',
    icon: stripeLogo,
    id: 'noneVAccountsAccount',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/accounts/${account}`,
    keys: []
  },
  {
    title: 'Retrieve a specified external account for a given account',
    subtitle: 'Retrieve a specified external account for a given account.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountBankAccountsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (account,id) => `/v1/accounts/${account}/bank_accounts/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of capabilities associated with the account',
    subtitle: 'Returns a list of capabilities associated with the account. The capabilities are returned sorted by creation date, with the most recent capability appearing first.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountCapabilities',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/accounts/${account}/capabilities`,
    keys: []
  },
  {
    title: 'Retrieves information about the specified Account Capability',
    subtitle: 'Retrieves information about the specified Account Capability.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountCapabilitiesCapability',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Capability',
        id: 'capability',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account,capability) => `/v1/accounts/${account}/capabilities/${capability}`,
    keys: []
  },
  {
    title: 'List external accounts for an account',
    subtitle: 'List external accounts for an account.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountExternalAccounts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/accounts/${account}/external_accounts`,
    keys: []
  },
  {
    title: 'Retrieve a specified external account for a given account',
    subtitle: 'Retrieve a specified external account for a given account.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountExternalAccountsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (account,id) => `/v1/accounts/${account}/external_accounts/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of people associated with the account\u2019s legal entity',
    subtitle: 'Returns a list of people associated with the account\u2019s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountPeople',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Relationship',
        id: 'relationship',
        help: 'Filters on the list of people returned based on the person\'s relationship to the account\'s company.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/accounts/${account}/people`,
    keys: []
  },
  {
    title: 'Retrieves an existing person',
    subtitle: 'Retrieves an existing person.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountPeoplePerson',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Person',
        id: 'person',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (account,person) => `/v1/accounts/${account}/people/${person}`,
    keys: []
  },
  {
    title: 'Returns a list of people associated with the account\u2019s legal entity',
    subtitle: 'Returns a list of people associated with the account\u2019s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountPersons',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Relationship',
        id: 'relationship',
        help: 'Filters on the list of people returned based on the person\'s relationship to the account\'s company.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/accounts/${account}/persons`,
    keys: []
  },
  {
    title: 'Retrieves an existing person',
    subtitle: 'Retrieves an existing person.',
    icon: stripeLogo,
    id: 'noneVAccountsAccountPersonsPerson',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Person',
        id: 'person',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (account,person) => `/v1/accounts/${account}/persons/${person}`,
    keys: []
  },
  {
    title: 'List apple pay domains',
    subtitle: 'List apple pay domains.',
    icon: stripeLogo,
    id: 'noneVApplePayDomains',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Domain Name',
        id: 'domain_name',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/apple_pay/domains`,
    keys: []
  },
  {
    title: 'Retrieve an apple pay domain',
    subtitle: 'Retrieve an apple pay domain.',
    icon: stripeLogo,
    id: 'noneVApplePayDomainsDomain',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Domain',
        id: 'domain',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (domain) => `/v1/apple_pay/domains/${domain}`,
    keys: []
  },
  {
    title: 'Returns a list of application fees you\u2019ve previously collected',
    subtitle: 'Returns a list of application fees you\u2019ve previously collected. The application fees are returned in sorted order, with the most recent fees appearing first.',
    icon: stripeLogo,
    id: 'noneVApplicationFees',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Charge',
        id: 'charge',
        help: 'Only return application fees for the charge specified by this charge ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/application_fees`,
    keys: []
  },
  {
    title: 'By default, you can see the 10 most recent refunds stored directly on the application fee object, but you can also retrieve details about a specific refund stored on the application fee',
    subtitle: 'By default, you can see the 10 most recent refunds stored directly on the application fee object, but you can also retrieve details about a specific refund stored on the application fee.',
    icon: stripeLogo,
    id: 'noneVApplicationFeesFeeRefundsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Fee',
        id: 'fee',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (fee,id) => `/v1/application_fees/${fee}/refunds/${id}`,
    keys: []
  },
  {
    title: 'Retrieves the details of an application fee that your account has collected',
    subtitle: 'Retrieves the details of an application fee that your account has collected. The same information is returned when refunding the application fee.',
    icon: stripeLogo,
    id: 'noneVApplicationFeesId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/application_fees/${id}`,
    keys: []
  },
  {
    title: 'You can see a list of the refunds belonging to a specific application fee',
    subtitle: 'You can see a list of the refunds belonging to a specific application fee. Note that the 10 most recent refunds are always available by default on the application fee object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional refunds.',
    icon: stripeLogo,
    id: 'noneVApplicationFeesIdRefunds',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/v1/application_fees/${id}/refunds`,
    keys: []
  },
  {
    title: 'List all secrets stored on the given scope',
    subtitle: 'List all secrets stored on the given scope.',
    icon: stripeLogo,
    id: 'noneVAppsSecrets',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Scope',
        id: 'scope',
        help: 'Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/apps/secrets`,
    keys: []
  },
  {
    title: 'Finds a secret in the secret store by name and scope',
    subtitle: 'Finds a secret in the secret store by name and scope.',
    icon: stripeLogo,
    id: 'noneVAppsSecretsFind',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Name',
        id: 'name',
        help: 'A name for the secret that\'s unique within the scope.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Scope',
        id: 'scope',
        help: 'Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/apps/secrets/find`,
    keys: []
  },
  {
    title: 'Retrieves the current account balance, based on the authentication that was used to make the request.\n For a sample request, see Accounting for negative balances',
    subtitle: 'Retrieves the current account balance, based on the authentication that was used to make the request.\n For a sample request, see Accounting for negative balances.',
    icon: stripeLogo,
    id: 'noneVBalance',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/balance`,
    keys: []
  },
  {
    title: 'Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.\n\nNote that this endpoint was previously called \u201cBalance history\u201d and used the path /v1/balance/history',
    subtitle: 'Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.\n\nNote that this endpoint was previously called \u201cBalance history\u201d and used the path /v1/balance/history.',
    icon: stripeLogo,
    id: 'noneVBalanceHistory',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Currency',
        id: 'currency',
        help: 'Only return transactions in a certain currency. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payout',
        id: 'payout',
        help: 'For automatic Stripe payouts only, only returns transactions that were paid out on the specified payout ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Source',
        id: 'source',
        help: 'Only returns the original transaction.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Only returns transactions of the given type. One of: `adjustment`, `advance`, `advance_funding`, `anticipation_repayment`, `application_fee`, `application_fee_refund`, `charge`, `connect_collection_transfer`, `contribution`, `issuing_authorization_hold`, `issuing_authorization_release`, `issuing_dispute`, `issuing_transaction`, `payment`, `payment_failure_refund`, `payment_refund`, `payout`, `payout_cancel`, `payout_failure`, `refund`, `refund_failure`, `reserve_transaction`, `reserved_funds`, `stripe_fee`, `stripe_fx_fee`, `tax_fee`, `topup`, `topup_reversal`, `transfer`, `transfer_cancel`, `transfer_failure`, or `transfer_refund`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/balance/history`,
    keys: []
  },
  {
    title: 'Retrieves the balance transaction with the given ID.\n\nNote that this endpoint previously used the path /v1/balance/history/:id',
    subtitle: 'Retrieves the balance transaction with the given ID.\n\nNote that this endpoint previously used the path /v1/balance/history/:id.',
    icon: stripeLogo,
    id: 'noneVBalanceHistoryId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/balance/history/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.\n\nNote that this endpoint was previously called \u201cBalance history\u201d and used the path /v1/balance/history',
    subtitle: 'Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.\n\nNote that this endpoint was previously called \u201cBalance history\u201d and used the path /v1/balance/history.',
    icon: stripeLogo,
    id: 'noneVBalanceTransactions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Currency',
        id: 'currency',
        help: 'Only return transactions in a certain currency. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payout',
        id: 'payout',
        help: 'For automatic Stripe payouts only, only returns transactions that were paid out on the specified payout ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Source',
        id: 'source',
        help: 'Only returns the original transaction.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Only returns transactions of the given type. One of: `adjustment`, `advance`, `advance_funding`, `anticipation_repayment`, `application_fee`, `application_fee_refund`, `charge`, `connect_collection_transfer`, `contribution`, `issuing_authorization_hold`, `issuing_authorization_release`, `issuing_dispute`, `issuing_transaction`, `payment`, `payment_failure_refund`, `payment_refund`, `payout`, `payout_cancel`, `payout_failure`, `refund`, `refund_failure`, `reserve_transaction`, `reserved_funds`, `stripe_fee`, `stripe_fx_fee`, `tax_fee`, `topup`, `topup_reversal`, `transfer`, `transfer_cancel`, `transfer_failure`, or `transfer_refund`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/balance_transactions`,
    keys: []
  },
  {
    title: 'Retrieves the balance transaction with the given ID.\n\nNote that this endpoint previously used the path /v1/balance/history/:id',
    subtitle: 'Retrieves the balance transaction with the given ID.\n\nNote that this endpoint previously used the path /v1/balance/history/:id.',
    icon: stripeLogo,
    id: 'noneVBalanceTransactionsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/balance_transactions/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of configurations that describe the functionality of the customer portal',
    subtitle: 'Returns a list of configurations that describe the functionality of the customer portal.',
    icon: stripeLogo,
    id: 'noneVBillingPortalConfigurations',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Only return configurations that are active or inactive (e.g., pass `true` to only list active configurations).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Is Default',
        id: 'is_default',
        help: 'Only return the default or non-default configurations (e.g., pass `true` to only list the default configuration).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/billing_portal/configurations`,
    keys: []
  },
  {
    title: 'Retrieves a configuration that describes the functionality of the customer portal',
    subtitle: 'Retrieves a configuration that describes the functionality of the customer portal.',
    icon: stripeLogo,
    id: 'noneVBillingPortalConfigurationsConfiguration',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Configuration',
        id: 'configuration',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (configuration) => `/v1/billing_portal/configurations/${configuration}`,
    keys: []
  },
  {
    title: 'Returns a list of your receivers',
    subtitle: 'Returns a list of your receivers. Receivers are returned sorted by creation date, with the most recently created receivers appearing first.',
    icon: stripeLogo,
    id: 'noneVBitcoinReceivers',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Filter for active receivers.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Filled',
        id: 'filled',
        help: 'Filter for filled receivers.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Uncaptured Funds',
        id: 'uncaptured_funds',
        help: 'Filter for receivers with uncaptured funds.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/bitcoin/receivers`,
    keys: []
  },
  {
    title: 'Retrieves the Bitcoin receiver with the given ID',
    subtitle: 'Retrieves the Bitcoin receiver with the given ID.',
    icon: stripeLogo,
    id: 'noneVBitcoinReceiversId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/bitcoin/receivers/${id}`,
    keys: []
  },
  {
    title: 'List bitcoin transacitons for a given receiver',
    subtitle: 'List bitcoin transacitons for a given receiver.',
    icon: stripeLogo,
    id: 'noneVBitcoinReceiversReceiverTransactions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return transactions for the customer specified by this customer ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Receiver',
        id: 'receiver',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (receiver) => `/v1/bitcoin/receivers/${receiver}/transactions`,
    keys: []
  },
  {
    title: 'List bitcoin transacitons for a given receiver',
    subtitle: 'List bitcoin transacitons for a given receiver.',
    icon: stripeLogo,
    id: 'noneVBitcoinTransactions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return transactions for the customer specified by this customer ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Receiver',
        id: 'receiver',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/bitcoin/transactions`,
    keys: []
  },
  {
    title: 'Returns a list of charges you\u2019ve previously created',
    subtitle: 'Returns a list of charges you\u2019ve previously created. The charges are returned in sorted order, with the most recent charges appearing first.',
    icon: stripeLogo,
    id: 'noneVCharges',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return charges for the customer specified by this customer ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payment Intent',
        id: 'payment_intent',
        help: 'Only return charges that were created by the PaymentIntent specified by this PaymentIntent ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Transfer Group',
        id: 'transfer_group',
        help: 'Only return charges for this transfer group.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/charges`,
    keys: []
  },
  {
    title: 'Search for charges you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages',
    subtitle: 'Search for charges you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.',
    icon: stripeLogo,
    id: 'noneVChargesSearch',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'A cursor for pagination across multiple pages of results. Don\'t include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query string. See [search query language](https://stripe.com/docs/search#search-query-language) and the list of supported [query fields for charges](https://stripe.com/docs/search#query-fields-for-charges).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/charges/search`,
    keys: []
  },
  {
    title: 'Retrieves the details of a charge that has previously been created',
    subtitle: 'Retrieves the details of a charge that has previously been created. Supply the unique charge ID that was returned from your previous request, and Stripe will return the corresponding charge information. The same information is returned when creating or refunding the charge.',
    icon: stripeLogo,
    id: 'noneVChargesCharge',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Charge',
        id: 'charge',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (charge) => `/v1/charges/${charge}`,
    keys: []
  },
  {
    title: 'Retrieve a dispute for a specified charge',
    subtitle: 'Retrieve a dispute for a specified charge.',
    icon: stripeLogo,
    id: 'noneVChargesChargeDispute',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Charge',
        id: 'charge',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (charge) => `/v1/charges/${charge}/dispute`,
    keys: []
  },
  {
    title: 'You can see a list of the refunds belonging to a specific charge',
    subtitle: 'You can see a list of the refunds belonging to a specific charge. Note that the 10 most recent refunds are always available by default on the charge object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional refunds.',
    icon: stripeLogo,
    id: 'noneVChargesChargeRefunds',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Charge',
        id: 'charge',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (charge) => `/v1/charges/${charge}/refunds`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing refund',
    subtitle: 'Retrieves the details of an existing refund.',
    icon: stripeLogo,
    id: 'noneVChargesChargeRefundsRefund',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Charge',
        id: 'charge',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Refund',
        id: 'refund',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (charge,refund) => `/v1/charges/${charge}/refunds/${refund}`,
    keys: []
  },
  {
    title: 'Returns a list of Checkout Sessions',
    subtitle: 'Returns a list of Checkout Sessions.',
    icon: stripeLogo,
    id: 'noneVCheckoutSessions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return the Checkout Sessions for the Customer specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payment Intent',
        id: 'payment_intent',
        help: 'Only return the Checkout Session for the PaymentIntent specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription',
        id: 'subscription',
        help: 'Only return the Checkout Session for the subscription specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/checkout/sessions`,
    keys: []
  },
  {
    title: 'Retrieves a Session object',
    subtitle: 'Retrieves a Session object.',
    icon: stripeLogo,
    id: 'noneVCheckoutSessionsSession',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Session',
        id: 'session',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (session) => `/v1/checkout/sessions/${session}`,
    keys: []
  },
  {
    title: 'When retrieving a Checkout Session, there is an includable line_items property containing the first handful of those items',
    subtitle: 'When retrieving a Checkout Session, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVCheckoutSessionsSessionLineItems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Session',
        id: 'session',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (session) => `/v1/checkout/sessions/${session}/line_items`,
    keys: []
  },
  {
    title: 'Lists all Country Spec objects available in the API',
    subtitle: 'Lists all Country Spec objects available in the API.',
    icon: stripeLogo,
    id: 'noneVCountrySpecs',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/country_specs`,
    keys: []
  },
  {
    title: 'Returns a Country Spec for a given Country code',
    subtitle: 'Returns a Country Spec for a given Country code.',
    icon: stripeLogo,
    id: 'noneVCountrySpecsCountry',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Country',
        id: 'country',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (country) => `/v1/country_specs/${country}`,
    keys: []
  },
  {
    title: 'Returns a list of your coupons',
    subtitle: 'Returns a list of your coupons.',
    icon: stripeLogo,
    id: 'noneVCoupons',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/coupons`,
    keys: []
  },
  {
    title: 'Retrieves the coupon with the given ID',
    subtitle: 'Retrieves the coupon with the given ID.',
    icon: stripeLogo,
    id: 'noneVCouponsCoupon',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Coupon',
        id: 'coupon',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (coupon) => `/v1/coupons/${coupon}`,
    keys: []
  },
  {
    title: 'Returns a list of credit notes',
    subtitle: 'Returns a list of credit notes.',
    icon: stripeLogo,
    id: 'noneVCreditNotes',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return credit notes for the customer specified by this customer ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Invoice',
        id: 'invoice',
        help: 'Only return credit notes for the invoice specified by this invoice ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/credit_notes`,
    keys: []
  },
  {
    title: 'Get a preview of a credit note without creating it',
    subtitle: 'Get a preview of a credit note without creating it.',
    icon: stripeLogo,
    id: 'noneVCreditNotesPreview',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Amount',
        id: 'amount',
        help: 'The integer amount in cents (or local equivalent) representing the total amount of the credit note.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Credit Amount',
        id: 'credit_amount',
        help: 'The integer amount in cents (or local equivalent) representing the amount to credit the customer\'s balance, which will be automatically applied to their next invoice.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Invoice',
        id: 'invoice',
        help: 'ID of the invoice.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Lines',
        id: 'lines',
        help: 'Line items that make up the credit note.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Memo',
        id: 'memo',
        help: 'The credit note\'s memo appears on the credit note PDF.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Metadata',
        id: 'metadata',
        help: 'Set of [key-value pairs](https://stripe.com/docs/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Out Of Band Amount',
        id: 'out_of_band_amount',
        help: 'The integer amount in cents (or local equivalent) representing the amount that is credited outside of Stripe.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Reason',
        id: 'reason',
        help: 'Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'duplicate',
            text: 'Duplicate',
            value: 'duplicate'
          },
          {
            id: 'fraudulent',
            text: 'Fraudulent',
            value: 'fraudulent'
          },
          {
            id: 'orderChange',
            text: 'Order Change',
            value: 'order_change'
          },
          {
            id: 'productUnsatisfactory',
            text: 'Product Unsatisfactory',
            value: 'product_unsatisfactory'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Refund',
        id: 'refund',
        help: 'ID of an existing refund to link this credit note to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Refund Amount',
        id: 'refund_amount',
        help: 'The integer amount in cents (or local equivalent) representing the amount to refund. If set, a refund will be created for the charge associated with the invoice.',
        type: 'number',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/credit_notes/preview`,
    keys: []
  },
  {
    title: 'When retrieving a credit note preview, you\u2019ll get a lines property containing the first handful of those items',
    subtitle: 'When retrieving a credit note preview, you\u2019ll get a lines property containing the first handful of those items. This URL you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVCreditNotesPreviewLines',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Amount',
        id: 'amount',
        help: 'The integer amount in cents (or local equivalent) representing the total amount of the credit note.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Credit Amount',
        id: 'credit_amount',
        help: 'The integer amount in cents (or local equivalent) representing the amount to credit the customer\'s balance, which will be automatically applied to their next invoice.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Invoice',
        id: 'invoice',
        help: 'ID of the invoice.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Lines',
        id: 'lines',
        help: 'Line items that make up the credit note.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Memo',
        id: 'memo',
        help: 'The credit note\'s memo appears on the credit note PDF.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Metadata',
        id: 'metadata',
        help: 'Set of [key-value pairs](https://stripe.com/docs/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Out Of Band Amount',
        id: 'out_of_band_amount',
        help: 'The integer amount in cents (or local equivalent) representing the amount that is credited outside of Stripe.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Reason',
        id: 'reason',
        help: 'Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'duplicate',
            text: 'Duplicate',
            value: 'duplicate'
          },
          {
            id: 'fraudulent',
            text: 'Fraudulent',
            value: 'fraudulent'
          },
          {
            id: 'orderChange',
            text: 'Order Change',
            value: 'order_change'
          },
          {
            id: 'productUnsatisfactory',
            text: 'Product Unsatisfactory',
            value: 'product_unsatisfactory'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Refund',
        id: 'refund',
        help: 'ID of an existing refund to link this credit note to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Refund Amount',
        id: 'refund_amount',
        help: 'The integer amount in cents (or local equivalent) representing the amount to refund. If set, a refund will be created for the charge associated with the invoice.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/credit_notes/preview/lines`,
    keys: []
  },
  {
    title: 'When retrieving a credit note, you\u2019ll get a lines property containing the the first handful of those items',
    subtitle: 'When retrieving a credit note, you\u2019ll get a lines property containing the the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVCreditNotesCreditNoteLines',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Credit Note',
        id: 'credit_note',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (creditNote) => `/v1/credit_notes/${creditNote}/lines`,
    keys: []
  },
  {
    title: 'Retrieves the credit note object with the given identifier',
    subtitle: 'Retrieves the credit note object with the given identifier.',
    icon: stripeLogo,
    id: 'noneVCreditNotesId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/credit_notes/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of your customers',
    subtitle: 'Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.',
    icon: stripeLogo,
    id: 'noneVCustomers',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Email',
        id: 'email',
        help: 'A case-sensitive filter on the list based on the customer\'s `email` field. The value must be a string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Test Clock',
        id: 'test_clock',
        help: 'Provides a list of customers that are associated with the specified test clock. The response will not include customers with test clocks if this parameter is not set.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/customers`,
    keys: []
  },
  {
    title: 'Search for customers you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages',
    subtitle: 'Search for customers you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.',
    icon: stripeLogo,
    id: 'noneVCustomersSearch',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'A cursor for pagination across multiple pages of results. Don\'t include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query string. See [search query language](https://stripe.com/docs/search#search-query-language) and the list of supported [query fields for customers](https://stripe.com/docs/search#query-fields-for-customers).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/customers/search`,
    keys: []
  },
  {
    title: 'Retrieves a Customer object',
    subtitle: 'Retrieves a Customer object.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomer',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}`,
    keys: []
  },
  {
    title: 'Returns a list of transactions that updated the customer\u2019s balances',
    subtitle: 'Returns a list of transactions that updated the customer\u2019s balances.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerBalanceTransactions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/balance_transactions`,
    keys: []
  },
  {
    title: 'Retrieves a specific customer balance transaction that updated the customer\u2019s balances',
    subtitle: 'Retrieves a specific customer balance transaction that updated the customer\u2019s balances.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerBalanceTransactionsTransaction',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Transaction',
        id: 'transaction',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (customer,transaction) => `/v1/customers/${customer}/balance_transactions/${transaction}`,
    keys: []
  },
  {
    title: 'You can see a list of the bank accounts belonging to a Customer',
    subtitle: 'You can see a list of the bank accounts belonging to a Customer. Note that the 10 most recent sources are always available by default on the Customer. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional bank accounts.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerBankAccounts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/bank_accounts`,
    keys: []
  },
  {
    title: 'By default, you can see the 10 most recent sources stored on a Customer directly on the object, but you can also retrieve details about a specific bank account stored on the Stripe account',
    subtitle: 'By default, you can see the 10 most recent sources stored on a Customer directly on the object, but you can also retrieve details about a specific bank account stored on the Stripe account.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerBankAccountsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (customer,id) => `/v1/customers/${customer}/bank_accounts/${id}`,
    keys: []
  },
  {
    title: 'You can see a list of the cards belonging to a customer.\nNote that the 10 most recent sources are always available on the Customer object.\nIf you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional cards',
    subtitle: 'You can see a list of the cards belonging to a customer.\nNote that the 10 most recent sources are always available on the Customer object.\nIf you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional cards.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerCards',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/cards`,
    keys: []
  },
  {
    title: 'You can always see the 10 most recent cards directly on a customer; this method lets you retrieve details about a specific card stored on the customer',
    subtitle: 'You can always see the 10 most recent cards directly on a customer; this method lets you retrieve details about a specific card stored on the customer.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerCardsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (customer,id) => `/v1/customers/${customer}/cards/${id}`,
    keys: []
  },
  {
    title: 'Retrieves a customer\u2019s cash balance',
    subtitle: 'Retrieves a customer\u2019s cash balance.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerCashBalance',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/cash_balance`,
    keys: []
  },
  {
    title: 'Returns a list of PaymentMethods for a given Customer',
    subtitle: 'Returns a list of PaymentMethods for a given Customer',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerPaymentMethods',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Type',
        id: 'type',
        help: 'A required filter on the list, based on the object `type` field.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'acssDebit',
            text: 'Acss Debit',
            value: 'acss_debit'
          },
          {
            id: 'affirm',
            text: 'Affirm',
            value: 'affirm'
          },
          {
            id: 'afterpayClearpay',
            text: 'Afterpay Clearpay',
            value: 'afterpay_clearpay'
          },
          {
            id: 'alipay',
            text: 'Alipay',
            value: 'alipay'
          },
          {
            id: 'auBecsDebit',
            text: 'Au Becs Debit',
            value: 'au_becs_debit'
          },
          {
            id: 'bacsDebit',
            text: 'Bacs Debit',
            value: 'bacs_debit'
          },
          {
            id: 'bancontact',
            text: 'Bancontact',
            value: 'bancontact'
          },
          {
            id: 'boleto',
            text: 'Boleto',
            value: 'boleto'
          },
          {
            id: 'card',
            text: 'Card',
            value: 'card'
          },
          {
            id: 'customerBalance',
            text: 'Customer Balance',
            value: 'customer_balance'
          },
          {
            id: 'eps',
            text: 'Eps',
            value: 'eps'
          },
          {
            id: 'fpx',
            text: 'Fpx',
            value: 'fpx'
          },
          {
            id: 'giropay',
            text: 'Giropay',
            value: 'giropay'
          },
          {
            id: 'grabpay',
            text: 'Grabpay',
            value: 'grabpay'
          },
          {
            id: 'ideal',
            text: 'Ideal',
            value: 'ideal'
          },
          {
            id: 'klarna',
            text: 'Klarna',
            value: 'klarna'
          },
          {
            id: 'konbini',
            text: 'Konbini',
            value: 'konbini'
          },
          {
            id: 'link',
            text: 'Link',
            value: 'link'
          },
          {
            id: 'oxxo',
            text: 'Oxxo',
            value: 'oxxo'
          },
          {
            id: 'p24',
            text: 'P24',
            value: 'p24'
          },
          {
            id: 'paynow',
            text: 'Paynow',
            value: 'paynow'
          },
          {
            id: 'promptpay',
            text: 'Promptpay',
            value: 'promptpay'
          },
          {
            id: 'sepaDebit',
            text: 'Sepa Debit',
            value: 'sepa_debit'
          },
          {
            id: 'sofort',
            text: 'Sofort',
            value: 'sofort'
          },
          {
            id: 'usBankAccount',
            text: 'Us Bank Account',
            value: 'us_bank_account'
          },
          {
            id: 'wechatPay',
            text: 'Wechat Pay',
            value: 'wechat_pay'
          }
        ]
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/payment_methods`,
    keys: []
  },
  {
    title: 'Retrieves a PaymentMethod object for a given Customer',
    subtitle: 'Retrieves a PaymentMethod object for a given Customer.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerPaymentMethodsPaymentMethod',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Payment Method',
        id: 'payment_method',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (customer,paymentMethod) => `/v1/customers/${customer}/payment_methods/${paymentMethod}`,
    keys: []
  },
  {
    title: 'List sources for a specified customer',
    subtitle: 'List sources for a specified customer.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerSources',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Object',
        id: 'object',
        help: 'Filter sources according to a particular object type.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/sources`,
    keys: []
  },
  {
    title: 'Retrieve a specified source for a given customer',
    subtitle: 'Retrieve a specified source for a given customer.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerSourcesId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (customer,id) => `/v1/customers/${customer}/sources/${id}`,
    keys: []
  },
  {
    title: 'You can see a list of the customer\u2019s active subscriptions',
    subtitle: 'You can see a list of the customer\u2019s active subscriptions. Note that the 10 most recent active subscriptions are always available by default on the customer object. If you need more than those 10, you can use the limit and starting_after parameters to page through additional subscriptions.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerSubscriptions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/subscriptions`,
    keys: []
  },
  {
    title: 'Retrieves the subscription with the given ID',
    subtitle: 'Retrieves the subscription with the given ID.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerSubscriptionsSubscriptionExposedId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Subscription Exposed Id',
        id: 'subscription_exposed_id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (customer,subscriptionExposedId) => `/v1/customers/${customer}/subscriptions/${subscriptionExposedId}`,
    keys: []
  },
  {
    title: 'Returns a list of tax IDs for a customer',
    subtitle: 'Returns a list of tax IDs for a customer.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerTaxIds',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (customer) => `/v1/customers/${customer}/tax_ids`,
    keys: []
  },
  {
    title: 'Retrieves the TaxID object with the given identifier',
    subtitle: 'Retrieves the TaxID object with the given identifier.',
    icon: stripeLogo,
    id: 'noneVCustomersCustomerTaxIdsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Customer',
        id: 'customer',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (customer,id) => `/v1/customers/${customer}/tax_ids/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of your disputes',
    subtitle: 'Returns a list of your disputes.',
    icon: stripeLogo,
    id: 'noneVDisputes',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Charge',
        id: 'charge',
        help: 'Only return disputes associated to the charge specified by this charge ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payment Intent',
        id: 'payment_intent',
        help: 'Only return disputes associated to the PaymentIntent specified by this PaymentIntent ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/disputes`,
    keys: []
  },
  {
    title: 'Retrieves the dispute with the given ID',
    subtitle: 'Retrieves the dispute with the given ID.',
    icon: stripeLogo,
    id: 'noneVDisputesDispute',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Dispute',
        id: 'dispute',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (dispute) => `/v1/disputes/${dispute}`,
    keys: []
  },
  {
    title: 'List events, going back up to 30 days',
    subtitle: 'List events, going back up to 30 days. Each event data is rendered according to Stripe API version at its creation time, specified in event object api_version attribute (not according to your current Stripe API version or Stripe-Version header).',
    icon: stripeLogo,
    id: 'noneVEvents',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Delivery Success',
        id: 'delivery_success',
        help: 'Filter events by whether all webhooks were successfully delivered. If false, events which are still pending or have failed all delivery attempts to a webhook endpoint will be returned.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'A string containing a specific event name, or group of events using * as a wildcard. The list will be filtered to include only events with a matching event property.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Types',
        id: 'types',
        help: 'An array of up to 20 strings containing specific event names. The list will be filtered to include only events with a matching event property. You may pass either `type` or `types`, but not both.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/events`,
    keys: []
  },
  {
    title: 'Retrieves the details of an event',
    subtitle: 'Retrieves the details of an event. Supply the unique identifier of the event, which you might have received in a webhook.',
    icon: stripeLogo,
    id: 'noneVEventsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/events/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of objects that contain the rates at which foreign currencies are converted to one another',
    subtitle: 'Returns a list of objects that contain the rates at which foreign currencies are converted to one another. Only shows the currencies for which Stripe supports.',
    icon: stripeLogo,
    id: 'noneVExchangeRates',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is the currency that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with the exchange rate for currency X your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and total number of supported payout currencies, and the default is the max.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is the currency that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with the exchange rate for currency X, your subsequent call can include `starting_after=X` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/exchange_rates`,
    keys: []
  },
  {
    title: 'Retrieves the exchange rates from the given currency to every supported currency',
    subtitle: 'Retrieves the exchange rates from the given currency to every supported currency.',
    icon: stripeLogo,
    id: 'noneVExchangeRatesRateId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Rate Id',
        id: 'rate_id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (rateId) => `/v1/exchange_rates/${rateId}`,
    keys: []
  },
  {
    title: 'Returns a list of file links',
    subtitle: 'Returns a list of file links.',
    icon: stripeLogo,
    id: 'noneVFileLinks',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expired',
        id: 'expired',
        help: 'Filter links by their expiration status. By default, all links are returned.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'File',
        id: 'file',
        help: 'Only return links for the given file.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/file_links`,
    keys: []
  },
  {
    title: 'Retrieves the file link with the given ID',
    subtitle: 'Retrieves the file link with the given ID.',
    icon: stripeLogo,
    id: 'noneVFileLinksLink',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Link',
        id: 'link',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (link) => `/v1/file_links/${link}`,
    keys: []
  },
  {
    title: 'Returns a list of the files that your account has access to',
    subtitle: 'Returns a list of the files that your account has access to. The files are returned sorted by creation date, with the most recently created files appearing first.',
    icon: stripeLogo,
    id: 'noneVFiles',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Purpose',
        id: 'purpose',
        help: 'The file purpose to filter queries by. If none is provided, files will not be filtered by purpose.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'accountRequirement',
            text: 'Account Requirement',
            value: 'account_requirement'
          },
          {
            id: 'additionalVerification',
            text: 'Additional Verification',
            value: 'additional_verification'
          },
          {
            id: 'businessIcon',
            text: 'Business Icon',
            value: 'business_icon'
          },
          {
            id: 'businessLogo',
            text: 'Business Logo',
            value: 'business_logo'
          },
          {
            id: 'customerSignature',
            text: 'Customer Signature',
            value: 'customer_signature'
          },
          {
            id: 'disputeEvidence',
            text: 'Dispute Evidence',
            value: 'dispute_evidence'
          },
          {
            id: 'documentProviderIdentityDocument',
            text: 'Document Provider Identity Document',
            value: 'document_provider_identity_document'
          },
          {
            id: 'financeReportRun',
            text: 'Finance Report Run',
            value: 'finance_report_run'
          },
          {
            id: 'identityDocument',
            text: 'Identity Document',
            value: 'identity_document'
          },
          {
            id: 'identityDocumentDownloadable',
            text: 'Identity Document Downloadable',
            value: 'identity_document_downloadable'
          },
          {
            id: 'pciDocument',
            text: 'Pci Document',
            value: 'pci_document'
          },
          {
            id: 'selfie',
            text: 'Selfie',
            value: 'selfie'
          },
          {
            id: 'sigmaScheduledQuery',
            text: 'Sigma Scheduled Query',
            value: 'sigma_scheduled_query'
          },
          {
            id: 'taxDocumentUserUpload',
            text: 'Tax Document User Upload',
            value: 'tax_document_user_upload'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/files`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing file object',
    subtitle: 'Retrieves the details of an existing file object. Supply the unique file ID from a file, and Stripe will return the corresponding file object. To access file contents, see the File Upload Guide.',
    icon: stripeLogo,
    id: 'noneVFilesFile',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'File',
        id: 'file',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (file) => `/v1/files/${file}`,
    keys: []
  },
  {
    title: 'Returns a list of Financial Connections Account objects',
    subtitle: 'Returns a list of Financial Connections Account objects.',
    icon: stripeLogo,
    id: 'noneVFinancialConnectionsAccounts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Account Holder',
        id: 'account_holder',
        help: 'If present, only return accounts that belong to the specified account holder. `account_holder[customer]` and `account_holder[account]` are mutually exclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Session',
        id: 'session',
        help: 'If present, only return accounts that were collected as part of the given session.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/financial_connections/accounts`,
    keys: []
  },
  {
    title: 'Retrieves the details of an Financial Connections Account',
    subtitle: 'Retrieves the details of an Financial Connections Account.',
    icon: stripeLogo,
    id: 'noneVFinancialConnectionsAccountsAccount',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/financial_connections/accounts/${account}`,
    keys: []
  },
  {
    title: 'Lists all owners for a given Account',
    subtitle: 'Lists all owners for a given Account',
    icon: stripeLogo,
    id: 'noneVFinancialConnectionsAccountsAccountOwners',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Ownership',
        id: 'ownership',
        help: 'The ID of the ownership object to fetch owners from.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/financial_connections/accounts/${account}/owners`,
    keys: []
  },
  {
    title: 'Retrieves the details of a Financial Connections Session',
    subtitle: 'Retrieves the details of a Financial Connections Session',
    icon: stripeLogo,
    id: 'noneVFinancialConnectionsSessionsSession',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Session',
        id: 'session',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (session) => `/v1/financial_connections/sessions/${session}`,
    keys: []
  },
  {
    title: 'List all verification reports',
    subtitle: 'List all verification reports.',
    icon: stripeLogo,
    id: 'noneVIdentityVerificationReports',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Only return VerificationReports of this type',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'document',
            text: 'Document',
            value: 'document'
          },
          {
            id: 'idNumber',
            text: 'Id Number',
            value: 'id_number'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Verification Session',
        id: 'verification_session',
        help: 'Only return VerificationReports created by this VerificationSession ID. It is allowed to provide a VerificationIntent ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/identity/verification_reports`,
    keys: []
  },
  {
    title: 'Retrieves an existing VerificationReport',
    subtitle: 'Retrieves an existing VerificationReport',
    icon: stripeLogo,
    id: 'noneVIdentityVerificationReportsReport',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Report',
        id: 'report',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (report) => `/v1/identity/verification_reports/${report}`,
    keys: []
  },
  {
    title: 'Returns a list of VerificationSessions',
    subtitle: 'Returns a list of VerificationSessions',
    icon: stripeLogo,
    id: 'noneVIdentityVerificationSessions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return VerificationSessions with this status. [Learn more about the lifecycle of sessions](https://stripe.com/docs/identity/how-sessions-work).',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'processing',
            text: 'Processing',
            value: 'processing'
          },
          {
            id: 'requiresInput',
            text: 'Requires Input',
            value: 'requires_input'
          },
          {
            id: 'verified',
            text: 'Verified',
            value: 'verified'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/identity/verification_sessions`,
    keys: []
  },
  {
    title: 'Retrieves the details of a VerificationSession that was previously created.\n\nWhen the session status is requires_input, you can use this method to retrieve a valid\nclient_secret or url to allow re-submission',
    subtitle: 'Retrieves the details of a VerificationSession that was previously created.\n\nWhen the session status is requires_input, you can use this method to retrieve a valid\nclient_secret or url to allow re-submission.',
    icon: stripeLogo,
    id: 'noneVIdentityVerificationSessionsSession',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Session',
        id: 'session',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (session) => `/v1/identity/verification_sessions/${session}`,
    keys: []
  },
  {
    title: 'Returns a list of your invoice items',
    subtitle: 'Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.',
    icon: stripeLogo,
    id: 'noneVInvoiceitems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'The identifier of the customer whose invoice items to return. If none is provided, all invoice items will be returned.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Invoice',
        id: 'invoice',
        help: 'Only return invoice items belonging to this invoice. If none is provided, all invoice items will be returned. If specifying an invoice, no customer identifier is needed.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Pending',
        id: 'pending',
        help: 'Set to `true` to only show pending invoice items, which are not yet attached to any invoices. Set to `false` to only show invoice items already attached to invoices. If unspecified, no filter is applied.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/invoiceitems`,
    keys: []
  },
  {
    title: 'Retrieves the invoice item with the given ID',
    subtitle: 'Retrieves the invoice item with the given ID.',
    icon: stripeLogo,
    id: 'noneVInvoiceitemsInvoiceitem',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Invoiceitem',
        id: 'invoiceitem',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (invoiceitem) => `/v1/invoiceitems/${invoiceitem}`,
    keys: []
  },
  {
    title: 'You can list all invoices, or list the invoices for a specific customer',
    subtitle: 'You can list all invoices, or list the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.',
    icon: stripeLogo,
    id: 'noneVInvoices',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Collection Method',
        id: 'collection_method',
        help: 'The collection method of the invoice to retrieve. Either `charge_automatically` or `send_invoice`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'chargeAutomatically',
            text: 'Charge Automatically',
            value: 'charge_automatically'
          },
          {
            id: 'sendInvoice',
            text: 'Send Invoice',
            value: 'send_invoice'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return invoices for the customer specified by this customer ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Due Date',
        id: 'due_date',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`. [Learn more](https://stripe.com/docs/billing/invoices/workflow#workflow-overview)',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'draft',
            text: 'Draft',
            value: 'draft'
          },
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          },
          {
            id: 'paid',
            text: 'Paid',
            value: 'paid'
          },
          {
            id: 'uncollectible',
            text: 'Uncollectible',
            value: 'uncollectible'
          },
          {
            id: 'void',
            text: 'Void',
            value: 'void'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Subscription',
        id: 'subscription',
        help: 'Only return invoices for the subscription specified by this subscription ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/invoices`,
    keys: []
  },
  {
    title: 'Search for invoices you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages',
    subtitle: 'Search for invoices you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.',
    icon: stripeLogo,
    id: 'noneVInvoicesSearch',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'A cursor for pagination across multiple pages of results. Don\'t include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query string. See [search query language](https://stripe.com/docs/search#search-query-language) and the list of supported [query fields for invoices](https://stripe.com/docs/search#query-fields-for-invoices).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/invoices/search`,
    keys: []
  },
  {
    title: 'At any time, you can preview the upcoming invoice for a customer. This will show you all the charges that are pending, including subscription renewal charges, invoice item charges, etc. It will also show you any discounts that are applicable to the invoice.\n\nNote that when you are viewing an upcoming invoice, you are simply viewing a preview \u2013 the invoice has not yet been created. As such, the upcoming invoice will not show up in invoice listing calls, and you cannot use the API to pay or edit the invoice. If you want to change the amount that your customer will be billed, you can add, remove, or update pending invoice items, or update the customer\u2019s discount.\n\nYou can preview the effects of updating a subscription, including a preview of what proration will take place',
    subtitle: 'At any time, you can preview the upcoming invoice for a customer. This will show you all the charges that are pending, including subscription renewal charges, invoice item charges, etc. It will also show you any discounts that are applicable to the invoice.\n\nNote that when you are viewing an upcoming invoice, you are simply viewing a preview \u2013 the invoice has not yet been created. As such, the upcoming invoice will not show up in invoice listing calls, and you cannot use the API to pay or edit the invoice. If you want to change the amount that your customer will be billed, you can add, remove, or update pending invoice items, or update the customer\u2019s discount.\n\nYou can preview the effects of updating a subscription, including a preview of what proration will take place. To ensure that the actual proration is calculated exactly the same as the previewed proration, you should pass a proration_date parameter when doing the actual subscription update. The value passed in should be the same as the subscription_proration_date returned on the upcoming invoice resource. The recommended way to get only the prorations being previewed is to consider only proration line items where period[start] is equal to the subscription_proration_date on the upcoming invoice resource.',
    icon: stripeLogo,
    id: 'noneVInvoicesUpcoming',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Automatic Tax',
        id: 'automatic_tax',
        help: 'Settings for automatic tax lookup for this invoice preview.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Coupon',
        id: 'coupon',
        help: 'The code of the coupon to apply. If `subscription` or `subscription_items` is provided, the invoice returned will preview updating or creating a subscription with that coupon. Otherwise, it will preview applying that coupon to the customer for the next upcoming invoice from among the customer\'s subscriptions. The invoice can be previewed without a coupon by passing this value as an empty string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Currency',
        id: 'currency',
        help: 'The currency to preview this invoice in. Defaults to that of `customer` if not specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'The identifier of the customer whose upcoming invoice you\'d like to retrieve.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer Details',
        id: 'customer_details',
        help: 'Details about the customer you want to invoice or overrides for an existing customer.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Discounts',
        id: 'discounts',
        help: 'The coupons to redeem into discounts for the invoice preview. If not specified, inherits the discount from the customer or subscription. This only works for coupons directly applied to the invoice. To apply a coupon to a subscription, you must use the `coupon` parameter instead. Pass an empty string to avoid inheriting any discounts. To preview the upcoming invoice for a subscription that hasn\'t been created, use `coupon` instead.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Invoice Items',
        id: 'invoice_items',
        help: 'List of invoice items to add or update in the upcoming invoice preview.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Schedule',
        id: 'schedule',
        help: 'The identifier of the unstarted schedule whose upcoming invoice you\'d like to retrieve. Cannot be used with subscription or subscription fields.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription',
        id: 'subscription',
        help: 'The identifier of the subscription for which you\'d like to retrieve the upcoming invoice. If not provided, but a `subscription_items` is provided, you will preview creating a subscription with those items. If neither `subscription` nor `subscription_items` is provided, you will retrieve the next upcoming invoice from among the customer\'s subscriptions.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Billing Cycle Anchor',
        id: 'subscription_billing_cycle_anchor',
        help: 'For new subscriptions, a future timestamp to anchor the subscription\'s [billing cycle](https://stripe.com/docs/subscriptions/billing-cycle). This is used to determine the date of the first full invoice, and, for plans with `month` or `year` intervals, the day of the month for subsequent invoices. For existing subscriptions, the value can only be set to `now` or `unchanged`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Cancel At',
        id: 'subscription_cancel_at',
        help: 'Timestamp indicating when the subscription should be scheduled to cancel. Will prorate if within the current period and prorations have been enabled using `proration_behavior`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Cancel At Period End',
        id: 'subscription_cancel_at_period_end',
        help: 'Boolean indicating whether this subscription should cancel at the end of the current period.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Cancel Now',
        id: 'subscription_cancel_now',
        help: 'This simulates the subscription being canceled or expired immediately.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Default Tax Rates',
        id: 'subscription_default_tax_rates',
        help: 'If provided, the invoice returned will preview updating or creating a subscription with these default tax rates. The default tax rates will apply to any line item that does not have `tax_rates` set.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Items',
        id: 'subscription_items',
        help: 'A list of up to 20 subscription items, each with an attached price.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Proration Behavior',
        id: 'subscription_proration_behavior',
        help: 'Determines how to handle [prorations](https://stripe.com/docs/subscriptions/billing-cycle#prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item\'s `quantity` changes.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'alwaysInvoice',
            text: 'Always Invoice',
            value: 'always_invoice'
          },
          {
            id: 'createProrations',
            text: 'Create Prorations',
            value: 'create_prorations'
          },
          {
            id: 'none',
            text: 'None',
            value: 'none'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Subscription Proration Date',
        id: 'subscription_proration_date',
        help: 'If previewing an update to a subscription, and doing proration, `subscription_proration_date` forces the proration to be calculated as though the update was done at the specified time. The time given must be within the current subscription period, and cannot be before the subscription was on its current plan. If set, `subscription`, and one of `subscription_items`, or `subscription_trial_end` are required. Also, `subscription_proration_behavior` cannot be set to \'none\'.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Start Date',
        id: 'subscription_start_date',
        help: 'Date a subscription is intended to start (can be future or past)',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Trial End',
        id: 'subscription_trial_end',
        help: 'If provided, the invoice returned will preview updating or creating a subscription with that trial end. If set, one of `subscription_items` or `subscription` is required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Trial From Plan',
        id: 'subscription_trial_from_plan',
        help: 'Indicates if a plan\'s `trial_period_days` should be applied to the subscription. Setting `subscription_trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `subscription_trial_end` is not allowed. See [Using trial periods on subscriptions](https://stripe.com/docs/billing/subscriptions/trials) to learn more.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/invoices/upcoming`,
    keys: []
  },
  {
    title: 'When retrieving an upcoming invoice, you\u2019ll get a lines property containing the total count of line items and the first handful of those items',
    subtitle: 'When retrieving an upcoming invoice, you\u2019ll get a lines property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVInvoicesUpcomingLines',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Automatic Tax',
        id: 'automatic_tax',
        help: 'Settings for automatic tax lookup for this invoice preview.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Coupon',
        id: 'coupon',
        help: 'The code of the coupon to apply. If `subscription` or `subscription_items` is provided, the invoice returned will preview updating or creating a subscription with that coupon. Otherwise, it will preview applying that coupon to the customer for the next upcoming invoice from among the customer\'s subscriptions. The invoice can be previewed without a coupon by passing this value as an empty string.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Currency',
        id: 'currency',
        help: 'The currency to preview this invoice in. Defaults to that of `customer` if not specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'The identifier of the customer whose upcoming invoice you\'d like to retrieve.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer Details',
        id: 'customer_details',
        help: 'Details about the customer you want to invoice or overrides for an existing customer.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Discounts',
        id: 'discounts',
        help: 'The coupons to redeem into discounts for the invoice preview. If not specified, inherits the discount from the customer or subscription. This only works for coupons directly applied to the invoice. To apply a coupon to a subscription, you must use the `coupon` parameter instead. Pass an empty string to avoid inheriting any discounts. To preview the upcoming invoice for a subscription that hasn\'t been created, use `coupon` instead.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Invoice Items',
        id: 'invoice_items',
        help: 'List of invoice items to add or update in the upcoming invoice preview.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Schedule',
        id: 'schedule',
        help: 'The identifier of the unstarted schedule whose upcoming invoice you\'d like to retrieve. Cannot be used with subscription or subscription fields.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription',
        id: 'subscription',
        help: 'The identifier of the subscription for which you\'d like to retrieve the upcoming invoice. If not provided, but a `subscription_items` is provided, you will preview creating a subscription with those items. If neither `subscription` nor `subscription_items` is provided, you will retrieve the next upcoming invoice from among the customer\'s subscriptions.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Billing Cycle Anchor',
        id: 'subscription_billing_cycle_anchor',
        help: 'For new subscriptions, a future timestamp to anchor the subscription\'s [billing cycle](https://stripe.com/docs/subscriptions/billing-cycle). This is used to determine the date of the first full invoice, and, for plans with `month` or `year` intervals, the day of the month for subsequent invoices. For existing subscriptions, the value can only be set to `now` or `unchanged`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Cancel At',
        id: 'subscription_cancel_at',
        help: 'Timestamp indicating when the subscription should be scheduled to cancel. Will prorate if within the current period and prorations have been enabled using `proration_behavior`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Cancel At Period End',
        id: 'subscription_cancel_at_period_end',
        help: 'Boolean indicating whether this subscription should cancel at the end of the current period.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Cancel Now',
        id: 'subscription_cancel_now',
        help: 'This simulates the subscription being canceled or expired immediately.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Default Tax Rates',
        id: 'subscription_default_tax_rates',
        help: 'If provided, the invoice returned will preview updating or creating a subscription with these default tax rates. The default tax rates will apply to any line item that does not have `tax_rates` set.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Items',
        id: 'subscription_items',
        help: 'A list of up to 20 subscription items, each with an attached price.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Proration Behavior',
        id: 'subscription_proration_behavior',
        help: 'Determines how to handle [prorations](https://stripe.com/docs/subscriptions/billing-cycle#prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item\'s `quantity` changes.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'alwaysInvoice',
            text: 'Always Invoice',
            value: 'always_invoice'
          },
          {
            id: 'createProrations',
            text: 'Create Prorations',
            value: 'create_prorations'
          },
          {
            id: 'none',
            text: 'None',
            value: 'none'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Subscription Proration Date',
        id: 'subscription_proration_date',
        help: 'If previewing an update to a subscription, and doing proration, `subscription_proration_date` forces the proration to be calculated as though the update was done at the specified time. The time given must be within the current subscription period, and cannot be before the subscription was on its current plan. If set, `subscription`, and one of `subscription_items`, or `subscription_trial_end` are required. Also, `subscription_proration_behavior` cannot be set to \'none\'.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Start Date',
        id: 'subscription_start_date',
        help: 'Date a subscription is intended to start (can be future or past)',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Trial End',
        id: 'subscription_trial_end',
        help: 'If provided, the invoice returned will preview updating or creating a subscription with that trial end. If set, one of `subscription_items` or `subscription` is required.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Subscription Trial From Plan',
        id: 'subscription_trial_from_plan',
        help: 'Indicates if a plan\'s `trial_period_days` should be applied to the subscription. Setting `subscription_trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `subscription_trial_end` is not allowed. See [Using trial periods on subscriptions](https://stripe.com/docs/billing/subscriptions/trials) to learn more.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/invoices/upcoming/lines`,
    keys: []
  },
  {
    title: 'Retrieves the invoice with the given ID',
    subtitle: 'Retrieves the invoice with the given ID.',
    icon: stripeLogo,
    id: 'noneVInvoicesInvoice',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Invoice',
        id: 'invoice',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (invoice) => `/v1/invoices/${invoice}`,
    keys: []
  },
  {
    title: 'When retrieving an invoice, you\u2019ll get a lines property containing the total count of line items and the first handful of those items',
    subtitle: 'When retrieving an invoice, you\u2019ll get a lines property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVInvoicesInvoiceLines',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Invoice',
        id: 'invoice',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (invoice) => `/v1/invoices/${invoice}/lines`,
    keys: []
  },
  {
    title: 'Returns a list of issuer fraud records',
    subtitle: 'Returns a list of issuer fraud records.',
    icon: stripeLogo,
    id: 'noneVIssuerFraudRecords',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Charge',
        id: 'charge',
        help: 'Only return issuer fraud records for the charge specified by this charge ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/issuer_fraud_records`,
    keys: []
  },
  {
    title: 'Retrieves the details of an issuer fraud record that has previously been created. \n\nPlease refer to the issuer fraud record object reference for more details',
    subtitle: 'Retrieves the details of an issuer fraud record that has previously been created. \n\nPlease refer to the issuer fraud record object reference for more details.',
    icon: stripeLogo,
    id: 'noneVIssuerFraudRecordsIssuerFraudRecord',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Issuer Fraud Record',
        id: 'issuer_fraud_record',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (issuerFraudRecord) => `/v1/issuer_fraud_records/${issuerFraudRecord}`,
    keys: []
  },
  {
    title: 'Returns a list of Issuing Authorization objects',
    subtitle: 'Returns a list of Issuing Authorization objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVIssuingAuthorizations',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Card',
        id: 'card',
        help: 'Only return authorizations that belong to the given card.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cardholder',
        id: 'cardholder',
        help: 'Only return authorizations that belong to the given cardholder.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Only return authorizations that were created during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return authorizations with the given status. One of `pending`, `closed`, or `reversed`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'closed',
            text: 'Closed',
            value: 'closed'
          },
          {
            id: 'pending',
            text: 'Pending',
            value: 'pending'
          },
          {
            id: 'reversed',
            text: 'Reversed',
            value: 'reversed'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/issuing/authorizations`,
    keys: []
  },
  {
    title: 'Retrieves an Issuing Authorization object',
    subtitle: 'Retrieves an Issuing Authorization object.',
    icon: stripeLogo,
    id: 'noneVIssuingAuthorizationsAuthorization',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Authorization',
        id: 'authorization',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (authorization) => `/v1/issuing/authorizations/${authorization}`,
    keys: []
  },
  {
    title: 'Returns a list of Issuing Cardholder objects',
    subtitle: 'Returns a list of Issuing Cardholder objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVIssuingCardholders',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Only return cardholders that were created during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Email',
        id: 'email',
        help: 'Only return cardholders that have the given email address.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Phone Number',
        id: 'phone_number',
        help: 'Only return cardholders that have the given phone number.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return cardholders that have the given status. One of `active`, `inactive`, or `blocked`.',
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
            id: 'blocked',
            text: 'Blocked',
            value: 'blocked'
          },
          {
            id: 'inactive',
            text: 'Inactive',
            value: 'inactive'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Only return cardholders that have the given type. One of `individual` or `company`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'company',
            text: 'Company',
            value: 'company'
          },
          {
            id: 'individual',
            text: 'Individual',
            value: 'individual'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/issuing/cardholders`,
    keys: []
  },
  {
    title: 'Retrieves an Issuing Cardholder object',
    subtitle: 'Retrieves an Issuing Cardholder object.',
    icon: stripeLogo,
    id: 'noneVIssuingCardholdersCardholder',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Cardholder',
        id: 'cardholder',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (cardholder) => `/v1/issuing/cardholders/${cardholder}`,
    keys: []
  },
  {
    title: 'Returns a list of Issuing Card objects',
    subtitle: 'Returns a list of Issuing Card objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVIssuingCards',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Cardholder',
        id: 'cardholder',
        help: 'Only return cards belonging to the Cardholder with the provided ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Only return cards that were issued during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exp Month',
        id: 'exp_month',
        help: 'Only return cards that have the given expiration month.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exp Year',
        id: 'exp_year',
        help: 'Only return cards that have the given expiration year.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Last4',
        id: 'last4',
        help: 'Only return cards that have the given last four digits.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return cards that have the given status. One of `active`, `inactive`, or `canceled`.',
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
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'inactive',
            text: 'Inactive',
            value: 'inactive'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Only return cards that have the given type. One of `virtual` or `physical`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'physical',
            text: 'Physical',
            value: 'physical'
          },
          {
            id: 'virtual',
            text: 'Virtual',
            value: 'virtual'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/issuing/cards`,
    keys: []
  },
  {
    title: 'Retrieves an Issuing Card object',
    subtitle: 'Retrieves an Issuing Card object.',
    icon: stripeLogo,
    id: 'noneVIssuingCardsCard',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Card',
        id: 'card',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (card) => `/v1/issuing/cards/${card}`,
    keys: []
  },
  {
    title: 'Returns a list of Issuing Dispute objects',
    subtitle: 'Returns a list of Issuing Dispute objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVIssuingDisputes',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Select Issuing disputes that were created during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Select Issuing disputes with the given status.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'expired',
            text: 'Expired',
            value: 'expired'
          },
          {
            id: 'lost',
            text: 'Lost',
            value: 'lost'
          },
          {
            id: 'submitted',
            text: 'Submitted',
            value: 'submitted'
          },
          {
            id: 'unsubmitted',
            text: 'Unsubmitted',
            value: 'unsubmitted'
          },
          {
            id: 'won',
            text: 'Won',
            value: 'won'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Transaction',
        id: 'transaction',
        help: 'Select the Issuing dispute for the given transaction.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/issuing/disputes`,
    keys: []
  },
  {
    title: 'Retrieves an Issuing Dispute object',
    subtitle: 'Retrieves an Issuing Dispute object.',
    icon: stripeLogo,
    id: 'noneVIssuingDisputesDispute',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Dispute',
        id: 'dispute',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (dispute) => `/v1/issuing/disputes/${dispute}`,
    keys: []
  },
  {
    title: 'Returns a list of Issuing Settlement objects',
    subtitle: 'Returns a list of Issuing Settlement objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVIssuingSettlements',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Only return issuing settlements that were created during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/issuing/settlements`,
    keys: []
  },
  {
    title: 'Retrieves an Issuing Settlement object',
    subtitle: 'Retrieves an Issuing Settlement object.',
    icon: stripeLogo,
    id: 'noneVIssuingSettlementsSettlement',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Settlement',
        id: 'settlement',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (settlement) => `/v1/issuing/settlements/${settlement}`,
    keys: []
  },
  {
    title: 'Returns a list of Issuing Transaction objects',
    subtitle: 'Returns a list of Issuing Transaction objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVIssuingTransactions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Card',
        id: 'card',
        help: 'Only return transactions that belong to the given card.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Cardholder',
        id: 'cardholder',
        help: 'Only return transactions that belong to the given cardholder.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Only return transactions that were created during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Only return transactions that have the given type. One of `capture` or `refund`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'capture',
            text: 'Capture',
            value: 'capture'
          },
          {
            id: 'refund',
            text: 'Refund',
            value: 'refund'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/issuing/transactions`,
    keys: []
  },
  {
    title: 'Retrieves an Issuing Transaction object',
    subtitle: 'Retrieves an Issuing Transaction object.',
    icon: stripeLogo,
    id: 'noneVIssuingTransactionsTransaction',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Transaction',
        id: 'transaction',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (transaction) => `/v1/issuing/transactions/${transaction}`,
    keys: []
  },
  {
    title: 'Retrieves the details of a Financial Connections Session',
    subtitle: 'Retrieves the details of a Financial Connections Session',
    icon: stripeLogo,
    id: 'noneVLinkAccountSessionsSession',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Session',
        id: 'session',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (session) => `/v1/link_account_sessions/${session}`,
    keys: []
  },
  {
    title: 'Returns a list of Financial Connections Account objects',
    subtitle: 'Returns a list of Financial Connections Account objects.',
    icon: stripeLogo,
    id: 'noneVLinkedAccounts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Account Holder',
        id: 'account_holder',
        help: 'If present, only return accounts that belong to the specified account holder. `account_holder[customer]` and `account_holder[account]` are mutually exclusive.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Session',
        id: 'session',
        help: 'If present, only return accounts that were collected as part of the given session.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/linked_accounts`,
    keys: []
  },
  {
    title: 'Retrieves the details of an Financial Connections Account',
    subtitle: 'Retrieves the details of an Financial Connections Account.',
    icon: stripeLogo,
    id: 'noneVLinkedAccountsAccount',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/linked_accounts/${account}`,
    keys: []
  },
  {
    title: 'Lists all owners for a given Account',
    subtitle: 'Lists all owners for a given Account',
    icon: stripeLogo,
    id: 'noneVLinkedAccountsAccountOwners',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Account',
        id: 'account',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Ownership',
        id: 'ownership',
        help: 'The ID of the ownership object to fetch owners from.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (account) => `/v1/linked_accounts/${account}/owners`,
    keys: []
  },
  {
    title: 'Retrieves a Mandate object',
    subtitle: 'Retrieves a Mandate object.',
    icon: stripeLogo,
    id: 'noneVMandatesMandate',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Mandate',
        id: 'mandate',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (mandate) => `/v1/mandates/${mandate}`,
    keys: []
  },
  {
    title: 'Returns a list of your orders',
    subtitle: 'Returns a list of your orders. The orders are returned sorted by creation date, with the most recently created orders appearing first.',
    icon: stripeLogo,
    id: 'noneVOrders',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return orders for the given customer.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/orders`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing order',
    subtitle: 'Retrieves the details of an existing order. Supply the unique order ID from either an order creation request or the order list, and Stripe will return the corresponding order information.',
    icon: stripeLogo,
    id: 'noneVOrdersId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/orders/${id}`,
    keys: []
  },
  {
    title: 'When retrieving an order, there is an includable line_items property containing the first handful of those items',
    subtitle: 'When retrieving an order, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVOrdersIdLineItems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/v1/orders/${id}/line_items`,
    keys: []
  },
  {
    title: 'Returns a list of PaymentIntents',
    subtitle: 'Returns a list of PaymentIntents.',
    icon: stripeLogo,
    id: 'noneVPaymentIntents',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return PaymentIntents for the customer specified by this customer ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/payment_intents`,
    keys: []
  },
  {
    title: 'Search for PaymentIntents you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages',
    subtitle: 'Search for PaymentIntents you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.',
    icon: stripeLogo,
    id: 'noneVPaymentIntentsSearch',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'A cursor for pagination across multiple pages of results. Don\'t include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query string. See [search query language](https://stripe.com/docs/search#search-query-language) and the list of supported [query fields for payment intents](https://stripe.com/docs/search#query-fields-for-payment-intents).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/payment_intents/search`,
    keys: []
  },
  {
    title: 'Retrieves the details of a PaymentIntent that has previously been created. \n\nClient-side retrieval using a publishable key is allowed when the client_secret is provided in the query string. \n\nWhen retrieved with a publishable key, only a subset of properties will be returned',
    subtitle: 'Retrieves the details of a PaymentIntent that has previously been created. \n\nClient-side retrieval using a publishable key is allowed when the client_secret is provided in the query string. \n\nWhen retrieved with a publishable key, only a subset of properties will be returned. Please refer to the payment intent object reference for more details.',
    icon: stripeLogo,
    id: 'noneVPaymentIntentsIntent',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Client Secret',
        id: 'client_secret',
        help: 'The client secret of the PaymentIntent. Required if a publishable key is used to retrieve the source.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Intent',
        id: 'intent',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (intent) => `/v1/payment_intents/${intent}`,
    keys: []
  },
  {
    title: 'Returns a list of your payment links',
    subtitle: 'Returns a list of your payment links.',
    icon: stripeLogo,
    id: 'noneVPaymentLinks',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Only return payment links that are active or inactive (e.g., pass `false` to list all inactive payment links).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/payment_links`,
    keys: []
  },
  {
    title: 'Retrieve a payment link',
    subtitle: 'Retrieve a payment link.',
    icon: stripeLogo,
    id: 'noneVPaymentLinksPaymentLink',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Payment Link',
        id: 'payment_link',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (paymentLink) => `/v1/payment_links/${paymentLink}`,
    keys: []
  },
  {
    title: 'When retrieving a payment link, there is an includable line_items property containing the first handful of those items',
    subtitle: 'When retrieving a payment link, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVPaymentLinksPaymentLinkLineItems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Payment Link',
        id: 'payment_link',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (paymentLink) => `/v1/payment_links/${paymentLink}/line_items`,
    keys: []
  },
  {
    title: 'Returns a list of PaymentMethods attached to the StripeAccount',
    subtitle: 'Returns a list of PaymentMethods attached to the StripeAccount. For listing a customer\u2019s payment methods, you should use List a Customer\u2019s PaymentMethods',
    icon: stripeLogo,
    id: 'noneVPaymentMethods',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'The ID of the customer whose PaymentMethods will be retrieved.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Type',
        id: 'type',
        help: 'A required filter on the list, based on the object `type` field.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'acssDebit',
            text: 'Acss Debit',
            value: 'acss_debit'
          },
          {
            id: 'affirm',
            text: 'Affirm',
            value: 'affirm'
          },
          {
            id: 'afterpayClearpay',
            text: 'Afterpay Clearpay',
            value: 'afterpay_clearpay'
          },
          {
            id: 'alipay',
            text: 'Alipay',
            value: 'alipay'
          },
          {
            id: 'auBecsDebit',
            text: 'Au Becs Debit',
            value: 'au_becs_debit'
          },
          {
            id: 'bacsDebit',
            text: 'Bacs Debit',
            value: 'bacs_debit'
          },
          {
            id: 'bancontact',
            text: 'Bancontact',
            value: 'bancontact'
          },
          {
            id: 'boleto',
            text: 'Boleto',
            value: 'boleto'
          },
          {
            id: 'card',
            text: 'Card',
            value: 'card'
          },
          {
            id: 'customerBalance',
            text: 'Customer Balance',
            value: 'customer_balance'
          },
          {
            id: 'eps',
            text: 'Eps',
            value: 'eps'
          },
          {
            id: 'fpx',
            text: 'Fpx',
            value: 'fpx'
          },
          {
            id: 'giropay',
            text: 'Giropay',
            value: 'giropay'
          },
          {
            id: 'grabpay',
            text: 'Grabpay',
            value: 'grabpay'
          },
          {
            id: 'ideal',
            text: 'Ideal',
            value: 'ideal'
          },
          {
            id: 'klarna',
            text: 'Klarna',
            value: 'klarna'
          },
          {
            id: 'konbini',
            text: 'Konbini',
            value: 'konbini'
          },
          {
            id: 'link',
            text: 'Link',
            value: 'link'
          },
          {
            id: 'oxxo',
            text: 'Oxxo',
            value: 'oxxo'
          },
          {
            id: 'p24',
            text: 'P24',
            value: 'p24'
          },
          {
            id: 'paynow',
            text: 'Paynow',
            value: 'paynow'
          },
          {
            id: 'promptpay',
            text: 'Promptpay',
            value: 'promptpay'
          },
          {
            id: 'sepaDebit',
            text: 'Sepa Debit',
            value: 'sepa_debit'
          },
          {
            id: 'sofort',
            text: 'Sofort',
            value: 'sofort'
          },
          {
            id: 'usBankAccount',
            text: 'Us Bank Account',
            value: 'us_bank_account'
          },
          {
            id: 'wechatPay',
            text: 'Wechat Pay',
            value: 'wechat_pay'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/payment_methods`,
    keys: []
  },
  {
    title: 'Retrieves a PaymentMethod object attached to the StripeAccount',
    subtitle: 'Retrieves a PaymentMethod object attached to the StripeAccount. To retrieve a payment method attached to a Customer, you should use Retrieve a Customer\u2019s PaymentMethods',
    icon: stripeLogo,
    id: 'noneVPaymentMethodsPaymentMethod',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Payment Method',
        id: 'payment_method',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (paymentMethod) => `/v1/payment_methods/${paymentMethod}`,
    keys: []
  },
  {
    title: 'Returns a list of existing payouts sent to third-party bank accounts or that Stripe has sent you',
    subtitle: 'Returns a list of existing payouts sent to third-party bank accounts or that Stripe has sent you. The payouts are returned in sorted order, with the most recently created payouts appearing first.',
    icon: stripeLogo,
    id: 'noneVPayouts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Arrival Date',
        id: 'arrival_date',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Destination',
        id: 'destination',
        help: 'The ID of an external account - only return payouts sent to this external account.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return payouts that have the given status: `pending`, `paid`, `failed`, or `canceled`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/payouts`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing payout',
    subtitle: 'Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list, and Stripe will return the corresponding payout information.',
    icon: stripeLogo,
    id: 'noneVPayoutsPayout',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Payout',
        id: 'payout',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (payout) => `/v1/payouts/${payout}`,
    keys: []
  },
  {
    title: 'Returns a list of your plans',
    subtitle: 'Returns a list of your plans.',
    icon: stripeLogo,
    id: 'noneVPlans',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Only return plans that are active or inactive (e.g., pass `false` to list all inactive plans).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Product',
        id: 'product',
        help: 'Only return plans for the given product.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/plans`,
    keys: []
  },
  {
    title: 'Retrieves the plan with the given ID',
    subtitle: 'Retrieves the plan with the given ID.',
    icon: stripeLogo,
    id: 'noneVPlansPlan',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Plan',
        id: 'plan',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (plan) => `/v1/plans/${plan}`,
    keys: []
  },
  {
    title: 'Returns a list of your prices',
    subtitle: 'Returns a list of your prices.',
    icon: stripeLogo,
    id: 'noneVPrices',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Only return prices that are active or inactive (e.g., pass `false` to list all inactive prices).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Currency',
        id: 'currency',
        help: 'Only return prices for the given currency.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Lookup Keys',
        id: 'lookup_keys',
        help: 'Only return the price with these lookup_keys, if any exist.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Product',
        id: 'product',
        help: 'Only return prices for the given product.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Recurring',
        id: 'recurring',
        help: 'Only return prices with these recurring fields.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        help: 'Only return prices of type `recurring` or `one_time`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'oneTime',
            text: 'One Time',
            value: 'one_time'
          },
          {
            id: 'recurring',
            text: 'Recurring',
            value: 'recurring'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/prices`,
    keys: []
  },
  {
    title: 'Search for prices you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages',
    subtitle: 'Search for prices you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.',
    icon: stripeLogo,
    id: 'noneVPricesSearch',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'A cursor for pagination across multiple pages of results. Don\'t include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query string. See [search query language](https://stripe.com/docs/search#search-query-language) and the list of supported [query fields for prices](https://stripe.com/docs/search#query-fields-for-prices).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/prices/search`,
    keys: []
  },
  {
    title: 'Retrieves the price with the given ID',
    subtitle: 'Retrieves the price with the given ID.',
    icon: stripeLogo,
    id: 'noneVPricesPrice',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Price',
        id: 'price',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (price) => `/v1/prices/${price}`,
    keys: []
  },
  {
    title: 'Returns a list of your products',
    subtitle: 'Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.',
    icon: stripeLogo,
    id: 'noneVProducts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Only return products that are active or inactive (e.g., pass `false` to list all inactive products).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Only return products that were created during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        help: 'Only return products with the given IDs.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Shippable',
        id: 'shippable',
        help: 'Only return products that can be shipped (i.e., physical, not digital products).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Url',
        id: 'url',
        help: 'Only return products with the given url.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/products`,
    keys: []
  },
  {
    title: 'Search for products you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages',
    subtitle: 'Search for products you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.',
    icon: stripeLogo,
    id: 'noneVProductsSearch',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'A cursor for pagination across multiple pages of results. Don\'t include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query string. See [search query language](https://stripe.com/docs/search#search-query-language) and the list of supported [query fields for products](https://stripe.com/docs/search#query-fields-for-products).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/products/search`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing product',
    subtitle: 'Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list, and Stripe will return the corresponding product information.',
    icon: stripeLogo,
    id: 'noneVProductsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/products/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of your promotion codes',
    subtitle: 'Returns a list of your promotion codes.',
    icon: stripeLogo,
    id: 'noneVPromotionCodes',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Filter promotion codes by whether they are active.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Code',
        id: 'code',
        help: 'Only return promotion codes that have this case-insensitive code.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Coupon',
        id: 'coupon',
        help: 'Only return promotion codes for this coupon.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return promotion codes that are restricted to this customer.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/promotion_codes`,
    keys: []
  },
  {
    title: 'Retrieves the promotion code with the given ID',
    subtitle: 'Retrieves the promotion code with the given ID. In order to retrieve a promotion code by the customer-facing code use list with the desired code.',
    icon: stripeLogo,
    id: 'noneVPromotionCodesPromotionCode',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Promotion Code',
        id: 'promotion_code',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (promotionCode) => `/v1/promotion_codes/${promotionCode}`,
    keys: []
  },
  {
    title: 'Returns a list of your quotes',
    subtitle: 'Returns a list of your quotes.',
    icon: stripeLogo,
    id: 'noneVQuotes',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'The ID of the customer whose quotes will be retrieved.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'The status of the quote.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'accepted',
            text: 'Accepted',
            value: 'accepted'
          },
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'draft',
            text: 'Draft',
            value: 'draft'
          },
          {
            id: 'open',
            text: 'Open',
            value: 'open'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Test Clock',
        id: 'test_clock',
        help: 'Provides a list of quotes that are associated with the specified test clock. The response will not include quotes with test clocks if this and the customer parameter is not set.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/quotes`,
    keys: []
  },
  {
    title: 'Retrieves the quote with the given ID',
    subtitle: 'Retrieves the quote with the given ID.',
    icon: stripeLogo,
    id: 'noneVQuotesQuote',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Quote',
        id: 'quote',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (quote) => `/v1/quotes/${quote}`,
    keys: []
  },
  {
    title: 'When retrieving a quote, there is an includable computed',
    subtitle: 'When retrieving a quote, there is an includable computed.upfront.line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of upfront line items.',
    icon: stripeLogo,
    id: 'noneVQuotesQuoteComputedUpfrontLineItems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Quote',
        id: 'quote',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (quote) => `/v1/quotes/${quote}/computed_upfront_line_items`,
    keys: []
  },
  {
    title: 'When retrieving a quote, there is an includable line_items property containing the first handful of those items',
    subtitle: 'When retrieving a quote, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.',
    icon: stripeLogo,
    id: 'noneVQuotesQuoteLineItems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Quote',
        id: 'quote',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (quote) => `/v1/quotes/${quote}/line_items`,
    keys: []
  },
  {
    title: 'Download the PDF for a finalized quote',
    subtitle: 'Download the PDF for a finalized quote',
    icon: stripeLogo,
    id: 'noneVQuotesQuotePdf',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Quote',
        id: 'quote',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (quote) => `/v1/quotes/${quote}/pdf`,
    keys: []
  },
  {
    title: 'Returns a list of early fraud warnings',
    subtitle: 'Returns a list of early fraud warnings.',
    icon: stripeLogo,
    id: 'noneVRadarEarlyFraudWarnings',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Charge',
        id: 'charge',
        help: 'Only return early fraud warnings for the charge specified by this charge ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payment Intent',
        id: 'payment_intent',
        help: 'Only return early fraud warnings for charges that were created by the PaymentIntent specified by this PaymentIntent ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/radar/early_fraud_warnings`,
    keys: []
  },
  {
    title: 'Retrieves the details of an early fraud warning that has previously been created. \n\nPlease refer to the early fraud warning object reference for more details',
    subtitle: 'Retrieves the details of an early fraud warning that has previously been created. \n\nPlease refer to the early fraud warning object reference for more details.',
    icon: stripeLogo,
    id: 'noneVRadarEarlyFraudWarningsEarlyFraudWarning',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Early Fraud Warning',
        id: 'early_fraud_warning',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (earlyFraudWarning) => `/v1/radar/early_fraud_warnings/${earlyFraudWarning}`,
    keys: []
  },
  {
    title: 'Returns a list of ValueListItem objects',
    subtitle: 'Returns a list of ValueListItem objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVRadarValueListItems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Value',
        id: 'value',
        help: 'Return items belonging to the parent list whose value matches the specified value (using an \'is like\' match).',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Value List',
        id: 'value_list',
        help: 'Identifier for the parent value list this item belongs to.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/radar/value_list_items`,
    keys: []
  },
  {
    title: 'Retrieves a ValueListItem object',
    subtitle: 'Retrieves a ValueListItem object.',
    icon: stripeLogo,
    id: 'noneVRadarValueListItemsItem',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Item',
        id: 'item',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (item) => `/v1/radar/value_list_items/${item}`,
    keys: []
  },
  {
    title: 'Returns a list of ValueList objects',
    subtitle: 'Returns a list of ValueList objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVRadarValueLists',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Alias',
        id: 'alias',
        help: 'The alias used to reference the value list when writing rules.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Contains',
        id: 'contains',
        help: 'A value contained within a value list - returns all value lists containing this value.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/radar/value_lists`,
    keys: []
  },
  {
    title: 'Retrieves a ValueList object',
    subtitle: 'Retrieves a ValueList object.',
    icon: stripeLogo,
    id: 'noneVRadarValueListsValueList',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Value List',
        id: 'value_list',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (valueList) => `/v1/radar/value_lists/${valueList}`,
    keys: []
  },
  {
    title: 'Returns a list of your recipients',
    subtitle: 'Returns a list of your recipients. The recipients are returned sorted by creation date, with the most recently created recipients appearing first.',
    icon: stripeLogo,
    id: 'noneVRecipients',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Type',
        id: 'type',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'corporation',
            text: 'Corporation',
            value: 'corporation'
          },
          {
            id: 'individual',
            text: 'Individual',
            value: 'individual'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Verified',
        id: 'verified',
        help: 'Only return recipients that are verified or unverified.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/recipients`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing recipient',
    subtitle: 'Retrieves the details of an existing recipient. You need only supply the unique recipient identifier that was returned upon recipient creation.',
    icon: stripeLogo,
    id: 'noneVRecipientsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/recipients/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of all refunds you\u2019ve previously created',
    subtitle: 'Returns a list of all refunds you\u2019ve previously created. The refunds are returned in sorted order, with the most recent refunds appearing first. For convenience, the 10 most recent refunds are always available by default on the charge object.',
    icon: stripeLogo,
    id: 'noneVRefunds',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Charge',
        id: 'charge',
        help: 'Only return refunds for the charge specified by this charge ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payment Intent',
        id: 'payment_intent',
        help: 'Only return refunds for the PaymentIntent specified by this ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/refunds`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing refund',
    subtitle: 'Retrieves the details of an existing refund.',
    icon: stripeLogo,
    id: 'noneVRefundsRefund',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Refund',
        id: 'refund',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (refund) => `/v1/refunds/${refund}`,
    keys: []
  },
  {
    title: 'Returns a list of Report Runs, with the most recent appearing first',
    subtitle: 'Returns a list of Report Runs, with the most recent appearing first.',
    icon: stripeLogo,
    id: 'noneVReportingReportRuns',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/reporting/report_runs`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing Report Run',
    subtitle: 'Retrieves the details of an existing Report Run.',
    icon: stripeLogo,
    id: 'noneVReportingReportRunsReportRun',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Report Run',
        id: 'report_run',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (reportRun) => `/v1/reporting/report_runs/${reportRun}`,
    keys: []
  },
  {
    title: 'Returns a full list of Report Types',
    subtitle: 'Returns a full list of Report Types.',
    icon: stripeLogo,
    id: 'noneVReportingReportTypes',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/reporting/report_types`,
    keys: []
  },
  {
    title: 'Retrieves the details of a Report Type',
    subtitle: 'Retrieves the details of a Report Type. (Certain report types require a live-mode API key.)',
    icon: stripeLogo,
    id: 'noneVReportingReportTypesReportType',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Report Type',
        id: 'report_type',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (reportType) => `/v1/reporting/report_types/${reportType}`,
    keys: []
  },
  {
    title: 'Returns a list of Review objects that have open set to true',
    subtitle: 'Returns a list of Review objects that have open set to true. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
    icon: stripeLogo,
    id: 'noneVReviews',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/reviews`,
    keys: []
  },
  {
    title: 'Retrieves a Review object',
    subtitle: 'Retrieves a Review object.',
    icon: stripeLogo,
    id: 'noneVReviewsReview',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Review',
        id: 'review',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (review) => `/v1/reviews/${review}`,
    keys: []
  },
  {
    title: 'Returns a list of SetupAttempts associated with a provided SetupIntent',
    subtitle: 'Returns a list of SetupAttempts associated with a provided SetupIntent.',
    icon: stripeLogo,
    id: 'noneVSetupAttempts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value\ncan be a string with an integer Unix timestamp, or it can be a\ndictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Setup Intent',
        id: 'setup_intent',
        help: 'Only return SetupAttempts created by the SetupIntent specified by\nthis ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/setup_attempts`,
    keys: []
  },
  {
    title: 'Returns a list of SetupIntents',
    subtitle: 'Returns a list of SetupIntents.',
    icon: stripeLogo,
    id: 'noneVSetupIntents',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Attach To Self',
        id: 'attach_to_self',
        help: 'If present, the SetupIntent\'s payment method will be attached to the in-context Stripe Account.\n\nIt can only be used for this Stripe Account\u2019s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return SetupIntents for the customer specified by this customer ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Payment Method',
        id: 'payment_method',
        help: 'Only return SetupIntents associated with the specified payment method.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/setup_intents`,
    keys: []
  },
  {
    title: 'Retrieves the details of a SetupIntent that has previously been created. \n\nClient-side retrieval using a publishable key is allowed when the client_secret is provided in the query string. \n\nWhen retrieved with a publishable key, only a subset of properties will be returned',
    subtitle: 'Retrieves the details of a SetupIntent that has previously been created. \n\nClient-side retrieval using a publishable key is allowed when the client_secret is provided in the query string. \n\nWhen retrieved with a publishable key, only a subset of properties will be returned. Please refer to the SetupIntent object reference for more details.',
    icon: stripeLogo,
    id: 'noneVSetupIntentsIntent',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Client Secret',
        id: 'client_secret',
        help: 'The client secret of the SetupIntent. Required if a publishable key is used to retrieve the SetupIntent.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Intent',
        id: 'intent',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (intent) => `/v1/setup_intents/${intent}`,
    keys: []
  },
  {
    title: 'Returns a list of your shipping rates',
    subtitle: 'Returns a list of your shipping rates.',
    icon: stripeLogo,
    id: 'noneVShippingRates',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Only return shipping rates that are active or inactive.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Currency',
        id: 'currency',
        help: 'Only return shipping rates for the given currency.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/shipping_rates`,
    keys: []
  },
  {
    title: 'Returns the shipping rate object with the given ID',
    subtitle: 'Returns the shipping rate object with the given ID.',
    icon: stripeLogo,
    id: 'noneVShippingRatesShippingRateToken',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Shipping Rate Token',
        id: 'shipping_rate_token',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (shippingRateToken) => `/v1/shipping_rates/${shippingRateToken}`,
    keys: []
  },
  {
    title: 'Returns a list of scheduled query runs',
    subtitle: 'Returns a list of scheduled query runs.',
    icon: stripeLogo,
    id: 'noneVSigmaScheduledQueryRuns',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/sigma/scheduled_query_runs`,
    keys: []
  },
  {
    title: 'Retrieves the details of an scheduled query run',
    subtitle: 'Retrieves the details of an scheduled query run.',
    icon: stripeLogo,
    id: 'noneVSigmaScheduledQueryRunsScheduledQueryRun',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Scheduled Query Run',
        id: 'scheduled_query_run',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (scheduledQueryRun) => `/v1/sigma/scheduled_query_runs/${scheduledQueryRun}`,
    keys: []
  },
  {
    title: 'Returns a list of your SKUs',
    subtitle: 'Returns a list of your SKUs. The SKUs are returned sorted by creation date, with the most recently created SKUs appearing first.',
    icon: stripeLogo,
    id: 'noneVSkus',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Only return SKUs that are active or inactive (e.g., pass `false` to list all inactive products).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Attributes',
        id: 'attributes',
        help: 'Only return SKUs that have the specified key-value pairs in this partially constructed dictionary. Can be specified only if `product` is also supplied. For instance, if the associated product has attributes `[\'color\', \'size\']`, passing in `attributes[color]=red` returns all the SKUs for this product that have `color` set to `red`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ids',
        id: 'ids',
        help: 'Only return SKUs with the given IDs.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'In Stock',
        id: 'in_stock',
        help: 'Only return SKUs that are either in stock or out of stock (e.g., pass `false` to list all SKUs that are out of stock). If no value is provided, all SKUs are returned.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Product',
        id: 'product',
        help: 'The ID of the product whose SKUs will be retrieved. Must be a product with type `good`.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/skus`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing SKU',
    subtitle: 'Retrieves the details of an existing SKU. Supply the unique SKU identifier from either a SKU creation request or from the product, and Stripe will return the corresponding SKU information.',
    icon: stripeLogo,
    id: 'noneVSkusId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/skus/${id}`,
    keys: []
  },
  {
    title: 'Retrieves an existing source object',
    subtitle: 'Retrieves an existing source object. Supply the unique source ID from a source creation request and Stripe will return the corresponding up-to-date source object information.',
    icon: stripeLogo,
    id: 'noneVSourcesSource',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Client Secret',
        id: 'client_secret',
        help: 'The client secret of the source. Required if a publishable key is used to retrieve the source.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Source',
        id: 'source',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (source) => `/v1/sources/${source}`,
    keys: []
  },
  {
    title: 'Retrieves a new Source MandateNotification',
    subtitle: 'Retrieves a new Source MandateNotification.',
    icon: stripeLogo,
    id: 'noneVSourcesSourceMandateNotificationsMandateNotification',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Mandate Notification',
        id: 'mandate_notification',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Source',
        id: 'source',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (source,mandateNotification) => `/v1/sources/${source}/mandate_notifications/${mandateNotification}`,
    keys: []
  },
  {
    title: 'List source transactions for a given source',
    subtitle: 'List source transactions for a given source.',
    icon: stripeLogo,
    id: 'noneVSourcesSourceSourceTransactions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Source',
        id: 'source',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (source) => `/v1/sources/${source}/source_transactions`,
    keys: []
  },
  {
    title: 'Retrieve an existing source transaction object',
    subtitle: 'Retrieve an existing source transaction object. Supply the unique source ID from a source creation request and the source transaction ID and Stripe will return the corresponding up-to-date source object information.',
    icon: stripeLogo,
    id: 'noneVSourcesSourceSourceTransactionsSourceTransaction',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Source',
        id: 'source',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Source Transaction',
        id: 'source_transaction',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (source,sourceTransaction) => `/v1/sources/${source}/source_transactions/${sourceTransaction}`,
    keys: []
  },
  {
    title: 'Returns a list of your subscription items for a given subscription',
    subtitle: 'Returns a list of your subscription items for a given subscription.',
    icon: stripeLogo,
    id: 'noneVSubscriptionItems',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Subscription',
        id: 'subscription',
        help: 'The ID of the subscription whose items will be retrieved.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/subscription_items`,
    keys: []
  },
  {
    title: 'Retrieves the subscription item with the given ID',
    subtitle: 'Retrieves the subscription item with the given ID.',
    icon: stripeLogo,
    id: 'noneVSubscriptionItemsItem',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Item',
        id: 'item',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (item) => `/v1/subscription_items/${item}`,
    keys: []
  },
  {
    title: 'For the specified subscription item, returns a list of summary objects. Each object in the list provides usage information that\u2019s been summarized from multiple usage records and over a subscription billing period (e.g., 15 usage records in the month of September).\n\nThe list is sorted in reverse-chronological order (newest first)',
    subtitle: 'For the specified subscription item, returns a list of summary objects. Each object in the list provides usage information that\u2019s been summarized from multiple usage records and over a subscription billing period (e.g., 15 usage records in the month of September).\n\nThe list is sorted in reverse-chronological order (newest first). The first list item represents the most current usage period that hasn\u2019t ended yet. Since new usage records can still be added, the returned summary information for the subscription item\u2019s ID should be seen as unstable until the subscription billing period ends.',
    icon: stripeLogo,
    id: 'noneVSubscriptionItemsSubscriptionItemUsageRecordSummaries',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Subscription Item',
        id: 'subscription_item',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (subscriptionItem) => `/v1/subscription_items/${subscriptionItem}/usage_record_summaries`,
    keys: []
  },
  {
    title: 'Retrieves the list of your subscription schedules',
    subtitle: 'Retrieves the list of your subscription schedules.',
    icon: stripeLogo,
    id: 'noneVSubscriptionSchedules',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Canceled At',
        id: 'canceled_at',
        help: 'Only return subscription schedules that were created canceled the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Completed At',
        id: 'completed_at',
        help: 'Only return subscription schedules that completed during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Only return subscription schedules that were created during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return subscription schedules for the given customer.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Released At',
        id: 'released_at',
        help: 'Only return subscription schedules that were released during the given date interval.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Scheduled',
        id: 'scheduled',
        help: 'Only return subscription schedules that have not started yet.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/subscription_schedules`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing subscription schedule',
    subtitle: 'Retrieves the details of an existing subscription schedule. You only need to supply the unique subscription schedule identifier that was returned upon subscription schedule creation.',
    icon: stripeLogo,
    id: 'noneVSubscriptionSchedulesSchedule',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Schedule',
        id: 'schedule',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (schedule) => `/v1/subscription_schedules/${schedule}`,
    keys: []
  },
  {
    title: 'By default, returns a list of subscriptions that have not been canceled',
    subtitle: 'By default, returns a list of subscriptions that have not been canceled. In order to list canceled subscriptions, specify status=canceled.',
    icon: stripeLogo,
    id: 'noneVSubscriptions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Collection Method',
        id: 'collection_method',
        help: 'The collection method of the subscriptions to retrieve. Either `charge_automatically` or `send_invoice`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'chargeAutomatically',
            text: 'Charge Automatically',
            value: 'charge_automatically'
          },
          {
            id: 'sendInvoice',
            text: 'Send Invoice',
            value: 'send_invoice'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Current Period End',
        id: 'current_period_end',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Current Period Start',
        id: 'current_period_start',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'The ID of the customer whose subscriptions will be retrieved.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Price',
        id: 'price',
        help: 'Filter for subscriptions that contain this recurring price ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'The status of the subscriptions to retrieve. Passing in a value of `canceled` will return all canceled subscriptions, including those belonging to deleted customers. Pass `ended` to find subscriptions that are canceled and subscriptions that are expired due to [incomplete payment](https://stripe.com/docs/billing/subscriptions/overview#subscription-statuses). Passing in a value of `all` will return subscriptions of all statuses. If no value is supplied, all subscriptions that have not been canceled are returned.',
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
            id: 'all',
            text: 'All',
            value: 'all'
          },
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'ended',
            text: 'Ended',
            value: 'ended'
          },
          {
            id: 'incomplete',
            text: 'Incomplete',
            value: 'incomplete'
          },
          {
            id: 'incompleteExpired',
            text: 'Incomplete Expired',
            value: 'incomplete_expired'
          },
          {
            id: 'pastDue',
            text: 'Past Due',
            value: 'past_due'
          },
          {
            id: 'trialing',
            text: 'Trialing',
            value: 'trialing'
          },
          {
            id: 'unpaid',
            text: 'Unpaid',
            value: 'unpaid'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Test Clock',
        id: 'test_clock',
        help: 'Filter for subscriptions that are associated with the specified test clock. The response will not include subscriptions with test clocks if this and the customer parameter is not set.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/subscriptions`,
    keys: []
  },
  {
    title: 'Search for subscriptions you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages',
    subtitle: 'Search for subscriptions you\u2019ve previously created using Stripe\u2019s Search Query Language.\nDon\u2019t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.',
    icon: stripeLogo,
    id: 'noneVSubscriptionsSearch',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Page',
        id: 'page',
        help: 'A cursor for pagination across multiple pages of results. Don\'t include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query string. See [search query language](https://stripe.com/docs/search#search-query-language) and the list of supported [query fields for subscriptions](https://stripe.com/docs/search#query-fields-for-subscriptions).',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/subscriptions/search`,
    keys: []
  },
  {
    title: 'Retrieves the subscription with the given ID',
    subtitle: 'Retrieves the subscription with the given ID.',
    icon: stripeLogo,
    id: 'noneVSubscriptionsSubscriptionExposedId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Subscription Exposed Id',
        id: 'subscription_exposed_id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (subscriptionExposedId) => `/v1/subscriptions/${subscriptionExposedId}`,
    keys: []
  },
  {
    title: 'A list of all tax codes available to add to Products in order to allow specific tax calculations',
    subtitle: 'A list of all tax codes available to add to Products in order to allow specific tax calculations.',
    icon: stripeLogo,
    id: 'noneVTaxCodes',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/tax_codes`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing tax code',
    subtitle: 'Retrieves the details of an existing tax code. Supply the unique tax code ID and Stripe will return the corresponding tax code information.',
    icon: stripeLogo,
    id: 'noneVTaxCodesId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/tax_codes/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of your tax rates',
    subtitle: 'Returns a list of your tax rates. Tax rates are returned sorted by creation date, with the most recently created tax rates appearing first.',
    icon: stripeLogo,
    id: 'noneVTaxRates',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Active',
        id: 'active',
        help: 'Optional flag to filter by tax rates that are either active or inactive (archived).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'Optional range for filtering created date.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Inclusive',
        id: 'inclusive',
        help: 'Optional flag to filter by tax rates that are inclusive (or those that are not inclusive).',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/tax_rates`,
    keys: []
  },
  {
    title: 'Retrieves a tax rate with the given ID',
    subtitle: 'Retrieves a tax rate with the given ID',
    icon: stripeLogo,
    id: 'noneVTaxRatesTaxRate',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Tax Rate',
        id: 'tax_rate',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (taxRate) => `/v1/tax_rates/${taxRate}`,
    keys: []
  },
  {
    title: 'Returns a list of Configuration objects',
    subtitle: 'Returns a list of Configuration objects.',
    icon: stripeLogo,
    id: 'noneVTerminalConfigurations',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Is Account Default',
        id: 'is_account_default',
        help: 'if present, only return the account default or non-default configurations.',
        type: 'boolean',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/terminal/configurations`,
    keys: []
  },
  {
    title: 'Retrieves a Configuration object',
    subtitle: 'Retrieves a Configuration object.',
    icon: stripeLogo,
    id: 'noneVTerminalConfigurationsConfiguration',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Configuration',
        id: 'configuration',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (configuration) => `/v1/terminal/configurations/${configuration}`,
    keys: []
  },
  {
    title: 'Returns a list of Location objects',
    subtitle: 'Returns a list of Location objects.',
    icon: stripeLogo,
    id: 'noneVTerminalLocations',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/terminal/locations`,
    keys: []
  },
  {
    title: 'Retrieves a Location object',
    subtitle: 'Retrieves a Location object.',
    icon: stripeLogo,
    id: 'noneVTerminalLocationsLocation',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Location',
        id: 'location',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (location) => `/v1/terminal/locations/${location}`,
    keys: []
  },
  {
    title: 'Returns a list of Reader objects',
    subtitle: 'Returns a list of Reader objects.',
    icon: stripeLogo,
    id: 'noneVTerminalReaders',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Device Type',
        id: 'device_type',
        help: 'Filters readers by device type',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'bbposChipperX',
            text: 'Bbpos Chipper2X',
            value: 'bbpos_chipper2x'
          },
          {
            id: 'bbposWisepad',
            text: 'Bbpos Wisepad3',
            value: 'bbpos_wisepad3'
          },
          {
            id: 'bbposWiseposE',
            text: 'Bbpos Wisepos E',
            value: 'bbpos_wisepos_e'
          },
          {
            id: 'simulatedWiseposE',
            text: 'Simulated Wisepos E',
            value: 'simulated_wisepos_e'
          },
          {
            id: 'stripeM',
            text: 'Stripe M2',
            value: 'stripe_m2'
          },
          {
            id: 'verifoneP',
            text: 'Verifone P400',
            value: 'verifone_P400'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Location',
        id: 'location',
        help: 'A location ID to filter the response list to only readers at the specific location',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'A status filter to filter readers to only offline or online readers',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'offline',
            text: 'Offline',
            value: 'offline'
          },
          {
            id: 'online',
            text: 'Online',
            value: 'online'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/terminal/readers`,
    keys: []
  },
  {
    title: 'Retrieves a Reader object',
    subtitle: 'Retrieves a Reader object.',
    icon: stripeLogo,
    id: 'noneVTerminalReadersReader',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Reader',
        id: 'reader',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (reader) => `/v1/terminal/readers/${reader}`,
    keys: []
  },
  {
    title: 'Returns a list of your test clocks',
    subtitle: 'Returns a list of your test clocks.',
    icon: stripeLogo,
    id: 'noneVTestHelpersTestClocks',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/test_helpers/test_clocks`,
    keys: []
  },
  {
    title: 'Retrieves a test clock',
    subtitle: 'Retrieves a test clock.',
    icon: stripeLogo,
    id: 'noneVTestHelpersTestClocksTestClock',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Test Clock',
        id: 'test_clock',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (testClock) => `/v1/test_helpers/test_clocks/${testClock}`,
    keys: []
  },
  {
    title: 'Retrieves the token with the given ID',
    subtitle: 'Retrieves the token with the given ID.',
    icon: stripeLogo,
    id: 'noneVTokensToken',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Token',
        id: 'token',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (token) => `/v1/tokens/${token}`,
    keys: []
  },
  {
    title: 'Returns a list of top-ups',
    subtitle: 'Returns a list of top-ups.',
    icon: stripeLogo,
    id: 'noneVTopups',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Amount',
        id: 'amount',
        help: 'A positive integer representing how much to transfer.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        help: 'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return top-ups that have the given status. One of `canceled`, `failed`, `pending` or `succeeded`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'failed',
            text: 'Failed',
            value: 'failed'
          },
          {
            id: 'pending',
            text: 'Pending',
            value: 'pending'
          },
          {
            id: 'succeeded',
            text: 'Succeeded',
            value: 'succeeded'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/topups`,
    keys: []
  },
  {
    title: 'Retrieves the details of a top-up that has previously been created',
    subtitle: 'Retrieves the details of a top-up that has previously been created. Supply the unique top-up ID that was returned from your previous request, and Stripe will return the corresponding top-up information.',
    icon: stripeLogo,
    id: 'noneVTopupsTopup',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Topup',
        id: 'topup',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (topup) => `/v1/topups/${topup}`,
    keys: []
  },
  {
    title: 'Returns a list of existing transfers sent to connected accounts',
    subtitle: 'Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.',
    icon: stripeLogo,
    id: 'noneVTransfers',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Destination',
        id: 'destination',
        help: 'Only return transfers for the destination specified by this account ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Transfer Group',
        id: 'transfer_group',
        help: 'Only return transfers with the specified transfer group.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/transfers`,
    keys: []
  },
  {
    title: 'You can see a list of the reversals belonging to a specific transfer',
    subtitle: 'You can see a list of the reversals belonging to a specific transfer. Note that the 10 most recent reversals are always available by default on the transfer object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional reversals.',
    icon: stripeLogo,
    id: 'noneVTransfersIdReversals',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (id) => `/v1/transfers/${id}/reversals`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing transfer',
    subtitle: 'Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list, and Stripe will return the corresponding transfer information.',
    icon: stripeLogo,
    id: 'noneVTransfersTransfer',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Transfer',
        id: 'transfer',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (transfer) => `/v1/transfers/${transfer}`,
    keys: []
  },
  {
    title: 'By default, you can see the 10 most recent reversals stored directly on the transfer object, but you can also retrieve details about a specific reversal stored on the transfer',
    subtitle: 'By default, you can see the 10 most recent reversals stored directly on the transfer object, but you can also retrieve details about a specific reversal stored on the transfer.',
    icon: stripeLogo,
    id: 'noneVTransfersTransferReversalsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: true,
        title: 'Transfer',
        id: 'transfer',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (transfer,id) => `/v1/transfers/${transfer}/reversals/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of CreditReversals',
    subtitle: 'Returns a list of CreditReversals.',
    icon: stripeLogo,
    id: 'noneVTreasuryCreditReversals',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'Returns objects associated with this FinancialAccount.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Received Credit',
        id: 'received_credit',
        help: 'Only return CreditReversals for the ReceivedCredit ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return CreditReversals for a given status.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'posted',
            text: 'Posted',
            value: 'posted'
          },
          {
            id: 'processing',
            text: 'Processing',
            value: 'processing'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/treasury/credit_reversals`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing CreditReversal by passing the unique CreditReversal ID from either the CreditReversal creation request or CreditReversal list',
    subtitle: 'Retrieves the details of an existing CreditReversal by passing the unique CreditReversal ID from either the CreditReversal creation request or CreditReversal list',
    icon: stripeLogo,
    id: 'noneVTreasuryCreditReversalsCreditReversal',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Credit Reversal',
        id: 'credit_reversal',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (creditReversal) => `/v1/treasury/credit_reversals/${creditReversal}`,
    keys: []
  },
  {
    title: 'Returns a list of DebitReversals',
    subtitle: 'Returns a list of DebitReversals.',
    icon: stripeLogo,
    id: 'noneVTreasuryDebitReversals',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'Returns objects associated with this FinancialAccount.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Received Debit',
        id: 'received_debit',
        help: 'Only return DebitReversals for the ReceivedDebit ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Resolution',
        id: 'resolution',
        help: 'Only return DebitReversals for a given resolution.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'lost',
            text: 'Lost',
            value: 'lost'
          },
          {
            id: 'won',
            text: 'Won',
            value: 'won'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return DebitReversals for a given status.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'completed',
            text: 'Completed',
            value: 'completed'
          },
          {
            id: 'processing',
            text: 'Processing',
            value: 'processing'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/treasury/debit_reversals`,
    keys: []
  },
  {
    title: 'Retrieves a DebitReversal object',
    subtitle: 'Retrieves a DebitReversal object.',
    icon: stripeLogo,
    id: 'noneVTreasuryDebitReversalsDebitReversal',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Debit Reversal',
        id: 'debit_reversal',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: (debitReversal) => `/v1/treasury/debit_reversals/${debitReversal}`,
    keys: []
  },
  {
    title: 'Returns a list of FinancialAccounts',
    subtitle: 'Returns a list of FinancialAccounts.',
    icon: stripeLogo,
    id: 'noneVTreasuryFinancialAccounts',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'An object ID cursor for use in pagination.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit ranging from 1 to 100 (defaults to 10).',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'An object ID cursor for use in pagination.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/treasury/financial_accounts`,
    keys: []
  },
  {
    title: 'Retrieves the details of a FinancialAccount',
    subtitle: 'Retrieves the details of a FinancialAccount.',
    icon: stripeLogo,
    id: 'noneVTreasuryFinancialAccountsFinancialAccount',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (financialAccount) => `/v1/treasury/financial_accounts/${financialAccount}`,
    keys: []
  },
  {
    title: 'Retrieves Features information associated with the FinancialAccount',
    subtitle: 'Retrieves Features information associated with the FinancialAccount.',
    icon: stripeLogo,
    id: 'noneVTreasuryFinancialAccountsFinancialAccountFeatures',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (financialAccount) => `/v1/treasury/financial_accounts/${financialAccount}/features`,
    keys: []
  },
  {
    title: 'Returns a list of InboundTransfers sent from the specified FinancialAccount',
    subtitle: 'Returns a list of InboundTransfers sent from the specified FinancialAccount.',
    icon: stripeLogo,
    id: 'noneVTreasuryInboundTransfers',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'Returns objects associated with this FinancialAccount.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return InboundTransfers that have the given status: `processing`, `succeeded`, `failed` or `canceled`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'failed',
            text: 'Failed',
            value: 'failed'
          },
          {
            id: 'processing',
            text: 'Processing',
            value: 'processing'
          },
          {
            id: 'succeeded',
            text: 'Succeeded',
            value: 'succeeded'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/treasury/inbound_transfers`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing InboundTransfer',
    subtitle: 'Retrieves the details of an existing InboundTransfer.',
    icon: stripeLogo,
    id: 'noneVTreasuryInboundTransfersId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/treasury/inbound_transfers/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of OutboundPayments sent from the specified FinancialAccount',
    subtitle: 'Returns a list of OutboundPayments sent from the specified FinancialAccount.',
    icon: stripeLogo,
    id: 'noneVTreasuryOutboundPayments',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Customer',
        id: 'customer',
        help: 'Only return OutboundPayments sent to this customer.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'Returns objects associated with this FinancialAccount.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return OutboundPayments that have the given status: `processing`, `failed`, `posted`, `returned`, or `canceled`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'failed',
            text: 'Failed',
            value: 'failed'
          },
          {
            id: 'posted',
            text: 'Posted',
            value: 'posted'
          },
          {
            id: 'processing',
            text: 'Processing',
            value: 'processing'
          },
          {
            id: 'returned',
            text: 'Returned',
            value: 'returned'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/treasury/outbound_payments`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing OutboundPayment by passing the unique OutboundPayment ID from either the OutboundPayment creation request or OutboundPayment list',
    subtitle: 'Retrieves the details of an existing OutboundPayment by passing the unique OutboundPayment ID from either the OutboundPayment creation request or OutboundPayment list.',
    icon: stripeLogo,
    id: 'noneVTreasuryOutboundPaymentsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/treasury/outbound_payments/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of OutboundTransfers sent from the specified FinancialAccount',
    subtitle: 'Returns a list of OutboundTransfers sent from the specified FinancialAccount.',
    icon: stripeLogo,
    id: 'noneVTreasuryOutboundTransfers',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'Returns objects associated with this FinancialAccount.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return OutboundTransfers that have the given status: `processing`, `canceled`, `failed`, `posted`, or `returned`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'canceled',
            text: 'Canceled',
            value: 'canceled'
          },
          {
            id: 'failed',
            text: 'Failed',
            value: 'failed'
          },
          {
            id: 'posted',
            text: 'Posted',
            value: 'posted'
          },
          {
            id: 'processing',
            text: 'Processing',
            value: 'processing'
          },
          {
            id: 'returned',
            text: 'Returned',
            value: 'returned'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/treasury/outbound_transfers`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing OutboundTransfer by passing the unique OutboundTransfer ID from either the OutboundTransfer creation request or OutboundTransfer list',
    subtitle: 'Retrieves the details of an existing OutboundTransfer by passing the unique OutboundTransfer ID from either the OutboundTransfer creation request or OutboundTransfer list.',
    icon: stripeLogo,
    id: 'noneVTreasuryOutboundTransfersOutboundTransfer',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Outbound Transfer',
        id: 'outbound_transfer',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (outboundTransfer) => `/v1/treasury/outbound_transfers/${outboundTransfer}`,
    keys: []
  },
  {
    title: 'Returns a list of ReceivedCredits',
    subtitle: 'Returns a list of ReceivedCredits.',
    icon: stripeLogo,
    id: 'noneVTreasuryReceivedCredits',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'The FinancialAccount that received the funds.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Linked Flows',
        id: 'linked_flows',
        help: 'Only return ReceivedCredits described by the flow.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return ReceivedCredits that have the given status: `succeeded` or `failed`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'failed',
            text: 'Failed',
            value: 'failed'
          },
          {
            id: 'succeeded',
            text: 'Succeeded',
            value: 'succeeded'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/treasury/received_credits`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing ReceivedCredit by passing the unique ReceivedCredit ID from the ReceivedCredit list',
    subtitle: 'Retrieves the details of an existing ReceivedCredit by passing the unique ReceivedCredit ID from the ReceivedCredit list.',
    icon: stripeLogo,
    id: 'noneVTreasuryReceivedCreditsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/treasury/received_credits/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of ReceivedDebits',
    subtitle: 'Returns a list of ReceivedDebits.',
    icon: stripeLogo,
    id: 'noneVTreasuryReceivedDebits',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'The FinancialAccount that funds were pulled from.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return ReceivedDebits that have the given status: `succeeded` or `failed`.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'failed',
            text: 'Failed',
            value: 'failed'
          },
          {
            id: 'succeeded',
            text: 'Succeeded',
            value: 'succeeded'
          }
        ]
      }
    ],
    queryFunction: () => `/v1/treasury/received_debits`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing ReceivedDebit by passing the unique ReceivedDebit ID from the ReceivedDebit list',
    subtitle: 'Retrieves the details of an existing ReceivedDebit by passing the unique ReceivedDebit ID from the ReceivedDebit list',
    icon: stripeLogo,
    id: 'noneVTreasuryReceivedDebitsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/treasury/received_debits/${id}`,
    keys: []
  },
  {
    title: 'Retrieves a list of TransactionEntry objects',
    subtitle: 'Retrieves a list of TransactionEntry objects.',
    icon: stripeLogo,
    id: 'noneVTreasuryTransactionEntries',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Effective At',
        id: 'effective_at',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'Returns objects associated with this FinancialAccount.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'The results are in reverse chronological order by `created` or `effective_at`. The default is `created`.',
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
            id: 'effectiveAt',
            text: 'Effective At',
            value: 'effective_at'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Transaction',
        id: 'transaction',
        help: 'Only return TransactionEntries associated with this Transaction.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/treasury/transaction_entries`,
    keys: []
  },
  {
    title: 'Retrieves a TransactionEntry object',
    subtitle: 'Retrieves a TransactionEntry object.',
    icon: stripeLogo,
    id: 'noneVTreasuryTransactionEntriesId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/treasury/transaction_entries/${id}`,
    keys: []
  },
  {
    title: 'Retrieves a list of Transaction objects',
    subtitle: 'Retrieves a list of Transaction objects.',
    icon: stripeLogo,
    id: 'noneVTreasuryTransactions',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Created',
        id: 'created',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Financial Account',
        id: 'financial_account',
        help: 'Returns objects associated with this FinancialAccount.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Order By',
        id: 'order_by',
        help: 'The results are in reverse chronological order by `created` or `posted_at`. The default is `created`.',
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
            id: 'postedAt',
            text: 'Posted At',
            value: 'posted_at'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Status',
        id: 'status',
        help: 'Only return Transactions that have the given status: `open`, `posted`, or `void`.',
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
            id: 'posted',
            text: 'Posted',
            value: 'posted'
          },
          {
            id: 'void',
            text: 'Void',
            value: 'void'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Status Transitions',
        id: 'status_transitions',
        help: 'A filter for the `status_transitions.posted_at` timestamp. When using this filter, `status=posted` and `order_by=posted_at` must also be specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/treasury/transactions`,
    keys: []
  },
  {
    title: 'Retrieves the details of an existing Transaction',
    subtitle: 'Retrieves the details of an existing Transaction.',
    icon: stripeLogo,
    id: 'noneVTreasuryTransactionsId',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (id) => `/v1/treasury/transactions/${id}`,
    keys: []
  },
  {
    title: 'Returns a list of your webhook endpoints',
    subtitle: 'Returns a list of your webhook endpoints.',
    icon: stripeLogo,
    id: 'noneVWebhookEndpoints',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Ending Before',
        id: 'ending_before',
        help: 'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Limit',
        id: 'limit',
        help: 'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
        type: 'number',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Starting After',
        id: 'starting_after',
        help: 'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
        type: 'text',
        value: null,
        isQueryParameter: true
      }
    ],
    queryFunction: () => `/v1/webhook_endpoints`,
    keys: []
  },
  {
    title: 'Retrieves the webhook endpoint with the given ID',
    subtitle: 'Retrieves the webhook endpoint with the given ID.',
    icon: stripeLogo,
    id: 'noneVWebhookEndpointsWebhookEndpoint',
    backButtonId: 'stripe',
    hasConfig: true,
    children: [
      {
        isRequired: false,
        title: 'Expand',
        id: 'expand',
        help: 'Specifies which fields in the response should be expanded.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: true,
        title: 'Webhook Endpoint',
        id: 'webhook_endpoint',
        type: 'text',
        value: null,
        isQueryParameter: false
      }
    ],
    queryFunction: (webhookEndpoint) => `/v1/webhook_endpoints/${webhookEndpoint}`,
    keys: []
  }
];

export const insert = {
  title: 'Stripe',
  subtitle: 'Get transactions and other payments related data.',
  icon: stripeLogo,
  id: 'stripe',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
