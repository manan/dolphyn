export const sortDirOptions = [
  { text: 'Ascending', id: 'sortAsc' },
  { text: 'Descending', id: 'sortDesc' },
];

export const joinConditions = [
  { text: 'And', id: 'joinAnd' },
  { text: 'Or', id: 'joinOr' },
];

export const filterStringOptions = [
  { text: 'Is', id: 'filterIs' },
  { text: 'Is not', id: 'filterIsNot' },
  { text: 'Is in', id: 'filterIsIn' },
  { text: 'Is not in', id: 'filterIsNotIn' },
  { text: 'Contains', id: 'filterContains' },
  { text: 'Does not contain', id: 'filterDoesNotContain' },
  { text: 'Starts with', id: 'filterStartsWith' },
  { text: 'Ends with', id: 'filterEndsWith' },
  { text: 'Is empty', id: 'filterIsEmpty' },
  { text: 'Is not empty', id: 'filterIsNotEmpty' },
  // { text: '=', id: 'filterEqualTo' },
  // { text: '≠', id: 'filterNotEqualTo' },
  { text: '>', id: 'filterGreaterThan' },
  { text: '<', id: 'filterLessThan' },
  { text: '≥', id: 'filterGreaterThanOrEqualTo' },
  { text: '≤', id: 'filterLessThanOrEqualTo' },
  { text: 'Is NA', id: 'filterIsNA' },
  { text: 'Is not NA', id: 'filterIsNotNA' },
];

export const filterDateOptions = [
  { text: 'Is', id: 'filterIs' },
  { text: 'Is not', id: 'filterIsNot' },
  { text: 'Is in', id: 'filterIsIn' },
  { text: 'Is not in', id: 'filterIsNotIn' },
  { text: 'Contains', id: 'filterContains' },
  { text: 'Does not contain', id: 'filterDoesNotContain' },
  { text: 'Starts with', id: 'filterStartsWith' },
  { text: 'Ends with', id: 'filterEndsWith' },
  { text: '>', id: 'filterGreaterThan' },
  { text: '<', id: 'filterLessThan' },
  { text: '≥', id: 'filterGreaterThanOrEqualTo' },
  { text: '≤', id: 'filterLessThanOrEqualTo' },
  { text: 'Is NA', id: 'filterIsNA' },
  { text: 'Is not NA', id: 'filterIsNotNA' },
];

export const filterTimeDeltaOptions = [
  { text: '=', id: 'filterEqualTo' },
  { text: '≠', id: 'filterNotEqualTo' },
  { text: '>', id: 'filterGreaterThan' },
  { text: '<', id: 'filterLessThan' },
  { text: '≥', id: 'filterGreaterThanOrEqualTo' },
  { text: '≤', id: 'filterLessThanOrEqualTo' },
  { text: 'Is NA', id: 'filterIsNA' },
  { text: 'Is not NA', id: 'filterIsNotNA' },
];

export const filterIntOptions = [
  { text: '=', id: 'filterEqualTo' },
  { text: '≠', id: 'filterNotEqualTo' },
  { text: '>', id: 'filterGreaterThan' },
  { text: '<', id: 'filterLessThan' },
  { text: '≥', id: 'filterGreaterThanOrEqualTo' },
  { text: '≤', id: 'filterLessThanOrEqualTo' },
  { text: 'Is empty', id: 'filterIsEmpty' },
  { text: 'Is not empty', id: 'filterIsNotEmpty' },
  { text: 'Is NA', id: 'filterIsNA' },
  { text: 'Is not NA', id: 'filterIsNotNA' },
];

export const filterBooleanOptions = [
  { text: 'Is', id: 'filterIs' },
  { text: 'Is not', id: 'filterIsNot' },
  { text: 'Is empty', id: 'filterIsEmpty' },
  { text: 'Is not empty', id: 'filterIsNotEmpty' },
  { text: 'Is NA', id: 'filterIsNA' },
  { text: 'Is not NA', id: 'filterIsNotNA' },
];

export const filterOperationsWithNoFilterValue = ['Is empty', 'Is not empty', 'Is NA', 'Is not NA'];

export const tableTooltips = {
  expand: {
    title: 'Open as page',
    from: 'bottom',
  },
  moreMenu: {
    title: 'Reset, styling, and more...',
    from: 'bottom',
  },
  pageUp: {
    title: 'Page up',
    from: 'bottom',
  },
  pageDown: {
    title: 'Page down',
    from: 'bottom',
  },
  showAllRows: {
    title: 'Show All Rows',
    from: 'bottom',
  },
  views: {
    title: 'A view lets you see a dataframe in different ways',
    from: 'bottom',
  },
  toDataframe: {
    title: 'Save this view as its own dataframe',
  },
  dfOptions: {
    title: 'Save dataframe options',
  },
  refresh: {
    title: 'Update table with the latest data',
    from: 'bottom',
  },
  download: {
    title: 'Download data',
    from: 'bottom',
  },
};
