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

export const dataPreparation = {
  title: 'Data Preparation',
  subcommands: [
    {
      icon: 'icon-command-impute',
      title: 'Impute',
      subtitle: 'Fill in missing values',
      eventName: 'impute',
      highlighted: false,
      description: 'Imputation transformer for completing missing values',
      tooltip: {
        image: 'command-impute',
        description: 'Replace missing values in the data.',
      },
      tags: [{ name: 'Data preparation', color: 'blue' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-impute',
      title: 'Input Output Split',
      subtitle: 'Split dataframe into inputs and predicted variable',
      eventName: 'inputOutputSplit',
      highlighted: false,
      description: 'Create inputs and outputs based on one column',
      tooltip: {
        image: 'command-impute',
        description: 'Split into inputs and output',
      },
      tags: [{ name: 'Data preparation', color: 'blue' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-minmax',
      title: 'Min Max Scaler',
      subtitle: 'Scale and translate numerical variables',
      eventName: 'minMaxScaler',
      highlighted: false,
      description: 'Transform features by scaling each feature to a given range',
      tooltip: {
        image: 'command-minmax-scaler',
        description: 'Transform features by scaling each feature to a given range',
      },
      tags: [{ name: 'Data preparation', color: 'blue' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-normalize',
      title: 'Normalize',
      subtitle: 'Scale samples to have unit norm',
      eventName: 'normalize',
      highlighted: false,
      description: 'Normalize samples individually to unit norm',
      tooltip: {
        image: 'command-normalize',
        description: 'Normalize samples individually to unit norm.',
      },
      tags: [{ name: 'Data preparation', color: 'blue' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-ohe',
      title: 'One Hot Encoding',
      subtitle: 'Transform categorical variables',
      eventName: 'oneHotEncoding',
      highlighted: false,
      description: 'Use this code block to create 0/1 encoded columns from a single column',
      tooltip: {
        image: 'command-ohe',
        description: 'Encode column as 0/1 columns.',
      },
      tags: [{ name: 'Data preparation', color: 'blue' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-standardize',
      title: 'Standard Scaler',
      subtitle: 'Standardize numerical variables',
      eventName: 'standardize',
      highlighted: false,
      description: 'Standardize features by removing the mean and scaling to unit variance',
      tooltip: {
        image: 'command-standard-scaler',
        description: 'Standardize features by removing the mean and scaling to unit variance',
      },
      tags: [{ name: 'Data preparation', color: 'blue' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-impute',
      title: 'Train Test Split',
      subtitle: 'Split data into training and test randomly',
      eventName: 'trainTestSplit',
      highlighted: false,
      description: 'Split arrays or matrices into random train and test subsets',
      tooltip: {
        image: 'command-impute',
        description: 'Split into train and test data.',
      },
      tags: [{ name: 'Data preparation', color: 'blue' }],
      ownerId: 'dolphyn',
    },
  ],
};

export const dataPreparationCommands = dataPreparation.subcommands.map((x) => x.eventName);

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

export const basicsAltersState = {
  title: 'Advanced Blocks',
  subcommands: [
    {
      icon: 'icon-command-api',
      title: 'Create API',
      subtitle: 'Deploy a model as an inference api.',
      eventName: 'createApi',
      highlighted: false,
      tooltip: {
        image: 'command-api',
        description: 'Turn a model into an API.',
      },
    },
    {
      icon: 'icon-create-model',
      title: 'Save Model',
      subtitle: 'Serialize a model',
      eventName: 'createModel',
      highlighted: false,
      tooltip: {
        image: 'command-save-model',
        description: 'Save a model. Accesible in your models tab.',
      },
    },
  ],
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
    {
      icon: tableIcon,
      title: 'Table',
      subtitle: 'Explore a dataframe',
      eventName: 'table',
      highlighted: false,
      tooltip: {
        image: 'command-table',
        description: 'Create a table from a dataframe or csv.',
      },
    },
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

export const classifiers = {
  title: 'Classifiers',
  subcommands: [
    {
      icon: 'icon-command-classifier',
      title: 'Stochastic gradient descent',
      subtitle: 'A plain stochastic gradient descent routine.',
      eventName: 'sgdClassifier',
      highlighted: false,
      description: 'Good for predicting a category with more than 100K rows of labeled data.',
      tooltip: {
        description: 'Good for predicting a category with more than 100K rows of labeled data.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-classifier',
      title: 'Kernel approximation',
      subtitle: 'Random kitchen sinks.',
      eventName: 'rbfSampler',
      highlighted: false,
      description: 'Good for predicting a category with more than 100K rows of labeled data.',
      tooltip: {
        description: 'Good for predicting a category with more than 100K rows of labeled data.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-classifier',
      title: 'Linear SVC',
      subtitle: 'Linear Support Vector Classification',
      eventName: 'linearSVCClassifier',
      highlighted: false,
      description: 'Good for predicting a category with less than 100K rows of labeled data.',
      tooltip: {
        description: 'Good for predicting a category with less than 100K rows of labeled data.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-classifier',
      title: 'Logistic Regression',
      subtitle: 'Logistic Regression Linear Model',
      eventName: 'logisticRegressionClassifier',
      highlighted: false,
      description: 'Good for predicting a category with less than 100K rows of labeled data.',
      tooltip: {
        description: 'Good for predicting a category with less than 100K rows of labeled data.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-classifier',
      title: 'Naive Bayes',
      subtitle: 'Naive Bayes',
      eventName: 'naiveBayesClassifier',
      highlighted: false,
      description: 'Good for classifying on text data with less than 100K rows.',
      tooltip: {
        description: 'Good for classifying on text data with less than 100K rows.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-classifier',
      title: 'K nearest neighbours',
      subtitle: 'K Nearest Neighbours Classifier',
      eventName: 'knnClassifier',
      highlighted: false,
      description: 'Good for classifying less than 100K rows when Linear SVC does not work well.',
      tooltip: {
        description: 'Good for classifying less than 100K rows when Linear SVC does not work well.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-classifier',
      title: 'Random forest',
      subtitle: 'Ensemble method that combines decision trees.',
      eventName: 'randomForestClassifier',
      highlighted: false,
      description: 'Good for classifying with less than 100K rows of labeled data and many important features.',
      tooltip: {
        description: 'Good for classifying with less than 100K rows of labeled data and many important features.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-classifier',
      title: 'Gradient boosting',
      subtitle: 'Ensemble method that uses boosting.',
      eventName: 'gbmClassifier',
      highlighted: false,
      description: 'Good for classifying with less than 100K rows of labeled data and many important features.',
      tooltip: {
        description: 'Good for classifying with less than 100K rows of labeled data and many important features.',
      },
      tags: [{ name: 'Classification', color: 'green' }],
      ownerId: 'dolphyn',
    },
  ],
};

export const classifiersCommands = classifiers.subcommands.map((x) => x.eventName);

export const regressors = {
  title: 'Regressors',
  subcommands: [
    {
      icon: 'icon-command-regressor',
      title: 'Stochastic gradient descent',
      subtitle: 'Linear model fitted by minimizing a regularized empirical loss with SGD.',
      eventName: 'sgdRegressor',
      highlighted: false,
      description: 'Good for regression tasks with more than 100K rows of labeled data.',
      tooltip: {
        description: 'Good for regression tasks with more than 100K rows of labeled data.',
      },
      tags: [{ name: 'Regression', color: 'orange' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-regressor',
      title: 'Lasso',
      subtitle: 'Linear model that estimates sparse coefficients.',
      eventName: 'lassoRegressor',
      highlighted: false,
      description: 'Good for regression tasks with less than 100K rows of labeled data and few important features.',
      tooltip: {
        description: 'Good for regression tasks with less than 100K rows of labeled data and few important features.',
      },
      tags: [{ name: 'Regression', color: 'orange' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-regressor',
      title: 'Ridge',
      subtitle: 'Linear model that penalizes high coefficients.',
      eventName: 'ridgeRegressor',
      highlighted: false,
      description: 'Good for regression tasks with less than 100K rows of labeled data and many important features.',
      tooltip: {
        description: 'Good for regression tasks with less than 100K rows of labeled data and many important features.',
      },
      tags: [{ name: 'Regression', color: 'orange' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-regressor',
      title: 'Random forest',
      subtitle: 'Ensemble method that combines decision trees.',
      eventName: 'randomForestRegressor',
      highlighted: false,
      description: 'Good for regression tasks with less than 100K rows of labeled data and many important features.',
      tooltip: {
        description: 'Good for regression tasks with less than 100K rows of labeled data and many important features.',
      },
      tags: [{ name: 'Regression', color: 'orange' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-regressor',
      title: 'Gradient boosting',
      subtitle: 'Ensemble method that uses boosting.',
      eventName: 'gbmRegressor',
      highlighted: false,
      description: 'Good for regression tasks with less than 100K rows of labeled data and many important features.',
      tooltip: {
        description: 'Good for regression tasks with less than 100K rows of labeled data and many important features.',
      },
      tags: [{ name: 'Regression', color: 'orange' }],
      ownerId: 'dolphyn',
    },
    {
      icon: 'icon-command-prophet',
      title: 'Prophet',
      subtitle: 'Procedure for forecasting time series data.',
      eventName: 'prophetRegressor',
      highlighted: false,
      description: 'Good for time series that have strong seasonal effects and several seasons of historical data.',
      tooltip: {
        description: 'Good for time series that have strong seasonal effects and several seasons of historical data.',
      },
      tags: [{ name: 'Regression', color: 'orange' }],
      ownerId: 'dolphyn',
    },
  ],
};

export const regressorsCommands = regressors.subcommands.map((x) => x.eventName);

export const statisticalTests = {
  title: 'Statistical Tests',
  subcommands: [
    {
      icon: 'icon-command-stats-shapiro',
      title: 'Shapiro Wilk Test',
      subtitle: 'Test if a series is Gaussian',
      eventName: 'shapiroTest',
      highlighted: false,
      description: 'Shapiro Wilk Test checks if a series has Gaussian distribution.',
      assumptions: 'Assumes observations in each sample are independent and identically distributed (iid).',
      tooltip: {
        description: 'Test of normality. Assumes observations in each sample are independent and identically distributed (iid).',
      },
    },
    {
      icon: 'icon-command-stats-pearson',
      title: 'Pearson\'s Correlation Coefficient',
      subtitle: 'Test if 2 series are independent.',
      eventName: 'pearsonTest',
      highlighted: false,
      description: 'Pearson\'s Correlation Coefficient checks for linear relationship between 2 series.',
      assumptions: 'Assumes observations in each sample are independent and identically distributed (iid). Also assumes normal distribution and same variance.',
      tooltip: {
        description: 'Checks for linear relationship. Assumes observations in each sample are independent and identically distributed (iid). Also assumes normal distribution and same variance.',
      },
    },
    {
      icon: 'icon-command-stats-chi-square',
      title: 'Chi Square Test',
      subtitle: 'Test if 2 categorical variables are independent.',
      eventName: 'chiSquareTest',
      highlighted: false,
      description: 'Chi Sequare Test checks if 2 categorical variables are independent.',
      assumptions: 'Assumes observations in each sample are independent, at least 25 observations in each sample.',
      tooltip: {
        description: 'Assumes observations in each sample are independent, at least 25 observations in each sample.',
      },
    },
    {
      icon: 'icon-command-stats-kpss',
      title: 'KPSS Test',
      subtitle: 'Test if a series is trend stationary',
      eventName: 'kpssTest',
      highlighted: false,
      description: 'KPSS Test checks if the a series is trend stationary.',
      assumptions: 'Assumes observations are temporally ordered.',
      tooltip: {
        description: 'Assumes observations are temporally ordered.',
      },
    },
    {
      icon: 'icon-command-stats-adf',
      title: 'Augmented Dickey Fuller Test',
      subtitle: 'Test if a series has a trend.',
      eventName: 'adfTest',
      highlighted: false,
      description: 'Augmented Dickey Fuller test checks if a series has a trend.',
      assumptions: 'Assumes observations are temporally ordered.',
      tooltip: {
        description: 'Assumes observations are temporally ordered.',
      },
    },
    {
      icon: 'icon-command-stats-ttest',
      title: 'Student\'s T Test',
      subtitle: 'Test if 2 independent series have significantly different mean.',
      eventName: 'studentTTest',
      highlighted: false,
      description: 'Student\'s T Test checks if 2 independent series have significantly different mean.',
      assumptions: 'Assumes observations in each sample are independent and identically distributed (iid). Also assumes normal distribution and same variance.',
      tooltip: {
        description: 'Assumes observations in each sample are independent and identically distributed (iid). Also assumes normal distribution and same variance.',
      },
    },
    {
      icon: 'icon-command-stats-anova',
      title: 'ANOVA',
      subtitle: 'Test if 2 independent series have significantly different mean.',
      eventName: 'anovaTest',
      highlighted: false,
      description: 'ANOVA checks if 2 independent series have significantly different mean.',
      assumptions: 'Assumes observations in each sample are independent and identically distributed (iid). Also assumes normal distribution and same variance.',
      tooltip: {
        description: 'Assumes observations in each sample are independent and identically distributed (iid). Also assumes normal distribution and same variance.',
      },
    },
  ],
};

export const statisticalTestsCommands = statisticalTests.subcommands.map((x) => x.eventName);

export const statTestNames = statisticalTests.subcommands.map((x) => x.title);

export const statTestOptions = statisticalTests.subcommands.map((x) => ({
  text: x.title,
  eventName: x.eventName,
  description: x.description,
  assumptions: x.assumptions,
}));

// Sometimes we offer seed blocks, some times we offr a full embed component

// seedBlock commands
export const seedBlockCommands = [
  ...dataPreparationCommands,
  ...classifiersCommands,
  ...regressorsCommands,
];

export const seedBlockInfo = [
  ...dataPreparation.subcommands,
  ...classifiers.subcommands,
  ...regressors.subcommands,
];
