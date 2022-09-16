/* eslint-disable arrow-body-style */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable prefer-spread */
/* eslint-disable */

// optional refers to queryArgs
// an API query has pathArgs, queryArgs and requestBody (not necessarily all at once)
// pathArgs get reflected in the query (query really means queryPath)

// the params used
// queryPath
// queryArgs
// config
// requestBody
// headers
// method

import store from '@/store/index';

import * as insertsAPI from '@/apis/inserts';
import * as helpers from '@/helpers/commonFunctions';
import * as tableKernelFunctions from '@/helpers/tableKernelFunctions';
import * as tableMetadata from '@/logic/tableHelpers/tableMetadata';

import * as tableActions from '@/logic/tableHelpers/tableActions';

import * as helpersForAPIQueries from './helpersForAPIQueries';
import * as apiFormHandlers from './apiFormHandlers';
import * as mapToTable from './mapToTable';

const servicesWithDirectQueries = ['snowflake', 'bigQuery', 'datadog', 'ups'];
export const servicesWithConnectionIDs = ['snowflake', 'bigQuery', 'datadog', 'zendesk', 'customAPI', 'ups'];

const keysForAPIService = (service) => {
  if (service === 'snowflake') return ['query', 'info'];
  if (service === 'bigQuery') return ['query', 'info'];
  if (service === 'datadog') return ['query', 'optional', 'info', 'requestBody', 'method'];
  if (service === 'customAPI') return ['query', 'optional', 'headers'];
  if (service === 'zendesk') return ['query', 'optional', 'config'];
  if (service === 'ups') return ['optional', 'query', 'headers'];
  return ['query', 'optional', 'config'];
};

const checkIfAllKeysExistInObject = (keys, object) => keys.every((k) => k in object);

const keyValidationForAPIService = (service, objectForAPI) => {
  const keys = keysForAPIService(service);
  return checkIfAllKeysExistInObject(keys, objectForAPI);
};

export const getConnectionId = (service) => {
  let connectionId = null;
  const allData = store.getters['modernPages/allComponents']('data') ?? [];
  const filteredData = allData.filter((x) => x.pageSubtype === service);
  if (service === 'datadog') {
    connectionId = filteredData[0]?.pageId;
  }

  if (service === 'zendesk') {
    connectionId = filteredData[0]?.pageId;
  }

  if (service === 'ups') {
    connectionId = filteredData[0]?.pageId;
  }

  return connectionId;
};

export const constructObjectForAPIFromComponent = (service, configRows, vProps, connectionId, varList = []) => {
  const queryFunction = vProps.queryFunction;
  const config = helpersForAPIQueries.constructConfig(service, configRows);

  // update allRows - in case there is some hybrid stuff in them
  vProps.allRows = vProps.allRows.map((row) => ({ ...row, value: apiFormHandlers.getLatestValueForHybridRow(row, varList) }));

  if (service === 'snowflake' || service === 'bigQuery') {
    const query = vProps.allRows[0]?.value;
    const info = helpersForAPIQueries.constructInfoObect(service, configRows);
    return { query, info, connectionId };
  }

  if (service === 'ups') {
    const headerArgs = vProps.allRows.filter((row) => apiFormHandlers.isHeaderArg(row)).filter((row) => apiFormHandlers.isValueSet(row.value)).map((row) => ({ id: row.id, key: row.key, value: apiFormHandlers.getUsableValueFromConfig(row) }));
    const headers = {};
    headerArgs.forEach((h) => {
      headers[h.key] = h.value;
    });
    const info = helpersForAPIQueries.constructInfoObect(service, configRows);
    headers['AccessLicenseNumber'] = info['AccessLicenseNumber'];
    const queryArgs = vProps.allRows.filter((row) => apiFormHandlers.isQueryArg(row)).filter((row) => apiFormHandlers.isValueSet(row.value)).map((row) => ({ id: row.key, value: apiFormHandlers.getUsableValueFromConfig(row) }));
    const pathArgs = vProps.allRows.filter((row) => apiFormHandlers.isPathArg(row)).map((row) => apiFormHandlers.getUsableValueFromConfig(row));
    const query = queryFunction.apply(null, pathArgs);
    return { optional: queryArgs, query, headers, connectionId };
  }

  if (service === 'customAPI') {
    const headerArgs = vProps.allRows.filter((row) => apiFormHandlers.isHeaderArg(row)).filter((row) => apiFormHandlers.isValueSet(row.value)).map((row) => ({ id: row.id, key: row.key, value: apiFormHandlers.getUsableValueFromConfig(row) }));
    const headers = {};
    headerArgs.forEach((h) => {
      headers[h.key] = h.value;
    });
    const queryArgs = vProps.allRows.filter((row) => apiFormHandlers.isParamArg(row)).filter((row) => apiFormHandlers.isValueSet(row.value)).map((row) => ({ id: row.key, value: apiFormHandlers.getUsableValueFromConfig(row) }));
    const query = queryFunction.apply(null, []); // TODO - we assume path args do not exist for custom APIs
    return { optional: queryArgs, query, headers, connectionId };
  }

  if (service === 'datadog') {
    const info = helpersForAPIQueries.constructInfoObect(service, configRows);
    // handle datadog API form submission
    const queryArgs = vProps.allRows.filter((row) => apiFormHandlers.isQueryArg(row)).filter((row) => apiFormHandlers.isValueSet(row.value)).map((row) => ({ id: row.id, value: apiFormHandlers.getUsableValueFromConfig(row) }));
    const pathArgs = vProps.allRows.filter((row) => apiFormHandlers.isPathArg(row)).map((row) => apiFormHandlers.getUsableValueFromConfig(row));
    const requestBodyArgs = vProps.allRows.filter((row) => apiFormHandlers.isRequestBodyArg(row));
    const requestBody = apiFormHandlers.constructRequestBody(requestBodyArgs);
    const query = queryFunction.apply(null, pathArgs);
    return { query, optional: queryArgs, info, requestBody, method: vProps.method, connectionId };
  }

  const queryArgs = vProps.allRows.filter((row) => apiFormHandlers.isQueryArg(row)).filter((row) => apiFormHandlers.isValueSet(row.value)).map((row) => ({ id: row.id, value: apiFormHandlers.getUsableValueFromConfig(row) }));
  const pathArgs = vProps.allRows.filter((row) => apiFormHandlers.isPathArg(row)).map((row) => apiFormHandlers.getUsableValueFromConfig(row));
  const query = queryFunction.apply(null, pathArgs);
  return { query, optional: queryArgs, config, connectionId };
};

