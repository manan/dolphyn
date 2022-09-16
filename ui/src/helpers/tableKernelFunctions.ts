/* eslint-disable max-len */

export const wrapCodeInTryExcept = (code) => {
  const codeLines = code.split('\n').filter((x) => x !== '');
  const newCode = codeLines.map((x) => `\t${x}`).join('\n');
  return `try:
${newCode}
except Exception as e:
  print({
    "error": str(e)
  })`;
};

export const codeForDFMeta = (dfName) => {
  const result = `_row_count, _column_count = list(${dfName}.shape)
_col_names = list(${dfName}.columns.astype('string'))
_col_types = list(${dfName}.dtypes.astype('string'))
print({ "rowCount": _row_count,
  "columnCount": _column_count,
  "names": _col_names,
  "types": _col_types })`;
  return result;
};

// _labels used to be list(_d.keys())[0:5] but it failed for datetime so we simplified it
// because in the colum info plots - the labels are not showed anyway
// but if tomottow we want to show those labels - we will need to do value.strftime('%Y-%m-%d') for datetime labels
// using viewDfName directly - may be should use table name instead
export const fullCodeDelayed = (viewDFName) => {
  const result = `import numpy as np
_dfo = ${viewDFName}.copy()
_row_count, _column_count = list(_dfo.shape)
_col_names = list(_dfo.columns.astype('string'))
_col_types = list(_dfo.dtypes.astype('string'))
_dfo.columns = _col_names
_stats = _dfo.describe(include = 'all', datetime_is_numeric=True).round(2).fillna('NaN').astype('string').reset_index().astype('string').to_numpy().tolist()
_stats[2] = [x[0:30] for x in _stats[2]]
print({ "rowCount": _row_count,
  "columnCount": _column_count,
  "names": _col_names,
  "types": _col_types,
  "stats": _stats,
})`;

  const previousResult = `${result}`;
  const newResult = wrapCodeInTryExcept(previousResult);
  return newResult;
};

// _labels used to be list(_d.keys())[0:5] but it failed for datetime so we simplified it
// because in the colum info plots - the labels are not showed anyway
// but if tomottow we want to show those labels - we will need to do value.strftime('%Y-%m-%d') for datetime labels
export const fullCode = (codeForTable, codeForView, viewDFName, startIndex = 0, endIndex = 100) => {
  const result = `import numpy as np
_dfo = ${viewDFName}.copy()
_table_data = _dfo.iloc[${startIndex}:${endIndex}, :].fillna('NaN').astype('string').reset_index().astype('string').to_numpy().tolist()
_row_count, _column_count = list(_dfo.shape)
_col_names = list(_dfo.columns.astype('string'))
_col_types = list(_dfo.dtypes.astype('string'))
_dfo.columns = _col_names
_stats = []
_plot_data = []
for _i, _n in enumerate(_col_names):
  _plot_data.append({
    "labels": [0],
    "values": [len(_dfo[_n])],
  })
  _stats.append([{
    "name": "",
    "value": "",
  }])
print({ "tableData": _table_data,
  "rowCount": _row_count,
  "columnCount": _column_count,
  "names": _col_names,
  "types": _col_types,
  "stats": _stats,
  "headerPlotData": _plot_data,
})`;

  const previousResult = `${codeForTable}\n${codeForView}\n${result}`;
  const newResult = wrapCodeInTryExcept(previousResult);
  return newResult;
};

// user creates a table using our slash helper
// we go look up the code of the data - (assuming csv) - we run the code
// with pandas slicing using iloc
// this code is actualy run for the view (default view in the first step - not the table)
// we parse result and create the initial table data
// we immediately run the df meta code - to extract the correct values of
// rowCount, columnCount, names and types

// for any action the user takes - we save the operations in vuex state
// and we run the necesary code for it
// if view level operation was taken (sort, filter) - we run the code for the view from scratch
// if table level operation was taken
// (col rename, col type change, add column, delete column, reorder columns)
// we run code for table
// for view df - we use the correct slicing as requested by the table's curr page num
// and row per page attributes

// after each table op code - we run the df meta code as well - each time

// major problem - some add column operations may only make sense for a view

export const fullCodeForChart = (dfName, codeForChart) => {
  const result = `_table_data = ${dfName}.iloc[:, :].fillna('NaN').astype('string').reset_index().astype('string').to_numpy().tolist()
print({
  "tableData": _table_data,
})`;
  const previousResult = `${codeForChart}\n${result}`;
  const newResult = wrapCodeInTryExcept(previousResult);
  return newResult;
};

export const getCodeForSpecificColumn = (dfName, colIndex, fromRowIndex = 0, toRowIndex = 1000) => {
  const result = `_table_data = ${dfName}.iloc[${fromRowIndex}:${toRowIndex}, ${colIndex}].fillna('NaN').astype('string').reset_index(drop = True).astype('string').to_numpy().tolist()
print({
  "tableData": _table_data,
})`;
  const newResult = wrapCodeInTryExcept(result);
  return newResult;
};
