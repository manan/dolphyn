/* eslint-disable no-unused-vars */
import textIcon from '@/assets/icons/icon-type-text.svg';
import clockIcon from '@/assets/icons/icon-clock.svg';
import numberIcon from '@/assets/icons/icon-type-number.svg';

const common = {
  title: 'Common',
  transforms: [
    {
      icon: textIcon,
      title: 'split',
      description: 'Splits a string based on a given substring.',
      syntax: (dfName) => `${dfName}['columnName'].str.split(substring, expand = True)`,
      examples: (dfName) => ([`${dfName}['columnName'].str.split(',', expand = True)`, `${dfName}['columnName'].str.split('|', expand = True)`]),
      builderFunc: (x, dfName) => `${x}.str.split(substring, expand = True)`,
    },
  ],
};

const strings = {
  title: 'String operations',
  transforms: [
    {
      icon: textIcon,
      title: 'lowercase',
      description: 'Converts a string to lowercase.',
      syntax: (dfName) => `${dfName}['columnName'].str.lower()`,
      examples: (dfName) => ([`${dfName}['columnName'].str.lower()`]),
      builderFunc: (x, dfName) => `${x}.str.lower()`,
    },
    {
      icon: textIcon,
      title: 'uppercase',
      description: 'Converts a string to uppercase.',
      syntax: (dfName) => `${dfName}['columnName'].str.upper()`,
      examples: (dfName) => ([`${dfName}['columnName'].str.upper()`]),
      builderFunc: (x, dfName) => `${x}.str.upper()`,
    },
    {
      icon: textIcon,
      title: 'split',
      description: 'Splits a string based on a given substring.',
      syntax: (dfName) => `${dfName}['columnName'].str.split(substring, expand = True)`,
      examples: (dfName) => ([`${dfName}['columnName'].str.split(',', expand = True)`, `${dfName}['columnName'].str.split('|', expand = True)`]),
      builderFunc: (x, dfName) => `${x}.str.split(substring, expand = True)`,
    },
    {
      icon: textIcon,
      title: 'strip whitespace',
      description: 'Removes leading and training whitespace.',
      syntax: (dfName) => `${dfName}['columnName'].str.strip()`,
      examples: (dfName) => ([`${dfName}['columnName'].str.strip()`]),
      builderFunc: (x, dfName) => `${x}.str.strip()`,
    },
    {
      icon: textIcon,
      title: 'strip substring',
      description: 'Removes a leading or trailing substring.',
      syntax: (dfName) => `${dfName}['columnName'].str.strip()`,
      examples: (dfName) => ([`${dfName}['columnName'].str.strip(' CAD')`, `${dfName}['columnName'].str.strip('$')`]),
      builderFunc: (x, dfName) => `${x}.str.strip(substring)`,
    },
  ],
};

const numerical = {
  title: 'Numerical operations',
  transforms: [
  ],
};

const encodings = {
  title: 'Encodings',
  transforms: [
  ],
};

const dates = {
  title: 'Date',
  transforms: [
    {
      icon: clockIcon,
      title: 'month',
      description: 'The month as January=1, December=12.',
      syntax: (dfName) => `${dfName}['columnName'].dt.month`,
      examples: (dfName) => ([`${dfName}['columnName'].dt.month`]),
      builderFunc: (x) => `${x}.dt.month`,
    },
    {
      icon: clockIcon,
      title: 'hour',
      description: 'The hours of the datetime.',
      syntax: (dfName) => `${dfName}['columnName'].dt.hour`,
      examples: (dfName) => ([`${dfName}['columnName'].dt.hour`]),
      builderFunc: (x, dfName) => `${x}.dt.hour`,
    },
    {
      icon: clockIcon,
      title: 'day of month',
      description: 'The day of the month from datetime. From 1 to 31.',
      syntax: 'df[\'columnName\'].dt.day',
      examples: (dfName) => ([`${dfName}['columnName'].dt.day`]),
      builderFunc: (x, dfName) => `${x}.dt.day`,
    },
    {
      icon: clockIcon,
      title: 'day of week',
      description: 'The day of the week with Monday=0, Sunday=6.',
      syntax: (dfName) => `${dfName}['columnName'].dt.dayofweek`,
      examples: (dfName) => ([`${dfName}['columnName'].dt.dayofweek`]),
      builderFunc: (x, dfName) => `${x}.dt.dayofweek`,
    },
    {
      icon: clockIcon,
      title: 'quarter',
      description: 'The quarter of the date. Jan to March = 1st quarter',
      syntax: (dfName) => `${dfName}['columnName'].dt.quarter`,
      examples: (dfName) => ([`${dfName}['columnName'].dt.quarter`]),
      builderFunc: (x, dfName) => `${x}.dt.quarter`,
    },
  ],
};

