/* eslint-disable object-curly-newline */
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */

import * as tableFunctions from '@/helpers/tableFunctions';
import type { headerStatsObject, kernelObject, variableObject } from './editor';

export const extractVariablesListComplete = (varData) => {
  if (varData == null) return [];
  let varList = varData.split('\n');

  const firstRow = varList[0];

  const headingVar = 'Variable';
  const headingType = 'Type';
  const headingInfo = 'Data/Info';

  const indexVar = firstRow.indexOf(headingVar);
  const indexType = firstRow.indexOf(headingType);
  const indexInfo = firstRow.indexOf(headingInfo);

  if (indexVar === -1 || indexType === -1 || indexInfo === -1) return [];
  if (indexVar > indexType || indexType > indexInfo) return [];

  varList = varList.slice(2);
  varList = varList.filter((x) => x !== '');
  const varListNew: variableObject[] = [];
  const varNames: string[] = [];
  let earlyExit = false;
  varList.forEach((varString) => {
    if (earlyExit) return;

    const name = varString.slice(indexVar, indexType).trim();

    // dont add duplicate variables - this happens sometimes when %whos gets run back to back
    if (varNames.includes(name)) return;

    const type = varString.slice(indexType, indexInfo).trim();

    // check if this is the start of a duplicate string for variables
    // if yes, time to exit
    if (name === headingVar && type === headingType) {
      earlyExit = true;
      return;
    }

    const info = varString.slice(indexInfo).trim();
    const xDict: variableObject = {
      name,
      type,
      info,
    };

    // name is safe to be stored in varNames
    varNames.push(name);

    if (type === 'DataFrame') {
      const tempPivot1 = info.lastIndexOf('[');
      const tempPivot2 = info.lastIndexOf(']');
      if (tempPivot1 === -1 || tempPivot2 === -1) {
        varListNew.push(xDict);
        return;
      }
      xDict.info = info.slice(tempPivot1 + 1, tempPivot2);
      varListNew.push(xDict);
      return;
    }
    if (type === 'module') {
      if (info.startsWith('<module')) {
        xDict.info = info.slice(1).split(' ').slice(0, 2).join(' ');
        varListNew.push(xDict);
        return;
      }
    }
    varListNew.push(xDict);
  });
  return varListNew;
};

export const extractTotalRows = () => {
  //
};

export const extractTypesAndColumnNames = (columns, varList, indexObject) => {
  const { headerNameIndex, typeIndex, columnNameIndex, nonNullCountIndex } = indexObject;
  const types: (string | null)[] = [];
  const columnNames: (string | null)[] = [];
  let tempRow = '';
  columns.forEach((x, ind) => {
    if (ind === 0) {
      types.push('int64');
      columnNames.push('');
    } else if (headerNameIndex + 1 + ind < varList.length) {
      tempRow = varList[headerNameIndex + 1 + ind];
      types.push(tempRow.slice(typeIndex).trim());
      // trimEnd is required to get the correct column name
      columnNames.push(tempRow.slice(columnNameIndex, nonNullCountIndex).trimEnd());
      // columnNames.push(tempRow.slice(columnNameIndex, nonNullCountIndex).trim());
    } else {
      types.push(null);
      columnNames.push(null);
    }
  });
  return { types, columnNames };
};

export const extractHeaderNameInfo = (varList) => {
  let headerNameLine = '';
  let headerNameIndex = '';
  varList.forEach((x, ind) => {
    if (x.startsWith(' #')) {
      headerNameLine = x;
      headerNameIndex = ind;
    }
  });
  return { headerNameLine, headerNameIndex };
};

export const extractIndexObject = (varList) => {
  const { headerNameLine, headerNameIndex } = extractHeaderNameInfo(varList);
  const typeIndex = headerNameLine.indexOf('Dtype');
  const columnNameIndex = headerNameLine.indexOf('Column');
  const nonNullCountIndex = headerNameLine.indexOf('Non-Null');
  const errorFlag = headerNameIndex === '' || typeIndex === -1
    || columnNameIndex === -1 || nonNullCountIndex === -1;

  const indexObject = { headerNameIndex, typeIndex, columnNameIndex, nonNullCountIndex };
  return { indexObject, errorFlag };
};

export const buildTableObjectDelayed = (allData) => {
  const { rowCount, names, types, stats } = allData;
  // adding name and type of index column
  names.unshift('');
  types.unshift('int64');

  const kernelData: { headerStats: headerStatsObject[][] } = { headerStats: [] };
  if (stats == null) return kernelData;

  // initiating headerStats
  const headerStats: headerStatsObject[][] = [];
  stats[0].slice(1).forEach(() => {
    headerStats.push([]);
  });

  const allowedNamesForStrings = ['null count', 'top', 'unique', 'freq'];
  const allowedNamesForNumeric = ['null count', 'mean', 'std', 'min', '25%', '50%', '75%', 'max'];

  // updating headerStats
  stats.forEach((row) => {
    let name = row[0];
    if (name === 'count') {
      name = 'null count';
    }
    row.slice(1).forEach((value, innerIdx) => {
      if (name === 'null count') {
        value = parseInt(rowCount, 10) - parseInt(value, 10);
        if (value === 0) return;
      }
      if ((name === 'mean' || name === 'std') && value !== 'NA' && value !== 'NaN') {
        value = parseFloat(value).toFixed(2);
      }
      const tempDict: headerStatsObject = { name, value };
      if (tableFunctions.isStringType(types[innerIdx + 1]) && allowedNamesForStrings.includes(name)) {
        headerStats[innerIdx].push(tempDict);
        return;
      }
      if (tableFunctions.isNumericType(types[innerIdx + 1]) && allowedNamesForNumeric.includes(name)) {
        headerStats[innerIdx].push(tempDict);
      }
    });
  });

  // adding dummy stats for index column
  headerStats.unshift([]);

  kernelData.headerStats = headerStats;
  return kernelData;
};

export const buildTableObject = (allData) => {
  const { tableData, rowCount, names, types, stats, headerPlotData } = allData;
  // console.log(headerPlotData);
  // adding name and type of index column
  names.unshift('');
  types.unshift('int64');

  const kernelData: kernelObject = {
    batchTableData: tableData,
    filteredRows: rowCount,
    headerList: names,
    headerType: types,
  };
  if (stats == null) return kernelData;

  // initiating headerStats
  const headerStats = stats;

  // adding dummy stats for index column
  headerStats.unshift([]);

  kernelData.headerStats = headerStats;

  // adding headerPlotData for index column
  headerPlotData?.unshift({
    labels: [],
    values: [],
  });

  kernelData.headerPlotData = headerPlotData;
  return kernelData;
};
