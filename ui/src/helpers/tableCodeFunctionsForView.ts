/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable prefer-destructuring */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */

import * as tableCodeFunctions from './tableCodeFunctions';

export const filterOperationsWithNoFilterValue = ['Is empty', 'Is not empty', 'Is NA', 'Is not NA'];

export const getColumnIndex = (col, headerIDs) => {
  const idx = headerIDs.indexOf(col.id);
  if (idx >= 0) return idx;
  return col.columnIndex ?? col.id;
};

export const updateCode = (codeOriginal, codeNew) => {
  if (codeNew === '') return codeOriginal;
  if (codeOriginal === '') return codeNew;
  return `${codeOriginal}\n${codeNew}`;
};

export const handleFilterOps = (filterOps, dfNameOld, dfNameNew, headerIDs, headerType, headerList, { newColumnNames, ignoreExtraChecks = true }) => {
  if (filterOps.length === 0) return '';

  let filterList = [];
  filterOps.forEach((x) => {
    if (!ignoreExtraChecks) {
      // check if the column on which this filter operation is being applied - is in the new list
      // assuming new list has length > 0
      const tempHeaderIndex = getColumnIndex(x.selectedColumn, headerIDs);
      const isFilterColumnInNewNames = newColumnNames.includes(x.selectedColumn.text);
      const nameToLookup = tempHeaderIndex < headerList.length ? headerList[tempHeaderIndex] : null;
      const isFilterColumnMappedInNewNames = newColumnNames.includes(nameToLookup);
      const isFilterOperationInvalid = newColumnNames.length > 0 && !(isFilterColumnInNewNames || isFilterColumnMappedInNewNames);

      if (isFilterOperationInvalid) return;
    }
    filterList.push({
      header: getColumnIndex(x.selectedColumn, headerIDs),
      op: x.selectedOperation.text,
      join: x.selectedJoinCondition?.text,
      filterValue: x.filterValue,
      colNameOriginal: x.selectedColumn.text,
      colTypeOriginal: x.selectedColumn.type,
    });
  });
  filterList = filterList.filter((x) => x.filterValue == null || x.filterValue !== '' || filterOperationsWithNoFilterValue.includes(x.op));
  if (filterList.length === 0) return '';

  const codeFilter = tableCodeFunctions.codeForFilter(dfNameOld, dfNameNew, filterList, headerType, headerList);
  return codeFilter;
};

export const handleSortOps = (sortOps, dfNameOld, dfNameNew, headerIDs, headerType, headerList, { newColumnNames, ignoreExtraChecks = true }) => {
  if (sortOps.length === 0) return '';
  const columnLabels = [];
  const orderLabels = [];
  const columnIndex = [];

  sortOps.forEach((x) => {
    if (!ignoreExtraChecks) {
      // check if the column on which this filter operation is being applied - is in the new list
      // assuming new list has length > 0
      const tempHeaderIndex = getColumnIndex(x.selectedColumn, headerIDs);
      const isSortColumnInNewNames = newColumnNames.includes(x.selectedColumn.text);
      const nameToLookup = tempHeaderIndex < headerList.length ? headerList[tempHeaderIndex] : null;
      const isSortColumnMappedInNewNames = newColumnNames.includes(nameToLookup);
      const isSortOperationInvalid = newColumnNames.length > 0 && tempHeaderIndex !== 0 && !(isSortColumnInNewNames || isSortColumnMappedInNewNames);

      if (isSortOperationInvalid) return;
    }
    columnIndex.push(getColumnIndex(x.selectedColumn, headerIDs));
    columnLabels.push(x.selectedColumn.text);
    orderLabels.push(x.selectedOperation.text === 'Ascending');
  });
  const codeSort = tableCodeFunctions.pandasSort(dfNameOld, dfNameNew, columnLabels, orderLabels, columnIndex, headerList);
  return codeSort;
};

export const handleColumnHiding = (dfNameOld, dfNameNew, headerStatus, headerList) => {
  // build code for column hiding ops
  const headerToUse = [];
  const headerIndexToUse = [];
  headerStatus.forEach((val, ind) => {
    // dont consider index column
    if (ind === 0) return;
    if (!val) return;
    headerToUse.push(headerList[ind]);
    headerIndexToUse.push(ind);
  });

  // if no columns are actually hidden, just return immediately
  if (headerToUse.length === headerStatus.slice(1).length) return '';

  const codeColumn = tableCodeFunctions.pyColumnWithLabels(dfNameOld, dfNameNew, headerToUse);

  return codeColumn;
};

export const buildCodeForView = (gettersx, id, viewId, dfNameOld, dfNameNew, includeColumnHidingCode = true) => {
  let codeTran = '';
  const headerStatus = gettersx.headerStatus(id, viewId);
  const headerType = gettersx.headerType(id, viewId);
  const headerList = gettersx.headerList(id, viewId);
  const headerIDsForTable = gettersx.headerIDsFromTableDock(id);

  // build code for filter ops
  const filterOps = gettersx.filterOperations(id, viewId);
  const codeFilter = handleFilterOps(filterOps, dfNameOld, dfNameNew, headerIDsForTable, headerType, headerList, { ignoreExtraChecks: true });
  if (codeFilter.length > 0) {
    dfNameOld = dfNameNew;
  }

  codeTran = updateCode(codeTran, codeFilter);

  // build code for sort ops
  const sortOps = gettersx.sortOperations(id, viewId);
  const codeSort = handleSortOps(sortOps, dfNameOld, dfNameNew, headerIDsForTable, headerType, headerList, { ignoreExtraChecks: true });
  if (codeSort.length > 0) {
    dfNameOld = dfNameNew;
  }

  codeTran = updateCode(codeTran, codeSort);

  if (!includeColumnHidingCode) {
    if (codeTran === '') return `${dfNameNew} = ${dfNameOld}`;
    return codeTran;
  }

  const codeColumn = handleColumnHiding(dfNameOld, dfNameNew, headerStatus, headerList);
  codeTran = updateCode(codeTran, codeColumn);

  if (codeTran === '') return `${dfNameNew} = ${dfNameOld}`;
  return codeTran;
};

