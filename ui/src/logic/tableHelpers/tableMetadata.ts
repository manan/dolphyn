/* eslint-disable max-len */
export const dummy = null;

export const isNumber = (str) => !Number.isNaN(str) && !Number.isNaN(parseFloat(str));

export const getNumberFromString = (s) => {
  if (isNumber(s)) return parseFloat(s);
  return s;
};

export const getRealIndex = (context, idx) => {
  // gets the real index in the full column list given the current index of the column
  if (context.headerStatusList == null || context.headerStatusList.length === 0) return -1;

  const localToReal: number[] = [];
  context.headerStatusList.forEach((status, ind) => {
    if (status) {
      localToReal.push(ind);
    }
  });

  // this will happen in case of temp columns that are added during transforms
  if (idx >= localToReal.length) return -1;

  // we know the idx is valid - so return its true index
  return localToReal[idx];
};

export const getIdFromRealIndex = (context, realIndex) => {
  if (realIndex === -1) return 'temp';
  return context.headerIDList[realIndex];
};

export const getColumnIdFromShownColumnIndex = (context, columnIndex) => {
  const realIndex = getRealIndex(context, columnIndex);
  return getIdFromRealIndex(context, realIndex);
};

export const getRealIndexFromID = (context, id) => context.headerIDList.indexOf(id);

export const getUnpaginatedRowIndex = (context, rowIndex) => {
  const pageNum = context.currPageNum(context.id);
  const rowsPerPage = context.rowsPerPage(context.id);
  return (pageNum - 1) * rowsPerPage + rowIndex;
};

export const getRowIndexFromIndexColumn = (context, rowIndex) => {
  const data = context.tableDataAllColumns(context.id);
  if (data[rowIndex] == null) return rowIndex;
  return getNumberFromString(data[rowIndex][0]);
};

// given current row index in a table page, unpaginate it first and then get the real row index
// that is the row index irrespective of filtering and sorting
export const getRealRowIndex = (context, rowIndex) => {
  const tempIndex = getUnpaginatedRowIndex(context, rowIndex);
  return getRowIndexFromIndexColumn(context, tempIndex);
};

export const isColumnComposite = ({ compositeObjectForColumns, headerStatusList, headerIDList }, colIndex) => {
  const realIndex = getRealIndex({ compositeObjectForColumns, headerStatusList, headerIDList }, colIndex);
  const columnId = getIdFromRealIndex({ compositeObjectForColumns, headerStatusList, headerIDList }, realIndex);
  return Object.keys(compositeObjectForColumns).includes(columnId);
};

// export const getValueFromTable = (context, { rowIndex, columnIndex }) => {

// };
