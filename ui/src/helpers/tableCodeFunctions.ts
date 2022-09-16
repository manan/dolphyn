/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable prefer-destructuring */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */

// import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';

export const pyColumnWithLabels = (df, dfNew, columnLabels) => {
  let colString = '';
  columnLabels.forEach((s) => {
    colString = `${colString}'${s}', `;
  });
  const result = `${dfNew} = ${df}[[${colString}]]`;
  return result;
};

export const pandasSort = (df, dfNew, columnLabels, orderLabels, columnIndex, headerList) => {
  let hasIndexColumn = false;
  let indexName = 'Index';
  if (columnIndex.includes(0)) {
    hasIndexColumn = true;
  }

  if (hasIndexColumn) {
    let count = 0;
    while (headerList.includes(indexName)) {
      count += 1;
      indexName = `${indexName}_${count}`;
    }
    const indexPosArray = helpers.indexOfAll(columnLabels, indexName);
    indexPosArray.forEach((x) => {
      columnLabels[x] = indexName;
    });
  }

  const columnLabelsString = `['${columnLabels.join('\', \'')}']`;
  orderLabels = orderLabels.map((x) => {
    if (x) {
      return 'True';
    }
    return 'False';
  });
  const orderLabelsString = `[${orderLabels.join(', ')}]`;
  let dfRename = df;
  if (hasIndexColumn) {
    dfRename = `${df}.rename_axis('${indexName}')`;
  }
  const code = `${dfNew} = ${dfRename}.sort_values(by = ${columnLabelsString}, ascending = ${orderLabelsString})`;
  // console.log(code);
  return code;
};

export const opFilterCode = (df, op, filterValue, columnType, columnName, columnIndex) => {
  if (columnType === 'String' && (op !== 'Is in' && op !== 'Is not in')) {
    // if filtervalue does not start with a quote - add a quote to it
    if (!filterValue.startsWith('\'')) {
      filterValue = `'${filterValue}'`;
    }
  }
  if (columnType === 'Date' && (op !== 'Is in' && op !== 'Is not in')) {
    // if filtervalue does not start with a quote - add a quote to it
    if (!filterValue.startsWith('\'')) {
      filterValue = `'${filterValue}'`;
    }
  }
  if (columnType === 'TimeDelta') {
    // if filtervalue does not start with a quote - add a quote to it
    if (!filterValue.startsWith('\'')) {
      filterValue = `'${filterValue}'`;
    }
  }
  const isStringOrNumber = columnType === 'String' || columnType === 'Number';

  if (columnIndex === 0) {
    switch (op) {
      case 'Is empty':
        return `(${df}.index == '')`;
      case 'Is not empty':
        return `(~${df}.index == '')`;
      case '=':
        return `(${df}.index == ${filterValue})`;
      case '≠':
        return `(${df}.index != ${filterValue})`;
      case '>':
        return `(${df}.index > ${filterValue})`;
      case '<':
        return `(${df}.index < ${filterValue})`;
      case '≥':
        return `(${df}.index >= ${filterValue})`;
      case '≤':
        return `(${df}.index <= ${filterValue})`;
      default:
        return '';
    }
  }

  let newList;
  let filterValueModified;
  switch (op) {
    case 'Is':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() == ${filterValue})`;
      return `(${df}['${columnName}'] == ${filterValue})`;
    case 'Is not':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() != ${filterValue})`;
      return `(${df}['${columnName}'] != ${filterValue})`;
    case 'Is in':
      newList = filterValue.split(',').map((x) => x.trim());
      filterValueModified = `['${newList.join('\', \'')}']`;
      return `(${df}['${columnName}'].isin(${filterValueModified}))`;
    case 'Is not in':
      newList = filterValue.split(',').map((x) => x.trim());
      filterValueModified = `['${newList.join('\', \'')}']`;
      return `(~${df}['${columnName}'].isin(${filterValueModified}))`;
    case 'Contains':
      if (columnType === 'Date') return `(${df}['${columnName}'].astype('string').str.contains(${filterValue}, na = False))`;
      return `(${df}['${columnName}'].str.contains(${filterValue}, na = False))`;
    case 'Does not contain':
      if (columnType === 'Date') return `(~${df}['${columnName}'].astype('string').str.contains(${filterValue}, na = False))`;
      return `(~${df}['${columnName}'].str.contains(${filterValue}, na = False))`;
    case 'Starts with':
      if (columnType === 'Date') return `(${df}['${columnName}'].astype('string').str.startswith(${filterValue}, na = False))`;
      return `(${df}['${columnName}'].str.startswith(${filterValue}, na = False))`;
    case 'Ends with':
      if (columnType === 'Date') return `(${df}['${columnName}'].astype('string').str.endswith(${filterValue}, na = False))`;
      return `(${df}['${columnName}'].str.endswith(${filterValue}, na = False))`;
    case 'Is empty':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() == '')`;
      return `(${df}['${columnName}'] == '')`;
    case 'Is not empty':
      if (isStringOrNumber) return `(~${df}['${columnName}'].to_numpy() == '')`;
      return `(~${df}['${columnName}'] == '')`;
    case '=':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() == ${filterValue})`;
      return `(${df}['${columnName}'] == ${filterValue})`;
    case '≠':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() != ${filterValue})`;
      return `(${df}['${columnName}'] != ${filterValue})`;
    case '>':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() > ${filterValue})`;
      return `(${df}['${columnName}'] > ${filterValue})`;
    case '<':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() < ${filterValue})`;
      return `(${df}['${columnName}'] < ${filterValue})`;
    case '≥':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() >= ${filterValue})`;
      return `(${df}['${columnName}'] >= ${filterValue})`;
    case '≤':
      if (isStringOrNumber) return `(${df}['${columnName}'].to_numpy() <= ${filterValue})`;
      return `(${df}['${columnName}'] <= ${filterValue})`;
    case 'Is NA':
      return `(${df}['${columnName}'].isna())`;
    case 'Is not NA':
      return `(${df}['${columnName}'].notna())`;
    default:
      return '';
  }
};

