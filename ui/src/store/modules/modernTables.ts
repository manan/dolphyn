/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */

import Fuse from 'fuse.js';
import { isEqual, cloneDeep } from 'lodash';
import * as helpers from '@/helpers/commonFunctions';
import * as tableFunctions from '@/helpers/tableFunctions';
import * as tableCodeFunctions from '@/helpers/tableCodeFunctions';
import * as tableOperationFunctions from '@/helpers/tableOperationFunctions';
import * as tableCodeFunctionsForView from '@/helpers/tableCodeFunctionsForView';
import * as tableKernelFunctions from '@/helpers/tableKernelFunctions';
import type { tableColumnDict } from '@/types/tables';

const state = {
  pasteCodeFlag: false,
  pasteCodeObject: null,
  batchRowCount: 100,
  defaultViewId: 'default',
  // following object is used when sending data to EditorParent (KernelExecutor)
  dolphynTableCode: {
    key: 0,
    context: {
      viewId: '',
    },
  },
};

const getters = {
  outputs: (statex, gettersx, rootState, rootGetters) => ((id, runId = null) => {
    const outputs = rootGetters['modernPages/outputs'](id, runId);
    return {
      ...outputs.tableInfo,
      chartInfo: outputs.chartInfo,
      chartType: outputs.chartType,
      chartOptions: outputs.chartOptions,
      chartTypeOption: outputs.chartTypeOption,
    };
  }),
  tableInfoFromPages: (statex, gettersx, rootState, rootGetters) => ((id, runId = null) => {
    const outputs = rootGetters['modernPages/outputs'](id, runId);
    return {
      ...outputs.tableInfo,
    };
  }),
  chartInfoFromPages: (statex, gettersx, rootState, rootGetters) => ((id, runId) => {
    const outputs = rootGetters['modernPages/outputs'](id, runId);
    return {
      chartInfo: outputs.chartInfo,
      chartType: outputs.chartType,
      chartOptions: outputs.chartOptions,
      chartTypeOption: outputs.chartTypeOption,
    };
  }),
  dolphynTableCode: (statex) => statex.dolphynTableCode,
  validTableId: (statex, gettersx) => ((id) => !helpers.isObjectNullOrEmpty(gettersx.outputs(id))),
  defaultViewId: (statex) => statex.defaultViewId,
  currentViewId: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.outputs(id).currentViewId ?? statex.defaultViewId;
  }),
  viewObject: (statex, gettersx) => ((id, viewId, runId = null) => {
    viewId = viewId ?? gettersx.currentViewId(id);
    const result = (gettersx.outputs(id, runId).views ?? {})[viewId];
    if (result == null) return {};
    return result;
  }),
  views: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return false;
    const { views } = gettersx.outputs(id);
    if (views == null) {
      const returnDict = {};
      returnDict[statex.defaultViewId] = {
        ...gettersx.outputs(id),
      };
      return returnDict;
    }
    return views;
  }),
  // does table have non default views
  hasViews: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return false;
    const views = gettersx.views(id);
    return Object.keys(views).filter((x) => x !== statex.defaultViewId && x !== 'undefined' && x !== 'null' && x != null).length > 0;
  }),
  // tableData that shows only visible columns from batchTableData
  tableDataVisibleColumns: (statex, gettersx) => ((id, viewId = null, runId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId, runId) == null) return [];

    const { batchTableData } = gettersx.viewObject(id, viewId, runId);
    const headerStatus = gettersx.headerStatus(id, viewId);
    const headerList = gettersx.headerList(id);

    if (batchTableData == null) return null;

    const result: string[][] = [];
    const headerToUse: string[] = [];
    const headerIndexToUse: number[] = [];
    headerStatus.forEach((val, ind) => {
      if (val) {
        headerToUse.push(headerList[ind]);
        headerIndexToUse.push(ind);
      }
    });
    if (headerToUse.length === 0) {
      return [];
    }
    result.push(headerToUse);
    batchTableData.forEach((val) => {
      const tempRow: string[] = [];
      headerIndexToUse.forEach((ind) => tempRow.push(val[ind]));
      result.push(tempRow);
    });
    return result;
  }),
  tableDataVisibleColumnsWithSearch: (statex, gettersx) => ((searchQuery, id, viewId = null, runId = null) => {
    const tableData = gettersx.tableDataVisibleColumns(id, viewId, runId);
    const newTableData: string[][] = [];
    tableData.forEach((row, i) => {
      const fuse = new Fuse(row.slice(1), { threshold: 0.1, ignoreLocation: true });
      if (i === 0 || searchQuery === '' || fuse.search(searchQuery).length) {
        newTableData.push(row);
      }
    });
    return newTableData;
  }),
  // the full batchTableData - no columns hidden
  tableDataAllColumns: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    viewId = viewId ?? gettersx.currentViewId(id);
    const { batchTableData } = gettersx.viewObject(id, viewId);
    const headerList = gettersx.headerList(id);

    if (batchTableData == null) return null;
    let result: string[][] = [];
    result.push(headerList);
    result = [...result, ...batchTableData];
    return result;
  }),
  tableDataAllRows: (statex, gettersx) => ((id, viewId = null, runId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    viewId = viewId ?? gettersx.currentViewId(id);
    const batchTableDataAll = gettersx.tableDataVisibleColumns(id, viewId, runId);

    if (batchTableDataAll == null) return null;
    return batchTableDataAll;
  }),
  tableDataForPage: (statex, gettersx) => ((id, pageNum, viewId = null, runId = null) => {
    const batchTableDataAll = gettersx.tableDataVisibleColumns(id, viewId, runId);
    return gettersx.tableDataForPageFromBatchDataAll(batchTableDataAll, id, pageNum, viewId, runId);
  }),
  tableDataForPageWithSearch: (statex, gettersx) => ((searchQuery, id, pageNum, viewId = null, runId = null) => {
    const batchTableDataAll = gettersx.tableDataVisibleColumnsWithSearch(searchQuery, id, viewId, runId);
    return gettersx.tableDataForPageFromBatchDataAll(batchTableDataAll, id, pageNum, viewId, runId);
  }),
  // batchTableData with only visible columns and only showing a slice for the current page number
  tableDataForPageFromBatchDataAll: (statex, gettersx) => ((batchTableDataAll, id, pageNum, viewId = null, runId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId, runId) == null) return [];

    // simply setting up required variables
    const newPageNum = parseInt(pageNum, 10);
    if (batchTableDataAll == null) return null;

    let { rowsPerPage, filteredRows } = gettersx.viewObject(id, viewId, runId);
    filteredRows = parseInt(filteredRows, 10);
    // capping rowsPerPage to 100
    rowsPerPage = parseInt(rowsPerPage, 10);
    rowsPerPage = Math.min(rowsPerPage, 100);

    let result: string[][] = [];

    // adding first row - it's the column header row
    result.push(batchTableDataAll[0]);

    const startIndexOfRowsOnNewPage = (newPageNum - 1) * rowsPerPage;
    const endIndexOfRowsOnNewPage = (newPageNum) * rowsPerPage - 1;

    // check if we have less rows in data than the beginning of this page
    if (filteredRows <= startIndexOfRowsOnNewPage) return result;

    // batchEndIndex is inclusive - so for batch 1 with batch size 100, startIndex is 0, endIndex is 99
    const batchIndices = gettersx.batchIndices(id, viewId);

    let newBatchData = true;
    if (endIndexOfRowsOnNewPage <= batchIndices.end && startIndexOfRowsOnNewPage >= batchIndices.start) {
      newBatchData = false;
    }

    // Table component will request a new batch data - need to think through this more
    if (newBatchData) return '';

    // notice the subtraction of batchIndices.start - this is necessary to make sure we get the right indices in the latest batch
    result = [...result, ...batchTableDataAll.slice(startIndexOfRowsOnNewPage + 1 - batchIndices.start, endIndexOfRowsOnNewPage + 2 - batchIndices.start)];
    return result;
  }),
  origin: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.outputs(id).origin ?? { source: '' };
  }),
  totalRows: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    const viewObject = gettersx.viewObject(id, viewId);
    if (viewObject == null) return 0;

    return viewObject.totalRows ?? viewObject.filteredRows;
  }),
  filteredRows: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return 0;
    if (gettersx.viewObject(id, viewId) == null) return 0;

    return gettersx.viewObject(id, viewId).filteredRows ?? 0;
  }),
  rowsPerPage: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return 10;

    return gettersx.viewObject(id, viewId).rowsPerPage ?? 10;
  }),
  totalPages: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return 1;

    return Math.ceil(gettersx.filteredRows(id, viewId) / gettersx.rowsPerPage(id, viewId));
  }),
  currPageNum: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return 1;
    return gettersx.viewObject(id, viewId).currPageNum ?? 1;
  }),
  // header getters begin
  // columns are used in Table and its subcomponents for sending options to Select
  columnsFromTableDock: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return [];
    const headers = gettersx.headersFromTableDock(id);
    const result: any[] = [];
    headers.forEach((col, ind) => {
      let title = col.name;
      if (ind === 0) {
        title = 'Index';
      }
      const type = tableFunctions.tableTypeRemapping(col.type);
      result.push({
        text: title,
        type,
        columnIndex: ind,
        icon: tableFunctions.getIconForDataColumnType(type),
        id: col.id,
      });
    });
    return result;
  }),
  columnsForView: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return [];
    if (gettersx.viewObject(id, viewId) == null) return [];
    viewId = viewId ?? gettersx.currentViewId(id);
    const viewType = gettersx.viewType(id, viewId);

    // by defualt headers are taken from headersFromTableDock
    // but for group views, we just look at headers
    let headers = gettersx.headersFromTableDock(id, viewId);
    if (viewType === 'group') {
      headers = gettersx.headers(id, viewId);
    }

    const result: any[] = [];
    headers.forEach((col, ind) => {
      let title = col.name;
      if (ind === 0) {
        title = 'Index';
      }
      const type = tableFunctions.tableTypeRemapping(col.type);
      result.push({
        text: title,
        type,
        columnIndex: ind,
        icon: tableFunctions.getIconForDataColumnType(type),
        id: col.id,
      });
    });
    return result;
  }),
  headersFromTableDock: (statex, gettersx, rootState) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const { headers } = gettersx.outputs(id);
    if (headers != null) return headers;
    // looks like headers isnt available - headers was added on June 10, 2021
    // making it backward compatible below
    return tableFunctions.createHeadersForTable(gettersx.outputs(id), rootState.user.userData.userId);
  }),
  headers: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return null;
    const headersForTable = gettersx.headersFromTableDock(id);
    if (headersForTable == null || headersForTable.length === 0) return null;

    viewId = viewId ?? gettersx.currentViewId(id);
    let headersForView = gettersx.viewObject(id, viewId).headers;
    // if headersForView is not available, it means we have to build it - headers were only intorucded starting June 10, 2021
    // added for backward compatibility
    if (headersForView == null) {
      headersForView = tableFunctions.createHeadersForView(gettersx.viewObject(id, viewId), headersForTable);
    }

    // if view is of type group, it has all we need - no need to rely on reordering etc
    const viewType = gettersx.viewType(id, viewId);
    if (viewType === 'group') return headersForView;

    // merging headersForTable and headerForView - because the ordering should always be based on headersForTable
    const result: tableColumnDict[] = [];
    const headersForViewIDList = headersForView.map((x) => x.id);
    headersForTable.forEach((col) => {
      const idx = headersForViewIDList.indexOf(col.id);
      // if id exists in headersForView, just add it
      if (idx >= 0) {
        result.push(headersForView[idx]);
        // return;
      }
      // if it doesn't exist, add a new entry for it
      // result.push({
      //   visible: true,
      //   colorConfig: tableFunctions.headerColorDefault,
      //   stats: JSON.parse(JSON.stringify(tableFunctions.headerStatsDefault)),
      //   plotData: JSON.parse(JSON.stringify(tableFunctions.headerPlotDataDefault)),
      //   width: 180,
      // });
    });
    return result;
  }),
  headerListFromTableDock: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const headers = gettersx.headersFromTableDock(id);
    // if header is not available, just access headerList directly for backward compatibility
    if (headers == null) return gettersx.outputs(id).headerList;
    return headers.map((x) => x.name);
  }),
  headerList: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    viewId = viewId ?? gettersx.currentViewId(id);
    const viewType = gettersx.viewType(id, viewId);

    // special handling of group view
    if (viewType === 'group') {
      const headers = gettersx.headers(id, viewId);
      if (headers == null || headers.length === 0) return gettersx.viewObject(id, viewId).headerList ?? [];
      return headers.map((x) => x.name);
    }

    return gettersx.headerListFromTableDock(id);
  }),
  headerListOriginalFromTableDock: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const headers = gettersx.headersFromTableDock(id);
    // if header is not available, just access headerListOriginal directly for backward compatibility
    if (headers == null || headers.length === 0) return gettersx.outputs(id).headerListOriginal ?? gettersx.outputs(id).headerList;
    return headers.map((x) => x.nameOriginal ?? x.name);
  }),
  headerListOriginal: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    viewId = viewId ?? gettersx.currentViewId(id);
    const viewType = gettersx.viewType(id, viewId);

    // special handling of group view
    if (viewType === 'group') {
      const headers = gettersx.headers(id, viewId);
      if (headers == null || headers.length === 0) return gettersx.viewObject(id, viewId).headerListOriginal ?? [];
      return headers.map((x) => x.nameOriginal ?? x.name);
    }

    return gettersx.headerListOriginalFromTableDock(id);
  }),
  headerTypeFromTableDock: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const headers = gettersx.headersFromTableDock(id);
    // if header is not available, just access headerType directly for backward compatibility
    if (headers == null || headers.length === 0) {
      const { headerType } = gettersx.outputs(id);
      if (headerType == null) return [];
      return headerType.map((x) => tableFunctions.tableTypeRemapping(x));
    }
    return headers.map((x) => tableFunctions.tableTypeRemapping(x.type));
  }),
  headerType: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    viewId = viewId ?? gettersx.currentViewId(id);

    const viewType = gettersx.viewType(id, viewId);

    // special handling of group view
    if (viewType === 'group') {
      const headers = gettersx.headers(id, viewId);
      // if header is not available, just access headerType directly for backward compatibility
      if (headers == null || headers.length === 0) {
        const { headerType } = gettersx.viewObject(id, viewId);
        if (headerType == null) return [];
        return headerType.map((x) => tableFunctions.tableTypeRemapping(x));
      }
      return headers.map((x) => tableFunctions.tableTypeRemapping(x.type));
    }
    return gettersx.headerTypeFromTableDock(id);
  }),
  headerTypeRepresentedFromTableDock: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const headers = gettersx.headersFromTableDock(id);
    // if header is not available, just access headerType directly for backward compatibility
    if (headers == null || headers.length === 0) {
      const { headerType } = gettersx.outputs(id);
      if (headerType == null) return [];
      return headerType.map((x) => tableFunctions.tableTypeRemapping(x));
    }
    return headers.map((x) => tableFunctions.tableTypeRemapping(x.typeRepresented ?? x.type));
  }),
  headerTypeRepresented: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    viewId = viewId ?? gettersx.currentViewId(id);

    const viewType = gettersx.viewType(id, viewId);

    // special handling of group view
    if (viewType === 'group') {
      const headers = gettersx.headers(id, viewId);
      // if header is not available, just access headerType directly for backward compatibility
      if (headers == null || headers.length === 0) {
        const { headerType } = gettersx.viewObject(id, viewId);
        if (headerType == null) return [];
        return headerType.map((x) => tableFunctions.tableTypeRemapping(x));
      }
      return headers.map((x) => tableFunctions.tableTypeRemapping(x.typeRepresented ?? x.type));
    }
    return gettersx.headerTypeRepresentedFromTableDock(id);
  }),
  headerTypeOriginalFromTableDock: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const headers = gettersx.headersFromTableDock(id);
    // if header is not available, just access headerType directly for backward compatibility
    if (headers == null || headers.length === 0) {
      const { headerType } = gettersx.outputs(id);
      if (headerType == null) return [];
      return headerType.map((x) => tableFunctions.tableTypeRemapping(x));
    }
    return headers.map((x) => tableFunctions.tableTypeRemapping(x.type));
  }),
  headerTypeOriginal: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    viewId = viewId ?? gettersx.currentViewId(id);
    const viewType = gettersx.viewType(id, viewId);

    // special handling of group view
    if (viewType === 'group') {
      const headers = gettersx.headers(id, viewId);
      // if header is not available, just access headerType directly for backward compatibility
      if (headers == null || headers.length === 0) {
        const { headerTypeOriginal, headerType } = gettersx.viewObject(id, viewId);
        if (headerTypeOriginal == null) {
          if (headerType == null) return [];
          return headerType;
        }
        return headerTypeOriginal.map((x) => tableFunctions.tableTypeRemapping(x));
      }
      return headers.map((x) => tableFunctions.tableTypeRemapping(x.typeOriginal ?? x.type));
    }

    return gettersx.headerTypeOriginalFromTableDock(id);
  }),
  headerStatus: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    viewId = viewId ?? gettersx.currentViewId(id);
    const headers = gettersx.headers(id, viewId);
    if (headers == null || headers.length === 0) return gettersx.viewObject(id, viewId).headerStatus ?? [];
    return headers.map((x) => x.visible);
  }),
  headerColorConfig: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    viewId = viewId ?? gettersx.currentViewId(id);
    const headers = gettersx.headers(id, viewId);
    if (headers == null || headers.length === 0) {
      const { headerColorConfig } = gettersx.viewObject(id, viewId);
      const headerType = gettersx.headerType(id, viewId);
      if (headerColorConfig == null) return tableFunctions.headerColorDefaultArray(headerType.length);
      return headerColorConfig;
    }
    return headers.map((x) => x.colorConfig);
  }),
  originalHeaderIDs: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const result = gettersx.outputs(id).originalHeaderIDs;
    if (result == null) return gettersx.headerIDsFromTableDock(id);
    return result;
  }),
  originalHeaderNames: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    let result = gettersx.outputs(id).originalHeaderNames;
    const headerIDs = gettersx.headerIDsFromTableDock(id);
    const headersForTable = gettersx.headersFromTableDock(id);

    if (result == null) {
      result = [];
      gettersx.originalHeaderIDs(id).forEach((oid) => {
        const tempIdx = headerIDs.indexOf(oid);
        if (tempIdx === -1) {
          result.push('unknown');
          return;
        }
        result.push(headersForTable[tempIdx].nameOriginal);
      });
    }
    return result;
  }),
  originalHeaderTypes: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    let result = gettersx.outputs(id).originalHeaderTypes;
    const headerIDs = gettersx.headerIDsFromTableDock(id);
    const headersForTable = gettersx.headersFromTableDock(id);

    if (result == null) {
      result = [];
      gettersx.originalHeaderIDs(id).forEach((oid) => {
        const tempIdx = headerIDs.indexOf(oid);
        if (tempIdx === -1) {
          result.push('unknown');
          return;
        }
        result.push(headersForTable[tempIdx].typeOriginal);
      });
    }
    return result;
  }),
  headerIDsFromTableDock: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const headers = gettersx.headersFromTableDock(id);
    if (headers == null || headers.length === 0) {
      const { headerList } = gettersx.outputs(id);
      if (headerList == null) return [];
      return headerList.map((_, idx) => idx.toString());
    }
    return headers.map((x) => x.id);
  }),
  headerIDs: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const headers = gettersx.headers(id);
    if (headers == null || headers.length === 0) {
      const headerList = gettersx.outputs(id);
      if (headerList == null) return null;
      return headerList.map((_, idx) => idx.toString());
    }
    return headers.map((x) => x.id);
  }),
  headerStatsForColumn: (statex, gettersx) => ((id, columnId, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    viewId = viewId ?? gettersx.currentViewId(id);
    const headers = gettersx.headers(id, viewId);
    if (headers == null || headers.length === 0) {
      const { headerStats } = gettersx.viewObject(id, viewId);
      if (headerStats == null || headerStats.length === 0) return [];

      return headerStats[columnId];
    }
    const headerIDs = gettersx.headerIDs(id);
    const idx = headerIDs.indexOf(columnId);
    if (idx === -1) return null;
    return headers[idx].stats;
  }),
  headerStats: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    viewId = viewId ?? gettersx.currentViewId(id);
    const headers = gettersx.headers(id, viewId);
    if (headers == null || headers.length === 0) return gettersx.viewObject(id, viewId).headerStats ?? [];
    return headers.map((x) => x.stats);
  }),
  headerPlotDataForColumn: (statex, gettersx) => ((id, realIndex, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) {
      return JSON.parse(JSON.stringify(tableFunctions.headerPlotDataDefault));
    }
    viewId = viewId ?? gettersx.currentViewId(id);
    const headers = gettersx.headers(id, viewId);
    if (headers == null || headers.length === 0) {
      const { headerPlotData } = gettersx.viewObject(id, viewId);
      if (headerPlotData == null || headerPlotData.length === 0) {
        return JSON.parse(JSON.stringify(tableFunctions.headerPlotDataDefault));
      }
      return headerPlotData[realIndex];
    }
    // const headerIDs = gettersx.headerIDs(id);
    // const idx = headerIDs.indexOf(columnId);
    // if (idx === -1) return null;
    return headers[realIndex].plotData;
  }),
  headerPlotData: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return null;

    viewId = viewId ?? gettersx.currentViewId(id);
    const headers = gettersx.headers(id, viewId);
    if (headers == null || headers.length === 0) return gettersx.viewObject(id, viewId).headerPlotData ?? [];
    return headers.map((x) => x.plotData);
  }),
  // code for table ingestion
  codeForTable: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return '';
    return gettersx.outputs(id).codeForTable ?? '';
  }),
  // code for table operations
  codeForTableOperations: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return tableCodeFunctions.buildCodeForTableOperations(gettersx, id);
  }),
  dfName: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const result = gettersx.outputs(id).dfName;
    if (result == null) return null;
    return result.replace(/[\W]+/g, '_');
  }),
  viewDFName: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return '';
    if (gettersx.viewObject(id, viewId) == null) return '';
    viewId = viewId ?? gettersx.currentViewId(id);
    let dataFrame = gettersx.viewObject(id, viewId).viewDFName;
    if (dataFrame == null || dataFrame === '') {
      dataFrame = gettersx.viewObject(id, viewId).name ?? '';
      dataFrame = dataFrame.replace(/[\W]+/g, '_');
      dataFrame = `df_${dataFrame}`;
    }
    return dataFrame;
  }),
  // batchIndices stores where the current batch starts and ends - end is inclusive
  // this is stored per view - this is stored in the viewObject
  batchIndices: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return '';
    if (gettersx.viewObject(id, viewId) == null) return '';
    viewId = viewId ?? gettersx.currentViewId(id);
    const { batchIndices } = gettersx.viewObject(id, viewId);
    if (batchIndices == null) {
      return {
        start: 0,
        end: 99,
      };
    }
    return batchIndices;
  }),
  codeForView: (statex, gettersx) => ((id, dfNameOld, dfNameNew, viewId, includeColumnHidingCode = true) => {
    if (!gettersx.validTableId(id)) return '';
    if (gettersx.viewObject(id, viewId) == null) return '';

    viewId = viewId ?? gettersx.currentViewId(id);
    if (gettersx.viewType(id, viewId) === 'group') {
      return tableCodeFunctionsForView.buildCodeForViewGroupOnly(gettersx, id, viewId, dfNameOld, dfNameNew, includeColumnHidingCode);
    }
    return tableCodeFunctionsForView.buildCodeForView(gettersx, id, viewId, dfNameOld, dfNameNew, includeColumnHidingCode);
  }),
  // operations getters begin
  sortOperations: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    return (gettersx.allOperations(id) ?? []).filter((x) => x.name === 'sort');
  }),
  filterOperations: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];

    return (gettersx.allOperations(id) ?? []).filter((x) => x?.name === 'filter');
  }),
  // as of June 6, 2021 - there is only one groupOperation - but we still return it in an array
  // one group only has one operation
  groupByOperations: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return [];
    return gettersx.allOperations(id, viewId).filter((x) => x.name === 'groupBy');
  }),
  tableOperations: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return [];
    return gettersx.outputs(id).tableOperations ?? [];
  }),
  allOperations: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return [];
    if (gettersx.viewObject(id, viewId) == null) return [];

    viewId = viewId ?? gettersx.currentViewId(id);

    if (gettersx.viewObject(id, viewId)?.allOperations == null) {
      const fOps = ((gettersx.outputs(id)?.views ?? {})[viewId ?? gettersx.currentViewId(id)]?.filterOperations ?? []).map((x) => ({ ...x, name: 'filter' }));
      const sOps = ((gettersx.outputs(id)?.views ?? {})[viewId ?? gettersx.currentViewId(id)]?.sortOperations ?? []).map((x) => ({ ...x, name: 'sort' }));
      return [...fOps, ...sOps];
    }
    return gettersx.viewObject(id, viewId).allOperations ?? [];
  }),
  viewType: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return 'table';
    if (gettersx.viewObject(id, viewId) == null) return 'table';
    viewId = viewId ?? gettersx.currentViewId(id);
    return gettersx.viewObject(id, viewId).viewType ?? 'table';
  }),
  wrapCells: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return false;
    if (gettersx.viewObject(id, viewId) == null) return false;

    return gettersx.viewObject(id, viewId).wrapCells ?? false;
  }),
  showColumnInfo: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return true;
    if (gettersx.viewObject(id, viewId) == null) return true;
    return gettersx.viewObject(id, viewId).showColumnInfo ?? true;
  }),
  tableInfo: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const t = gettersx.outputs(id);

    return {
      // meta data for table
      id: t.id,
      parentId: t.parentId,
      dataId: t.dataId,
      codeForTable: t.codeForTable,
      dfName: t.dfName,
      currentViewId: gettersx.currentViewId(id),

      // table dock
      headers: t.headers ?? gettersx.headersFromTableDock(id),
      // this is the exct ordering in which original column ids, names and types were generated
      originalHeaderIDs: gettersx.originalHeaderIDs(id),
      originalHeaderNames: gettersx.originalHeaderNames(id),
      originalHeaderTypes: gettersx.originalHeaderTypes(id),

      // tableOperations on table dock
      tableOperations: gettersx.tableOperations(id) ?? [],

      // origin of table
      origin: gettersx.origin(id),

      dataPullCompleteForColumnInfo: gettersx.dataPullCompleteForColumnInfo(id),
      incrementColumnKey: gettersx.incrementColumnKey(id),

      views: t.views,
      codeForTableOperations: tableCodeFunctions.buildCodeForTableOperations(gettersx, id),
      codeForTableIngestion: tableCodeFunctions.getCodeForIngestion(gettersx.codeForTable(id)),
    };
  }),
  tableInfoForView: (statex, gettersx) => ((id, viewId = null) => {
    if (!gettersx.validTableId(id)) return null;
    if (gettersx.viewObject(id, viewId) == null) return null;
    viewId = viewId ?? gettersx.currentViewId(id);

    const t = gettersx.outputs(id);
    const viewObject = gettersx.viewObject(id, viewId);

    const result = {
      id: t.id,
      parentId: t.parentId,
      dataId: t.dataId,
      codeForTable: t.codeForTable,
      dfName: t.dfName,
      currentViewId: gettersx.currentViewId(id),

      currPageNum: viewObject.currPageNum,
      batchTableData: viewObject.batchTableData,
      rowsPerPage: viewObject.rowsPerPage,
      totalRows: viewObject.totalRows,
      filteredRows: viewObject.filteredRows,

      wrapCells: viewObject.wrapCells,
      showColumnInfo: viewObject.showColumnInfo,

      allOperations: viewObject.allOperations, // array of objects
      tableOperations: gettersx.tableOperations(id) ?? [],

      originalHeaderIDs: gettersx.originalHeaderIDs(id),
      originalHeaderNames: gettersx.originalHeaderNames(id),
      originalHeaderTypes: gettersx.originalHeaderTypes(id),

      headersForTable: gettersx.headersFromTableDock(id),
      headersForView: gettersx.headers(id, viewId),

      tableDFName: t.dfName,
      viewDFName: '_dfo',
      codeForTableOperations: tableCodeFunctions.buildCodeForTableOperations(gettersx, id),
      codeForFilterSort: gettersx.codeForView(id, t.dfName, '_dfo', viewId, false),
      codeForTableIngestion: tableCodeFunctions.getCodeForIngestion(gettersx.codeForTable(id)),
    };
    return result;
  }),
  chartInfoVuex: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.chartInfoFromPages(id).chartInfo;
  }),
  chartOptions: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.chartInfoFromPages(id).chartOptions;
  }),
  dataId: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const { dataId } = gettersx.outputs(id);
    if (dataId == null) return id;
    return dataId;
    // dataId for chart if different, needs to carefully maintained TODO
  }),
  chartType: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.chartInfoFromPages(id).chartType;
  }),
  chartTypeOption: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.chartInfoFromPages(id).chartTypeOption;
  }),
  plotDataForChart: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.outputs(id).plotDataForChart;
  }),
  rawString: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    return gettersx.outputs(id).rawString;
  }),
  dataPullCompleteForColumnInfo: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return false;
    const flag = gettersx.outputs(id).dataPullCompleteForColumnInfo;
    // return flag || false; DEBT
    return flag || true;
  }),
  incrementColumnKey: (statex, gettersx) => ((id) => {
    if (!gettersx.validTableId(id)) return 0;
    const val = gettersx.outputs(id).incrementColumnKey;
    if (val == null) return 0;
    return val;
  }),
  pasteCodeForTableFlag: (statex) => statex.pasteCodeFlag,
  pasteCodeForTableObject: (statex) => statex.pasteCodeObject,
  composite: (statex, gettersx, rootState, rootGetters) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const outputs = rootGetters['modernPages/outputs'](id);
    const { composite } = outputs;
    return composite ?? {};
  }),
  queryBehindTable: (statex, gettersx, rootState, rootGetters) => ((id) => {
    if (!gettersx.validTableId(id)) return null;
    const outputs = rootGetters['modernPages/outputs'](id);
    return outputs?.query ?? {};
  }),
};

