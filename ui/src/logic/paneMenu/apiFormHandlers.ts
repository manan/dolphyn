/* eslint-disable arrow-body-style */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable prefer-spread */
/* eslint-disable */

import { uniq } from 'lodash';

import * as insertsAPI from '@/apis/inserts';
import * as helpers from '@/helpers/commonFunctions';
import * as tableKernelFunctions from '@/helpers/tableKernelFunctions';
import * as tableMetadata from '@/logic/tableHelpers/tableMetadata';

import * as mapToTable from './mapToTable';
import * as tableActions from '@/logic/tableHelpers/tableActions';

export const isNumber = (str) => !Number.isNaN(str) && !Number.isNaN(parseFloat(str));

export const isQueryArg = (row) => {
  if (row.in === 'query') return true;
  return (row.isQueryParameter === undefined ? !row.isRequired : row.isQueryParameter);
};

export const isPathArg = (row) => {
  if (row.in === 'path') return true;
  if (row.in != null) return false;
  return (row.isQueryParameter === undefined ? row.isRequired : !row.isQueryParameter);
};

export const isRequestBodyArg = (row) => row.in === 'requestBody';

export const isHeaderArg = (row) => (row.type === 'header');

export const isParamArg = (row) => (row.type === 'param');

export const isValueSet = (value) => (value != null && value !== '');

export const isReadyToSubmit = (row) => {
  if (!row.isRequired) return true;
  return isValueSet(row.value);
};

export const getUsableValueFromConfig = (row) => {
  if (row.value == null) return row.value;
  if (row.type === 'number') return isNumber(row.value) ? parseFloat(row.value) : row.value;
  if (row.type === 'text') return row.value;
  if (row.type === 'date') return row.value;
  if (row.type === 'boolean') return row.value;
  if (row.type === 'select') return row.value;
  if (row.type === 'multiSelect') {
    if (row.constraints?.format === 'array') return row.value.split(',');
    return row.value;
  }
  return row.value;
};

export const getLatestValueForHybridRow = (row, varList) => {
  if (helpers.isObjectNullOrEmpty(row.configArraySaved)) return row.value;
  // if configArray is non empty - start mapping it to a string value
  let value = '';
  row.configArraySaved.map((c) => {
    if (c.type === 'input') {
      // TODO - ideally should check for the latest name of the variable - we have the id of the input stored
      const varSelected = varList.filter((x) => x.name === c.title)[0];
      const tempValue = varSelected?.info;
      if (tempValue != null) {
        value += tempValue;
      }
      return;
    }
    value += c.value;
  });
  value = value.trim();
  return value;
};

export const constructRequestBody = (rows) => {
  const result = {};
  const filteredRows = rows.filter((row) => isValueSet(row.value));
  // console.log(filteredRows);
  filteredRows.forEach((row) => {
    if ((row.keyPath ?? []).length === 0) {
      result[row.id] = getUsableValueFromConfig(row);
    } else {
      // make sure the path exists
      let object = result;
      row.keyPath.forEach((key) => {
        if (object[key] == null) {
          object[key] = {};
        }
        object = object[key];
      });
      object[row.id] = getUsableValueFromConfig(row);
    }
  });
  return result;
};

export const isIteratorArg = (arg) => typeof arg === 'string' && arg.includes('{{') && arg.includes('}}');

export const getTableInfoForIteratorArg = (arg, tablesInPage) => {
  const firstIndex = arg.indexOf('{{');
  const lastIndex = arg.indexOf('}}');
  const iteratorValue = arg.slice(firstIndex + 2, lastIndex);
  const table = iteratorValue.split('.')[0];
  const keyPath = iteratorValue.split('.').slice(1);
  const tableIdx = tablesInPage.map((data) => data.name).indexOf(table);
  const tableId = tablesInPage[tableIdx]?.pageId;
  return { tableId, keyPath };
};

export const areAllIteratorArgsFromTheSameTable = (iteratorArgs, tablesInPage) => {
  const allTableIds = iteratorArgs.map((arg) => getTableInfoForIteratorArg(arg, tablesInPage).tableId);
  return uniq(allTableIds).length === 1;
};

export const constructObjectForInsertsQuery = ({ queryFunction, getNewArgs, pathArgs, queryArgs, cellValue, ...other }) => {
  const query = queryFunction.apply(null, getNewArgs(cellValue, pathArgs));
  const optional = getNewArgs(cellValue, queryArgs);
  return { ...other, query, optional };
};

export const getNewArgs = (valueToUse, originalArgs) => {
  const newArgs: any[] = [];
  originalArgs.forEach((arg) => {
    if (!isIteratorArg(arg)) {
      newArgs.push(arg);
      return;
    }
    newArgs.push(valueToUse);
  });
  return newArgs;
};