export const codeForFilter = (df, dfNew, filterRows, headerType, headerList) => {
  let rowCode = '';
  let joinString = '';
  filterRows.forEach((fRow, ind) => {
    const {
      header,
      op,
      join,
      filterValue,
      colNameOriginal,
      colTypeOriginal,
    } = fRow;
    const tempType = headerType[header] ?? colTypeOriginal;
    const tempName = headerList[header] ?? colNameOriginal;

    if (ind === 0) {
      rowCode = opFilterCode(df, op, filterValue, tempType, tempName, header);
    } else {
      if (join === 'And') {
        joinString = '&';
      } else {
        joinString = '|';
      }
      rowCode = `${rowCode} ${joinString}`;
      rowCode = `${rowCode} ${opFilterCode(df, op, filterValue, tempType, tempName, header)}`;
    }
  });
  const code = `${dfNew} = ${df}[${rowCode}]`;
  return code;
};

export const codeForOneColumnTypeChange = (dfName, colName, newType, oldType, errorRaise = false) => {
  // Date -> 'datetime64[ns]'
  // String -> 'string'
  // Number -> 'int64' or 'float64'
  // Boolean -> 'bool'
  // timedelta -> 'timedelta64[ns]'
  // https://numpy.org/doc/stable/user/basics.types.html
  // https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.astype.html
  // https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.to_datetime.html#pandas.to_datetime
  // differnece in dates df1.apply(lambda x: (x.new2 - x.old2), axis = 1).dt.days
  // type change in general -> df['col'] = df['col'].astype('newtype', errors='ignore')
  // https://stackoverflow.com/questions/15891038/change-column-type-in-pandas
  // to_numeric is more smart - it figured ut if float64 is needed or int64 - but we will just use float64 for now
  const typeMap = {
    Date: 'datetime64[ns]',
    String: 'string',
    Number: 'float64',
    Integer: 'int64',
    Float: 'float64',
    Boolean: 'bool',
    TimeDelta: 'timedelta64[ns]',
  };

  // if date time - just use the special pandas syntax pd.to_datetime() - assumes pd is available in kernel
  if (newType === 'Date' || newType.startsWith('datetime')) {
    return `${dfName}['${colName}'] = pd.to_datetime(${dfName}['${colName}'], errors = 'coerce')`;
  }

  // for numeric types - we will use to_numeric with errors = 'coerce'
  if (newType === 'Number' || newType.startsWith('int') || newType.startsWith('float')) {
    return `${dfName}['${colName}'] = pd.to_numeric(${dfName}['${colName}'], errors = 'coerce')`;
  }

  const isTypeBoolean = (type) => type === 'Boolean' || type.startsWith('bool');
  const isTypeString = (type) => type === 'String' || type.startsWith('string');
  if (isTypeBoolean(newType) && isTypeString(oldType)) {
    return `${dfName}['${colName}'] = ${dfName}['${colName}'].map({ "True": True, "False": False, "Yes": True, "No": False, "yes": True, "no": False })`;
  }

  const errorString = errorRaise ? 'raise' : 'ignore';
  const newTypeInPandas = typeMap[newType] ?? 'string';
  const result = `${dfName}['${colName}'] = ${dfName}['${colName}'].astype('${newTypeInPandas}', errors = '${errorString}')`;
  return result;
};