export const queryAPIService = async (service, userId, objectForAPI) => {
  const isValidQuery = keyValidationForAPIService(service, objectForAPI);
  if (!isValidQuery) return { result: [], error: 'Invalid query' };

  if (servicesWithDirectQueries.includes(service)) {
    console.log(objectForAPI);
    const response = await insertsAPI.queryForInsertsDirect({ service, userId, ...objectForAPI });
    return response;
  }
  const response = await insertsAPI.queryForInserts({ service, userId, ...objectForAPI });
  return response;
};

export const handleResponseFromAPIService = async () => {

};

export const runAPIQueryHeadless = async (context, { service, configRows, vProps, connectionId, varList, userId, dfName }) => {
  const objectForAPI = constructObjectForAPIFromComponent(service, configRows, vProps, connectionId, varList);

  // safe object omits keys with sensitive data - because this object will be saved in db to be able to reconstruct this api query in future
  const safeObjectForAPI = helpersForAPIQueries.omitKeysFromObject(objectForAPI, ['info']);

  const { result, columns, error } = await queryAPIService(service, userId, objectForAPI);

  if (error.length > 0) return;

  const allRows = vProps.allRows;

  if (service === 'snowflake' || service === 'bigQuery') {
    const queryConfig = mapToTable.constructSourceConfig(vProps, { ...allRows[0]?.context, query: objectForAPI.query, connectionId, service });
    const tableId = vProps.tableId;
    await mapToTable.updateTableWithNewDataMinimal(context, {
      dfName,
      tableId,
      result,
      columnNames: columns ?? [],
      vProps: queryConfig,
    });
    return;
  }

  const tableId = vProps.tableId;
  const { variable = {} } = vProps.sourceConfig;
  const { keyPath = [] } = variable;
  let object = result;
  for (let i = 0; i < keyPath.length; i += 1) {
    object = object[keyPath[i]];
  }

  const { result: resultList, columnNames } = mapToTable.getRepresentativeDataAsArrayOfArrays(object, vProps.keys ?? []);

  const queryConfig = mapToTable.constructSourceConfig(vProps, { variable, ...safeObjectForAPI, service });

  await mapToTable.updateTableWithNewDataMinimal(context, {
    dfName,
    tableId,
    result: resultList,
    underlyingObject: object,
    columnNames,
    vProps: queryConfig,
    hasCompositeColumns: true,
  });

};

// when querying from table.vue
export const iterateOverAllRowsToQueryAPI = async (context, { tableId, columnId, columnIndex, userId, service, iteratorArgs, pathArgs, queryArgs, queryFunction, keys, ...other }) => {
  console.log(iteratorArgs, columnId, columnId, columnId);
  context.forceLoadingContentList[columnId] = {};
  let columnDataToUse = [];
  const getValueOfIteratorArg = (rowIndex) => columnDataToUse[rowIndex - 1];

  const getColumnData = async () => {
    const request = {
      code: tableKernelFunctions.getCodeForSpecificColumn(context.dfName(tableId), apiFormHandlers.getColumnIndexForIteratorArg(context, iteratorArgs[0]) - 1, 0, 1100),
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
    // const { result: value } = await insertsAPI.queryForInserts({ service, query, optional: apiFormHandlers.getNewArgs(getValueOfIteratorArg(rowIdx), queryArgs), userId });
    const { result: value } = await queryAPIService(service, userId, { tableId, columnId, columnIndex, userId, service, iteratorArgs, pathArgs, queryArgs, queryFunction, keys, ...other, query, optional: apiFormHandlers.getNewArgs(getValueOfIteratorArg(rowIdx), queryArgs) });
    resultOverAllRows[rowIndexToUse] = value;
    context.$store.dispatch('modernTables/updateCompositeCell', { pageId: tableId, rowIdx: rowIndexToUse, columnId, value });
    queriesDone += 1;

    context.queriesTotal = numQueries;
    context.queriesDone = queriesDone;
    context.queriesProcessedMessage = `${queriesDone}/${numQueries}, ${(1000 * queriesDone/(new Date() as any - startTime)).toFixed(2)}/s`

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
    const query = queryFunction.apply(null, apiFormHandlers.getNewArgs(getValueOfIteratorArg(i), pathArgs));
    console.log(query);
    queryCell(i, query);
  }
};
