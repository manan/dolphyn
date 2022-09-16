<template>
  <div
    :style="cellStyleForRowIndex"
    @mouseover="handleMouseOver()"
    @mouseleave="handleMouseLeave()"
    @dblclick="handleCopy()"
    @click="handleClick()"
    ref="main"
  >
    <div
      :style="{ ...cellContentStyle, color: appTheme.subtitleText, fontStyle: 'italic' }"
      v-if="loadingContent || forceLoadingContent"
    >
      Queued...
    </div>
    <div
      :style="{
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
      }"
      v-else-if="isBoolean"
    >
      <input
        type="checkbox"
        :checked="cell === 'True'"
        :style="{ marginLeft: '0px', accentColor: appTheme.primaryColor, pointerEvents: 'none' }"
      >
      <div>{{ cell }}</div>
    </div>
    <Tag
      :tag="cell"
      :color="tagColor"
      :style="{ maxWidth: '100%' }"
      v-else-if="isCategorical && cell !== ''"
    />
    <div
      v-else-if="isMultiSelect"
      :style="{ display: 'flex', flexDirection: 'column', gap: '4px' }"
    >
      <Tag
        v-for="(cellValue, valIdx) in cellList"
        :style="{ maxWidth: '100%', width: 'fit-content' }"
        :color="getTagColor(cellValue)"
        :tag="cellValue"
        :key="valIdx"
      />
    </div>
    <a
      :href="cellUrl"
      target="_blank"
      rel="noreferrer noopener"
      :style="{ cursor: 'pointer !important' }"
      v-else-if="isUrl"
    >
      {{ cell }}
    </a>
    <a
      :href="`mailto:${cell}`"
      :style="{ cursor: 'pointer !important' }"
      v-else-if="isEmail"
    >
      {{ cell }}
    </a>
    <div v-else-if="isNumeric">
      <div :style="{ ...cellContentStyle, textAlign: 'right' }" v-if="!inModal">{{ cell }}</div>
      <div :style="newCellStyleForRowIndex(row, rowIndex, index)"></div>
    </div>
    <div v-else>
      <div :style="cellContentStyle" v-if="!inModal">{{ cell }}</div>
      <div :style="cellContentStyleForModal" v-if="inModal">{{ cell }}</div>
      <div :style="newCellStyleForRowIndex(row, rowIndex, index)"></div>
    </div>
    <div :style="cellHoverContainerStyle">
      <Button
        :leftIcon="{
          icon: iconForCopy,
        }"
        v-if="clickedCopy"
      />
      <Button
        :leftIcon="{
          icon: runIcon,
          iconSize: 14,
          vProps: { fill: appTheme.primaryColor, stroke: appTheme.primaryColor }
        }"
        :style="runButtonStyle"
        v-if="hovering && !inModal && !isIndexColumn && showRunIcon(index)"
        @click.stop="runCodeForCompositeColumn($event)"
        :tooltip="{ title: 'Run query', from: 'bottom' }"
      />
      <Button
        :leftIcon="{
          icon: expandIcon,
        }"
        v-if="hovering && !inModal && !isIndexColumn && !isColumnComposite"
        @click.stop="handleClickOnExpand($event)"
      />
    </div>
  </div>
</template>

<script>
/* eslint-disable */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */

import { mapGetters } from 'vuex';

import Button from '@/components/Common/Button/Button.vue';
import Tag from '@/components/Common/Tag/Tag.vue';

import * as helpers from '@/helpers/commonFunctions';

import * as insertsAPI from '@/apis/inserts';
import * as mapToTable from '@/logic/paneMenu/mapToTable';
import * as insertMenu from '@/utilities/insertMenu';

import checkIcon from '@/assets/icons/icon-check.svg';
import copyLinkIcon from '@/assets/icons/icon-url.svg';
import expandIcon from '@/assets/icons/icon-expand.svg';
import runIcon from '@/assets/icons/icon-play.svg';

import * as apiFormHandlers from '@/logic/paneMenu/apiFormHandlers';
import * as routinesForAPIQueries from '@/logic/paneMenu/routinesForAPIQueries';

import * as columnColors from '@/logic/tableHelpers/columnColors';
import * as tableStyleHelpers from '@/logic/tableHelpers/tableStyleHelpers';
import * as tableMetadata from '@/logic/tableHelpers/tableMetadata';