const actions = {
  // this is the creation action - this really sets up the table from the output
  // this is called from Editor.vue (turning output into table for a code that was run)
  // and files.js (turning a notebook output cell into table)
  async updateOutputAsTable({ dispatch, state: statex, getters: gettersx, rootState, rootGetters }, obj) {
    const outputs = tableFunctions.getOutputsForTable(obj, statex.defaultViewId, rootState.user.userData.userId);
    dispatch('modernPages/updateOutputs', { pageId: obj.id, outputs }, { root: true });

    // check if comppsite is already set in outputs - fi yes, remove it and bring it inside tableInfo
    const outputsFromModernPages = rootGetters['modernPages/outputs'](obj.id);
    if (helpers.isObjectNullOrEmpty(outputsFromModernPages?.composite)) return obj.id;
    const composite = outputsFromModernPages.composite ?? {};
    if (composite.index == null) return obj.id;
    const columnId = gettersx.headerIDsFromTableDock(obj.id)[composite.index ?? 1];
    if (columnId == null) return obj.id;
    dispatch('modernPages/updateOutputs', { pageId: obj.id, outputs: { composite: { } } }, { root: true });
    dispatch('defineCompositeColumn', { pageId: obj.id, id: columnId, data: composite });
    return obj.id;
  },
  addOperationToTable({ getters: gettersx, dispatch }, { id, operation }) {
    const tableOperations = gettersx.tableOperations(id);
    tableOperations.push(operation);
    dispatch('setPropertyForTable', { id, name: 'tableOperations', value: tableOperations });
  },
  changeTableOperation({ getters: gettersx, dispatch }, { id, operation }) {
    const tableOperations = gettersx.tableOperations(id);
    const idx = tableOperations.map((x) => x.key).indexOf(operation.key);
    if (idx === -1) {
      dispatch('addOperationToTable', { id, operation });
      return;
    }
    tableOperations[idx] = {
      ...tableOperations[idx],
      ...operation,
    };
    dispatch('setPropertyForTable', { id, name: 'tableOperations', value: tableOperations });
  },
  addOperation({ getters: gettersx, dispatch }, { id, viewId, operation }) {
    const allOperations = gettersx.allOperations(id, viewId);
    allOperations.push(operation);
    dispatch('setPropertyForView', { id, viewId, name: 'allOperations', value: allOperations });
  },
  changeOperation({ getters: gettersx, dispatch }, { id, viewId, operation }) {
    const allOperations = gettersx.allOperations(id, viewId);
    const idx = allOperations.map((x) => x.key).indexOf(operation.key);
    if (idx === -1) {
      dispatch('addOperation', { id, viewId, operation });
      return;
    }
    allOperations[idx] = {
      ...allOperations[idx],
      ...operation,
    };
    dispatch('setPropertyForView', { id, viewId, name: 'allOperations', value: allOperations });
  },
  removeOperation({ getters: gettersx, dispatch }, { id, viewId, operation }) {
    const allOperations = gettersx.allOperations(id, viewId);
    const idx = allOperations.map((x) => x.key).indexOf(operation.key);
    if (idx === -1) return;
    allOperations.splice(idx, 1);
    dispatch('setPropertyForView', { id, viewId, name: 'allOperations', value: allOperations });
  },
  swapOperations({ getters: gettersx, dispatch }, { id, viewId, firstOperation, secondOperation }) {
    const allOperations = gettersx.allOperations(id, viewId);
    const idx1 = allOperations.map((x) => x.key).indexOf(firstOperation.key);
    const idx2 = allOperations.map((x) => x.key).indexOf(secondOperation.key);
    if (idx1 === -1 || idx2 === -1) return;
    allOperations[idx1] = {
      ...secondOperation,
    };
    allOperations[idx2] = {
      ...firstOperation,
    };
    dispatch('setPropertyForView', { id, viewId, name: 'allOperations', value: allOperations });
  },
  reOrderOperations({ getters: gettersx, dispatch }, { id, viewId, oldOps, newOps }) {
    if (oldOps.length !== newOps.length) return;
    // console.log('going to reOrder');
    const allOperations = gettersx.allOperations(id, viewId);
    const allKeys = allOperations.map((x) => x.key);
    oldOps.forEach((op, ind) => {
      const idx = allKeys.indexOf(op.key);
      if (idx === -1) return;
      allOperations[idx] = {
        ...newOps[ind],
      };
    });
    dispatch('setPropertyForView', { id, viewId, name: 'allOperations', value: allOperations });
  },
  async takeAction({ getters: gettersx, dispatch, rootState }, { id, viewId, action, context }) {
    if (gettersx.viewObject(id, viewId) == null) return;

    viewId = viewId ?? gettersx.currentViewId(id);
    const viewType = gettersx.viewType(id, viewId);
    const isGroupView = viewType === 'group';

    const headers = gettersx.headers(id, viewId);
    let headersForTable = gettersx.headersFromTableDock(id);

    // every action taken will find a repr in allOperations array
    // name of the operation is the same as the name of the action
    // operation object looks like this
    // name, key, many other keys based on name of operation (eg selectedColumn, selectedOperation, selectedJoinCondition)
    if (action === 'toggleColumn') {
      const { realIndex } = context;
      headers[realIndex].visible = !headers[realIndex].visible;
      dispatch('setPropertyForView', { id, viewId, name: 'headers', value: headers });
      dispatch('saveTableStateInDB', { id });
      return;
    }

    if (action === 'toggleColumnInfo') {
      dispatch('toggleColumnInfo', { id, viewId });
      dispatch('saveTableStateInDB', { id });
      return;
    }

    if (action === 'toggleWrapCells') {
      dispatch('toggleWrapCells', { id, viewId });
      dispatch('saveTableStateInDB', { id });
      return;
    }

    if (action === 'changeColumnName') {
      if (isGroupView) {
        // Group views store all info in headers instead of headersForTable
        const { realIndex, value } = context;

        const oldValue = headers[realIndex].name;
        if (value === oldValue) return;
        headers[realIndex].name = value;

        const operation = {
          name: action,
          key: helpers.guid(),
          context: { ...context, id: headers[realIndex].id, oldValue },
          status: 'inprogress',
        };
        dispatch('addOperation', { id, viewId, operation });
        dispatch('setPropertyForView', { id, viewId, name: 'headers', value: headers });
        dispatch('saveTableStateInDB', { id });
        dispatch('getNewBatchData', { id, viewId, level: 'table' });
        return;
      }

      const { realIndex, value } = context;

      const oldValue = headersForTable[realIndex].name;
      if (value === oldValue) return;
      headersForTable[realIndex].name = value;

      const operation = {
        name: action,
        key: helpers.guid(),
        context: { ...context, id: headersForTable[realIndex].id, oldValue },
        status: 'inprogress',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('setPropertyForTable', { id, name: 'headers', value: headersForTable });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      return;
    }

    if (action === 'changeColumnType') {
      const { realIndex, value, isAdvanced } = context;
      // isAdvanced type is purely representational - it doesn't affect the core column type

      if (isGroupView) {
        // Group views store all info in headers instead of headersForTable
        const oldValue = headers[realIndex].type;
        const columnName = headers[realIndex].name;
        if (value === oldValue) return;
        if (isAdvanced) {
          headersForTable[realIndex].typeRepresented = value;
        } else {
          headersForTable[realIndex].type = value;
          headersForTable[realIndex].typeRepresented = value;
        }

        const operation = {
          name: action,
          key: helpers.guid(),
          context: { ...context, id: headers[realIndex].id, oldValue, columnName },
          status: 'inprogress',
        };
        dispatch('addOperation', { id, viewId, operation });
        dispatch('setPropertyForView', { id, viewId, name: 'headers', value: headers });
        dispatch('saveTableStateInDB', { id });
        dispatch('getNewBatchData', { id, viewId, level: 'table' });
        return;
      }

      const oldValue = headersForTable[realIndex].type;
      const columnName = headersForTable[realIndex].name;
      if (value === oldValue) return;
      if (isAdvanced) {
        headersForTable[realIndex].typeRepresented = value;
      } else {
        headersForTable[realIndex].type = value;
        headersForTable[realIndex].typeRepresented = value;
      }

      // console.log(`Column name to be added in operation is ${columnName}`);
      const operation = {
        name: action,
        key: helpers.guid(),
        context: { ...context, id: headersForTable[realIndex].id, oldValue, columnName },
        status: 'inprogress',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('setPropertyForTable', { id, name: 'headers', value: headersForTable });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      return;
    }

    if (action === 'changeColumnColor') {
      const { realIndex, value } = context;

      const oldValue = headers[realIndex].colorConfig;
      if (isEqual(oldValue, value)) return;
      headers[realIndex].colorConfig = {
        ...oldValue,
        ...value,
      };

      const operation = {
        name: action,
        key: helpers.guid(),
        context: { ...context, id: headers[realIndex].id },
        status: 'success',
      };
      dispatch('addOperation', { id, viewId, operation });
      dispatch('setPropertyForView', { id, viewId, name: 'headers', value: headers });
      dispatch('saveTableStateInDB', { id });
      return;
    }

    if (action === 'deleteColumn') {
      const { realIndex } = context;
      const [deletedColumn] = headersForTable.splice(realIndex, 1);
      context.value = deletedColumn.name;
      const operation = {
        name: action,
        key: helpers.guid(),
        context,
        status: 'success',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('setPropertyForTable', { id, name: 'headers', value: headersForTable });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      // incrementing key is required to tell columnInfo component to update charts
      dispatch('incrementColumnKeyByFixedAmount', { id, amount: 100 });
      return;
    }

    if (action === 'reorderColumns') {
      if (isGroupView) return;
      const { newColumns } = context;
      const headerIDs = gettersx.headerIDs(id);
      const newHeaders: tableColumnDict[] = [];
      newColumns.forEach((col) => {
        const idx = headerIDs.indexOf(col.id);
        if (idx === -1) return;
        newHeaders.push(headersForTable[idx]);
      });
      const operation = {
        name: action,
        key: helpers.guid(),
        context,
        status: 'inprogress',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('setPropertyForTable', { id, name: 'headers', value: newHeaders });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      // incrementing key is required to tell columnInfo component to update charts
      dispatch('incrementColumnKeyByFixedAmount', { id, amount: 100 });
      return;
    }

    if (action === 'addColumn') {
      if (isGroupView) return;
      // const { transform, newColumn, inPlace } = context;
      const operation = {
        name: action,
        key: helpers.guid(),
        context,
        status: 'inprogress',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      // incrementing key is required to tell columnInfo component to update charts
      dispatch('incrementColumnKeyByFixedAmount', { id, amount: 100 });
      return;
    }

    if (action === 'splitColumn') {
      const { realIndex, splitOn = ',' } = context;

      const value = headersForTable[realIndex].name;

      const operation = {
        name: action,
        key: helpers.guid(),
        context: { ...context, id: headersForTable[realIndex].id, value, splitOn },
        status: 'inprogress',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      return;
    }

    if (action === 'explodeColumn') {
      const { realIndex } = context;

      const value = headersForTable[realIndex].name;

      const operation = {
        name: action,
        key: helpers.guid(),
        context: { ...context, id: headersForTable[realIndex].id, value },
        status: 'inprogress',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      return;
    }

    if (action === 'editCellValue') {
      if (isGroupView) return;
      // const { realRowIndex, realColumnIndex, value, oldValue, isStringValue } = context;
      const { realColumnIndex } = context;
      const columnName = headersForTable[realColumnIndex].name;
      context.columnName = columnName;
      const operation = {
        name: action,
        key: helpers.guid(),
        context,
        status: 'success',
      };
      dispatch('addOperationToTable', { id, operation });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
      // incrementing key is required to tell columnInfo component to update charts
      dispatch('incrementColumnKeyByFixedAmount', { id, amount: 100 });
      return;
    }

    if (action === 'sort' || action === 'filter') {
      const { operation, intention } = context;

      if (operation != null) {
        operation.status = 'inprogress';
      }

      if (intention === 'addOrChange') {
        dispatch('changeOperation', { id, viewId, operation });
        // changeOperation redirects to addOperation if operation key is not already present
      }
      if (intention === 'remove') {
        dispatch('removeOperation', { id, viewId, operation });
      }
      if (intention === 'reOrder') {
        // get list of new and old operations
        const { oldOps, newOps } = context;
        dispatch('reOrderOperations', { id, viewId, oldOps, newOps });
      }

      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'view' });
      return;
    }

    if (action === 'groupBy') {
      const { operation } = context;
      if (operation == null) return;
      operation.status = 'inprogress';
      dispatch('changeOperation', { id, viewId, operation });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'view' });
      return;
    }

    if (action === 'resetView') {
      // resetView is a powerful destroyer - it is not stored as an operation - it wipes away all stored operations
      if (isGroupView) {
        dispatch('resetViewGroup', { id, viewId });
        // setting the loader
        dispatch('setPropertyForTable', { id, name: 'dataPullCompleteForColumnInfo', value: false });
        // saving and updating table
        dispatch('saveTableStateInDB', { id });
        dispatch('getNewBatchData', { id, viewId, level: 'view' });
        return;
      }

      headersForTable = gettersx.headersFromTableDock(id);
      dispatch('resetView', { id, viewId, headersForTable });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'view' });
    }

    if (action === 'resetTable') {
      // resetTable and all views - a powerful destroyer - it is not stored as an operation - it wipes away all stored operations
      // it does not delete any view - only resets them
      dispatch('resetTable', { id, userId: rootState.user.userId });
      const views = gettersx.views(id);
      headersForTable = gettersx.headersFromTableDock(id);
      Object.keys(views).forEach((v) => {
        if (v == null) return;
        dispatch('resetView', { id, viewId: v, headersForTable });
      });
      dispatch('saveTableStateInDB', { id });
      dispatch('getNewBatchData', { id, viewId, level: 'table' });
    }
  },
  changeStatusOfOps({ dispatch, getters: gettersx }, { id, viewId, from, to }) {
    if (gettersx.viewObject(id, viewId) == null) return;
    viewId = viewId ?? gettersx.currentViewId(id);

    const tableOperations = gettersx.tableOperations(id);
    const allOperations = gettersx.allOperations(id, viewId);

    tableOperations.forEach((op, idx) => {
      if (op == null || op.context == null) return;
      if (op.status === from) {
        tableOperations[idx] = {
          ...tableOperations[idx],
          status: to,
        };
      }
    });

    allOperations.forEach((op, idx) => {
      // if (op == null || op.context == null) return;
      if (op == null) return;
      if (op.status === from) {
        allOperations[idx] = {
          ...allOperations[idx],
          status: to,
        };
      }
    });
    dispatch('setPropertyForTable', { id, name: 'tableOperations', value: tableOperations });
    dispatch('setPropertyForView', { id, viewId, name: 'allOperations', value: allOperations });
  },
  toggleWrapCells({ dispatch }, { id, viewId }) {
    dispatch('togglePropertyInOutputs', { id, viewId, property: 'wrapCells' });
  },
  toggleColumnInfo({ dispatch }, { id, viewId }) {
    dispatch('togglePropertyInOutputs', { id, viewId, property: 'showColumnInfo' });
  },
  retrieveDfNameSimple({ getters: gettersx }, { id }) {
    // get code for table and clean it up (remove comments, extra lines etc)
    const code = gettersx.codeForTable(id);
    const codeLines = code.split('\n');
    const onlyCodeLines = helpers.getOnlyCodeLines(codeLines);
    return onlyCodeLines.slice(-1)[0];
  },
  // trying to extract df name for the given table id and a list of available data frames in memory
  retrieveDfName({ dispatch, getters: gettersx }, { id, dfList }) {
    // get code for table and clean it up (remove comments, extra lines etc)
    const code = gettersx.codeForTable(id);
    const codeLines = code.split('\n');
    const onlyCodeLines = helpers.getOnlyCodeLines(codeLines);
    const onlyCode = onlyCodeLines.join('\n');

    const lastIndexList: number[] = [];
    let flag = false;
    let result = null;

    // for each df in dfList (actual variables in memory) - see if it occurs in the code for this table
    dfList.forEach((d) => {
      const temp = helpers.getIndicesOf(d.name, onlyCode);
      if (temp.length > 0) {
        lastIndexList.push(temp.slice(-1)[0]);
        flag = true;
      } else {
        lastIndexList.push(-1);
      }
    });

    // if df not found - just return
    if (!flag) return;

    // if it does - find out which one is the last occuring dataframe - VERY HACKY
    const rev = lastIndexList.reverse();
    const indexOfMaxValue = rev.indexOf(Math.max(...rev));
    const trueIndexOfMaxValue = dfList.length - 1 - indexOfMaxValue;
    result = dfList[trueIndexOfMaxValue].name;
    dispatch('setPropertyForTable', { id, name: 'dfName', value: result });
    dispatch('saveTableStateInDB', { id });
  },
  // this is to help you directly set `name`, `nameOriginal`, `type`, `typeOriginal`
  // assumes ordering in value is the same as the ordering in the headers array in table
  // value is a list
  setHeaderPropertyForTable({ getters: gettersx, dispatch }, { id, name, value }) {
    const headers = gettersx.headersFromTableDock(id);
    if (headers == null || value == null) return;
    if (value.length !== headers.length) return;
    headers.forEach((col, idx) => {
      const newDict = {};
      newDict[name] = value[idx];
      headers[idx] = {
        ...headers[idx],
        ...newDict,
      };
    });
    dispatch('setPropertyForTable', { id, name: 'headers', value: headers });
  },
  // this is to help you directly set `visible`, `stats`, `plotData`, `colorConfig`
  // assumes ordering in value is the same as the ordering in the headers array in view
  // value is a list
  setHeaderPropertyForView({ getters: gettersx, dispatch }, { id, name, value, viewId = null }) {
    viewId = viewId ?? gettersx.currentViewId(id);
    const headers = gettersx.headers(id, viewId);
    if (headers == null || value == null) return;
    if (value.length !== headers.length) return;
    headers.forEach((col, idx) => {
      const newDict = {};
      newDict[name] = value[idx];
      headers[idx] = {
        ...headers[idx],
        ...newDict,
      };
    });
    dispatch('setPropertyForView', { id, viewId, name: 'headers', value: headers });
  },
  saveTableStateInDB({ dispatch }, { id }) {
    dispatch('updateCodeForTable', { id });
    dispatch('modernPages/savePageInDB', { pageId: id }, { root: true });
  },
  getTableStats({ state: statex, getters: gettersx, rootState }, { id, viewId = null }) {
    if (gettersx.viewObject(id, viewId) == null) return;

    viewId = viewId ?? gettersx.currentViewId(id);
    const tableInfo = gettersx.tableInfoForView(id, viewId);
    const fullCode = tableKernelFunctions.fullCodeDelayed(tableInfo.viewDFName);
    statex.dolphynTableCode = {
      ...statex.dolphynTableCode,
      key: statex.dolphynTableCode.key + 1,
      context: {
        viewId,
      },
      id,
      type: 'tableStats',
      code: fullCode,
      pageId: rootState.modernPages.currPageId,
    };
  },
  async updateCodeForTableDynamic({ state: statex, getters: gettersx, rootState, dispatch }, { id }) {
    // run through every op
    // if a dynamic op is found, get that new data and update table code cleanly again
    // at the end, save table state in db (that method calls the update code for tabe static function and saves in db)
    const tableOperations = gettersx.tableOperations(id);
    const compositeObjectForColumns = gettersx.composite(id);
    const headerStatusList = gettersx.headerStatus(id);
    const headerIDList = gettersx.headerIDs(id);
    const totalRows = gettersx.totalRows(id);
    // const ops = await tableOperationFunctions.updateTableOperationsDynamically({ tableOperations, compositeObjectForColumns, headerStatusList, headerIDList, totalRows }, id);
    const ops = [];
    ops.forEach((operation) => {
      dispatch('changeTableOperation', { id, operation });
    });
    dispatch('modernPages/savePageInDB', { pageId: id }, { root: true });
    dispatch('saveTableStateInDB', { id });
  },
  getNewBatchData({ state: statex, getters: gettersx, rootState }, { id, viewId = null, level = 'table' }) {
    if (gettersx.viewObject(id, viewId) == null) return;

    viewId = viewId ?? gettersx.currentViewId(id);
    // console.log(`getting new batch data for ${viewId}`);
    const tableInfo = gettersx.tableInfoForView(id, viewId);

    const currPageNum = gettersx.currPageNum(id, viewId);
    const rowsPerPage = gettersx.rowsPerPage(id, viewId);
    const batchIndices = gettersx.batchIndices(id, viewId);

    const { start, end } = tableCodeFunctions.getBatchIndices(currPageNum, rowsPerPage, batchIndices.start, batchIndices.end);
    let fullCode = tableKernelFunctions.fullCode('', tableInfo.codeForFilterSort, tableInfo.viewDFName, start, end + 1);
    if (level === 'table') {
      const codeToRecreateTable = `${tableInfo.codeForTableIngestion}\n${tableInfo.codeForTableOperations}`;
      fullCode = tableKernelFunctions.fullCode(codeToRecreateTable, tableInfo.codeForFilterSort, tableInfo.viewDFName, start, end + 1);
    }

    statex.dolphynTableCode = {
      ...statex.dolphynTableCode,
      key: statex.dolphynTableCode.key + 1,
      context: {
        viewId,
        batchIndices: { start, end },
      },
      id,
      type: 'tableOps',
      code: fullCode,
      pageId: rootState.modernPages.currPageId,
    };
  },
  forceTableStateUpdate({ dispatch }, { id, level = 'table' }) {
    dispatch('saveTableStateInDB', { id });
    dispatch('getNewBatchData', { id, level });
  },
  updateResultsFromKernel({ getters: gettersx, dispatch }, { id, viewId, kernelData }) {
    // console.log('%c update results from socket', 'color: red');
    // console.log({ id, viewId });
    if (gettersx.viewObject(id, viewId) == null) return;

    viewId = viewId ?? gettersx.currentViewId(id);
    // console.log(`updating results for view ${viewId}`);
    if (viewId == null) return;

    dispatch('updateResults', { id, viewId, incomingdata: kernelData });
  },
  updateResults({ commit, getters: gettersx, dispatch, rootState }, { id, viewId, incomingdata }) {
    const t1 = performance.now();
    const viewType = gettersx.viewType(id, viewId);
    const isGroupView = viewType === 'group';

    let anyDataChanged = false;

    const {
      batchTableData,
      batchIndices,
      filteredRows,
      headerStats,
      headerPlotData,
      // rawString,
      headerList,
      headerType,
    } = incomingdata;

    if (batchIndices != null) {
      if (!isEqual(batchIndices, gettersx.viewObject(id, viewId).batchIndices)) {
        dispatch('setPropertyForView', { id, viewId, name: 'batchIndices', value: batchIndices });
        anyDataChanged = true;
      }
    }
    if (filteredRows != null) {
      if (!isEqual(filteredRows, gettersx.viewObject(id, viewId).filteredRows)) {
        dispatch('setPropertyForView', { id, viewId, name: 'filteredRows', value: filteredRows });
        anyDataChanged = true;
      }
    }
    if (batchTableData != null) {
      if (!isEqual(batchTableData, gettersx.viewObject(id, viewId).batchTableData)) {
        dispatch('setPropertyForView', { id, viewId, name: 'batchTableData', value: batchTableData });
        anyDataChanged = true;
      }
    }
    const t2 = performance.now();

    if (isGroupView && headerList != null) {
      // console.log('headerList for group incoming');
      if (!isEqual(headerList, gettersx.headerList(id, viewId))) {
        // console.log('updating headerList for group');
        const result: tableColumnDict[] = [];
        headerList.forEach((name, idx) => {
          const tempDict = {
            id: helpers.guid(),
            name,
            nameOriginal: name,
            type: headerType[idx],
            typeOriginal: headerType[idx],
            origin: 'fromGroup',
            creatorId: rootState.user.userData.userId,
            visible: true,
            colorConfig: tableFunctions.headerColorDefault,
            stats: headerStats[idx],
            plotData: headerPlotData[idx],
            width: idx === 0 ? 70 : 180,
          };
          result.push(tempDict);
        });
        dispatch('setPropertyForView', { id, viewId, name: 'headers', value: result });
        anyDataChanged = true;
      }
    }
    if (isGroupView && headerType != null) {
      if (!isEqual(headerType, gettersx.headerType(id, viewId))) {
        dispatch('setHeaderPropertyForView', { id, viewId, name: 'type', value: headerType });
        dispatch('setHeaderPropertyForView', { id, viewId, name: 'typeOriginal', value: [...headerType] });
        anyDataChanged = true;
      }
    }

    if (!isGroupView && headerList != null) {
      // we are guranteed that column names are unique
      // this will help us in carefully tracking column name changes (rename, add or delete)
      // and cleanly maintaining ids for it

      // console.log('headerList for non group views incoming');
      const currentHeaderList = gettersx.headerListFromTableDock(id);
      // console.log(JSON.parse(JSON.stringify(currentHeaderList)));
      // console.log(JSON.parse(JSON.stringify(headerList)));
      if (!isEqual(headerList, currentHeaderList)) {
        // track if column length has changed
        // this code is run per operation - we will be able to control the changes tightly
        const isColumnLengthSame = headerList.length === currentHeaderList.length;

        const resultForTable: tableColumnDict[] = [];
        const resultForView: tableColumnDict[] = [];

        const headersForTable = gettersx.headersFromTableDock(id);
        const headersForView = gettersx.headers(id);
        headerList.forEach((newName, index) => {
          let tempIndex = currentHeaderList.indexOf(newName);

          // if name found in exisitng list - just add its corresponding header object
          if (tempIndex >= 0) {
            resultForTable.push(headersForTable[tempIndex]);
            resultForView.push(headersForView[tempIndex]);
            return;
          }

          // if name not found - check if column length has remained the same
          // if it has - this means the column name was changed for one of the columns
          // we just need to find its corresponding header
          if (isColumnLengthSame) {
            const tableOperations = gettersx.tableOperations(id);
            const columnRenameOps = tableOperations.filter((op) => op.name === 'changeColumnName');
            if (columnRenameOps.length > 0) {
              // check if newName was the last changed value
              const lastOp = columnRenameOps.slice(-1)[0];
              const { value, oldValue } = lastOp;
              tempIndex = currentHeaderList.indexOf(oldValue);
              // we need newName to be equal to value and oldValue to be actually present in the currentHeaderLsit
              // for us to use this existing index
              if (value === newName && tempIndex >= 0) {
                resultForTable.push(headersForTable[tempIndex]);
                resultForView.push(headersForView[tempIndex]);
                return;
              }
            }
          }

          // ok we tried and simply couldnt find this column or its previous name in the current header list
          // so we are going to add a new column for this with a new id

          // first we try to retrive the id - we can do this by looking at tableops - if that doesn't work, we assign a null id
          const tableOps = gettersx.tableOperations(id);
          const addColumnOps = tableOps.filter((op) => op.name === 'addColumn');
          const relevantAddColumnOp = addColumnOps.filter((op) => op.context?.newColumn?.name === headerList[index]).slice(-1)[0];
          const idToAdd = relevantAddColumnOp?.context?.newColumn?.id ?? helpers.guid();

          const tempDictForTable = {
            id: idToAdd,
            name: headerList[index],
            nameOriginal: headerList[index],
            type: headerType[index],
            typeOriginal: headerType[index],
            origin: 'fromTransforms',
            creatorId: rootState.user.userData.userId,
            visible: true,
            colorConfig: tableFunctions.headerColorDefault,
            stats: headerStats[index],
            plotData: headerPlotData[index],
          };
          const tempDictForView = {
            id: tempDictForTable.id,
            visible: true,
            colorConfig: tableFunctions.headerColorDefault,
            stats: headerStats[index],
            plotData: headerPlotData[index],
            width: 180,
          };
          resultForTable.push(tempDictForTable);
          resultForView.push(tempDictForView);
        });

        // console.log('****');
        // console.log(JSON.parse(JSON.stringify(resultForTable)));
        // time to save these new headers arrays
        dispatch('setPropertyForTable', { id, name: 'headers', value: resultForTable });
        dispatch('setPropertyForView', { id, viewId, name: 'headers', value: resultForView });
        anyDataChanged = true;
      }
    }
    const t3 = performance.now();

    if (!isGroupView && headerType != null) {
      const currentHeaderType = gettersx.headerTypeFromTableDock(id, viewId);
      if (!isEqual(headerType, currentHeaderType)) {
        dispatch('setHeaderPropertyForTable', { id, name: 'type', value: headerType });
      }
    }
    const t4 = performance.now();

    if (headerStats != null) {
      if (!isEqual(headerStats, gettersx.headerStats(id, viewId))) {
        dispatch('setHeaderPropertyForView', { id, viewId, name: 'stats', value: headerStats });
        anyDataChanged = true;
      }
    }
    const t5 = performance.now();

    if (headerPlotData != null) {
      dispatch('setPropertyForTable', { id, name: 'dataPullCompleteForColumnInfo', value: true });
      // dispatch('incrementColumnKeyByFixedAmount', { id, amount: 100 });
      if (!isEqual(headerPlotData, gettersx.headerPlotData(id, viewId))) {
        // console.log('headerPlotData has changed');
        dispatch('setHeaderPropertyForView', { id, viewId, name: 'plotData', value: headerPlotData });
        // updating column key so that columnInfo component can update charts
        dispatch('incrementColumnKeyByFixedAmount', { id, amount: 100 });
        anyDataChanged = true;
      }
    }
    const t6 = performance.now();
    // if (rawString != null) {
    //   if (!isEqual(rawString, gettersx.outputs(id).rawString)) {
    //     dispatch('setPropertyForTable', { id, name: 'rawString', value: rawString });
    //     anyDataChanged = true;
    //   }
    // }
    if (anyDataChanged) {
      dispatch('saveTableStateInDB', { id });
    } else {
      dispatch('saveTableStateInDB', { id });
    }
    const t7 = performance.now();
    // console.log({
    //   d1: t2 - t1,
    //   d2: t3 - t2,
    //   d3: t4 - t3,
    //   d4: t5 - t4,
    //   d5: t6 - t5,
    //   d6: t7 - t6,
    // });
  },
  // we increment column key by amount incrementColumnKey - because without this - the column plots dont get redrawn
  incrementColumnKeyByFixedAmount({ dispatch, state: statex, getters: gettersx }, { id, amount }) {
    let newUpdateValue = gettersx.outputs(id).incrementColumnKey;
    if (newUpdateValue != null) {
      newUpdateValue += amount;
    } else {
      newUpdateValue = amount;
    }
    dispatch('setPropertyForTable', { id, name: 'incrementColumnKey', value: newUpdateValue });
  },
  updateChartInfo({ dispatch }, { id, value, options }) {
    dispatch('setPropertyForChart', { id, name: 'chartInfo', value });
    dispatch('setPropertyForChart', { id, name: 'chartOptions', value: options });
    dispatch('saveChartStateInDB', { id });
    dispatch('getNewChartData', { id });
  },
  updateChartType({ dispatch }, { id, value, option }) {
    dispatch('setPropertyForChart', { id, name: 'chartType', value });
    dispatch('setPropertyForChart', { id, name: 'chartTypeOption', value: option });
    dispatch('saveChartStateInDB', { id });
    dispatch('getNewChartData', { id });
  },
  saveChartStateInDB({ dispatch }, { id }) {
    dispatch('modernPages/savePageInDB', { pageId: id }, { root: true });
  },
  getNewChartData({ getters: gettersx, rootState }, { id }) {
    const dataId = gettersx.dataId(id);
    const chartInfo = gettersx.chartInfoVuex(id);
    const chartType = gettersx.chartType(id);
    const chartOptions = gettersx.chartOptions(id);
    const chartTypeOption = gettersx.chartTypeOption(id);
    const tableInfo = gettersx.tableInfo(dataId);

    const u = rootState.user.userData;
    const outputs = {
      tableInfo,
      chartInfo,
      chartType,
      chartOptions,
      chartTypeOption,
    };
    // should build code and query kernel - just like for tables
    // DEBT
  },
  updateDataIdForChart({ dispatch, state: statex }, { id, name, parentId }) {
    // let result = id;
    // Object.keys(statex.allTables).forEach((k) => {
    //   if (k === id) return;
    //   if (statex.allTables[k].dfName === name && statex.allTables[k].parentId === parentId) {
    //     result = k;
    //   }
    // });
    // DEBT - digure out the right way to handle this - for now - charts are NOT mapped to any existing table
    // console.log('inside update data id for chart');
    // console.log({ id, name, parentId });
    const result = id;
    dispatch('setPropertyForTable', { id, name: 'dataId', value: result });
    return result;
  },
  createNewView({ dispatch, state: statex, getters: gettersx }, { id, viewId, viewType, name }) {
    // console.log('creating new view');
    // console.log({ id, viewId, name });
    // id is Table Id, viewId is the ID of the view
    if (typeof viewId !== 'string') return;
    if (viewId !== statex.defaultViewId && viewId.length !== 32) return;
    if (viewId == null) return;
    if (viewId === 'null' || viewId === 'undefined') return;

    // 2 viewTypes possible - table or group
    if (viewType == null) {
      viewType = 'table';
    }

    // getting the view Object for the default view
    const sourceViewObject = gettersx.viewObject(id, statex.defaultViewId);
    // const tableObject = gettersx.outputs(id);

    // headerStatus - setting all columns to true
    // headerColorConfig - setting all columns to default
    // ideally this should come from a clean storage in the Table state
    const headersForTable = gettersx.headersFromTableDock(id);

    // for now, we use total rows, filtered rows and batch table data of default view as the starting point for the new view
    // because the forceTableStateUpdate function cleans them up anyway
    // but ideally - we should initiate them with the factory state of the table
    // we also use headerType, headerList and headerListOriginal from the default view
    const dt = Date();
    let viewObject = {
      ...sourceViewObject,
      id: viewId,
      viewType,
      name,
      meta: {
        createdAt: dt,
        updatedAt: dt,
      },
      sourceId: id,
      viewDFName: '',

      currPageNum: 1,
      rowsPerPage: 25,
      batchIndices: {
        start: 0,
        end: 99,
      },

      allOperations: [],

      wrapCells: false,
      showColumnInfo: true,

      headers: tableFunctions.createHeadersForView({}, headersForTable),
    };
    // group view will have headers key that includes all info
    if (viewType === 'group') {
      const newHeaders: tableColumnDict[] = [];
      headersForTable.forEach((col, idx) => {
        newHeaders.push({
          ...col,
          ...viewObject.headers[idx],
          width: idx === 0 ? 70 : 180,
        });
      });
      const oldOpsToCopy = sourceViewObject.allOperations.filter((op) => ['filter', 'groupBy'].includes(op.name));
      viewObject = {
        ...viewObject,
        headers: [...newHeaders],
        // allOperations: [JSON.parse(JSON.stringify(tableFunctions.defaultGroupOperation))],
        allOperations: [...oldOpsToCopy, JSON.parse(JSON.stringify(tableFunctions.defaultGroupOperation))],
      };
    }
    dispatch('addView', { id, viewId, viewObject });
  },
  removeView({ dispatch }, { id, viewId }) {
    dispatch('removeViewCore', { id, viewId });
    dispatch('saveTableStateInDB', { id });
  },
  setCurrentView({ dispatch }, { id, viewId }) {
    dispatch('setPropertyForTable', { id, name: 'currentViewId', value: viewId });
  },
  duplicateView({ dispatch, getters: gettersx }, { id, viewId, from }) {
    // id is Table id, viewId is id of view being created, from is id of view from which to duplicate
    const sourceViewObject = gettersx.viewObject(id, from);
    const dt = Date();
    const viewObject = {
      ...sourceViewObject,
      id: viewId,
      name: `Copy of ${sourceViewObject.name}`,
      meta: {
        createdAt: dt,
        updatedAt: dt,
      },
      viewDFName: '',
    };
    dispatch('addView', { id, viewId, viewObject });
  },
  buildCodeForTableOperations({ getters: gettersx }, { id }) {
    return tableCodeFunctions.buildCodeForTableOperations(gettersx, id);
  },
  updateCodeForTable({ getters: gettersx, dispatch }, { id }) {
    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    tempDict.codeForTableOperations = tableCodeFunctions.buildCodeForTableOperations(gettersx, id);
    tempDict.codeForTableIngestion = tableCodeFunctions.getCodeForIngestion(gettersx.codeForTable(id));

    const tempDictForView = cloneDeep(gettersx.tableInfoForView(id));
    tempDict.codeForFilterSort = tempDictForView.codeForFilterSort;

    const codeToRecreateTable = `${tempDict.codeForTableIngestion}\n${tempDict.codeForTableOperations}`;
    const fullCode = tableKernelFunctions.fullCode(codeToRecreateTable, tempDict.codeForFilterSort, tempDictForView.viewDFName);
    tempDict.fullCode = fullCode;
    tempDict.codeToRecreateTable = codeToRecreateTable;

    // console.log(tempDict.fullCode);
    // console.log(tempDict.codeToRecreateTable);

    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  updateCodeForChart({ getters: gettersx, dispatch }, { id, code }) {
    const value = code;
    dispatch('setPropertyForChart', { id, name: 'codeForChart', value });
    dispatch('saveChartStateInDB', { id });
  },
  updateDataForChart({ getters: gettersx, dispatch }, { id, data }) {
    const value = data;
    dispatch('setPropertyForChart', { id, name: 'dataForChart', value: data });
    dispatch('saveChartStateInDB', { id });
  },
  defineCompositeColumn({ getters: gettersx, dispatch, rootGetters }, { pageId, id, data }) {
    const tempDict = rootGetters['modernPages/outputs'](pageId);
    const newDict = {};
    newDict[id] = data;
    tempDict.composite = {
      ...tempDict.composite,
      ...newDict,
    };
    dispatch('modernPages/updateOutputs', { pageId, outputs: tempDict }, { root: true });
  },
  updateCompositeColumn({ getters: gettersx, dispatch, rootGetters }, { pageId, id, data }) {
    const tempDict = rootGetters['modernPages/outputs'](pageId);
    const newDict = {};
    newDict[id] = {
      ...tempDict.composite[id],
      ...data,
    };
    tempDict.composite = {
      ...tempDict.composite,
      ...newDict,
    };
    dispatch('modernPages/updateOutputs', { pageId, outputs: tempDict }, { root: true });
  },
  updateCompositeCell({ getters: gettersx, dispatch, rootGetters }, { pageId, columnId, rowIdx, value }) {
    const tempDict = rootGetters['modernPages/outputs'](pageId);
    tempDict.composite[columnId].data[rowIdx] = value;
    dispatch('modernPages/update', { pageId, keyPath: ['properties', 'outputs', 'composite', columnId, 'data', rowIdx], newValue: value }, { root: true });
  },
  resetTable({ getters: gettersx, dispatch }, { id, userId }) {
    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    tempDict.tableOperations = [];
    const headerList = tempDict.originalHeaderNames;
    const headerType = tempDict.originalHeaderTypes;
    tempDict.headers = tableFunctions.createHeadersForTable({ headerList, headerType }, userId);
    tempDict.originalHeaderIDs = tempDict.headers.map((x) => x.id);
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  resetView({ getters: gettersx, dispatch }, { id, viewId, headersForTable }) {
    // does not yet revert some actions like
    // changeColumnName, changeColumnType, deleteColumn
    const newDict = {};
    newDict[viewId] = cloneDeep(gettersx.tableInfoFromPages(id).views?.[viewId]);
    // const newHeaders = newDict[viewId].headers.map((col) => ({
    //   ...col,
    //   visible: true,
    //   colorConfig: JSON.parse(JSON.stringify(tableFunctions.headerColorDefault)),
    // }));
    // newDict[viewId].headers = [...newHeaders];
    newDict[viewId].headers = tableFunctions.createHeadersForView({}, headersForTable);

    newDict[viewId].allOperations = [];
    newDict[viewId].showColumnInfo = true;
    newDict[viewId].wrapCells = false;
    newDict[viewId].currPageNum = 1;
    newDict[viewId].rowsPerPage = 25;

    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    tempDict.views = {
      ...tempDict.views,
      ...newDict,
    };
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  resetViewGroup({ getters: gettersx, dispatch }, { id, viewId }) {
    // does not yet revert some actions like
    // changeColumnName, changeColumnType, deleteColumn
    const newDict = {};
    newDict[viewId] = cloneDeep(gettersx.tableInfoFromPages(id).views?.[viewId]);
    const newHeaders = newDict[viewId].headers.map((col) => ({
      ...col,
      visible: true,
      colorConfig: JSON.parse(JSON.stringify(tableFunctions.headerColorDefault)),
    }));
    newDict[viewId].headers = [...newHeaders];

    const groupOperations = newDict[viewId].allOperations.filter((op) => op.name === 'groupBy');
    const lastGroupOperation = groupOperations.slice(-1)[0];
    if (lastGroupOperation == null) {
      newDict[viewId].allOperations = [];
    } else {
      const idxLastGroupOperation = newDict[viewId].allOperations.map((op) => op.key).indexOf(lastGroupOperation.key);
      const updatedLastGroupOperation = JSON.parse(JSON.stringify(tableFunctions.initializedGroupOperation));
      updatedLastGroupOperation.key = lastGroupOperation.key;
      const newOperations = [...newDict[viewId].allOperations.slice(0, idxLastGroupOperation), updatedLastGroupOperation];
      newDict[viewId].allOperations = [...newOperations];
    }

    newDict[viewId].showColumnInfo = true;
    newDict[viewId].wrapCells = false;
    newDict[viewId].currPageNum = 1;
    newDict[viewId].rowsPerPage = 25;

    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    tempDict.views = {
      ...tempDict.views,
      ...newDict,
    };
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  togglePropertyInOutputs({ getters: gettersx, dispatch }, { id, viewId, property }) {
    const newDict = {};
    newDict[viewId] = cloneDeep(gettersx.tableInfoFromPages(id).views?.[viewId]);
    if (newDict[viewId][property] == null) {
      newDict[viewId][property] = true;
    }
    newDict[viewId][property] = !newDict[viewId][property];

    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    tempDict.views = {
      ...tempDict.views,
      ...newDict,
    };
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  setPropertyForTable({ getters: gettersx, dispatch }, { id, name, value }) {
    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    tempDict[name] = value;
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  setPropertyForChart({ getters: gettersx, dispatch }, { id, name, value }) {
    const tempDict = cloneDeep(gettersx.chartInfoFromPages(id));
    tempDict[name] = value;
    dispatch('modernPages/updateOutputs', { pageId: id, outputs: tempDict }, { root: true });
  },
  setPropertyForView({ getters: gettersx, dispatch }, { id, name, value, viewId = null }) {
    const newViewId = viewId ?? gettersx.currentViewId(id);
    const newDict = {};
    newDict[newViewId] = cloneDeep(gettersx.tableInfoFromPages(id).views?.[newViewId]);

    const shortDict = {};
    shortDict[name] = value;

    newDict[newViewId] = {
      ...newDict[newViewId],
      ...shortDict,
    };

    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    tempDict.views = {
      ...tempDict.views,
      ...newDict,
    };
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  addView({ getters: gettersx, dispatch }, { id, viewId, viewObject }) {
    const viewDict = {};
    viewDict[viewId] = viewObject;

    const tempDict = gettersx.tableInfoFromPages(id);
    tempDict.views = {
      ...tempDict.views,
      ...viewDict,
    };
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict }, { root: true });
  },
  removeViewCore({ getters: gettersx, dispatch }, { id, viewId }) {
    if (gettersx.outputs(id).views == null) return;
    const tempDict = cloneDeep(gettersx.tableInfoFromPages(id));
    delete tempDict.views?.[viewId];
    dispatch('modernPages/updateTableInfo', { pageId: id, tableInfo: tempDict, replace: true }, { root: true });
  },
};

const mutations = {};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