export const aggFunctionForAggId = (id) => {
  const aggDict = {
    count: 'count',
    min: 'min',
    max: 'max',
    sum: 'sum',
    average: 'mean',
    countDistinct: 'nunique',
  };

  return aggDict[id];
};

export const codeForGroup = (dfNameOld, dfNameNew, groupOperation) => {
  const defaultResponse = {
    code: '',
    newColumnNames: [],
  };
  if (groupOperation == null) return defaultResponse;

  // need to maintain the new column names generated from this group by operation
  const newColumnNames = [];
  // regular logic for group by
  const { groupColumnRows, groupAggregationRows } = groupOperation;
  if (groupColumnRows == null || groupAggregationRows == null) return defaultResponse;

  let columnListString = '';
  groupColumnRows.forEach((row) => {
    const colname = row.selectedColumn.text;
    // we do not include index column in group by query
    if (row.selectedColumn.columnIndex === 0) return;
    columnListString = `${columnListString}'${colname}', `;
    newColumnNames.push(colname);
  });

  if (columnListString === '') return defaultResponse;

  let aggListString = '';
  groupAggregationRows.forEach((row) => {
    let colname = row.selectedColumn.text;
    const aggfunc = aggFunctionForAggId(row.selectedAggregation.id);
    // if group aggregation column is the index column - we default to the first column in group by operation instead
    if (row.selectedColumn.columnIndex === 0) {
      colname = newColumnNames[0];
    }

    const aggString = `${aggfunc}_${helpers.urlify(colname)} = pd.NamedAgg(column = '${colname}', aggfunc = '${aggfunc}'), `;
    aggListString = `${aggListString}${aggString}`;
    newColumnNames.push(`${aggfunc}_${helpers.urlify(colname)}`);
  });

  const finalString = `${dfNameNew} = ${dfNameOld}.groupby([${columnListString}]).agg(${aggListString}).round(2).reset_index()`;
  return {
    code: finalString,
    newColumnNames,
  };
};

export const codeForAddColumn = (dfName, colNameNew, transformCode) => `${dfName}['${colNameNew}'] = ${transformCode}`;

export const codeForAddColumnAdvanced = (dfName, op) => {
  const { context } = op;
  const { transform, newColumn } = context;

  // console.log(newColumn);
  const newName = newColumn.name;
  const code = codeForAddColumn(dfName, newName, transform.code);
  return code;
};

export const getKeyByValue = (object, value) => Object.keys(object).find((key) => object[key] === value);

export const codeForColumnRenameAdvanced = (dfName, opList) => {
  if (opList.length === 0) return '';

  // change "Sex" to sex
  // change "Age" to age
  // change sex to agify
  // change agify to sexify
  // change age to agify
  // reorder agify and sexify
  // change agify to ageold
  // reorder ageold with Name

  const renameMap = {};
  opList.forEach((op) => {
    const { value, oldValue } = op.context;
    const oldKey = getKeyByValue(renameMap, oldValue);
    // if oldKey is null - no previous operation has had oldValue as its value variable
    if (oldKey == null) {
      renameMap[oldValue] = value;
      return;
    }
    // otherwise - there was a previous operation for which oldValue was the value variable
    // update that value variable to the latest value variable
    renameMap[oldKey] = value;
  });

  let compositeMap = '';
  Object.keys(renameMap).forEach((oldName) => {
    compositeMap = `${compositeMap} '${oldName}': '${renameMap[oldName]}',`;
  });

  let result = '';

  if (compositeMap !== '') {
    result = `${dfName} = ${dfName}.rename(columns = { ${compositeMap} })`;
  }

  return result;
};

export const codeForColumnTypeChangeAdvanced = (dfName, op) => {
  if (op.context == null) return '';
  const { columnName, value, oldValue } = op.context;
  if (columnName == null || value == null) return '';
  const code = codeForOneColumnTypeChange(dfName, columnName, value, oldValue);
  return code;
};

