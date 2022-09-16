/* eslint-disable no-await-in-loop */
/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-useless-escape */

import { isEqual, uniq } from 'lodash';
import * as mapToTable from '@/logic/paneMenu/mapToTable';
import * as tableMetadata from './tableMetadata';

export const setPropertyForView = (context, name, value) => {
  context.$store.dispatch('modernTables/setPropertyForView', {
    id: context.id,
    name,
    value,
  });
};

export const setPropertyForTable = (context, name, value) => {
  context.$store.dispatch('modernTables/setPropertyForTable', {
    id: context.id,
    name,
    value,
  });
};

export const takeTableAction = (context, action, contextObj) => {
  if (context.reviveTableFlag) {
    context.reviveTable();
  }
  context.$store.dispatch('modernTables/takeAction', {
    id: context.id,
    action,
    context: contextObj,
  });
};

export const takeTableActionAsync = async (context, action, contextObj) => {
  await context.$store.dispatch('modernTables/takeAction', {
    id: context.id,
    action,
    context: contextObj,
  });
};

export const getCompositeColumnInfo = (col, { compositeObjectForColumns, headerStatusList, headerIDList }) => {
  const realIndex = tableMetadata.getRealIndex({ headerStatusList }, col);
  const columnId = tableMetadata.getIdFromRealIndex({ headerIDList }, realIndex);
  const data = (compositeObjectForColumns[columnId] ?? {});
  return data;
};

export const getResponseForCompositeColumnOverAllRows = (row, col, { compositeObjectForColumns, headerStatusList, headerIDList }) => {
  const data = getCompositeColumnInfo(col, { compositeObjectForColumns, headerStatusList, headerIDList })?.data ?? {};
  if (Array.isArray(data)) {
    return data[row - 1] ?? {};
  }
  return {};
};

export const getCodeForNewColumnValues = (newColumnValues) => {
  newColumnValues = newColumnValues.map((val) => {
    if (val === true) return 'True';
    if (val === false) return 'False';
    if (val == null) return '';
    return val;
  });

  const checker = (arr, target) => target.every((v) => arr.includes(v));

  const hasAtleastSome = (arr, target) => target.some((v) => arr.includes(v));

  const isBooleanColumn = (values) => {
    const uniqueVals = uniq(values);
    return checker(['True', 'False', '', 'NaN'], uniqueVals) && hasAtleastSome(['True', 'False'], uniqueVals);
  };

  // const isStringColumn = (values) => mapToTable.isString(values[0]);
  // if even a single value is "string" - we claim the whole column is of type String
  const isStringColumn = (values) => values.some((v) => mapToTable.isString(v));

  let code;

  if (isBooleanColumn(newColumnValues)) {
    code = `[${newColumnValues.join(', ')}]`;
  } else if (isStringColumn(newColumnValues)) {
    code = `[\'\'\'${newColumnValues.join('\'\'\', \'\'\'')}\'\'\']`;
  } else {
    code = `[${newColumnValues.join(', ')}]`;
  }

  // console.log(code);
  return code;
};

// col is colIndex
export const getNewColumnValues = (col, keyPath, { compositeObjectForColumns, headerStatusList, headerIDList, totalRows }) => {
  if (!tableMetadata.isColumnComposite({ compositeObjectForColumns, headerStatusList, headerIDList }, col)) return {};
  const newColumnValues: any[] = [];
  let isComposite = false;
  const dataForAllRows: any[] = [];
  for (let i = 1; i <= totalRows; i += 1) {
    let object = getResponseForCompositeColumnOverAllRows(i, col, { compositeObjectForColumns, headerStatusList, headerIDList });
    for (let j = 0; j < keyPath.length; j += 1) {
      object = (object ?? {})[keyPath[j]];
    }
    if (mapToTable.isComposite(object)) {
      isComposite = true;
      // handle composite object
      newColumnValues.push(mapToTable.getReducedRepresentation(object, ''));
    } else {
      newColumnValues.push(object);
    }
    dataForAllRows.push(object);
  }
  return { newColumnValues, isComposite, dataForAllRows };
};

export const getNewColumnValuesAsArray = (col, keyPath, { compositeObjectForColumns, headerStatusList, headerIDList, totalRows }) => {
  if (!tableMetadata.isColumnComposite({ compositeObjectForColumns, headerStatusList, headerIDList }, col)) return {};
  const newColumnValues: string[] = [];
  const isComposite = false;
  const dataForAllRows: string[] = [];
  for (let i = 1; i <= totalRows; i += 1) {
    let object;
    object = getResponseForCompositeColumnOverAllRows(i, col, { compositeObjectForColumns, headerStatusList, headerIDList });
    const numItems = object.length;
    let tempResult = '';
    for (let k = 0; k < numItems; k += 1) {
      object = getResponseForCompositeColumnOverAllRows(i, col, { compositeObjectForColumns, headerStatusList, headerIDList });
      object = object[k];
      for (let j = 1; j < keyPath.length; j += 1) {
        object = (object ?? {})[keyPath[j]];
      }
      if (!mapToTable.isComposite(object)) {
        if (tempResult.length === 0) {
          tempResult = object;
        } else {
          tempResult = `${tempResult},${object}`;
        }
      }
    }
    newColumnValues.push(tempResult);
    dataForAllRows.push(tempResult);
  }
  return { newColumnValues, isComposite, dataForAllRows };
};

export const constructNewColumnValues = (externalContext, { compositeObjectForColumns, headerStatusList, headerIDList, totalRows }) => {
  const { col, keyPath, asArray } = externalContext;
  if (!tableMetadata.isColumnComposite({ compositeObjectForColumns, headerStatusList, headerIDList }, col)) return null;
  let columnResult;
  if (asArray) {
    columnResult = getNewColumnValuesAsArray(col, keyPath, { compositeObjectForColumns, headerStatusList, headerIDList, totalRows });
  } else {
    columnResult = getNewColumnValues(col, keyPath, { compositeObjectForColumns, headerStatusList, headerIDList, totalRows });
  }
  const newColumnValues = columnResult.newColumnValues;
  const code = getCodeForNewColumnValues(newColumnValues);
  return { ...columnResult, code };
};