export const getColumnIndexForIteratorArg = (context, arg) => {
  const { tableId, keyPath } = getTableInfoForIteratorArg(arg, context.tablesInPage);
  const tableData = context.tableDataAllRows(tableId);
  const colIndex = tableData[0].indexOf(keyPath[0]);
  return colIndex;
};

// when querying from table.vue
export const iterateOverAllRowsToQueryAPI = async (context, { tableId, columnId, columnIndex, userId, service, iteratorArgs, pathArgs, queryArgs, queryFunction, keys }) => {
  console.log(iteratorArgs, columnId, columnId, columnId);
  context.forceLoadingContentList[columnId] = {};
  let columnDataToUse = [];
  const getValueOfIteratorArg = (rowIndex) => columnDataToUse[rowIndex - 1];

  const getColumnData = async () => {
    const request = {
      code: tableKernelFunctions.getCodeForSpecificColumn(context.dfName(tableId), getColumnIndexForIteratorArg(context, iteratorArgs[0]) - 1, 0, 1100),
      id: tableId,
      pageId: context.currPageId,
      type: 'tableProbe',
    };
    context.emitter.emit('run-code-for-dolphyn-process-result', request);
    await helpers.sleep(3000);
    const result = JSON.parse(JSON.stringify(context.dataFromTableProbe));
    context.dataFromTableProbe = [];
    return result;
  };
  columnDataToUse = await getColumnData();

  // console.log('***********************************');
  // console.log(`column data to use has ${columnDataToUse.length} entries`);
  // console.log('***********************************');

  // const constructEventObject = (action, value, rowIndex, id, getBatchData) => {
  //   return {
  //     index: columnIndex,
  //     rowIndex,
  //     id,
  //     action,
  //     value,
  //     getBatchData,
  //   };
  // };
  let queriesDone = 0;
  const numQueries = columnDataToUse.length;
  const queriesUntilUpdate = Math.ceil(numQueries / 5);
  let rowFinishedQueue: number[] = [];
  const resultOverAllRows = new Array(numQueries).fill('');

  let tempCount = 1;

  const queryCell = async (rowIdx, query) => {
    // const rowId = tableMetadata.getRealRowIndex(context, rowIdx);
    const rowId = rowIdx - 1;

    context.forceLoadingContentList[columnId][rowId] = true;

    // const rowIndexToUse = tableMetadata.getRealRowIndex(context, rowIdx);
    const rowIndexToUse = rowIdx - 1;
    const startTime = new Date() as any;
    const { result: value } = await insertsAPI.queryForInserts({ service, query, optional: getNewArgs(getValueOfIteratorArg(rowIdx), queryArgs), userId });
    resultOverAllRows[rowIndexToUse] = value;
    context.$store.dispatch('modernTables/updateCompositeCell', { pageId: tableId, rowIdx: rowIndexToUse, columnId, value });
    queriesDone += 1;

    context.queriesTotal = numQueries;
    context.queriesDone = queriesDone;
    context.queriesProcessedMessage = `${queriesDone}/${numQueries}, ${(1000 * queriesDone/(new Date() as any - startTime as any)).toFixed(2)}/s`

    rowFinishedQueue.push(rowId);

    if (queriesDone % queriesUntilUpdate === 0 || queriesDone === numQueries) {
      rowFinishedQueue.forEach((id) => {
        context.forceLoadingContentList[columnId][id] = false;
      });
      // console.log('res', resultOverAllRows);
      const newColumnValues = resultOverAllRows.map((res) => mapToTable.getReducedRepresentation(res, (keys ?? []).join('.')));
      const code = context.getCodeForNewColumnValues(newColumnValues);

      // console.log(newColumnValues, code);
      // console.log(context.headersForTable, tableMetadata.getRealIndex(context, columnIndex), 'hft');

      // console.log('***********************************');
      // console.log(`sending to Jupyter ${tempCount}th time`);
      // console.log('***********************************');

      tempCount += 1;

      tableActions.takeTableAction(context, 'addColumn', { transform: { code }, newColumn: context.headersForTable[tableMetadata.getRealIndex(context, columnIndex)], inPlace: true });
      rowFinishedQueue = [];
      // context.emitter.emit('did-take-column-action', constructEventObject('addColumn', columnValue, rowIdx, context.id, getBatchData));
    }
  };

  for (let i = 1; i <= numQueries; i += 1) {
    const query = queryFunction.apply(null, getNewArgs(getValueOfIteratorArg(i), pathArgs));
    queryCell(i, query);
  }
};