const nans = {
  title: 'NaNs',
  transforms: [
    {
      icon: textIcon,
      title: 'replace NaN with',
      description: 'Replaces NaNs with the given value.',
      syntax: (dfName) => `${dfName}['columnName'].fillna(newValue)`,
      examples: (dfName) => ([`${dfName}['columnName'].fillna(0)`, `${dfName}['columnName'].fillna('missing')`]),
      builderFunc: (x, dfName) => `${x}.fillna(newValue)`,
    },
    {
      icon: textIcon,
      title: 'replace NaN with the next value',
      description: 'Replaces NaNs with the next non null value.',
      syntax: (dfName) => `${dfName}['columnName'].fillna(method = 'pad')`,
      examples: (dfName) => ([`${dfName}['columnName'].fillna(method = 'pad')`]),
      builderFunc: (x, dfName) => `${x}.fillna(method = 'pad')`,
    },
    {
      icon: textIcon,
      title: 'replace NaN with the previous value',
      description: 'Replaces NaNs with the last non null value.',
      syntax: (dfName) => `${dfName}['columnName'].fillna(method = 'bfill')`,
      examples: (dfName) => ([`${dfName}['columnName'].fillna(method = 'bfill')`]),
      builderFunc: (x, dfName) => `${x}.fillna(method = 'bfill')`,
    },
  ],
};

const cumulative = {
  title: 'Cumulative',
  transforms: [
    {
      icon: numberIcon,
      title: 'cumulative sum',
      description: 'Gets the cumulative sum of a column by group.',
      syntax: (dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].cumsum()`,
      examples: (dfName) => ([`${dfName}.groupby(['groupedColumn'])['measuredColumn'].cumsum()`]),
      builderFunc: (x, dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].cumsum()`,
    },
    {
      icon: numberIcon,
      title: 'cumulative max',
      description: 'Gets the cumulative max of a column by group.',
      syntax: (dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].cummax()`,
      examples: (dfName) => ([`${dfName}.groupby(['groupedColumn'])['measuredColumn'].cummax()`]),
      builderFunc: (x, dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].cummax()`,
    },
    {
      icon: numberIcon,
      title: 'cumulative min',
      description: 'Gets the cumulative max of a column by group.',
      syntax: (dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].cummin()`,
      examples: (dfName) => ([`${dfName}.groupby(['groupedColumn'])['measuredColumn'].cummin()`]),
      builderFunc: (x, dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].cummin()`,
    },
  ],
};

const ranking = {
  title: 'Ranking',
  transforms: [
    {
      icon: numberIcon,
      title: 'rank',
      description: 'Gets the rank of column values within a group.',
      syntax: (dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].rank()`,
      examples: (dfName) => ([`${dfName}.groupby(['groupedColumn'])['measuredColumn'].rank()`]),
      builderFunc: (x, dfName) => `${dfName}.groupby(['groupedColumn'])['measuredColumn'].rank()`,
    },
  ],
};

const shift = {
  title: 'Shift',
  transforms: [
    {
      icon: numberIcon,
      title: 'shift up',
      description: 'Shifts values up in a sorted group.',
      syntax: (dfName) => `${dfName}.sort_values(['groupedColumn', 'measuredColumn']).groupby(['groupedColumn'])['measuredColumn'].shift(periods = -1)`,
      examples: (dfName) => ([`${dfName}.sort_values(['groupedColumn', 'measuredColumn']).groupby(['groupedColumn'])['measuredColumn'].shift(periods = -1)`]),
      builderFunc: (x, dfName) => `${dfName}.sort_values(['groupedColumn', 'measuredColumn']).groupby(['groupedColumn'])['measuredColumn'].shift(periods = -1)`,
    },
    {
      icon: numberIcon,
      title: 'shift down',
      description: 'Shifts values down in a sorted group.',
      syntax: (dfName) => `${dfName}.sort_values(['groupedColumn', 'measuredColumn']).groupby(['groupedColumn'])['measuredColumn'].shift(periods = 1)`,
      examples: (dfName) => ([`${dfName}.sort_values(['groupedColumn', 'measuredColumn']).groupby(['groupedColumn'])['measuredColumn'].shift(periods = 1)`]),
      builderFunc: (x, dfName) => `${dfName}.sort_values(['groupedColumn', 'measuredColumn']).groupby(['groupedColumn'])['measuredColumn'].shift(periods = 1)`,
    },
  ],
};

export default [
  common,
  strings,
  dates,
  nans,
  cumulative,
  ranking,
  shift,
  // numerical,
  // encodings,
];
