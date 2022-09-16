/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
import * as insertsAPI from '@/apis/inserts';
import * as constants from '@/utilities/constants';
import * as insertMenu from '@/utilities/insertMenu';
import * as customAPIForm from '@/logic/paneMenu/customAPIForm';
import * as helpers from '@/helpers/commonFunctions';

import githubIcon from '@/assets/logos/github.svg';
import gitlabIcon from '@/assets/logos/gitlab.svg';
import twitterIcon from '@/assets/logos/twitter.svg';
import jiraIcon from '@/assets/logos/jira.svg';
import sheetsIcon from '@/assets/logos/sheets.svg';
import notionIcon from '@/assets/logos/notion.svg';
import bqIcon from '@/assets/logos/bigquery.svg';
import postgresIcon from '@/assets/logos/postgres.svg';
import snowflakeIcon from '@/assets/logos/snowflake.svg';
import upsIcon from '@/assets/logos/ups.svg';
import redshiftIcon from '@/assets/logos/redshift.svg';
import datadogIcon from '@/assets/logos/datadog.svg';
import zendeskIcon from '@/assets/logos/zendesk.svg';
import salesforceIcon from '@/assets/logos/salesforce.svg';
import hubspotIcon from '@/assets/logos/hubspot.svg';
import customAPILogo from '@/assets/logos/rest.svg';

const state = {
  insertResponse: {},
  queryData: null,
  oauthConnections: [],
  validDataTypes: [constants.DATA_CONFIG_POSTGRES, constants.DATA_CONFIG_SNOWFLAKE, constants.DATA_CONFIG_BIGQUERY, 'customAPI', 'datadog', 'zendesk', 'ups'],
  buttonsAvailable: [
    {
      name: 'GitHub',
      icon: githubIcon,
      id: 'github',
      type: 'oauth',
      description: 'Repos, commits, pull requests and more',
    },
    {
      name: 'GitLab',
      icon: gitlabIcon,
      id: 'gitlab',
      type: 'oauth',
      description: 'Repos, commits, pull requests and more',
    },
    {
      name: 'Twitter',
      icon: twitterIcon,
      id: 'twitter',
      type: 'oauth',
      description: 'Find brand mentions, tweets, profiles, etc.',
    },
    {
      name: 'Jira',
      icon: jiraIcon,
      id: 'jira',
      type: 'oauth',
      description: 'Track projects, epics, issues and more',
    },
    {
      name: 'Google Sheets',
      icon: sheetsIcon,
      id: 'sheets',
      type: 'oauth',
      description: 'Pull in spreadsheets, values and more',
    },
    {
      name: 'Notion',
      icon: notionIcon,
      id: 'notion',
      type: 'oauth',
      description: 'Pull in docs, tables or any block',
    },
    {
      name: 'Zendesk',
      icon: zendeskIcon,
      id: 'zendesk',
      type: 'form',
      description: 'Pull in tickets, agent information, macros and more.',
    },
    {
      name: 'Hubspot',
      icon: hubspotIcon,
      id: 'hubspot',
      type: 'oauth',
      description: 'Connect to Hubspot',
    },
    {
      name: 'Salesforce',
      icon: salesforceIcon,
      id: 'salesforce',
      type: 'oauth',
      description: 'Connect to Salesforce',
    },
    {
      name: 'BigQuery',
      icon: bqIcon,
      id: 'bigQuery',
      type: 'form',
      description: 'Connect to your BigQuery warehouse',
    },
    {
      name: 'Snowflake',
      icon: snowflakeIcon,
      id: 'snowflake',
      type: 'form',
      description: 'Connect to your Snowflake warehouse',
    },
    {
      name: 'UPS',
      icon: upsIcon,
      id: 'ups',
      type: 'form',
      description: 'Track shipments remarkably fast',
    },
    // {
    //   name: 'Redshift',
    //   icon: redshiftIcon,
    //   id: 'redshift',
    //   type: 'form',
    //   description: 'Connect to your Redshift warehouse',
    // },
    {
      name: 'Datadog',
      icon: datadogIcon,
      id: 'datadog',
      type: 'form',
      description: 'Connect to your Datadog monitoring suite',
    },
    {
      name: 'Postgres',
      icon: postgresIcon,
      id: 'postgres',
      type: 'form',
      description: 'Connect to your Postgres database',
    },
    {
      name: 'Custom API',
      icon: customAPILogo,
      id: 'customAPI',
      type: 'form',
      description: 'Connect to any API not listed here.',
    },
  ],
};

const getters = {
  insertResponse: (statex) => ((id) => statex.insertResponse[id]),
  queryData: (statex) => statex.queryData,
  oauthConnections: (statex) => statex.oauthConnections,
  validDataTypes: (statex) => statex.validDataTypes,
  buttonsAvailable: (statex) => statex.buttonsAvailable,
  integrationsAvailable: (statex) => statex.buttonsAvailable.map((button) => button.id),
  intgerationWithAuth: (statex) => statex.buttonsAvailable.filter((b) => b.type === 'oauth').map((button) => button.id),
};

const actions = {
  setInsertResponse({ commit }, { id, value }) {
    commit('SET_INSERT_RESPONSE', { id, value });
  },
  setQueryData({ commit }, queryData) {
    commit('SET_QUERY_DATA', queryData);
  },
  fetchOauthConnections({ commit }, { userData }) {
    insertsAPI.getAuthorizedServices(userData).then((res) => { commit('SET_OAUTH_CONNECTIONS', res); });
  },
  addOauthConnection({ commit, getters: gettersx }, { connection }) {
    let res = gettersx.oauthConnections;
    res = [...res, connection];
    commit('SET_OAUTH_CONNECTIONS', res);
  },
  getObjectById({ rootGetters }, id) {
    let row = insertMenu.getObjectById(id);
    if (helpers.isObjectNullOrEmpty(row)) {
      row = customAPIForm.buildCustomAPIRowForConnection(rootGetters['modernPages/pageObject'](id));
      row = null;
    }
    return row;
  },
};

const mutations = {
  SET_INSERT_RESPONSE(statex, { id, value }) {
    const newDict = {};
    newDict[id] = value;
    statex.insertResponse = {
      ...statex.insertResponse,
      ...newDict,
    };
  },
  SET_QUERY_DATA(statex, queryData) {
    statex.queryData = queryData;
  },
  SET_OAUTH_CONNECTIONS(statex, conns) {
    statex.oauthConnections = conns;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
