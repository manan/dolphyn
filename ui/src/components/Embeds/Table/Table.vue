<template>
  <div
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
  >
    <div :style="xerContainerStyleCustom">
      <div :style="headerStyle">
        <div v-if="!isDisplayOnly && showTitle" :style="titleContainerStyle">
          <div :style="titleStyle">{{ tableTitle }}</div>
        </div>
        <div v-if="!isDisplayOnly">
          <SourceButton
            placeholder='Select a source'
            :name="tableTitle"
            :icon="tableIcon"
            :disabled="false"
            :hideDownButton="isTableFromQuery"
            @click.stop="showTableSources($event)"
            @contextmenu.prevent.stop="showTableSources($event)"
            ref="selectDF"
          />
        </div>
        <div v-if="hasViewsLocal" :style="{ transform: 'translateY(1px)' }">
          <SourceButton
            :name="viewObjectLocal.name"
            :icon="iconForView"
            @click.stop="toggleView($event)"
            @contextmenu.prevent.stop="toggleView($event)"
          />
        </div>
        <transition name="fade">
          <div v-if="showViewAdd" :style="{ transform: 'translateY(1px)' }">
            <Button
              title="Add a view"
              :isSubtitle="true"
              :leftIcon="{
                icon: plusIcon,
                isSecondary: true,
              }"
              :tooltip="tooltips.views"
              @click.stop="addView($event)"
              @contextmenu.prevent.stop="addView($event)"
            />
          </div>
        </transition>
        <transition name="fade">
          <div v-if="showRefreshButton && false" :style="{ transform: 'translateY(1px)' }">
            <Button
              title=""
              :isSubtitle="true"
              :leftIcon="{
                icon: refreshIcon,
                isSecondary: true,
              }"
              :tooltip="tooltips.refresh"
              @click.stop="refreshTableDynamic()"
              @contextmenu.prevent.stop="refreshTableDynamic()"
            />
          </div>
        </transition>
        <transition name="fade">
          <div v-if="showTableActions" :style="tableMenuContainerStyle">
            <Button
              v-if="!isDisplayOnly && showGroupButton && canEdit && !showEmptyTable"
              title="Group"
              :isSubtitle="true"
              :purpose="'secondary'"
              @click.stop="groupByView($event)"
              @contextmenu.prevent.stop="groupByView($event)"
              ref="groupByButton"
            />
            <Button
              v-if="!isDisplayOnly && canEdit && !showEmptyTable"
              title="Columns"
              :purpose="areColumnsToggled ? 'secondary' : 'normal'"
              :isSubtitle="true"
              @click.stop="columnView($event)"
              @contextmenu.prevent.stop="columnView($event)"
              ref="columnsButton"
            />
            <Button
              v-if="!isDisplayOnly && canEdit && !showEmptyTable"
              title="Filter"
              :purpose="isFilterSelected ? 'secondary' : 'normal'"
              :isSubtitle="true"
              @click.stop="sortFilterView($event, false)"
              @contextmenu.prevent.stop="sortFilterView($event, false)"
              ref="filterButton"
            />
            <Button
              v-if="!isDisplayOnly && canEdit && !showEmptyTable"
              title="Sort"
              :purpose="isSortSelected ? 'secondary' : 'normal'"
              :isSubtitle="true"
              @click.stop="sortFilterView($event, true)"
              @contextmenu.prevent.stop="sortFilterView($event, true)"
              ref="sortButton"
            />
            <Button
              :leftIcon="{
                icon: searchIcon,
                isSecondary: true,
              }"
              :isSubtitle="true"
              @click.stop="clickOnSearch()"
            />
            <Input
              v-if="showSearchInput"
              :focused="showSearchInput"
              placeholder="Type to search..."
              v-model="searchQuery"
              :hasCloseButton="true"
              :isTransparent="true"
              @did-blur="blurSearchInput()"
            />
            <Button
              :tooltip="tooltips.moreMenu"
              :leftIcon="{
                icon: moreIcon,
                isSecondary: true,
              }"
              :isSubtitle="true"
              @click.stop="moreMenu($event)"
              @contextmenu.prevent.stop="moreMenu($event)"
            />
          </div>
        </transition>
      </div>
    </div>
    <div v-if="showEmptyTable" :style="dataSourceNotSelectedStyle">
      Table component. Select a data source to view table.
    </div>
    <LoaderCircle
      v-else-if="loadingContent"
      :size="12"
    />
    <div v-else-if="errorMessage.length > 0" :style="emptyStyle">
      {{ errorMessage }}
    </div>
    <div v-else-if="tableData.length <= 1" :style="emptyStyle">
      Data not found. Try changing some inputs/filters.
    </div>
    <TableVirtualScrollerGrid
      v-else
      :tableData="tableData"
      :id="id"
      :showAddColumn="showAddColumn"
      :showIndex="showIndex"
      :style="scrollerStyle"
      :paddingForTable="paddingForTable"
      :colNamesForDraggable="colNamesForDraggable"
      :blockActive="blockActive"
      :columnIcons="columnIcons"
      :logoIcons="logoIcons"
      :isCompositeList="isCompositeList"
      :columnUniqueValues="columnUniqueValues"
      :widthsForView="widthsForView"
      :forceLoadingContentList="forceLoadingContentList"
      :formatsForView="formatsForView"
      :headerTypeList="headerTypeList"
      class="dolphyn-scrollable"
      @show-column-menu="showColumnMenu($event)"
      @clicked-add-column="clickedAddColumn($event)"
      @clicked-on-cell="handleClickOnCell($event)"
    />
    <div :style="xerContainerStyleCustom" v-if="!showEmptyTable">
      <div :style="footerStyle">
        <div :style="recordsStyle">{{ tableCurrentRows }} {{rowsSuffix}}</div>
        <div :style="paginationContainerStyle" v-if="showPagination">
          <Button
            :hasBorder="true"
            :size="'small'"
            :leftIcon="{
              icon: backIcon,
            }"
            :style="pageLeftButtonStyle"
            @click.stop='reducePageNum'
            @contextmenu.prevent.stop="reducePageNum"
          />
          <Button
            :style="currPageButtonStyle"
            :title="currPageText"
            :size="'small'"
            :hasBorder="true"
            @click.stop="showPaginationPopup($event)"
            @contextmenu.prevent.stop="showPaginationPopup($event)"
          />
          <Button
            :hasBorder="true"
            :size="'small'"
            :leftIcon="{
              icon: forwardIcon,
            }"
            :style="pageRightButtonStyle"
            @click.stop='increasePageNum'
            @contextmenu.prevent.stop="increasePageNum"
          />
        </div>
        <!-- <div
          :style="resultIconContainerStyle"
          v-if="interruptActionsFlag && tableDfMessage.length > 0"
        >
          <img :style="iconStyle" :src="imgSrcPath(resultIcon)" />
        </div>
        <div :style="calloutStyle" v-if="interruptActionsFlag && tableDfMessage.length > 0">
          <div>{{ tableDfMessage }}</div>
        </div> -->
        <!-- <ProgressBar
          v-if="queriesTotal !== 0"
          :width="120"
          :height="15"
          :amountDone="queriesDone"
          :amountTotal="queriesTotal"
        />
        <div :style="{width: '150px'}">
          {{ queriesProcessedMessage }}
        </div> -->
        <div v-if="false">
          <ValueButton
            keyName="ID"
            :value='id'
          />
        </div>
        <!-- <div>
          <ValueButton
            keyName="Columns"
            :value='tableTotalColumns'
          />
        </div> -->
        <Button
          :leftIcon="{
            icon: downloadIcon,
            isSecondary: true,
          }"
          :isSubtitle="true"
          :tooltip="tooltips.download"
          @click.stop="downloadDataFile()"
          @contextmenu.prevent.stop="downloadDataFile()"
        />
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-await-in-loop */
/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-useless-escape */

import Fuse from 'fuse.js';
import { mapGetters } from 'vuex';
import { isEqual, uniq } from 'lodash';
import * as helpers from '@/helpers/commonFunctions';
import * as tableFunctions from '@/helpers/tableFunctions';
import * as tableCodeFunctions from '@/helpers/tableCodeFunctions';
import * as constants from '@/utilities/constants';
import * as importAPI from '@/apis/import';
import * as logger from '@/utilities/logger';

import global from '@/global/global';

import ValueButton from '@/components/Common/Button/ValueButton.vue';
import Button from '@/components/Common/Button/Button.vue';
import SourceButton from '@/components/Common/Button/SourceButton.vue';

import LoaderCircle from '@/components/Common/LoaderCircle.vue';
import Input from '@/components/Common/Input.vue';
// import ProgressBar from '@/components/Common/Table/Views/ProgressBar.vue';

import * as mapToTable from '@/logic/paneMenu/mapToTable';
import * as apiFormHandlers from '@/logic/paneMenu/apiFormHandlers';
import * as routinesForAPIQueries from '@/logic/paneMenu/routinesForAPIQueries';

