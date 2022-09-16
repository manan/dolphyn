/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable prefer-destructuring */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */

import global from '@/global/global';
import * as helpers from '@/helpers/commonFunctions';

import textTypeIcon from '@/assets/icons/icon-type-text.svg';
import numberTypeIcon from '@/assets/icons/icon-type-number.svg';
import listTypeIcon from '@/assets/icons/icon-type-list.svg';
import booleanTypeIcon from '@/assets/icons/icon-type-boolean.svg';
import selectTypeIcon from '@/assets/icons/icon-type-select.svg';
import dateTypeIcon from '@/assets/icons/icon-clock.svg';
import urlTypeIcon from '@/assets/icons/icon-url.svg';
import emailTypeIcon from '@/assets/icons/icon-mail.svg';
import type { colorConfig, tableColumnDict } from '@/types/tables';

export const setGlobalStateForOperations = (operationList, isSorting = false) => {
  if (operationList == null) {
    return;
  }
  if (operationList.length > 0) {
    operationList.forEach((x) => {
      if (!helpers.isObjectNullOrEmpty(x.selectedColumn)) {
        global.setSelectedOption(x.selectedColumn.sId, x.selectedColumn);
      }
      if (!helpers.isObjectNullOrEmpty(x.selectedOperation)) {
        const { sId, manual, text } = x.selectedOperation;
        global.setSelectedOption(sId, {
          sId,
          manual,
          text,
        });
      }
      if (!isSorting) {
        if (!helpers.isObjectNullOrEmpty(x.selectedJoinCondition)) {
          const { sId, manual, text } = x.selectedJoinCondition;
          global.setSelectedOption(sId, {
            sId,
            manual,
            text,
          });
        }
      }
    });
  }
};

export const setGlobalStateForChart = (chartOptions) => {
  // console.log(chartOptions);
  if (chartOptions == null || chartOptions.length === 0) return;
  if (helpers.isObjectNullOrEmpty(chartOptions)) return;
  chartOptions.forEach((x) => {
    if (x == null) return;
    global.setSelectedOption(x.sId, x);
  });
};

export const sortTable = (tableData, sortOperations) => {
  const seenList: number[] = [];
  const seenOrder: boolean[] = [];

  sortOperations.forEach((x) => {
    const valHeader = x.selectedColumn.columnnIndex;
    const valOrder = x.selectedOperation.text === 'Ascending';
    if (!(seenList.includes(valHeader))) {
      seenList.push(valHeader);
      seenOrder.push(valOrder);
    }
  });

  if (seenList.length === 0) {
    seenList.push(0);
    seenOrder.push(true);
  }
  tableData.sort((a, b) => helpers.sortByKeyOrderRecursive(a, b, seenList, seenOrder));
  return tableData;
};

