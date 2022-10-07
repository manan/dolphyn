/* eslint-disable import/no-duplicates */
/* eslint-disable max-len */
import markdownIcon from '@/assets/icons/icon-command-text.svg';
import tableIcon from '@/assets/icons/icon-command-table.svg';
import h1Icon from '@/assets/icons/icon-command-heading.svg';
import h2Icon from '@/assets/icons/icon-command-heading.svg';
import h3Icon from '@/assets/icons/icon-command-heading.svg';
import calloutIcon from '@/assets/icons/icon-command-callout.svg';
import selectIcon from '@/assets/icons/icon-command-input-select.svg';
import multiselectIcon from '@/assets/icons/icon-command-input-multi-select.svg';
import textInputIcon from '@/assets/icons/icon-command-input-text.svg';
import sliderIcon from '@/assets/icons/icon-command-input-slider.svg';
import csvIcon from '@/assets/icons/icon-command-input-upload.svg';
import chartIcon from '@/assets/icons/icon-command-chart.svg';

import * as constants from './constants';

export const dataConnections = {
  title: 'Data Connections',
  subcommands: [
    {
      icon: 'icon-command-s3',
      title: 'Amazon S3',
      subtitle: 'Connect to an S3 bucket.',
      eventName: 'connectS3',
      highlighted: false,
    },
    {
      icon: 'icon-command-bigquery',
      title: 'BigQuery',
      subtitle: 'Connect to BigQuery.',
      eventName: 'connectBigQuery',
      highlighted: false,
    },
    // {
    //   icon: 'icon-command-csv',
    //   title: 'CSV upload',
    //   subtitle: 'Upload a CSV file.',
    //   eventName: 'createData',
    //   highlighted: false,
    // },
    {
      icon: 'icon-command-dynamo',
      title: 'Dynamo DB',
      subtitle: 'Connect to DynamoDB.',
      eventName: 'connectDynamo',
      highlighted: false,
    },
    {
      icon: 'icon-command-gcs',
      title: 'Google Cloud Storage',
      subtitle: 'Connect to GCS.',
      eventName: 'connectGcs',
      highlighted: false,
    },
    // {
    //   icon: 'icon-command-csv',
    //   title: 'JSON upload',
    //   subtitle: 'Upload a JSON file.',
    //   eventName: 'createData',
    //   highlighted: false,
    // },
    {
      icon: 'icon-command-mongo',
      title: 'Mongo DB',
      subtitle: 'Connect to MongoDB.',
      eventName: 'connectMongo',
      highlighted: false,
    },
    {
      icon: 'icon-command-postgres',
      title: 'Postgres',
      subtitle: 'Connect to Postgres.',
      eventName: 'connectPostgres',
      highlighted: false,
    },
    {
      icon: 'icon-command-redis',
      title: 'Redis',
      subtitle: 'Connect to Redis.',
      eventName: 'connectRedis',
      highlighted: false,
    },
    {
      icon: 'icon-command-snowflake',
      title: 'Snowflake',
      subtitle: 'Connect to Snowflake.',
      eventName: 'connectSnowflake',
      highlighted: false,
    },
    {
      icon: 'icon-command-csv',
      title: 'Upload file',
      subtitle: 'Import data as csv, json, xlsx, parquet',
      eventName: 'createData',
      highlighted: false,
    },
  ],
};

export const dataConnectionsCommands = dataConnections.subcommands.map((x) => x.eventName).filter((x) => x !== 'createData');

export const getDataCommandType = (command) => {
  if (!dataConnectionsCommands.includes(command)) return 'Postgres';
  switch (command) {
    case 'connectPostgres':
      return constants.DATA_CONFIG_POSTGRES;
    case 'connectS3':
      return constants.DATA_CONFIG_S3;
    case 'connectGcs':
      return constants.DATA_CONFIG_GCS;
    case 'connectSnowflake':
      return constants.DATA_CONFIG_SNOWFLAKE;
    case 'connectDynamo':
      return constants.DATA_CONFIG_DYNAMODB;
    case 'connectMongo':
      return constants.DATA_CONFIG_MONGODB;
    case 'connectBigQuery':
      return constants.DATA_CONFIG_BIGQUERY;
    case 'connectRedis':
      return constants.DATA_CONFIG_REDIS;
    default:
      return 'Postgres';
  }
};