export const buildCodeForViewGroupOnlyCore = (gettersx, id, viewId, dfNameOld, dfNameNew, { groupOp, filterOps, sortOps }, includeColumnHidingCode = true) => {
  let codeTran = '';
  const headerStatus = gettersx.headerStatus(id, viewId);
  const headerType = gettersx.headerType(id);
  const headerList = gettersx.headerList(id);
  const headerIDs = gettersx.headerIDs(id, viewId);

  let codeGroup = '';

  // we will track the new names generated by the group operation in this variable - newColumnNames
  let newColumnNames = [];

  const groupResult = tableCodeFunctions.codeForGroup(dfNameOld, dfNameNew, groupOp);
  codeGroup = groupResult.code;
  newColumnNames = groupResult.newColumnNames;
  if (codeGroup.length > 0) {
    dfNameOld = dfNameNew;
  }

  codeTran = updateCode(codeTran, codeGroup);

  // build code for filter ops
  const codeFilter = handleFilterOps(filterOps, dfNameOld, dfNameNew, headerIDs, headerType, headerList, { newColumnNames, ignoreExtraChecks: false });
  if (codeFilter.length > 0) {
    dfNameOld = dfNameNew;
  }

  codeTran = updateCode(codeTran, codeFilter);

  // build code for sort ops
  const codeSort = handleSortOps(sortOps, dfNameOld, dfNameNew, headerIDs, headerType, headerList, { newColumnNames, ignoreExtraChecks: false });
  if (codeSort.length > 0) {
    dfNameOld = dfNameNew;
  }

  codeTran = updateCode(codeTran, codeSort);

  if (!includeColumnHidingCode) return codeTran;

  const codeColumn = handleColumnHiding(dfNameOld, dfNameNew, headerStatus, headerList);
  codeTran = updateCode(codeTran, codeColumn);

  return codeTran;
};

export const buildCodeExpress = (gettersx, id, viewId, dfNameOld, dfNameNew, { filterOps }) => {
  let codeTran = '';

  const headerType = gettersx.headerType(id, viewId);
  const headerList = gettersx.headerList(id, viewId);
  const headerIDsForTable = gettersx.headerIDsFromTableDock(id);

  const codeFilter = handleFilterOps(filterOps, dfNameOld, dfNameNew, headerIDsForTable, headerType, headerList, { ignoreExtraChecks: true });
  if (codeFilter.length > 0) {
    dfNameOld = dfNameNew;
  }

  codeTran = updateCode(codeTran, codeFilter);

  return codeTran;
};

export const splitViewOperationsByGrouping = (gettersx, id, viewId) => {
  const allOperations = gettersx.allOperations(id, viewId);
  const buckets = [];
  let tempBucket = [];
  allOperations.forEach((op) => {
    if (op.status === 'failed') return;
    // groupBy ops are fulcrums - if we find one - flush the current tempPucket into buckets and start a new one
    if (op.name === 'groupBy') {
      if (tempBucket.length > 0) {
        buckets.push(JSON.parse(JSON.stringify(tempBucket)));
      }
      tempBucket = [];
      tempBucket.push(op);
      return;
    }
    // non groupBy ops are just added to the tempBucket
    tempBucket.push(op);
  });
  // flsuh the tempBucket if non empty
  if (tempBucket.length > 0) {
    buckets.push(JSON.parse(JSON.stringify(tempBucket)));
  }
  return buckets;
};

export const buildCodeForViewGroupOnly = (gettersx, id, viewId, dfNameOld, dfNameNew, includeColumnHidingCode = true) => {
  let code = '';

  const buckets = splitViewOperationsByGrouping(gettersx, id, viewId);
  buckets.forEach((bucket) => {
    if (bucket[0].name === 'groupBy') {
      const groupOp = bucket[0];
      const filterOps = bucket.filter((op) => op.name === 'filter');
      const sortOps = bucket.filter((op) => op.name === 'sort');
      const newCode = buildCodeForViewGroupOnlyCore(gettersx, id, viewId, dfNameOld, dfNameNew, { groupOp, filterOps, sortOps }, includeColumnHidingCode);
      code = updateCode(code, newCode);
      if (newCode.length > 0) {
        dfNameOld = dfNameNew;
      }
      return;
    }
    // looks like bucket does not start with a group operation - this can happen when creating a group from a non group view
    const filterOps = bucket.filter((op) => op.name === 'filter');
    const newCode = buildCodeExpress(gettersx, id, viewId, dfNameOld, dfNameNew, { filterOps });
    code = updateCode(code, newCode);
    if (newCode.length > 0) {
      dfNameOld = dfNameNew;
    }
  });

  if (code === '') return `${dfNameNew} = ${dfNameOld}`;
  return code;
};
