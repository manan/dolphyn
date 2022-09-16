/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
import * as helpers from '@/helpers/commonFunctions';

export const buildColumnString = (columns) => {
  const selectedColumns = columns.filter((c) => c.showing);
  if (selectedColumns.length === 0) return '';
  const selectedColumnNames = selectedColumns.map((c) => c.text).filter((name) => name != null);
  return `"${selectedColumnNames.join('", "')}"`;
};

export const buildColumnStringWithoutQuotes = (columns) => {
  const selectedColumns = columns.filter((c) => c.showing);
  if (selectedColumns.length === 0) return '';
  const selectedColumnNames = selectedColumns.map((c) => c.text).filter((name) => name != null);
  return `${selectedColumnNames.join(', ')}`;
};

export const getCleanColumnName = (name, withQuotes = true) => {
  if (withQuotes) return `"${name}"`;
  return name;
};

export const constructCoreFilterString = (filterOp, columnName, filterValue) => {
  let resultOp = '';
  if (filterOp === 'filterIs') {
    resultOp = `${columnName} = '${filterValue}'`;
  } else if (filterOp === 'filterIsNot') {
    resultOp = `${columnName} != '${filterValue}'`;
  } else if (filterOp === 'filterIsIn') {
    const newList = filterValue.split(',').map((x) => x.trim());
    const filterValueModified = `('${newList.join('\', \'')}')`;
    resultOp = `${columnName} in ${filterValueModified}`;
  } else if (filterOp === 'filterIsNotIn') {
    const newList = filterValue.split(',').map((x) => x.trim());
    const filterValueModified = `('${newList.join('\', \'')}')`;
    resultOp = `${columnName} not in ${filterValueModified}`;
  } else if (filterOp === 'filterContains') {
    resultOp = `${columnName} like '%${filterValue}%'`;
  } else if (filterOp === 'filterDoesNotContain') {
    resultOp = `${columnName} not like '%${filterValue}%'`;
  } else if (filterOp === 'filterStartsWith') {
    resultOp = `${columnName} like '${filterValue}%'`;
  } else if (filterOp === 'filterEndsWith') {
    resultOp = `${columnName} like '%${filterValue}'`;
  } else if (filterOp === 'filterIsEmpty') {
    resultOp = `${columnName} = ''`;
  } else if (filterOp === 'filterIsNotEmpty') {
    resultOp = `${columnName} != ''`;
  } else if (filterOp === 'filterGreaterThan') {
    resultOp = `${columnName} > '${filterValue}'`;
  } else if (filterOp === 'filterLessThan') {
    resultOp = `${columnName} < '${filterValue}'`;
  } else if (filterOp === 'filterGreaterThanOrEqualTo') {
    resultOp = `${columnName} >= '${filterValue}'`;
  } else if (filterOp === 'filterLessThanOrEqualTo') {
    resultOp = `${columnName} <= '${filterValue}'`;
  } else if (filterOp === 'filterIsNA') {
    resultOp = `${columnName} is null`;
  } else if (filterOp === 'filterIsNotNA') {
    resultOp = `${columnName} is not null`;
  } else {
    resultOp = '';
  }
  return resultOp;
};

export const buildFilterString = (filterOperations, withQuotes = true) => {
  if (filterOperations.length === 0) return '';
  let result = '';
  filterOperations.forEach((op, idx) => {
    let resultOp = '';
    const { selectedColumn, selectedOperation, selectedJoinCondition, filterValue } = op;

    // if selected column is null, return
    if (selectedColumn?.text == null) return;

    // if no join condition available for op number 2 and above, return
    if (helpers.isObjectNullOrEmpty(selectedJoinCondition) && idx > 0) return;

    // process first op
    if (idx === 0) {
      const filterOp = selectedOperation?.id;
      resultOp = constructCoreFilterString(filterOp, getCleanColumnName(selectedColumn?.text, withQuotes), filterValue);
      if (resultOp === '') return;
      result = resultOp;
      return;
    }

    // process all other ops
    const filterOp = selectedOperation?.id;
    const joinString = selectedJoinCondition?.id === 'joinAnd' ? 'and' : 'or';
    resultOp = constructCoreFilterString(filterOp, getCleanColumnName(selectedColumn?.text, withQuotes), filterValue);
    if (resultOp === '') return;
    result = `${result} ${joinString} ${resultOp}`;
  });
  return result;
};

export const buildSortString = (sortOperations, withQuotes = true) => {
  if (sortOperations.length === 0) return '';
  let result = '';
  // console.log(sortOperations);
  sortOperations.forEach((op, idx) => {
    const { selectedColumn, selectedOperation } = op;
    if (selectedColumn?.text == null) return;
    if (idx === 0) {
      result = `${getCleanColumnName(selectedColumn.text, withQuotes)}`;
      // console.log(result);
      if (selectedOperation?.id === 'sortDesc') {
        result = `${result} DESC`;
      }
      return;
    }
    result = `${result}, ${getCleanColumnName(selectedColumn.text, withQuotes)}`;
    // console.log(result);
    if (selectedOperation?.id === 'sortDesc') {
      result = `${result} DESC`;
    }
  });
  // console.log(result);
  return result;
};

export const getSQLCodeForForm = (columns, tableName, filterOperations, sortOperations, numLimit, withQuotes = true) => {
  let columnString = buildColumnString(columns);
  if (!withQuotes) {
    columnString = buildColumnStringWithoutQuotes(columns);
  }

  if (columnString === '') return '';

  const selectClause = `SELECT ${columnString}`;
  const fromClause = `FROM ${tableName}`;
  const filterString = buildFilterString(filterOperations, withQuotes);
  const whereClause = filterString.length > 0 ? `\nWHERE ${filterString}` : '';
  const sortString = buildSortString(sortOperations, withQuotes);
  const sortClause = sortString.length > 0 ? `\nORDER BY ${sortString}` : '';
  const limitClause = numLimit.length > 0 ? `\nLIMIT ${numLimit}` : '';
  return `${selectClause}\n${fromClause}${whereClause}${sortClause}${limitClause}`;
};