export const basics = {
  title: 'Basic Blocks',
  subcommands: [
    // {
    //   icon: 'icon-python',
    //   title: 'Code',
    //   subtitle: 'Add python code',
    //   eventName: 'code',
    //   highlighted: false,
    //   tooltip: {
    //     image: 'command-import-block',
    //     description: 'Add python code.',
    //   },
    // },
    {
      icon: markdownIcon,
      title: 'Text',
      subtitle: 'Add some text',
      eventName: 'markdown',
      highlighted: false,
      tooltip: {
        image: 'command-rich-text',
        description: 'Add some text.',
      },
    },
    // {
    //   icon: tableIcon,
    //   title: 'Table',
    //   subtitle: 'Explore a dataframe',
    //   eventName: 'table',
    //   highlighted: false,
    //   tooltip: {
    //     image: 'command-table',
    //     description: 'Create a table from a dataframe or csv.',
    //   },
    // },
    // {
    //   icon: 'icon-command-sql',
    //   title: 'SQL',
    //   subtitle: 'Run an SQL query',
    //   eventName: 'runSQL',
    //   highlighted: false,
    //   tooltip: {
    //     image: 'command-table',
    //     description: 'Run an sql query on a compatible data connection.',
    //   },
    // },
    {
      icon: chartIcon,
      title: 'Chart',
      subtitle: 'Visualize data',
      eventName: 'chart',
      highlighted: false,
      tooltip: {
        image: 'command-chart',
        description: 'Create a chart from a dataframe or csv.',
      },
    },
    // {
    //   icon: 'icon-importblock',
    //   title: 'Import Snippet',
    //   subtitle: 'Reuse a pre-existing snippet.',
    //   eventName: 'importBlock',
    //   highlighted: false,
    //   tooltip: {
    //     image: 'command-import-block',
    //     description: 'Paste your own snippets',
    //   },
    // },
    {
      icon: tableIcon,
      title: 'Action Button',
      subtitle: 'Make bulk API calls',
      eventName: 'actionButton',
      highlighted: false,
      tooltip: {
        image: 'command-chart',
        description: 'Create a macro.',
      },
    },
  ],
};

export const textBlocks = {
  title: 'Text Blocks',
  subcommands: [
    {
      icon: h1Icon,
      title: 'Heading 1',
      subtitle: 'Big section heading',
      eventName: 'h1',
      highlighted: false,
      tooltip: {
        image: 'command-h1',
        description: 'Big section heading',
      },
    },
    {
      icon: h2Icon,
      title: 'Heading 2',
      subtitle: 'Medium section heading',
      eventName: 'h2',
      highlighted: false,
      tooltip: {
        image: 'command-h2',
        description: 'Medium section heading',
      },
    },
    {
      icon: h3Icon,
      title: 'Heading 3',
      subtitle: 'Small section heading',
      eventName: 'h3',
      highlighted: false,
      tooltip: {
        image: 'command-h3',
        description: 'Small section heading',
      },
    },
    {
      icon: calloutIcon,
      title: 'Callout',
      subtitle: 'Grab attention quickly',
      eventName: 'callout',
      highlighted: false,
      tooltip: {
        image: 'command-callout',
        description: 'Make writing stand out.',
      },
    },
  ],
};

export const inputBlocks = {
  title: 'Input Blocks',
  subcommands: [
    {
      icon: selectIcon,
      title: 'Dropdown',
      subtitle: 'Add an input dropdown',
      eventName: 'input_dropdown',
      highlighted: false,
      tooltip: {
        description: 'Add an input dropdown.',
      },
    },
    {
      icon: multiselectIcon,
      title: 'Multi Select',
      subtitle: 'Add an input multi select',
      eventName: 'input_multiselect',
      highlighted: false,
      tooltip: {
        description: 'Add an input multi select.',
      },
    },
    {
      icon: textInputIcon,
      title: 'Text Input',
      subtitle: 'Add an input textbox',
      eventName: 'input_text',
      highlighted: false,
      tooltip: {
        description: 'Add an input text.',
      },
    },
    {
      icon: sliderIcon,
      title: 'Slider Input',
      subtitle: 'Add an input slider',
      eventName: 'input_numeric',
      highlighted: false,
      tooltip: {
        description: 'Add an input slider.',
      },
    },
    {
      icon: csvIcon,
      title: 'File Input',
      subtitle: 'Upload a file as an input.',
      eventName: 'input_fileupload',
      highlighted: false,
      tooltip: {
        description: 'Add a file input embed.',
      },
    },
  ],
};
