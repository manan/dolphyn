import { readonly } from 'vue';

const sharing = {
  main: 'https://docs.dolphyn.io/share-and-collaborate/sharing-pages',
  comments: 'https://docs.dolphyn.io/share-and-collaborate/collaboration/comments-and-mentions',
};

const importExport = {
  import: 'https://docs.dolphyn.io/getting-started/get-familiar-with-the-workspace/importing-notebooks',
};

const table = {
  intro: 'https://docs.dolphyn.io/blocks/table',
  views: 'https://docs.dolphyn.io/blocks/table/1.-what-are-views',
  columns: 'https://docs.dolphyn.io/blocks/table#column-info-and-display',
  sort: 'https://docs.dolphyn.io/blocks/table/2.-sorting',
  filter: 'https://docs.dolphyn.io/blocks/table/3.-filtering',
  group: 'https://docs.dolphyn.io/blocks/table/4.-groups',
  transforms: 'https://docs.dolphyn.io/blocks/table',
};

const model = {
  save: 'https://docs.dolphyn.io/blocks/save-model',
};

const scheduling = {
  main: 'https://docs.dolphyn.io/schedule-runs/schedule-runs',
};

const integrations = {
  bigQuery: 'https://docs.dolphyn.io/connect-to-data/integrations/bigquery',
  snowflake: 'https://docs.dolphyn.io/connect-to-data/integrations/snowflake',
  postgres: 'https://docs.dolphyn.io/connect-to-data/integrations/postgres',
  datadog: 'https://docs.dolphyn.io/connect-to-data/integrations',
  redshift: 'https://docs.dolphyn.io/connect-to-data/integrations',
  zendesk: 'https://docs.dolphyn.io/connect-to-data/integrations',
};

const embed = {
  apis: 'https://docs.dolphyn.io/blocks/create-api',
  stats: 'https://docs.dolphyn.io/blocks/statistical-tests',
};
const docs = () => readonly({
  sharing,
  table,
  importExport,
  model,
  scheduling,
  integrations,
  embed,
});

export default {
  docs,
};
