/* eslint-disable no-unused-vars */

import * as github from './services/github2';
import * as gitlab from './services/gitlab';
import * as twitter from './services/twitter';
import * as jira from './services/jira';
import * as bigquery from './services/bigquery';
import * as stripe from './services/stripe';
import * as sheets from './services/sheets';
import * as notion from './services/notion';
import * as datadog from './services/datadog';
import * as zendesk from './services/zendesk';
import * as pagerduty from './services/pagerduty';
import * as intercom from './services/intercom';
import * as dialpad from './services/dialpad';
import * as slack from './services/slack';
import * as typeform from './services/typeform';
import * as salesforce from './services/salesforce';
import * as hubspot from './services/hubspot';
import * as snowflake from './services/snowflake';
import * as ups from './services/ups';
// import * as redshift from './services/redshift';
import * as customAPI from './services/customAPI';

export const dummy = null;

export const universe = {
  inserts: [] as any[],
  actions: [] as any[],
  configs: [] as any[],
};

const modules = [
  github,
  gitlab,
  twitter,
  jira,
  bigquery,
  sheets,
  notion,
  datadog,
  zendesk,
  pagerduty,
  dialpad,
  intercom,
  stripe,
  slack,
  typeform,
  hubspot,
  salesforce,
  snowflake,
  ups,
  // redshift,
  customAPI,
];

modules.forEach((module: any) => {
  universe.inserts.push(module.insert);
  universe.actions.push(...module.actions);
  universe.configs.push(...module.configs);
});