export default {
  name: 'TableCell',
  emits: ['update-active-cell'],
  components: {
    Tag,
    Button,
  },
  props: {
    row: {
      type: Array,
    },
    rowIndex: {
      type: Number,
    },
    index: {
      type: Number,
    },
    cell: {
      type: String,
    },
    colorFraction: {
      type: Number,
    },
    id: {
      type: String, // tableId
    },
    showAddColumn: {
      type: Boolean,
    },
    uniqueValues: {
      type: Array,
    },
    active: {
      type: Boolean,
    },
    inModal: {
      type: Boolean,
      default: false,
    },
    logoIcon: {
      type: String,
    },
    isColumnComposite: {
      type: Boolean,
    },
    forceLoadingContent: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      loadingContent: false,
      clickedCopy: false,
      hovering: false,
      ...tableStyleHelpers.tableStyleObject,
      cellHoverContainerStyle: {
        position: 'absolute',
        top: '4px',
        right: '4px',
        display: 'flex',
        gap: '2px',
      },
      checkIcon,
      copyLinkIcon,
      expandIcon,
      runIcon,
    };
  },
  computed: {
    isIndexColumn() {
      return tableMetadata.getRealIndex(this, this.index) === 0;
    },
    cellUrl() {
      if (this.cell.startsWith('http')) return this.cell;
      return `https://${this.cell}`;
    },
    typeRepr() {
      return this.headerTypeRepresentedList[tableMetadata.getRealIndex(this, this.index)];
    },
    isBoolean() {
      return this.typeRepr === 'Boolean';
    },
    isCategorical() {
      return this.typeRepr === 'Categorical';
    },
    isMultiSelect() {
      return this.typeRepr === 'MultiSelect';
    },
    isUrl() {
      return this.typeRepr === 'URL';
    },
    isEmail() {
      return this.typeRepr === 'Email';
    },
    isNumeric() {
      return this.typeRepr === 'Number';
    },
    cellList() {
      // useful for multi select
      return this.cell.split(',').map((x) => x.trim()).filter((x) => x !== '');
    },
    tagColor() {
      const valIndex = this.uniqueValues.indexOf(this.cell);
      const colorKeyList = Object.keys(this.appTheme.tags);
      if (valIndex === -1) return this.appTheme.tags[colorKeyList[0]];
      return this.appTheme.tags[colorKeyList[valIndex % colorKeyList.length]];
    },
    iconForCopy() {
      if (this.clickedCopy) return this.checkIcon;
      return this.copyLinkIcon;
    },
    headerColorConfigList() {
      return this.headerColorConfig(this.id);
    },
    // filteredRows in the table
    tableCurrentRows() {
      return this.filteredRows(this.id).toString();
    },
    fontSize() {
      return '14px';
    },
    minCellHeight() {
      return '32px';
    },
    cellHeight() {
      return '32px';
    },
    cellWidth() {
      return {
        width: '180px',
      };
    },
    cellPadding() {
      return '5px 8px';
    },
    headerStatusList() {
      return this.headerStatus(this.id);
    },
    headerIDList() {
      return this.headerIDs(this.id);
    },
    showIndex() {
      if (this.headerStatusList == null || this.headerStatusList.length === 0) return false;
      return this.headerStatusList[0];
    },
    columnId() {
      // index is the column index as it is current shown
      // get real index of the column
      // get id of the column from real index - may be column id should be passed as a prop to be safe
      return tableMetadata.getIdFromRealIndex(this, tableMetadata.getRealIndex(this, this.index));
    },
    headerTypeList() {
      return this.headerType(this.id) ?? [];
    },
    headerTypeRepresentedList() {
      return this.headerTypeRepresented(this.id) ?? [];
    },
    ...mapGetters('modernTables', ['headerColorConfig', 'filteredRows', 'wrapCells', 'headerStatus', 'headerIDs', 'headerStatsForColumn']),
    ...mapGetters('modernTables', ['headerType', 'headerTypeRepresented']),
    ...mapGetters('modernTables', ['composite', 'currPageNum', 'rowsPerPage', 'tableDataAllColumns']),
    wrappedDefaultCellStyle() {
      if (this.wrapCells(this.id) || this.inModal) {
        return {
          ...this.defaultTableTextCellStyle,
          fontSize: this.fontSize,
          minHeight: this.minCellHeight,
          whiteSpace: 'normal',
          padding: this.cellPadding,
        };
      }

      return {
        ...this.defaultTableTextCellStyle,
        whiteSpace: 'nowrap',
        fontSize: this.fontSize,
        minHeight: this.minCellHeight,
        height: this.cellHeight,
        padding: this.cellPadding,
      };
    },
    indexCellStyle() {
      // let borderTop;
      // if (this.rowIndex === 1) {
      //   borderTop = `1px solid ${this.appTheme.border}`;
      // }
      return {
        ...this.wrappedDefaultCellStyle,
        width: '70px',
        // position: 'sticky',
        // left: '0',
        zIndex: '1',
        color: this.appTheme.subtitleText,
        // background: this.appTheme.mainBackground,
        borderRight: `1px solid ${this.appTheme.border}`,
        // borderBottom: `1px solid ${this.appTheme.border}`,
        // borderTop,
      };
    },
    cellStyleForRowIndex() {
      const { row, rowIndex, index } = this;
      if (index === 0 && this.showIndex) {
        return this.indexCellStyle;
      } if (index === row.length - 1 && !this.showAddColumn) {
        // return this.lastTableTextCellStyle;
        return this.tableTextCellStyle;
      }

      return this.tableTextCellStyle;
    },
    tableTextCellStyle() {
      const { row, rowIndex, index } = this;
      const style = {
        ...this.wrappedDefaultCellStyle,
        ...this.cellWidth,
        borderRight: `1px solid ${this.appTheme.border}`,
        color: this.appTheme.headingText,
        position: 'relative',
      };

      if (this.active) {
        style.boxShadow = `${this.appTheme.primaryColor} 0 0 0 2px`;
        style.background = `${this.rgbWithOpacity(this.appTheme.primaryColor, this.tableCellOpacity)}`;
        style.zIndex = '2';
      }

      if (this.inModal) {
        // if (this.$refs.main != null) {
        //   const hasEllipsis = this.isEllipsisActive(this.$refs.main);
        //   if (hasEllipsis) {
        //     style.maxWidth = '400px';
        //     style.minWidth = '400px';
        //     style.width = '400px';
        //   }
        // }
        // style.width = 'fit-content';
        // style.maxWidth = '400px';
        // style.minWidth = '180px';
      }

      // Query for background if formatting
      style.background = this.backgroundForCell(row, rowIndex, index);
      return style;
    },
    lastTableTextCellStyle() {
      return {
        ...this.tableTextCellStyle,
        borderRight: 'none',
      };
    },
    runButtonStyle() {
      const background = this.rgbWithOpacity(this.appTheme.primaryColor, this.hoverOpacity);
      return {
        height: '20px',
        width: '20px',
        marginTop: '1px',
        background,
      };
    },
    blueColor() {
      // return this.appTheme.primaryColor;
      return this.appTheme.primaryColor;
    },
  },
  watch: {
    clickedCopy(val) {
      if (val === true) {
        setTimeout(() => { this.clickedCopy = false; this.$forceUpdate(); }, 1000);
      }
    },
  },
  methods: {
    // can move this to table.vue or tablevirtualscroller.vue to speed up tables TODO
    showRunIcon(colIndex) {
      const compositeData = this.getCompositeColumnInfo(colIndex);
      return compositeData?.hasPromises;
    },
    getCompositeColumnInfo(colIndex) {
      const realIndex = tableMetadata.getRealIndex(this, colIndex);
      const columnId = tableMetadata.getIdFromRealIndex(this, realIndex);
      const composite = this.composite(this.id);
      const data = (composite[columnId] ?? {});
      return data;
    },
    getTagColor(val) {
      const valIndex = this.uniqueValues.indexOf(val);
      const colorKeyList = Object.keys(this.appTheme.tags);
      if (valIndex === -1) return this.appTheme.tags[colorKeyList[0]];
      return this.appTheme.tags[colorKeyList[valIndex % colorKeyList.length]];
    },
    getRealIndexFromID(id) {
      return this.headerIDList.indexOf(id);
    },
    newCellStyleForRowIndex(row, rowIdx, idx) {
      if (idx === 0 && this.showIndex) return {};
      const realIndex = tableMetadata.getRealIndex(this, idx);
      let width = '180px';
      if (realIndex >= 0) {
        width = `${180 * this.colorFraction}px`;
      }

      return {
        height: '100%',
        width,
        position: 'absolute',
        top: 0,
        // left: 0,
        right: 0,
        background: this.newBackgroundForCell(row, rowIdx, idx),
      };
    },
    backgroundForCell(row, rowIdx, idx) {
      if (this.tableCurrentRows === '0') return '';

      const realIndex = tableMetadata.getRealIndex(this, idx);
      if (realIndex === -1) return '';

      const colorConfig = this.headerColorConfigList[realIndex];

      // return empty string if no color defined OR isHeatmap is null or isHeatmap is false
      if (colorConfig.colorId === 'none') return '';
      if (colorConfig.isHeatmap == null || !colorConfig.isHeatmap) return '';

      const colorList = columnColors.getColorFromId(this, colorConfig.colorId);
      if (colorList === '') return '';

      // calculate opacity - since we have access to min and max of a column from headerStats
      let fraction = this.colorFraction;
      if (fraction === -1) return '';

      // Assumes all colors are RGB as defined in themes.js

      // monochromatic pallette
      if (colorList.length === 1) {
        const color = colorList[0];
        return this.rgbWithOpacity(color, fraction);
      }

      // twoTone pallette
      if (colorList.length === 2) {
        const color1 = colorList[0];
        const color2 = colorList[1];
        return this.twoToneRgbMapping(color1, color2, fraction);
      }

      // 3 tone pallette - we map it to first and last color for now and ignore the middle color
      if (colorList.length === 3) {
        if (fraction <= 0.5) {
          fraction /= 0.5;
          const color1 = colorList[0];
          const color2 = colorList[1];
          return this.twoToneRgbMapping(color1, color2, fraction);
        }
        fraction = (fraction - 0.5) / 0.5;
        const color1 = colorList[1];
        const color2 = colorList[2];
        return this.twoToneRgbMapping(color1, color2, fraction);
      }

      return '';
    },
    newBackgroundForCell(row, rowIdx, idx) {
      if (this.tableCurrentRows === '0') return '';

      const realIndex = tableMetadata.getRealIndex(this, idx);
      if (realIndex === -1) return '';

      const colorConfig = this.headerColorConfigList[realIndex];

      // return empty string if colorId is none OR if isHeatmap is true
      if (colorConfig.colorId === 'none') return '';
      if (colorConfig.isHeatmap) return '';

      const colorList = columnColors.getColorFromId(this, colorConfig.colorId);
      if (colorList === '' || colorList.length === 0) return '';

      // Assumes all colors are RGB as defined in themes.js
      const fraction = 0.3;

      const color = colorList[0];
      return this.rgbWithOpacity(color, fraction);
    },
    handleMouseOver() {
      this.hovering = true;
    },
    handleMouseLeave() {
      this.hovering = false;
    },
    handleCopy() {
      this.clickedCopy = true;
      navigator.clipboard.writeText(this.cell).then(() => {}, () => {});
    },
    handleClick() {
      this.$emit('update-active-cell', { row: this.rowIndex, col: this.index });
    },
    transitionToPopup(anchor, width, name, props) {
      const component = {
        name,
        props,
      };

      this.showPopup(component, anchor, width);
    },
    handleClickOnExpand(event) {
      const anchor = helpers.cursorRectInWindow({ top: event.pageY, left: event.pageX });
      anchor.top -= 10;

      const componentData = {
        ...this.$props,
        anchor,
        inModal: true,
      };

      this.transitionToPopup(anchor, 400, 'TableCell', componentData);
    },
    isEllipsisActive(e) {
      return e.offsetWidth < e.scrollWidth;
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
    async runCodeForCompositeColumn(e) {
      this.loadingContent = true;
      const compositeData = this.getCompositeColumnInfo(this.index);
      if (!compositeData.hasPromises) return;

      const rowIndexToUse = tableMetadata.getRealRowIndex(this, this.rowIndex);

      const configForCell = (compositeData?.config ?? [])[rowIndexToUse];

      const { columnId: columnIdForIterator } = configForCell;
      const realIndexForIterator = tableMetadata.getRealIndexFromID(this, columnIdForIterator);
      const cellValue = this.row[realIndexForIterator]; // TODO - not quite accurate - assumes row does not have hidden columns

      const insertObject = insertMenu.getObjectById(configForCell.displayId);
      const queryFunction = insertObject?.queryFunction;
      configForCell.queryFunction = queryFunction;
      configForCell.getNewArgs = apiFormHandlers.getNewArgs;
  
      const objectForInsertsQuery = apiFormHandlers.constructObjectForInsertsQuery({ ...configForCell, cellValue });
      // const { result: data } = await insertsAPI.queryForInserts(objectForInsertsQuery);
      console.log(objectForInsertsQuery);
      const { result: data } = await routinesForAPIQueries.queryAPIService(objectForInsertsQuery.service, objectForInsertsQuery.userId, objectForInsertsQuery);
      const columnValue = mapToTable.getReducedRepresentation(data, (compositeData?.keys ?? []).join('.'));

      const realIndex = tableMetadata.getRealIndex(this, this.index);
      const columnId = tableMetadata.getIdFromRealIndex(this, realIndex);
      compositeData.data[rowIndexToUse] = data;

      this.$store.dispatch('modernTables/updateCompositeColumn', { pageId: this.id, id: columnId, data: compositeData });
      this.emitter.emit('did-take-column-action', this.constructEventObject('editCellValue', columnValue));
      await helpers.sleep(300);
      this.loadingContent = false;
    },
  },
};
</script>

<style scoped>
a {
  color: v-bind(blueColor);
}
</style>
