<template>
  <div
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
  >
    <div :style="xerContainerStyleCustom">
      <div :style="headerStyle">
        <div :style="titleContainerStyle">
          <div :style="titleStyle">{{ tableTitle }}</div>
        </div>
        <transition name="fade">
          <!-- <div v-if="showTableActions" :style="tableMenuContainerStyle">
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
          </div> -->
        </transition>
      </div>
    </div>
    <!-- <div v-if="showEmptyTable" :style="dataSourceNotSelectedStyle">
      Table component. Connect to a query result to view result.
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
    </div> -->
    <TableVirtualScrollerGrid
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
    <div :style="xerContainerStyleCustom">
      <div :style="footerStyle">
        <div :style="recordsStyle"> Show number of rows here </div>
        <div :style="paginationContainerStyle">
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
        <div v-if="true">
          {{ id }}
        </div>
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

import Button from '@/components/Common/Button/Button.vue';
import LoaderCircle from '@/components/Common/LoaderCircle.vue';
import Input from '@/components/Common/Input.vue';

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
    Button,
    // LoaderCircle,
    TableVirtualScrollerGrid,
    // Input,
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
    ...mapGetters('codeEnv', ['varDataFrameList', 'varList']),
    ...mapGetters('editor', ['editorInModal']),
    ...mapGetters('user', ['userData']),
    ...mapGetters('modernPages', ['currPage', 'pageObject', 'stickyMenus', 'allComponents', 'currPageId', 'configObject']),
    ...mapGetters('misc', ['isModalWide', 'isModalShowing']),
    totalPages() {
      return 10;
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
      return 'my beautiful table';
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
    currPageText() {
      return `${this.inputVal} / ${this.totalPages}`;
    },
    parentId() {
      return this.pageObject(this.id, this.runId)?.parentId;
    },
    isStickyMenuShowing() {
      return this.stickyMenus.length > 0;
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
  },
  methods: {
  },
  created() {
  },
  mounted() {
  },
  unmounted() {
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