import * as insertMenu from '@/utilities/insertMenu';

import downloadIcon from '@/assets/icons/icon-download.svg';
import plusIcon from '@/assets/icons/icon-plus.svg';
import refreshIcon from '@/assets/icons/icon-refresh.svg';
import moreIcon from '@/assets/icons/icon-more.svg';
import backIcon from '@/assets/icons/icon-chevron-left.svg';
import forwardIcon from '@/assets/icons/icon-chevron-right.svg';
import tableIcon from '@/assets/icons/icon-table.svg';
import csvIcon from '@/assets/icons/icon-csv.svg';
import groupIcon from '@/assets/icons/icon-group.svg';
import searchIcon from '@/assets/icons/icon-search.svg';

import TableVirtualScrollerGrid from './TableVirtualScrollerGrid.vue';

import * as tableActions from '@/logic/tableHelpers/tableActions';
import * as tableConfig from '@/logic/tableHelpers/tableConfig';
import * as tableStyleHelpers from '@/logic/tableHelpers/tableStyleHelpers';
import * as tableMetadata from '@/logic/tableHelpers/tableMetadata';

export default {
  name: 'Table',
  inject: ['global'],
  components: {
    ValueButton,
    Button,
    SourceButton,
    LoaderCircle,
    TableVirtualScrollerGrid,
    Input,
    // ProgressBar,
  },
  props: {
    id: String,
    asPage: {
      type: Boolean,
      default: false,
    },
    isDisplayOnly: {
      type: Boolean,
      default: false,
    },
    runId: {
      type: String,
    },
    blockActive: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      showSearchInput: false,
      searchQuery: '',
      forceLoadingContentList: {},
      dataFromTableProbe: [],
      activeCell: { row: 0, col: 0 },
      queriesProcessedMessage: '',
      queriesDone: 0,
      queriesTotal: 0,
      errorForTableOps: '',
      tempTransformColumn: {
        title: 'col_0',
        name: 'col_0',
        type: 'String',
        key: helpers.guid(),
        id: helpers.guid(),
        stats: [],
        plotData: {
          labels: [],
          values: [],
        },
      },
      tempTransformColumnPos: -1,
      errorMessage: '',
      showTitle: false,
      inputVal: '1',
      hovering: false,
      hoverOverride: false,
      tooltips: tableConfig.tableTooltips,
      downloadIcon,
      plusIcon,
      refreshIcon,
      moreIcon,
      backIcon,
      forwardIcon,
      tableIcon,
      groupIcon,
      csvIcon,
      searchIcon,
      ...tableStyleHelpers.tableStyleObject,
    };
  },
  computed: {
    ...mapGetters('modernTables', ['tableDataForPageWithSearch', 'currPageNum']),
    ...mapGetters('modernTables', ['headerList', 'headerStatus', 'headerType', 'headersFromTableDock']),
    ...mapGetters('modernTables', ['totalRows', 'rowsPerPage', 'filteredRows']),
    ...mapGetters('modernTables', ['codeForView', 'codeForTable', 'codeForTableOperations']),
    ...mapGetters('modernTables', ['incrementColumnKey', 'dfName', 'filterOperations', 'sortOperations', 'wrapCells']),
    ...mapGetters('modernTables', ['dataPullCompleteForColumnInfo', 'showColumnInfo']),
    ...mapGetters('modernTables', ['headerColorConfig', 'headerStatsForColumn', 'headerIDs', 'columnsForView']),
    ...mapGetters('modernTables', ['allOperations', 'tableOperations', 'viewType', 'batchIndices', 'origin']),
    ...mapGetters('modernTables', ['views', 'hasViews', 'currentViewId', 'viewObject', 'defaultViewId']),
    ...mapGetters('modernTables', ['headerListFromTableDock', 'headerListOriginalFromTableDock', 'headerTypeRepresented']),
    ...mapGetters('modernTables', ['composite', 'tableDataAllColumns', 'headers']),
    ...mapGetters('modernTables', ['tableDataAllRows', 'queryBehindTable', 'tableDataVisibleColumnsWithSearch']),
    ...mapGetters('codeEnv', ['varDataFrameList', 'varList']),
    ...mapGetters('editor', ['editorInModal']),
    ...mapGetters('user', ['userData']),
    ...mapGetters('modernPages', ['currPage', 'pageObject', 'stickyMenus', 'allComponents', 'currPageId', 'configObject']),
    ...mapGetters('misc', ['isModalWide', 'isModalShowing']),
    totalPages() {
      if (this.searchQuery.length > 0) {
        return Math.ceil((this.tableDataVisibleColumnsWithSearch(this.searchQuery, this.id).length - 1).toString() / this.rowsPerPage(this.id));
      }
      return this.$store.getters['modernTables/totalPages'](this.id);
    },
    isTableFromQuery() {
      return !helpers.isObjectNullOrEmpty(this.queryBehindTable(this.id));
    },
    columnUniqueValues() {
      const num = this.tableData[0]?.length ?? 0;
      return Array.from(Array(num).keys()).map((idx) => this.getUniqueValuesForColumn(idx));
    },
    columnIcons() {
      const num = this.tableData[0]?.length ?? 0;
      return Array.from(Array(num).keys()).map((idx) => this.getColumnIcon(idx));
    },
    logoIcons() {
      const num = this.tableData[0]?.length ?? 0;
      return Array.from(Array(num).keys()).map((idx) => this.getLogoIcon(idx));
    },
    isCompositeList() {
      const num = this.tableData[0]?.length ?? 0;
      return Array.from(Array(num).keys()).map((idx) => this.isColumnComposite(idx));
    },
    showRefreshButton() {
      return !this.freezeTable && this.canEdit && this.hovering;
    },
    freezeTable() {
      return this.isDisplayOnly || this.interruptActionsFlag;
    },
    showEmptyTable() {
      // return true if code for table is empty
      return (this.pageObject(this.id, this.runId)?.properties?.code ?? '') === '';
      // return true;
    },
    resultIconContainerStyle() {
      return {
        ...this.defaultCalloutMarkerStyle,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      };
    },
    resultIcon() {
      if (!this.interruptActionsFlag === 0) return 'icon-result-success';
      return 'icon-result-info';
    },
    fromNotebook() {
      return this.sourceOfTable === 'notebook';
      // other values are dolphyn, manual, ''
    },
    sourceOfTable() {
      return this.origin(this.id)?.source;
    },
    // if table df not in memory and table is not display only and table is coming from a source data not in memory dataframe
    // set this flag
    // this will help us revive the table smoothly
    reviveTableFlag() {
      return !this.isTableDFNameInMemory && !this.isDisplayOnly && !this.isTableFromDataFrame;
    },
    // similar to revive flag, but if table df is from a dataframe - so we cant refresh it on our own
    interruptActionsFlag() {
      return !this.isTableDFNameInMemory && !this.isDisplayOnly && this.isTableFromDataFrame && !this.hasRunId;
    },
    colNamesForDraggable: {
      get() {
        // Return all columns except the index
        return this.constructColumnsForDraggable(this.colNames);
      },
      set(value) {
        if (isEqual(this.colNames, value.map((x) => x?.title))) return;
        if (this.colNames.length !== value.length) return;

        // need to reconstrcut columns properly
        // logic is we do not move the hidden columns - only the visible columns
        const updatedResult = [];
        let currIndex = 0;
        this.headerStatusList.forEach((flag, idx) => {
          // if index column - add it immediately to the list and leave
          if (idx === 0) {
            updatedResult.push(this.indexColumn);
            return;
          }
          // if hidden column - add it to the list and leave - notice the index of this column will not change
          if (!flag) {
            updatedResult.push({
              title: this.headerListForView[idx],
              id: this.headerIDList[idx],
              key: this.headerIDList[idx],
            });
            return;
          }
          // if visible column - add the column in the newly reordered list
          updatedResult.push(value[currIndex]);
          currIndex += 1;
        });

        this.reorderColumns(updatedResult);
      },
    },
    indexColumn() {
      return {
        title: '',
        id: this.headerIDList[0],
        key: this.headerIDList[0],
      };
    },
    colNames() {
      if (this.showIndex) return this.tableData[0].slice(1);
      return this.tableData[0];
    },
    headerListForView() {
      return this.headerList(this.id);
    },
    widthsForView() {
      return this.headersForView.map((h) => h?.width ?? 180);
    },
    formatsForView() {
      return this.headersForView.map((h) => h?.format ?? null);
    },
    headersForView() {
      return this.headers(this.id);
    },
    headersForTable() {
      return this.headersFromTableDock(this.id);
    },
    headerIDList() {
      return this.headerIDs(this.id);
    },
    tableDfMessage() {
      if (this.tableData.length <= 1) return '';
      return `${this.tableTitle} not available in memory`;
    },
    isTableFromDataFrame() {
      // is this table from a dataframe inputted by user OR a real data connection (CSV most likely)
      // this will help in refreshing table when dataframe is no longer available
      // all of this only matters if isDiplayOnly is set to false
      return this.codeForTable(this.id).split('\n').length === 1;
    },
    iconForView() {
      if (this.viewType(this.id) === 'group') return this.groupIcon;
      return this.tableIcon;
    },
    showGroupButton() {
      return this.isGroupView;
    },
    isGroupView() {
      return this.viewType(this.id) === 'group';
    },
    viewObjectLocal() {
      return this.viewObject(this.id);
    },
    viewsLocal() {
      return this.views(this.id);
    },
    hasViewsLocal() {
      return this.hasViews(this.id);
    },
    columns() {
      return this.columnsForView(this.id);
    },
    headerColorConfigList() {
      return this.headerColorConfig(this.id);
    },
    incrementColumnKeyLocal() {
      return this.incrementColumnKey(this.id);
    },
    manualShowColumnInfo() {
      return this.showColumnInfo(this.id);
    },
    loadingContent() {
      // return this.isGroupView && !this.dataPulledForColumnInfo;
      return !this.dataPulledForColumnInfo;
    },
    dataPulledForColumnInfo() {
      return this.dataPullCompleteForColumnInfo(this.id);
    },
    showColumnInfoCombined() {
      return this.dataPulledForColumnInfo && this.manualShowColumnInfo && !this.fromNotebook;
    },
    showTableActions() {
      return ((this.hovering || this.hoverOverride) && !this.isTruncated) || this.showSearchInput;
    },
    canEdit() {
      return this.permissions.outputs.edit && !this.hasRunId;
    },
    hasRunId() {
      return this.runId != null;
    },
    showViewAdd() {
      return !this.isDisplayOnly && this.hovering && !this.hasViewsLocal && !this.showEmptyTable && this.canEdit;
    },
    isEmptyUserData() {
      return helpers.isObjectNullOrEmpty(this.userData);
    },
    fontSize() {
      return '14px';
    },
    cellWidth() {
      return {
        width: '180px',
      };
    },
    headerTypeList() {
      return this.headerType(this.id) ?? [];
    },
    headerTypeRepresentedList() {
      return this.headerTypeRepresented(this.id) ?? [];
    },
    showIndex() {
      if (this.headerStatusList == null || this.headerStatusList.length === 0) return false;
      return this.headerStatusList[0];
    },
    showAddColumn() {
      if (this.isDisplayOnly
        || !this.canEdit
        || this.isGroupView) return false;
      return true;
    },
    headerStatusList() {
      return this.headerStatus(this.id);
    },
    tableData() {
      const result = this.tableDataForPageWithSearch(this.searchQuery, this.id, this.currPageNum(this.id), null, this.runId);
      if (result == null || result === '' || result.length === 0) return [];
      if (this.tempTransformColumnPos === -1) return result;
      if (this.tempTransformColumnPos > result[0].length) return result;
      const newColumnName = `column_${this.headersForTable.length}`;
      result.forEach((row, idx) => {
        if (idx === 0) {
          // column header row
          result[idx].push(newColumnName);
          return;
        }
        result[idx].push('');
      });
      return result;
    },
    tableDataLength() {
      return this.tableData.length;
    },
    tableTitle() {
      const dfName = this.dfName(this.id);
      // return dfName ?? 'df';
      return dfName ?? '';
    },
    isTableDFNameNull() {
      return this.dfName(this.id) == null;
    },
    isTableDFNameInMemory() {
      return this.varDataFrameList.map((x) => x.name).includes(this.dfName(this.id));
    },
    tableTotalRows() {
      const rows = this.totalRows(this.id);
      if (rows != null) {
        return rows.toString();
      }
      return '0';
    },
    // filteredRows in the table
    tableCurrentRows() {
      if (this.searchQuery.length > 0) return (this.tableDataVisibleColumnsWithSearch(this.searchQuery, this.id).length - 1).toString();
      return this.filteredRows(this.id).toString();
    },
    tooltipRows() {
      const c = this.filteredRows(this.id);
      const d = parseInt(this.tableTotalRows, 10);
      let div;
      if (d === 0) {
        div = 0;
      } else {
        div = c / d;
        div = Math.ceil(div * 100);
      }
      const res = `${div.toString()}% of all rows`;
      return {
        title: res,
      };
    },
    tooltipColumns() {
      const columnDiff = parseInt(this.tableAllColumns, 10) - parseInt(this.tableTotalColumns, 10);
      let cString = 'columns';
      if (columnDiff === 1) {
        cString = 'column';
      }
      const res = `${columnDiff.toString()} ${cString} hidden`;
      return {
        title: res,
      };
    },
    isTruncated() {
      // used to compared totalRows to tableOrgData rows - we removed that comparison cause it was redundant
      return false;
    },
    showPagination() {
      return this.moreThanOnePage || this.mismatchCurrPageTotalPages;
    },
    moreThanOnePage() {
      return this.isTruncated || this.totalPages >= 2;
    },
    mismatchCurrPageTotalPages() {
      // returns true if curr page num > total pages and total pages > 0
      return (parseInt(this.currPageNum(this.id), 10) > this.totalPages) && this.totalPages > 0;
    },
    tableTotalColumns() {
      const hStatus = this.headerStatusList;
      if (hStatus == null) {
        return '0';
      }
      const res = helpers.countOccurrences(hStatus.slice(1), true);
      return res.toString();
    },
    tableAllColumns() {
      const hStatus = this.headerStatusList;
      if (hStatus == null) {
        return '0';
      }
      return (hStatus.length - 1).toString();
    },
    hasTransforms() {
      return false;
    },
    isFilterSelected() {
      const op = this.filterOperations(this.id);
      if (op == null || op.length === 0) {
        return false;
      }
      return true;
    },
    isSortSelected() {
      const op = this.sortOperations(this.id);
      if (op == null || op.length === 0) {
        return false;
      }
      return true;
    },
    areColumnsToggled() {
      return this.tableAllColumns !== this.tableTotalColumns;
    },
    areColumnsRenamed() {
      return this.allOperations(this.id).filter((x) => x.name === 'changeColumnName').length > 0;
    },
    areColumnTypesChanged() {
      return this.allOperations(this.id).filter((x) => x.name === 'changeColumnType').length > 0;
    },
    hasViewOperations() {
      return this.isSortSelected || this.isFilterSelected || this.areColumnsToggled || this.areColumnsRenamed || this.areColumnTypesChanged || this.isGroupView;
    },
    currPageText() {
      return `${this.inputVal} / ${this.totalPages}`;
    },
    parentId() {
      return this.pageObject(this.id, this.runId)?.parentId;
    },
    isParentPageFile() {
      if (this.asPage) return false;
      if (this.parentId == null) return false;
      return this.pageObject(this.parentId)?.pageType === 'file';
    },
    isStickyMenuShowing() {
      return this.isParentPageFile && this.stickyMenus.length > 0 && !this.isModalShowing;
    },
    paddingForTable() {
      return `calc(calc(${this.widthForTable} - ${this.widthWithoutPadding})/2)`;
    },
    xerContainerStyleCustom() {
      return {
        ...this.xerContainerStyle,
        width: this.widthForTableHeader,
      };
    },
    widthWithoutPadding() {
      return this.isWideScreen ? 'calc(100% - 192px)' : '708px';
    },
    widthForTableHeader() {
      const widthWithViewport = `calc(${this.widthForTable} - 2 * calc(96px + env(safe-area-inset-left)))`;
      return `min(${widthWithViewport}, ${this.widthWithoutPadding})`;
    },
    widthForTable() {
      let width = this.isWideScreen ? '100%' : '900px';
      if (!this.isModalShowing && !this.isStickyMenuShowing) {
        width = this.widthWithSidebar.width;
      }

      if (!this.isModalShowing && this.isStickyMenuShowing) {
        width = `calc(${this.widthWithSidebar.width} - ${this.global.state.stickyMenu.width}px)`;
      }

      if (this.isModalShowing && this.isStickyMenuShowing) {
        width = this.isWideScreen ? '100%' : '900px';
      }

      if (this.isModalShowing && !this.isStickyMenuShowing) {
        width = this.isWideScreen ? '100%' : '960px';
      }
      return width;
    },
    scrollerStyle() {
      if (this.asPage) {
        return {
          ...this.scrollerStyleDefault,
          width: this.widthForTable,
        };
      }
      return {
        ...this.scrollerStyleDefault,
        width: this.widthForTable,
      };
    },
    tableStyle() {
      return {
        ...this.tableStyleDefault,
        padding: `0px ${this.paddingForTable}`,
      };
    },
    tableHeaderContainerStyle() {
      return {
        ...this.defaultTableHeaderContainerStyle,
        // background: this.appTheme.tableBackground,
        color: this.appTheme.headingText,
        borderTop: `1px solid ${this.appTheme.border}`,
        // borderLeft: `1px solid ${this.appTheme.border}`,
        boxShadow: `${this.appTheme.border} 0px 1px 0px`,
      };
    },
    firstTableHeaderCellContainerStyle() {
      return {
        margin: '0px',
        display: 'inline-flex',
        position: 'sticky',
        height: '100%',
        left: '0',
        // background: this.appTheme.tableBackground,
        zIndex: '1',
      };
    },
    firstTableHeaderCellStyle() {
      return {
        ...this.defaultTableHeaderCellStyle,
        fontSize: this.fontSize,
        width: '70px',
        borderRight: `1px solid ${this.appTheme.border}`,
      };
    },
    columnInfoContainerStyle() {
      return {
        ...this.defaultColumnInfoContainerStyle,
        borderBottom: `1px solid ${this.appTheme.border}`,
      };
    },
    tableBodyRowContainerStyle() {
      return {
        display: 'flex',
        borderBottom: `1px solid ${this.appTheme.border}`,
      };
    },
    titleStyle() {
      return {
        ...this.defaultTitleStyle,
        color: this.appTheme.headingText,
      };
    },
    tableMenuContainerStyle() {
      return {
        ...this.paginationContainerStyle,
        marginLeft: 'auto',
      };
    },
    headerStyle() {
      return {
        ...this.xerStyle,
      };
    },
    footerStyle() {
      return {
        ...this.xerStyle,
        borderBottom: `1px solid ${this.appTheme.border}`,
        justifyContent: 'space-between',
      };
    },
    emptyStyle() {
      return {
        ...this.defaultEmptyStyle,
        color: this.appTheme.subtitleText,
        background: this.appTheme.tableBackground,
        width: this.widthForTableHeader,
      };
    },
    dataSourceNotSelectedStyle() {
      return {
        ...this.defaultEmptyStyle,
        color: this.appTheme.headingText,
        border: `1px solid ${this.appTheme.border}`,
        borderRadius: '4px',
        width: this.widthForTableHeader,
      };
    },
    highlightedStyle() {
      return {
        ...this.defaultHighlightedStyle,
      };
    },
    pasteCodeButtonStyle() {
      return {
        ...this.defaultPasteCodeButtonStyle,
        boxShadow: 'rgb(55 53 47 / 16%) 1px 0px 0px inset',
      };
    },
    recordsStyle() {
      return {
        ...this.defaultRecordsStyle,
        color: this.appTheme.subtitleText,
      };
    },
    rowsSuffix() {
      if (this.tableCurrentRows === '1') return 'record';
      return 'records';
    },
    tablesInPage() {
      const blocks = this.pageObject(this.currPageId)?.properties?.contains ?? [];
      const tableIds = blocks.filter((id) => this.pageObject(id)?.pageSubtype === 'table');
      const tables = tableIds.map((id) => ({
        name: this.dfName(id),
        pageId: id,
        iconPath: this.tableIcon,
        type: 'DataFrame',
      }));
      return tables;
    },
    isWideScreen() {
      return this.global.state.isWideScreen;
    },
  },
  watch: {
    showTableActions(newVal) {
      if (!newVal) {
        this.showSearchInput = this.searchQuery !== '';
      }
    },
    mismatchCurrPageTotalPages(newVal) {
      if (newVal) {
        this.inputVal = '1';
      }
    },
    inputVal(newVal, oldVal) {
      const newValInt = parseInt(newVal, 10);
      const oldValInt = parseInt(oldVal, 10);
      if (newValInt > this.totalPages || newValInt < 1 || Number.isNaN(newValInt)) {
        this.inputVal = oldVal;
        return;
      }
      // now we know the page number netered is valid
      tableActions.setPropertyForView(this, 'currPageNum', newVal);
      if (this.needNewBatch(newValInt)) {
        this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'view' });
      }
    },
    loadingContent() {
      if (!this.loadingContent) {
        // if loadingContent is false - it means real data received from backend
        // so hide any error messages
        this.errorMessage = '';
      }
    },
    interruptActionsFlag(newVal) {
      // console.log(`inside watcher for interrupt action flag, ${newVal}, tableDfNameInMemory ${this.isTableDFNameInMemory}, runId ${this.runId}`);
      if (newVal) {
        // this.errorMessage = this.tableDfMessage;
        // this.errorForDF = this.tableDfMessage;
        return;
      }
      // interruptActions is now false
      // so we can get the latest data in for this table
      if (this.isTableDFNameInMemory) {
        this.errorMessage = '';
        this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'table' });
        this.$store.dispatch('modernTables/incrementColumnKeyByFixedAmount', { id: this.id, amount: 100 });
      }
    },
  },
  methods: {
    getUniqueValuesForColumn(index) {
      const typeRepr = this.headerTypeRepresentedList[tableMetadata.getRealIndex(this, index)];
      const isCategorical = typeRepr === 'Categorical';
      const isMultiSelect = typeRepr === 'MultiSelect';
      if (isCategorical) {
        const data = this.tableData.slice(1);
        const values = data.map((x) => x[index]);
        return uniq(values);
      }
      if (isMultiSelect) {
        const data = this.tableData.slice(1);
        const values = data.map((x) => x[index]);
        return uniq(values.join(',').split(',').map((x) => x.trim()));
      }
      return [];
    },
    addCodeToEditor(code) {
      this.emitter.emit('add-code-from-component', {
        pageId: this.currPage.pageId,
        code,
        componentId: this.id,
        context: {
          source: 'table',
        },
      });
    },
    needNewBatch(newPageNum) {
      const rowsPerPage = this.rowsPerPage(this.id);
      const batchIndices = this.batchIndices(this.id);
      return tableCodeFunctions.needNewBatch(newPageNum, rowsPerPage, batchIndices.start, batchIndices.end);
    },
    constructColumnsForDraggable(colNames) {
      const tempList = [];
      // constructing the list of real indices for the visible columns
      this.headerStatusList.forEach((flag, idx) => {
        // if index column or hidden column - we do not add it to the list
        if (idx === 0 || !flag) return;
        // if visible column, we add its real index to the list
        tempList.push(idx);
      });
      // constructing the columns objects from the visible column names
      return colNames.map((title, idx) => ({
        title,
        id: this.headerIDList[tempList[idx]],
        key: this.headerIDList[tempList[idx]],
      }));
    },
    reorderColumns(value) {
      // tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
      tableActions.takeTableAction(this, 'reorderColumns', { newColumns: value, oldColumns: this.columns });
    },
    getKeyForColumn(idx) {
      return tableMetadata.getRealIndex(this, idx);
    },
    mouseOver() {
      this.hovering = true;
    },
    mouseLeave() {
      this.hovering = false;
    },
    tableHeaderCellStyle(index) {
      const style = {
        ...this.defaultTableHeaderCellStyle,
        ...this.cellWidth,
        fontSize: this.fontSize,
      };

      if (index === this.colNamesForDraggable.length - 1 && !this.showAddColumn) {
        return style;
      }

      return {
        ...style,
        borderRight: `1px solid ${this.appTheme.border}`,
      };
    },
    transitionToPopup(anchor, width, name, props) {
      const component = {
        name,
        props,
      };

      this.showPopup(component, anchor, width);
    },
    columnView(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        id: this.id,
      };

      this.transitionToPopup(anchor, 320, 'ColumnToggle', componentData);
    },
    groupByView(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        id: this.id,
      };
      const offset = {};
      this.transitionToPopup(anchor, 540, 'Group', componentData);
    },
    sortFilterView(event, forSort) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        id: this.id,
        isSorting: forSort,
        anchor,
      };

      let popupWidth = 400;
      if (!forSort) {
        popupWidth = 572;
      }

      this.transitionToPopup(anchor, popupWidth, 'SortFilter', componentData);
    },
    transformView(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        id: this.id,
      };

      this.transitionToPopup(anchor, 540, 'TransformTable', componentData);
    },
    reducePageNum() {
      this.inputVal = (parseInt(this.inputVal, 10) - 1).toString();
    },
    increasePageNum() {
      this.inputVal = (parseInt(this.inputVal, 10) + 1).toString();
    },
    // this is code to revive table - this includes original code that priduced the table and all the tableOperations
    // not viewOperations - this is table level code
    getCodeForRevivingTable() {
      // getting original ingestion code
      const codeForTable = this.codeForTable(this.id).split('\n').slice(0, -1).join('\n');
      const codeToBuildTable = this.codeForTableOperations(this.id);
      return `${codeForTable}\n${codeToBuildTable}`;
    },
    reviveTable() {
      const code = this.getCodeForRevivingTable();
      this.emitter.emit('run-code-for-dolphyn-process-result', {
        id: this.id,
        type: 'reviveTable',
        pageId: this.currPage.pageId,
        code,
      });
    },
    moreMenu(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        id: this.id,
        asPage: this.asPage,
        isDisplayOnly: this.isDisplayOnly,
        showEmptyTable: this.showEmptyTable,
        runId: this.runId,
        wantsFocus: true,
      };
      this.transitionToPopup(anchor, 220, 'TableMoreMenu', componentData);
    },
    clickOnSearch() {
      this.showSearchInput = !this.showSearchInput;
    },
    blurSearchInput() {
      this.showSearchInput = this.searchQuery !== '';
    },
    openAsPage() {
      this.analytics.track('Open as page', { location: 'Table view' });
      global.setOpenAsPageNextPath(`/${this.id}`);
      global.setOpenAsPage(true);
      document.querySelector('body').classList.remove('overflow-hidden');
      if (this.editorInModal) {
        this.hideModal(0);
      } else {
        global.forceRouteChange(`/${this.id}`);
      }
    },
    getColumnIcon(index) {
      const realIndex = tableMetadata.getRealIndex(this, index);
      if (realIndex >= this.headerTypeList.length || realIndex === -1) return tableFunctions.getIconForDataColumnType('String');

      return tableFunctions.getIconForDataColumnType(this.headerTypeRepresentedList[realIndex]);
    },
    getLogoIcon(index) {
      const realIndex = tableMetadata.getRealIndex(this, index);
      if (realIndex >= this.headerTypeList.length || realIndex === -1) return null;
      if (!this.isColumnComposite(index)) return null;
      const columnId = tableMetadata.getIdFromRealIndex(this, realIndex);
      const composite = this.composite(this.id);
      const icon = (composite[columnId] ?? {}).icon;
      return icon;
    },
    showRunIcon(columnIndex) {
      const compositeData = this.getCompositeColumnInfo(columnIndex);
      return compositeData?.hasPromises;
    },
    showPaginationPopup(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const payload = {
        wantsFocus: true,
        tableId: this.id,
        page: this.inputVal,
      };

      this.transitionToPopup(anchor, 120, 'TablePagination', payload);
    },
    async showColumnMenu({ event, index, dragging = false }) {
      if (dragging) return;
      if (!this.canEdit) return;
      if (this.isDisplayOnly) return;

      const realIndex = tableMetadata.getRealIndex(this, index);
      // if column is index column, do not show anything
      if (realIndex === 0) return;

      // cant complete action because table not available in memory and table is from a dataframe - so we cant revive it smoothly
      // need to figure out a better experience than just silently returning
      if (this.interruptActionsFlag) return;

      if (this.reviveTableFlag) {
        this.reviveTable();
      }

      const anchor = event.currentTarget.getBoundingClientRect();

      const componentData = {
        id: this.id, // tableId
        index, // column index
        wantsFocus: true,
        name: this.headerList(this.id)[realIndex],
        icon: this.getColumnIcon(index),
        title: this.headerTypeRepresentedList[realIndex],
        type: this.headerTypeRepresentedList[realIndex],
        colorConfig: this.headerColorConfigList[realIndex],
        formatConfig: this.formatsForView[realIndex],
        anchor,
        isGroupView: this.isGroupView,
        isComposite: this.isColumnComposite(index),
        hasCommaSeparatedValues: this.doesColumnHaveCommas(index),
        showRunButton: this.showRunIcon(index),
      };

      this.transitionToPopup(anchor, 240, 'ColumnMenu', componentData);
    },
    addColumnWithTransform(event) {
      // cant complete action because table not available in memory and table is from a dataframe - so we cant revive it smoothly
      // need to figure out a better experience than just silently returning
      if (this.interruptActionsFlag) return;

      if (this.reviveTableFlag) {
        this.reviveTable();
      }

      this.tempTransformColumnPos = this.headerStatusList.filter((x) => x).length;
      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        id: this.id, // tableId
        wantsFocus: true,
        dfName: this.dfName(this.id),
        fromColumnId: null,
      };

      this.transitionToPopup(anchor, 580, 'Transform', componentData);
    },
    clickedAddColumn(event) {
      this.emitter.emit('override-sticky-menu', { name: 'insert' });
    },
    addView(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        wantsFocus: true,
        isEditing: false,
        id: this.id,
      };

      this.transitionToPopup(anchor, 280, 'AddEditView', componentData);
    },
    async showSourceQuery() {
      const query = this.queryBehindTable(this.id);
      const { source, sourceId, sourceConfig } = query;
      const row = await this.$store.dispatch('integrations/getObjectById', sourceId);
      this.$store.dispatch('modernPages/pushStickyMenu', {
        name: 'InsertListMenu',
        displayName: row.title,
        context: {
          ...row,
          hasBackButton: row.backButtonId != null,
          hasCloseButton: true,
          backButtonId: row.backButtonId,
          placeholder: 'Search blocks...',
          subtitle: row.subtitle,
          pageId: this.currPageId,
          allRows: sourceConfig?.allRows ?? row.children,
          displayId: sourceId,
          source,
          sourceId,
          sourceConfig,
          fromTable: true,
          tableId: this.id,
        },
      });
    },
    async refreshTableDynamic() {
      const query = this.queryBehindTable(this.id);
      const { source, sourceId, sourceConfig } = query;
      const row = await this.$store.dispatch('integrations/getObjectById', sourceId);
      const vProps = {
        ...row,
        hasBackButton: row?.backButtonId != null,
        hasCloseButton: true,
        backButtonId: row?.backButtonId,
        placeholder: 'Search blocks...',
        subtitle: row?.subtitle,
        pageId: this.currPageId,
        allRows: sourceConfig?.allRows ?? row.children,
        displayId: sourceId,
        source,
        sourceId,
        sourceConfig,
        fromTable: true,
        tableId: this.id,
      };

      const getConfigRows = (connectionId) => {
        if (connectionId == null) return [];
        const config = this.configObject(connectionId);
        return config?.props;
      };

      await routinesForAPIQueries.runAPIQueryHeadless(this, {
        service: sourceConfig?.service ?? sourceConfig?.api,
        configRows: getConfigRows(sourceConfig?.connectionId),
        vProps,
        connectionId: sourceConfig?.connectionId,
        varList: this.varList,
        userId: this.userData?.userId,
        dfName: this.dfName(this.id),
      });

      this.$store.dispatch('misc/setBlockRunStatus', { id: this.id, status: 'success' });
    },
    showTableSources(event) {
      if (!this.canEdit) return;
      const isTableTitleEmpty = this.tableTitle === '';
      if (!isTableTitleEmpty) {
        if (!this.isTableFromQuery) return;
        // table is from query and title is non empty
        this.showSourceQuery();
        return;
      }

      // Get all available CSV files
      let csvFiles = this.allComponents('data').filter((x) => x.pageSubtype === constants.DATA_CONFIG_FILE_UPLOAD);
      csvFiles = csvFiles.map((x) => ({
        pageId: x.pageId,
        pageType: x.pageType,
        pageSubtype: x.pageSubtype,
        name: x.properties.title === '' ? 'Untitled' : x.properties.title,
        iconPath: this.csvIcon,
      }));

      const sectionList = [
        {
          title: 'From CSV',
          items: csvFiles,
        },
      ];

      // Add any dataframes available in the kernel
      const items = this.varDataFrameList.map((x) => ({
        name: x.name,
        pageId: `_${x.name}`,
        iconPath: this.tableIcon,
      }));
      if (this.varDataFrameList.length > 0) {
        sectionList.splice(0, 0, {
          title: 'Data Frames',
          items,
        });
      }

      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        context: 'DataFrameForTable',
        sectionList,
        originId: this.id,
        parentId: this.pageObject(this.id)?.parentId,
        wantsFocus: true,
        placeholder: 'Search data sources...',
      };

      this.transitionToPopup(anchor, 340, 'ContextList', componentData);
    },
    toggleView(event) {
      if (!this.canEdit) return;

      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        isEditing: false,
        id: this.id,
      };

      this.transitionToPopup(anchor, 340, 'Views', componentData);
    },
    saveViewAsDataframe(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      let name = this.viewObjectLocal.name.replace(/[\W]+/g, '_');
      name = `df_${name}`;
      const componentData = {
        wantsFocus: true,
        defaultName: name,
        viewId: this.currentViewId(this.id),
        id: this.id,
      };

      this.transitionToPopup(anchor, 320, 'SaveView', componentData);
    },
    showSaveDataframeOptions(event) {
      const anchor = event.currentTarget.getBoundingClientRect();
      let name = this.viewObjectLocal.name.replace(/[\W]+/g, '_');
      name = `df_${name}`;
      const componentData = {
        wantsFocus: true,
        defaultName: name,
        viewId: this.currentViewId(this.id),
        id: this.id,
        anchor,
      };

      this.transitionToPopup(anchor, 240, 'SaveViewOptions', componentData);
    },
    handlePagination(event) {
      if (this.id !== event.id) return;
      this.inputVal = event.page;
    },
    handleOpenAsPage(result) {
      if (result.id !== this.id) return;
      this.openAsPage();
    },
    async handleDidClickTableAction(result) {
      if (result.id !== this.id) return;
      this.hoverOverride = true;
      await helpers.sleep(10);
      this.$nextTick(() => {
        if (this.$refs[result.buttonName] == null) return;
        this.$refs[result.buttonName].$el.click();
      });
      this.hoverOverride = false;
    },
    handleFilter(operation, intention) {
      tableActions.takeTableAction(this, 'filter', { operation, intention });
    },
    addFilterForColumn(realIndex) {
      const operations = this.filterOperations(this.id);
      const newOperation = {
        name: 'filter',
        key: helpers.guid(),
        selectedJoinCondition: tableConfig.joinConditions[0],
        selectedColumn: this.columns[realIndex],
        selectedOperation: {},
        filterValue: '',
      };

      const type = this.headerTypeList[realIndex];
      newOperation.selectedOperation = tableConfig.filterStringOptions[0];
      if (type === 'Number') {
        newOperation.selectedOperation = tableConfig.filterIntOptions[0];
      }
      if (type === 'Boolean') {
        newOperation.selectedOperation = tableConfig.filterBooleanOptions[0];
      }

      operations.push(newOperation);
      this.handleFilter(newOperation, 'addOrChange');
    },
    handleSort(operation, intention) {
      tableActions.takeTableAction(this, 'sort', { operation, intention });
    },
    addSortForColumn(realIndex, ascending = true) {
      const operations = this.sortOperations(this.id);
      const newOperation = {
        name: 'sort',
        key: helpers.guid(),
        selectedColumn: this.columns[realIndex],
        selectedOperation: tableConfig.sortDirOptions[0],
      };

      if (!ascending) {
        newOperation.selectedOperation = tableConfig.sortDirOptions[1];
      }

      operations.push(newOperation);
      this.handleSort(newOperation, 'addOrChange');
    },
    async handleDidTakeColumnAction(result) {
      if (result.id !== this.id) return;
      if (result.index == null) return;

      const realIndex = tableMetadata.getRealIndex(this, result.index);
      const realRowIndex = tableMetadata.getRealRowIndex(this, result.rowIndex);
      const { action, value } = result;

      // some actions like column format change are pure view level actions - we wont rellay save them
      // we will ust update the config
      if (action === 'changeColumnFormat') {
        const headersForView = this.headersForView;
        headersForView[realIndex].format = value;
        // console.log(`setting ${realIndex} column format to ${value}`);
        this.$store.dispatch('modernTables/setPropertyForView', { id: this.id, name: 'headers', value: headersForView });
        this.$store.dispatch('modernTables/saveTableStateInDB', { id: this.id });
        return;
      }

      if (action === 'changeColumnName') {
        // const dfName = this.dfName(this.id);
        // for now - we dont allow changing column name if table df not in memory or if df nane is null
        // if (!this.isTableDFNameInMemory || dfName == null) return;
        if (this.interruptActionsFlag) return;

        if (this.reviveTableFlag) {
          this.reviveTable();
        }

        // no extra code is run for group views
        if (this.isGroupView) {
          tableActions.takeTableAction(this, 'changeColumnName', { value, realIndex });
          return;
        }

        tableActions.takeTableAction(this, 'changeColumnName', { value, realIndex });
        return;
      }

      if (action === 'changeColumnType') {
        // const dfName = this.dfName(this.id);
        // for now - we dont allow changing column type if table df not in memory or if df nane is null
        // if (!this.isTableDFNameInMemory || dfName == null) return;
        if (this.interruptActionsFlag) return;

        if (this.reviveTableFlag) {
          this.reviveTable();
        }

        // no extra code is run for group views
        if (this.isGroupView) {
          tableActions.takeTableAction(this, 'changeColumnType', { value, realIndex });
          return;
        }

        tableActions.takeTableAction(this, 'changeColumnType', { value, realIndex });
        return;
      }

      if (action === 'changeColumnColor') {
        tableActions.takeTableAction(this, 'changeColumnColor', { value, realIndex });
        return;
      }

      if (action === 'hideColumn') {
        tableActions.takeTableAction(this, 'toggleColumn', { realIndex });
        return;
      }

      if (action === 'sortColumnAscending' || action === 'sortColumnDescending') {
        if (action === 'sortColumnAscending') {
          this.addSortForColumn(realIndex, true);
        } else {
          this.addSortForColumn(realIndex, false);
        }
        result.buttonName = 'sortButton';
        this.handleDidClickTableAction(result);
        return;
      }

      if (action === 'filterColumn') {
        this.addFilterForColumn(realIndex);
        result.buttonName = 'filterButton';
        this.handleDidClickTableAction(result);
        return;
      }

      if (action === 'transformColumn') {
        const anchor = result.anchor;
        const fromColumnId = tableMetadata.getIdFromRealIndex(this, realIndex);
        const componentData = {
          id: this.id, // tableId
          wantsFocus: true,
          dfName: this.dfName(this.id),
          fromColumnId,
        };
        this.hidePopup();
        this.transitionToPopup(anchor, 580, 'Transform', componentData);
      }

      if (action === 'deleteColumn') {
        tableActions.takeTableAction(this, 'deleteColumn', { realIndex });
        return;
      }

      if (action === 'splitColumn') {
        tableActions.takeTableAction(this, 'splitColumn', { realIndex, splitOn: ',' });
        return;
      }

      if (action === 'explodeColumn') {
        tableActions.takeTableAction(this, 'explodeColumn', { realIndex });
        return;
      }

      if (action === 'editCellValue') {
        tableActions.takeTableAction(this, 'editCellValue', { realRowIndex, realColumnIndex: realIndex, value, isStringValue: true });
        return;
      }

      if (action === 'runOverAllRows') {
        const compositeData = this.getCompositeColumnInfo(result.index);
        if (!compositeData.hasPromises) return;
        const configForCell = (compositeData?.config ?? [])[0]; // row index of 0 is fine
        const insertObject = insertMenu.getObjectById(configForCell.displayId);
        const queryFunction = insertObject?.queryFunction;
        configForCell.queryFunction = queryFunction;
        configForCell.keys = compositeData.keys ?? [];

        // colun Id of the column for which new cvalues are being queries
        const columnId = tableMetadata.getIdFromRealIndex(this, realIndex);

        // this.forceLoadingContentColumnIndices.push(result.index);
        const composite = this.composite(this.id);
        // console.log(Object.keys(composite).includes(columnId));
        // console.log(Object.keys(composite), columnId);
        // console.log(JSON.stringify(composite, null, 4));
        // await apiFormHandlers.iterateOverAllRowsToQueryAPI(this, {
        //   ...configForCell,
        //   tableId: this.id,
        //   userId: this.userData.userId,
        //   columnId,
        //   columnIndex: result.index,
        // });
        await routinesForAPIQueries.iterateOverAllRowsToQueryAPI(this, {
          ...configForCell,
          tableId: this.id,
          userId: this.userData.userId,
          columnId,
          columnIndex: result.index,
        });
        // this.forceLoadingContentColumnIndices = [];
      }
    },
    handleDidTakeViewAction(result) {
      if (result.id !== this.id) return;

      const { action, name, viewType } = result;
      let { viewId } = result;

      // if view action will change the current view, we hide the view popup
      if (action === 'createView') {
        this.hidePopup();
        viewId = helpers.guid();
        this.$store.dispatch('modernTables/createNewView', { id: this.id, viewId, viewType, name });
        this.$store.dispatch('modernTables/setCurrentView', { id: this.id, viewId });

        if (viewType === 'group') {
          tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
          const eventDict = {
            id: this.id,
            buttonName: 'groupByButton',
          };
          this.handleDidClickTableAction(eventDict);
          return;
        }

        if (this.errorMessage) {
          tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
        }

        this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'view' });
        // incrementing key is required to tell columnInfo component to update charts
        this.$store.dispatch('modernTables/incrementColumnKeyByFixedAmount', { id: this.id, amount: 100 });
        return;
      }

      if (action === 'toggleView') {
        this.hidePopup();
        if (this.currentViewId(this.id) === viewId) return;
        this.$store.dispatch('modernTables/setCurrentView', { id: this.id, viewId });
        if (this.errorMessage) {
          tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
        }
        this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'view' });
        // incrementing key is required to tell columnInfo component to update charts
        this.$store.dispatch('modernTables/incrementColumnKeyByFixedAmount', { id: this.id, amount: 100 });
        return;
      }

      if (action === 'renameView') {
        this.$store.dispatch('modernTables/setPropertyForView', { id: this.id, viewId, name: 'name', value: name });
        return;
      }

      if (action === 'deleteView') {
        if (viewId === this.defaultViewId) return;
        if (this.currentViewId(this.id) === viewId) {
          // if view to be deleted is current view, change current view to default view first
          this.hidePopup();
          this.$store.dispatch('modernTables/setCurrentView', { id: this.id, viewId: this.defaultViewId });
          if (this.errorMessage) {
            tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
          }
          this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'view' });
          // incrementing key is required to tell columnInfo component to update charts
          this.$store.dispatch('modernTables/incrementColumnKeyByFixedAmount', { id: this.id, amount: 100 });
        }
        this.$store.dispatch('modernTables/removeView', { id: this.id, viewId });
      }

      if (action === 'duplicateView') {
        this.hidePopup();
        const viewIdNew = helpers.guid();
        this.$store.dispatch('modernTables/duplicateView', { id: this.id, from: viewId, viewId: viewIdNew });
        this.$store.dispatch('modernTables/setCurrentView', { id: this.id, viewId: viewIdNew });
        if (this.errorMessage) {
          tableActions.setPropertyForTable(this, 'dataPullCompleteForColumnInfo', false);
        }
        this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'view' });
        // incrementing key is required to tell columnInfo component to update charts
        this.$store.dispatch('modernTables/incrementColumnKeyByFixedAmount', { id: this.id, amount: 100 });
      }
    },
    handleDidEnterViewDFName(result) {
      // console.log(result);
      if (result.id !== this.id) return;
      if (result.viewId !== this.currentViewId(this.id)) return;
      const { option } = result;

      const codeForView = this.codeForView(this.id, this.dfName(this.id), result.name, result.viewId);

      this.emitter.emit('run-code-for-dolphyn-process-result', {
        id: this.id,
        type: 'createView',
        pageId: this.currPage.pageId,
        code: codeForView,
      });

      const currDatetime = new Date().toLocaleString();
      let codeToPaste = `# Dataframe ${result.name} was generated from table ${this.dfName(this.id)} at ${currDatetime}\n${result.name}`;

      if (option === 'saveWithCode') {
        // creating a function out of tranformation code before pasting it
        let codeForViewInAFunction = this.codeForView(this.id, 'df', 'df_new', result.viewId);
        const tempList = codeForViewInAFunction.split('\n');
        codeForViewInAFunction = tempList.map((codeLine) => `\t${codeLine}`).join('\n');
        const functionCode = `def transform_operations(df):\n${codeForViewInAFunction}\n\treturn df_new\n\n${result.name} = transform_operations(${this.dfName(this.id)})`;
        codeToPaste = functionCode;
      }

      this.addCodeToEditor(codeToPaste);
    },
    handleSaveTableAsCSV(result) {
      if (result.id !== this.id) return;
      const codeForView = this.codeForView(this.id, this.dfName(this.id), '_df_save', this.currentViewId(this.id));
      const codeToRun = `${codeForView}\n!mkdir -p ./.dolphyn\n_df_save.to_csv('./.dolphyn/${this.dfName(this.id)}.csv', index = False)`;
      this.emitter.emit('run-code-for-dolphyn-process-result', {
        id: this.id,
        type: 'saveDF',
        pageId: this.currPage.pageId,
        code: codeToRun,
      });
    },
    handleTableQueryHasError(result) {
      if (result.id !== this.id) return;
      this.errorMessage = result.error;
    },
    handleStatusOfTableCodeExecution(result) {
      if (result.id !== this.id) return;

      // if no error, close any popups and remove the transform column window in case it's open
      if (result.error == null) {
        this.errorForTableOps = '';
        // this.errorForDF = '';
        this.$store.dispatch('modernTables/changeStatusOfOps', { id: this.id, from: 'inprogress', to: 'success' });
        this.$store.dispatch('modernTables/saveTableStateInDB', { id: this.id });
        if (this.tempTransformColumnPos >= 0) {
          this.hidePopup();
          this.tempTransformColumnPos = -1;
        }
        return;
      }
      // if has error, set the variable errorForTableOps
      this.errorForTableOps = result.error;
      this.$store.dispatch('modernTables/changeStatusOfOps', { id: this.id, from: 'inprogress', to: 'failed' });
      this.$store.dispatch('modernTables/saveTableStateInDB', { id: this.id });
    },
    handleDidCloseTransform(result) {
      if (result.id !== this.id) return;
      this.tempTransformColumnPos = -1;
    },
    async handleDidCreateTransform(result) {
      if (result.id !== this.id) return;

      // check if table is from a dataframe source and that dataframe is not available in memory
      if (this.interruptActionsFlag) return;

      if (this.reviveTableFlag) {
        this.reviveTable();
      }

      const { code, newColumnId } = result;
      const transform = { code };

      let newColumn;
      let inPlace = false;
      // constructing the new column that will be created
      if (newColumnId == null) {
        newColumn = JSON.parse(JSON.stringify(this.headersForTable[1]));
        newColumn.id = helpers.guid();
        newColumn.origin = 'fromTransforms';
        newColumn.name = `column_${this.headersForTable.length}`;
        newColumn.nameOriginal = `column_${this.headersForTable.length}`;
      }

      // if newColumnId is not null, that means this is an inplace transform
      // as of June 24, 2021
      if (newColumnId !== null) {
        let idxToUse = tableMetadata.getRealIndexFromID(this, newColumnId);
        if (idxToUse === -1) {
          idxToUse = 1;
        }
        newColumn = JSON.parse(JSON.stringify(this.headersForTable[idxToUse]));
        inPlace = true;
      }

      tableActions.takeTableAction(this, 'addColumn', { transform, newColumn, inPlace });
    },
    handleDidFakeClick(request) {
      if (request.pageId !== this.id) return;
      if (request.refName == null) return;
      if (this.$refs[request.refName] == null) return;
      this.$refs[request.refName].$el.click();
    },
    refreshTable() {
      this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'table' });
    },
    async downloadDataFile() {
      if (!this.isTableDFNameInMemory) {
        this.showNotification({
          text: 'Table dataframe not available in memory',
          hangTime: 3000,
        });
        this.hidePopup();
        return;
      }

      this.handleSaveTableAsCSV({ id: this.id });
      this.showNotification({
        text: 'Saving table',
        hangTime: 3000,
      });
      await helpers.sleep(1000);
      const fileObj = {
        fileName: `${this.dfName(this.id)}.csv`,
        filePath: `/home/jovyan/.dolphyn/${this.dfName(this.id)}.csv`,
        mimeType: 'text/csv',
      };
      this.showNotification({
        text: 'Downloading table, will take a few seconds',
        hangTime: 3000,
      });

      const userData = this.userData;
      if (helpers.isObjectNullOrEmpty(userData)) {
        userData.userId = this.pageObject(this.id)?.ownerId;
        userData.orgId = this.pageObject(this.id)?.orgId;
      }

      const data = await importAPI.downloadFileFromPod(fileObj, userData);
      if (data == null) return;
      helpers.download(`${this.dfName(this.id)}.csv`, data, 'csv');
    },
    handleUpdateActiveCell(data) {
      this.activeCell = data;
    },
    transformRowForScroll(row) {
      return row.map((r, idx) => ({ id: idx, label: r, size: 180 }));
    },
    isColumnComposite(colIndex) {
      const realIndex = tableMetadata.getRealIndex(this, colIndex);
      const columnId = tableMetadata.getIdFromRealIndex(this, realIndex);
      const composite = this.composite(this.id);
      return Object.keys(composite).includes(columnId);
    },
    getColumnData(columnIndex) {
      const result = this.tableData.map((d) => d[columnIndex]);
      return result;
    },
    doesColumnHaveCommas(columnIndex) {
      const columnData = this.getColumnData(columnIndex);
      return columnData.some((cd) => cd.includes(','));
    },
    canShowStickyMenuOnClick(rowIndex, colIndex) {
      return this.isColumnComposite(colIndex) && this.tableData[rowIndex][colIndex] !== '';
    },
    handleClickOnCell(data) {
      const { row, col } = data;
      // console.log(row, col);
      if (row === -1 || col === -1) {
        this.$store.dispatch('editor/removeTableSelection', { id: this.id });
        return;
      }

      this.$store.dispatch('editor/updateTableSelection', { id: this.id, selection: { from: { rowIndex: row, columnIndex: col, value: this.tableData[row][col] } } });

      if (!this.canShowStickyMenuOnClick(row, col)) {
        // this.$store.dispatch('modernPages/popStickyMenu');
        return;
      }

      const result = this.getResponseForCompositeColumn(row, col);
      this.$store.dispatch('modernPages/pushStickyMenu', {
        name: 'InsertSchemaMenu',
        displayName: this.tableData[row][col],
        context: {
          hasBackButton: false,
          hasCloseButton: true,
          backButtonId: null,
          placeholder: 'Search fields...',
          subtitle: mapToTable.getSubtitleForSchema(result),
          pageId: this.currPageId,
          responseObject: result,
          keys: this.getCompositeColumnInfo(col)?.keys ?? [],
          source: 'table',
          sourceId: this.id,
          sourceConfig: { row, col, dfName: this.dfName(this.id), icon: this.getCompositeColumnInfo(col)?.icon },
        },
      });
    },
    getResponseForCompositeColumn(row, col) {
      const data = this.getCompositeColumnInfo(col)?.data ?? {};
      if (Array.isArray(data)) {
        return data[tableMetadata.getRealRowIndex(this, row)] ?? {};
      }
      return {};
    },
    getResponseForCompositeColumnOverAllRows(row, col) {
      const data = this.getCompositeColumnInfo(col)?.data ?? {};
      if (Array.isArray(data)) {
        return data[row - 1] ?? {};
      }
      return {};
    },
    getCompositeColumnInfo(col) {
      const realIndex = tableMetadata.getRealIndex(this, col);
      const columnId = tableMetadata.getIdFromRealIndex(this, realIndex);
      const composite = this.composite(this.id);
      const data = (composite[columnId] ?? {});
      return data;
    },
    getCodeForNewColumnValues(newColumnValues) {
      // console.log(newColumnValues);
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
    },
    async handleAddNewColumn(request) {
      const { tableId, col, keyPath, newColumnName, newColumnId, dataForComposite, icon, asArray, action } = request;
      if (tableId !== this.id) return;

      let { newColumnValues } = request;
      const externalContext = { tableId, col, keyPath, newColumnName, newColumnId, icon, asArray, action, hasNewColumnValues: newColumnValues != null };

      // if newColumnValues not passed in
      if (newColumnValues == null) {
        if (!this.isColumnComposite(col)) return;
        let columnResult;
        if (asArray) {
          columnResult = this.getNewColumnValuesAsArray(col, keyPath);
        } else {
          columnResult = this.getNewColumnValues(col, keyPath);
        }
        // const columnResult = this.getNewColumnValues(col, keyPath);
        newColumnValues = columnResult.newColumnValues;
        const code = this.getCodeForNewColumnValues(newColumnValues);
        const newColumnNameUnique = this.getUniqueColumnName(newColumnName);
        const newColumnIdCreated = this.addNewColumn(newColumnNameUnique, code, externalContext, newColumnId);
        if (columnResult.isComposite) {
          await helpers.sleep(500);
          this.setupCompositeColumn(newColumnIdCreated, {
            icon: icon ?? mapToTable.getLogoForCompositeColumn(null),
            data: columnResult.dataForAllRows,
            keys: [],
          });
        }
        return;
      }

      // if newColumnValues passed in - add them
      // but first, make sure we have the same number of rows and newColumnValues
      const rows = this.filteredRows(this.id);
      if (rows > newColumnValues.length) {
        newColumnValues = [...newColumnValues, ...(new Array(rows - newColumnValues.length).fill(null))];
      }

      const code = this.getCodeForNewColumnValues(newColumnValues);
      const newColumnNameUnique = this.getUniqueColumnName(newColumnName);
      const newColumnIdCreated = this.addNewColumn(newColumnNameUnique, code, externalContext, newColumnId);
      if (!helpers.isObjectNullOrEmpty(dataForComposite)) {
        await helpers.sleep(500);
        this.setupCompositeColumn(newColumnIdCreated, dataForComposite);
      }
    },
    setupCompositeColumn(newColumnIdCreated, dataForComposite) {
      // define composite column on table
      this.$store.dispatch('modernTables/defineCompositeColumn', {
        pageId: this.id, // table id
        id: newColumnIdCreated, // column id
        data: dataForComposite,
      });
    },
    getUniqueColumnName(newColumnName) {
      const allColumnNames = this.headersForTable.map((h) => h.name);
      let count = 1;
      let newColumnNameUnique = newColumnName;
      while (allColumnNames.includes(newColumnNameUnique)) {
        newColumnNameUnique = `${newColumnName} (${count + 1})`;
        count += 1;
      }
      return newColumnNameUnique;
    },
    addNewColumn(newColumnName, code, externalContext = {}, newColumnId = null) {
      // externalContext is the extar context that led to this action
      // most commonly used when adding a new column from some mapping in the schema menu (from queries or composite columns)
      const transform = { code };
      const inPlace = false;
      const newColumn = JSON.parse(JSON.stringify(this.headersForTable[1]));
      newColumn.id = newColumnId ?? helpers.guid();
      newColumn.origin = 'fromQueryResult';
      newColumn.name = newColumnName;
      newColumn.nameOriginal = newColumnName;

      tableActions.takeTableAction(this, 'addColumn', { transform, newColumn, inPlace, externalContext });
      return newColumn.id;
    },
    getNewColumnValues(col, keyPath) {
      if (!this.isColumnComposite(col)) return {};
      const rows = this.totalRows(this.id);
      const newColumnValues = [];
      let isComposite = false;
      const dataForAllRows = [];
      for (let i = 1; i <= rows; i += 1) {
        let object = this.getResponseForCompositeColumnOverAllRows(i, col);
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
    },
    getNewColumnValuesAsArray(col, keyPath) {
      if (!this.isColumnComposite(col)) return {};
      const rows = this.totalRows(this.id);
      const newColumnValues = [];
      const isComposite = false;
      const dataForAllRows = [];
      for (let i = 1; i <= rows; i += 1) {
        let object;
        object = this.getResponseForCompositeColumnOverAllRows(i, col);
        const numItems = object.length;
        let tempResult = '';
        for (let k = 0; k < numItems; k += 1) {
          object = this.getResponseForCompositeColumnOverAllRows(i, col);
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
    },
    handleResultOfTableProbe(response) {
      this.dataFromTableProbe = response?.result;
    },
    constructEventObject(action, value = null) {
      return {
        index: this.index,
        rowIndex: this.rowIndex,
        id: this.id,
        action,
        value,
      };
    },
    async handleRefreshTableDynamic(request) {
      console.log(request);
      if (request.id !== this.id) return;
      await this.refreshTableDynamic();
    },
  },
  created() {
    this.emitter.on('did-change-page', this.handlePagination);
    this.emitter.on('open-as-page', this.handleOpenAsPage);
    this.emitter.on('did-click-table-action', this.handleDidClickTableAction);
    this.emitter.on('did-take-column-action', this.handleDidTakeColumnAction);
    this.emitter.on('did-take-view-action', this.handleDidTakeViewAction);
    this.emitter.on('did-enter-view-df-name', this.handleDidEnterViewDFName);
    this.emitter.on('table-query-has-error', this.handleTableQueryHasError);
    this.emitter.on('did-create-transform', this.handleDidCreateTransform);
    this.emitter.on('did-close-transform', this.handleDidCloseTransform);
    this.emitter.on('status-of-table-code-execution', this.handleStatusOfTableCodeExecution);
    this.emitter.on('did-fake-click', this.handleDidFakeClick);
    this.emitter.on('save-table-as-csv', this.handleSaveTableAsCSV);
    this.emitter.on('add-new-column-to-table', this.handleAddNewColumn);
    this.emitter.on('result-of-table-probe', this.handleResultOfTableProbe);
    this.emitter.on('refresh-table-dynamic', this.handleRefreshTableDynamic);
  },
  async mounted() {
    if (this.showEmptyTable) return;
    if (this.isTruncated) {
      tableActions.setPropertyForView(this, 'rowsPerPage', 11);
    }
    // if table is display only - just return
    if (this.isDisplayOnly) return;

    // if table is from a dataframe and that dataframe is not in memory - show an error messafe
    // we would have tried to recreate that dataframe - but we cant - because we dont know where it came from
    if (this.tableData.length > 0 && this.interruptActionsFlag) {
      // this.errorMessage = this.tableDfMessage;
      // this.errorForDF = this.tableDfMessage;
      return;
    }

    if (this.hasRunId) return;

    // if table is from a data connection in dolphyn and has > 0 rows - refresh it
    if (this.tableData.length > 0 && !this.isDisplayOnly) {
      logger.log('forcing table state update');
      // this.$store.dispatch('modernTables/forceTableStateUpdate', { id: this.id, level: 'table' });
    }

    // console.log(this.formatsForView);
  },
  unmounted() {
    this.emitter.off('did-change-page', this.handlePagination);
    this.emitter.off('open-as-page', this.handleOpenAsPage);
    this.emitter.off('did-click-table-action', this.handleDidClickTableAction);
    this.emitter.off('did-take-column-action', this.handleDidTakeColumnAction);
    this.emitter.off('did-take-view-action', this.handleDidTakeViewAction);
    this.emitter.off('did-enter-view-df-name', this.handleDidEnterViewDFName);
    this.emitter.off('table-query-has-error', this.handleTableQueryHasError);
    this.emitter.off('did-create-transform', this.handleDidCreateTransform);
    this.emitter.off('did-close-transform', this.handleDidCloseTransform);
    this.emitter.off('status-of-table-code-execution', this.handleStatusOfTableCodeExecution);
    this.emitter.off('did-fake-click', this.handleDidFakeClick);
    this.emitter.off('save-table-as-csv', this.handleSaveTableAsCSV);
    this.emitter.off('add-new-column-to-table', this.handleAddNewColumn);
    this.emitter.off('result-of-table-probe', this.handleResultOfTableProbe);
    this.emitter.off('refresh-table-dynamic', this.handleRefreshTableDynamic);
  },
};
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.dolphyn-scrollable {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.dolphyn-scrollable::-webkit-scrollbar {
  display: none;
}

.fade-enter-active {
    animation: fade .25s;
  }

  .fade-leave-active {
    animation: fade .25s reverse;
  }

  @keyframes fade {
      0% {
          opacity: 0.5;
      }
      100% {
          opacity: 1;
      }
  }
</style>