export const codeForColumnReorderAdvanced = (dfName, opList) => {
  if (opList.length === 0) return '';

  const columnReorderOp = opList.slice(-1)[0];
  const { context } = columnReorderOp;
  const { newColumns } = context;
  const newNames = newColumns.map((c) => c.title);

  let colString = '';
  newNames.forEach((s, idx) => {
    if (idx === 0) return;
    colString = `${colString}'${s}', `;
  });
  const result = `${dfName} = ${dfName}[[${colString}]]`;
  return result;
};

export const codeForDeleteColumn = (dfName, op) => {
  const { value } = op.context;
  return `${dfName} = ${dfName}.drop(columns = ['${value}'])`;
};

export const getCodeForSplitColumn = (dfName, op) => {
  const { value, splitOn = ',' } = op.context;
  return `${dfName}['${value}'] = ${dfName}['${value}'].str.split('${splitOn}')`;
};

export const getCodeForExplodeColumn = (dfName, op) => {
  const { value } = op.context;
  return `${dfName} = ${dfName}.explode('${value}').reset_index(drop = True)`;
};

export const getCodeForEditCellValue = (dfName, op) => {
  const { value, realRowIndex, columnName, isStringValue } = op.context;
  if (isStringValue) return `${dfName}.loc[${realRowIndex}, '''${columnName}'''] = '''${value}'''`;
  return `${dfName}.loc[${realRowIndex}, '''${columnName}'''] = ${value}`;
};

export const getCodeForOpList = (dfName, opList) => {
  if (opList.length === 0) return '';
  let code = '';
  if (opList[0].name === 'changeColumnName') {
    // this is an operation that will be combined if it occurs consecutively
    code = codeForColumnRenameAdvanced(dfName, opList);
    return code;
  }

  if (opList[0].name === 'changeColumnType') {
    // we really should have only one of this operation in opList - but in case we have more
    // we will execute each operation separately and append the code correctly
    opList.forEach((op) => {
      const tempCode = codeForColumnTypeChangeAdvanced(dfName, op);
      if (code === '') {
        code = tempCode;
      } else {
        code = `${code}\n${tempCode}`;
      }
    });
    return code;
  }

  if (opList[0].name === 'reorderColumns') {
    // this is an operation that will be combined if it occurs consecutively
    code = codeForColumnReorderAdvanced(dfName, opList);
    return code;
  }

  if (opList[0].name === 'addColumn') {
    // we really should have only one of this operation in opList - but in case we have more
    // we will execute each operation separately and append the code correctly
    opList.forEach((op) => {
      const tempCode = codeForAddColumnAdvanced(dfName, op);
      if (code === '') {
        code = tempCode;
      } else {
        code = `${code}\n${tempCode}`;
      }
    });
    return code;
  }

  if (opList[0].name === 'deleteColumn') {
    opList.forEach((op) => {
      const tempCode = codeForDeleteColumn(dfName, op);
      if (code === '') {
        code = tempCode;
      } else {
        code = `${code}\n${tempCode}`;
      }
    });
    return code;
  }

  if (opList[0].name === 'splitColumn') {
    opList.forEach((op) => {
      const tempCode = getCodeForSplitColumn(dfName, op);
      if (code === '') {
        code = tempCode;
      } else {
        code = `${code}\n${tempCode}`;
      }
    });
    return code;
  }

  if (opList[0].name === 'explodeColumn') {
    opList.forEach((op) => {
      const tempCode = getCodeForExplodeColumn(dfName, op);
      if (code === '') {
        code = tempCode;
      } else {
        code = `${code}\n${tempCode}`;
      }
    });
    return code;
  }

  if (opList[0].name === 'editCellValue') {
    opList.forEach((op) => {
      const tempCode = getCodeForEditCellValue(dfName, op);
      if (code === '') {
        code = tempCode;
      } else {
        code = `${code}\n${tempCode}`;
      }
    });
    return code;
  }

  return '';
};