export const capitalizeFirstLetterOnly = (string) => {
  string = string.toLowerCase();
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const getIconForDataColumnType = (t) => {
  if (t == null) return textTypeIcon;

  t = capitalizeFirstLetterOnly(t);

  if (t === 'String') return textTypeIcon;

  if (t === 'Text') return textTypeIcon;

  if (t === 'Number') return numberTypeIcon;

  if (t === 'Boolean') return booleanTypeIcon;

  if (t === 'Date') return dateTypeIcon;

  if (t === 'TimeDelta') return dateTypeIcon;

  if (t.startsWith('Time')) return dateTypeIcon;
  if (t.startsWith('Date')) return dateTypeIcon;

  if (t === 'Categorical') return selectTypeIcon;

  if (t === 'URL') return urlTypeIcon;

  if (t === 'Email') return emailTypeIcon;

  if (t === 'MultiSelect') return listTypeIcon;

  return textTypeIcon;
};

export const tableTypeRemapping = (type) => {
  if (type == null) return 'String';
  if (type.startsWith('int') || type.startsWith('float')) return 'Number';
  if (type.startsWith('object') || type.startsWith('string')) return 'String';
  if (type.startsWith('bool')) return 'Boolean';
  if (type.startsWith('float')) return 'Number';
  if (type.startsWith('Date') || type.startsWith('datetime')) return 'Date';
  if (type.startsWith('timedelta') || type.startsWith('TimeDelta')) return 'TimeDelta';
  if (type.startsWith('Categorical')) return 'Categorical';
  if (type.startsWith('URL')) return 'URL';
  if (type.startsWith('Email')) return 'Email';
  if (type.startsWith('MultiSelect')) return 'MultiSelect';
  return type;
};

export const isStringType = (type) => ['String', 'Boolean', 'Date', 'TimeDelta'].includes(tableTypeRemapping(type));

export const isNumericType = (type) => tableTypeRemapping(type) === 'Number';

// export const prepareTableObject = (id, tableInfo, userData) => {
//   const tableObject = {
//     pageId: id,
//     parentId: tableInfo.parentId,
//     name: tableInfo.dfName,
//     pageType: 'output',
//     pageSubType: 'table',
//   };
//   tableObject.msgId = helpers.guid();
//   tableObject.code = tableInfo.codeForTable;
//   tableObject.outputs = {
//     tableInfo,
//   };
//   tableObject.user = userData;
//   return tableObject;
// };

export const getOriginalColumnIndex = (index, headerStatus) => {
  let originalIndex = headerStatus.indexOf(true);
  let countTrue = 0;
  while (countTrue < index) {
    originalIndex += 1;
    if (headerStatus[originalIndex]) {
      countTrue += 1;
    }
  }
  return originalIndex;
};

// export const prepareChartObjectForCalc = (id, dataId, outputs, userData) => {
//   const { tableInfo } = outputs;
//   const tableObject = {
//     pageId: dataId, // this is actually dataId
//     parentId: tableInfo.parentId,
//     name: tableInfo.dfName,
//     pageType: 'output',
//     pageSubType: 'chart',
//   };
//   tableObject.msgId = helpers.guid();
//   tableObject.code = tableInfo.codeForTable;
//   tableObject.outputs = outputs;
//   tableObject.user = userData;
//   tableObject.chartId = id;
//   return tableObject;
// };

// export const prepareChartObjectForDB = (id, dataId, outputs, userData) => {
//   const { tableInfo } = outputs;
//   const tableObject = {
//     pageId: id,
//     parentId: tableInfo.parentId,
//     name: tableInfo.dfName,
//     pageType: 'output',
//     pageSubType: 'chart',
//   };
//   tableObject.msgId = helpers.guid();
//   tableObject.code = tableInfo.codeForTable;
//   tableObject.outputs = {
//     dataId,
//     ...outputs,
//   };
//   tableObject.user = userData;
//   return tableObject;
// };

const isNumber = (str) => !isNaN(str) && !isNaN(parseFloat(str));

export const extractFromTableData = (data) => {
  // totalRows, types, columnNames
  if (data.length === 0) return { totalRows: 0, types: [], columnNames: [] };
  const totalRows = data.length - 1;
  const firtRow = data[0];
  const columnNames = firtRow;
  const types = new Array(firtRow.length).fill('String');
  if (data.length === 1) return { totalRows, types, columnNames };
  data[1].forEach((x, idx) => {
    if (isNumber(x)) {
      types[idx] = 'int64';
    }
  });

  return { totalRows, types, columnNames };
};

export const createElementFromHTML = (htmlString) => {
  const div = document.createElement('div');
  div.innerHTML = htmlString.trim();

  // console.log(div);
  // Change this to div.childNodes to support multiple top-level nodes
  return (div?.firstChild as HTMLElement).querySelector('table');
};

export const getRowColumnCountFromHTML = (htmlString) => {
  const div = document.createElement('div');
  div.innerHTML = htmlString.trim();

  // Change this to div.childNodes to support multiple top-level nodes
  const p = (div?.firstChild as HTMLElement).querySelector('p');
  const result = {
    totalRows: -1,
    totalColumns: -1,
  };

  if (p == null || p.innerHTML == null || p.innerHTML.trim() === '') return result;
  const text = p.innerHTML.trim();
  const textArray = text.split('×');
  if (textArray.length <= 1) return result;

  const rowsString = textArray[0].trim();
  const columnsString = textArray[1].trim();
  if (!rowsString.includes('rows') || !columnsString.includes('columns')) return result;

  const rows = parseInt(rowsString.slice(0, -4).trim(), 10);
  const columns = parseInt(columnsString.slice(0, -7).trim(), 10);

  if (isNaN(rows) || isNaN(columns)) return result;
  result.totalRows = rows;
  result.totalColumns = columns;
  return result;
};

export const tableToArrays = (table) => {
  // console.log(table);
  if (table == null) return [];
  const data: string[][] = [];
  const thead = table.children[0];
  const theadRow = thead.rows[0];
  const theadRowData: string[] = [];
  let truncatedColumnIndex = -1;
  for (let j = 0; j < theadRow.cells.length; j += 1) {
    const colName = theadRow.cells[j].innerText;
    if (colName === '...') {
      truncatedColumnIndex = j;
    } else {
      theadRowData.push(colName);
    }
  }
  data.push(theadRowData);
  const columnLength = theadRowData.length;
  if (table.children.length <= 1) return data;
  table = table.children[1];
  for (let i = 0; i < table.rows.length; i += 1) {
    const tableRow = table.rows[i];
    const rowData: string[] = [];
    for (let j = 0; j < tableRow.cells.length; j += 1) {
      const cellValue = tableRow.cells[j].innerText;
      if (j === truncatedColumnIndex && cellValue === '...') {
        // do not add this cell to the row
      } else {
        rowData.push(cellValue);
      }
    }
    if (rowData.length === columnLength && rowData[0] !== '...') {
      data.push(rowData);
    }
  }
  return data;
};

export const headerColorDefaultArray = (length: number): colorConfig[] => {
  const result: colorConfig[] = new Array(length);
  for (let i = 0; i < length; i += 1) {
    result[i] = {
      formatId: 'none',
      colorId: 'none',
      isHeatmap: false,
    };
  }
  return result;
};

export const headerColorDefault = {
  formatId: 'none',
  colorId: 'none',
  isHeatmap: false,
};

export const headerStatsDefaultArray = (length) => {
  const result = new Array(length);
  for (let i = 0; i < length; i += 1) {
    result[i] = [];
  }
  return result;
};

export const headerStatsDefault = [];

export const headerPlotDataDefaultArray = (length) => {
  const result = new Array(length);
  for (let i = 0; i < length; i += 1) {
    result[i] = {
      labels: [],
      values: [],
    };
  }
  return result;
};

export const headerPlotDataDefault = {
  labels: [],
  values: [],
};

export const defaultGroupOperation = {
  name: 'groupBy',
  key: helpers.guid(),
  groupColumnRows: [{
    id: helpers.guid(),
    selectedColumn: null,
  }],
  groupAggregationRows: [{
    id: helpers.guid(),
    selectedColumn: null,
    selectedAggregation: null,
  }],
};

// may need to update this if we change the way columns are used in table select menus
export const initializedGroupOperation = {
  name: 'groupBy',
  key: helpers.guid(),
  groupColumnRows: [{
    id: helpers.guid(),
    selectedColumn: {
      id: '0',
      icon: 'icon-type-number',
      text: 'Index',
      type: 'Number',
      columnIndex: 0,
    },
  }],
  groupAggregationRows: [{
    id: helpers.guid(),
    selectedColumn: {
      id: '0',
      icon: 'icon-type-number',
      text: 'Index',
      type: 'Number',
      columnIndex: 0,
    },
    selectedAggregation: {
      id: 'count',
      text: 'Count',
    },
  }],
};

export const createHeadersForTable = (tableObject, userId) => {
  const { headerList, headerType } = tableObject;
  let { headerListOriginal } = tableObject;
  // if (headerList == null || headerType == null) return null;
  if (headerList == null || headerType == null) return [];

  const result: tableColumnDict[] = [];

  if (headerListOriginal == null) {
    headerListOriginal = headerList;
  }
  headerList.forEach((name, idx) => {
    const colDictForTable = {
      id: helpers.guid(),
      name,
      nameOriginal: headerListOriginal[idx],
      type: headerType[idx],
      typeOriginal: headerType[idx],
      typeRepresented: headerType[idx],
      origin: 'innate', // innate, fromTransforms, fromGroup
      creatorId: userId,
    };
    result.push(colDictForTable);
  });
  return result;
};

export const createHeadersForView = (viewObject, headersForTable) => {
  const numColumns = headersForTable.length;
  let { headerStatus, headerColorConfig, headerStats, headerPlotData } = viewObject;
  if (headerStatus == null) {
    headerStatus = new Array(numColumns).fill(true);
  }
  if (headerColorConfig == null) {
    headerColorConfig = headerColorDefaultArray(numColumns);
  }
  if (headerStats == null) {
    headerStats = headerStatsDefaultArray(numColumns);
  }
  if (headerPlotData == null) {
    headerPlotData = headerPlotDataDefaultArray(numColumns);
  }
  const result: tableColumnDict[] = [];

  headerStatus.forEach((status, idx) => {
    const colDictForView = {
      id: headersForTable[idx].id,
      visible: status,
      colorConfig: headerColorConfig[idx],
      stats: headerStats[idx],
      plotData: headerPlotData[idx],
      width: idx === 0 ? 70 : 180,
    };
    result.push(colDictForView);
  });
  return result;
};

export const getOutputsForTable = (obj, defaultViewId, userId) => {
  const dt = new Date();
  const pageType = 'output';
  const pageSubtype = 'table';
  const { id, parentId, dataArray, codeForTable, rawString, headerType, totalRows, origin } = obj;

  // origin object stores how the table was created
  // there are 3 ways to create tables as of June 24, 2021
  // use dolphyn component, use manual code run, import from a notebook
  // origin object has keys - one key is source

  // rest of table data
  const tableData = dataArray.slice(1);

  // setting column names
  // const headerList = dataArray[0];
  const headersForTable = createHeadersForTable({ headerList: dataArray[0] ?? [], headerType }, userId);
  const headersForView = createHeadersForView({}, headersForTable);

  const defaultViewObject = {
    id: defaultViewId,
    viewType: 'table',
    name: 'Default view',
    meta: {
      createdAt: dt,
      updatedAt: dt,
    },
    sourceId: id,
    viewDFName: '',

    totalRows,
    filteredRows: tableData.length,
    batchTableData: tableData.slice(0, 100),
    currPageNum: 1,
    rowsPerPage: 25,
    batchIndices: {
      start: 0,
      end: 99,
    },

    allOperations: [],

    wrapCells: false,
    showColumnInfo: true,

    headers: headersForView,
  };

  const views = {};
  views[defaultViewId] = defaultViewObject;

  const tableInfo = {
    // meta data for table
    id,
    parentId,
    dataId: id, // used by chart
    codeForTable,
    codeForTableOperations: obj.codeForTableOperations ?? '',
    dfName: obj.dfName,
    currentViewId: defaultViewId,
    // rawString, // DEBT need to decide where we store this, this string could be quite large

    // table dock
    headers: headersForTable,
    originalHeaderIDs: headersForTable.map((col) => col.id),
    originalHeaderNames: headersForTable.map((col) => col.nameOriginal),
    originalHeaderTypes: headersForTable.map((col) => col.typeOriginal),

    // tableOperations that are applied to the table dock
    tableOperations: [],
    // origin - tells us how the table was created
    origin,

    dataPullCompleteForColumnInfo: true,
    incrementColumnKey: 0,

    // views of table
    views,
  };

  const outputs = {
    tableInfo,
    // chart data for table
    chartInfo: {
      xIndex: 0,
      yIndexArray: [0],
    },
    chartOptions: [{}, {}],
    chartType: 'line',
    chartTypeOption: {
      id: 'lineChart',
      text: 'Line Chart',
      type: 'line',
    },
  };

  return outputs;
};