export const buildCodeForTableOperations = (gettersx, id) => {
  // these are the different types of operations on tables
  // changeColumnName
  // changeColumnType
  // reorderColumns
  // addColumn - hard operation
  // deleteColumn - hard operation
  let tableOperations = gettersx.tableOperations(id);

  // do not consider failed operations when building code
  // each operation has a status - success, inprogress, failed
  // when an operation is first added to the knowledge base - its status is inprogress
  // if the kernel response is clean - we change the status of all inprogress operations to success
  // if the kernel response is erroenous - we change the status of all inprogress operations to failed
  // when building code - we do not look at failed operations
  // console.log(tableOperations.length);
  // console.log(tableOperations);
  tableOperations = tableOperations.filter((op) => op != null && op.context != null && op.status !== 'failed');

  // console.log(tableOperations.length);

  // consecutive occurences of these operations will be combined and turned into one line of code
  // all other operations will get one line of code for each occurence of the operation
  const operationsToCombine = ['changeColumnName', 'reorderColumns'];

  const simplifiedOperations = [];

  let tempList = [];
  let lastOpName = '';
  tableOperations.forEach((op) => {
    // if operation needs to be combined with previous operation - we do it here
    if (op.name === lastOpName && operationsToCombine.includes(op.name)) {
      tempList.push(op);
      lastOpName = op.name;
      return;
    }
    // ok we now need to flush the existing list of ops if such a list has non zero elements
    if (tempList.length > 0) {
      simplifiedOperations.push(JSON.parse(JSON.stringify(tempList)));
      tempList = [];
    }
    // now we push the current op to the tempList
    tempList.push(op);
    lastOpName = op.name;
  });

  // at the completeion fo the above loop - if tempList is still non empty - add it to simplifiedOperations
  if (tempList.length > 0) {
    simplifiedOperations.push(JSON.parse(JSON.stringify(tempList)));
    tempList = [];
  }

  // console.log(simplifiedOperations);

  const dfName = gettersx.dfName(id);

  const codeList = [];
  simplifiedOperations.forEach((opList) => {
    codeList.push(getCodeForOpList(dfName, opList));
  });

  const finalCode = codeList.join('\n');
  return finalCode;
};

// we were relying on saying we can always lookup the current name of a column using its id and then use that name in the code
// this way we could aggressively reduce operations
// problem is - this requires us to maintain names, types and ids list at every step
// which is fine - but this runs into issues for operations where such data can not be computed fully just by looking at the operation
// for example, str.split(',') - there is no way to know how many new columns will be created as a result of this operation

// instead, if we store all context for an operation - that is required to generate code for it
// then we can always generate code confidently - without requiring to maintain names, types and ids list at every step
// this will however mean we can't reduce operations aggresively - the exact ordering matters and we will have to stick to it
// we no longer have the luxusry of looking up a column's name - so we have to build code for operations in the order in which they occured

export const needNewBatch = (newPageNum, rowsPerPage, currentStart, currentEnd) => {
  const startIndexOfRowsOnNewPage = (newPageNum - 1) * rowsPerPage;
  const endIndexOfRowsOnNewPage = (newPageNum) * rowsPerPage - 1;

  // check if no change required to batch indices
  if (endIndexOfRowsOnNewPage <= currentEnd && startIndexOfRowsOnNewPage >= currentStart) return false;
  return true;
};

export const getBatchIndices = (newPageNum, rowsPerPage, currentStart, currentEnd) => {
  const startIndexOfRowsOnNewPage = (newPageNum - 1) * rowsPerPage;
  const endIndexOfRowsOnNewPage = (newPageNum) * rowsPerPage - 1;

  // check if no change required to batch indices
  if (endIndexOfRowsOnNewPage <= currentEnd && startIndexOfRowsOnNewPage >= currentStart) {
    return {
      start: currentStart,
      end: currentEnd,
    };
  }

  if (startIndexOfRowsOnNewPage > currentEnd) {
    return {
      start: startIndexOfRowsOnNewPage,
      end: startIndexOfRowsOnNewPage + 99,
    };
  }

  if (endIndexOfRowsOnNewPage < currentStart) {
    return {
      start: Math.max(0, endIndexOfRowsOnNewPage - 99),
      end: endIndexOfRowsOnNewPage,
    };
  }

  if (endIndexOfRowsOnNewPage > currentEnd) {
    return {
      start: Math.max(0, endIndexOfRowsOnNewPage - 99),
      end: endIndexOfRowsOnNewPage,
    };
  }

  if (startIndexOfRowsOnNewPage < currentStart) {
    return {
      start: startIndexOfRowsOnNewPage,
      end: startIndexOfRowsOnNewPage + 99,
    };
  }

  return {
    start: currentStart,
    end: currentEnd,
  };
};

export const getCodeForIngestion = (codeForTable) => {
  const allLines = codeForTable.split('\n');
  const lastLine = allLines.slice(-1)[0];
  if (lastLine.includes(' = ')) {
    return codeForTable;
  }
  return codeForTable.split('\n').slice(0, -1).join('\n');
};
