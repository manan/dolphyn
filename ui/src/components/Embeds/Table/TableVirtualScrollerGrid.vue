<template>
  <div
    v-bind="containerProps"
    :style="{
      overflow: widthForWrapperProps >= 708 ? 'auto' : 'hidden !important',
      scrollBehaviour: 'smooth',
      height: `${allRows.length * 32 + 2}px`,
    }"
  >
    <div :style="{ ...tableStyleObject.tableStyleDefault, padding: `0px ${paddingForTable}` }">
      <div :style="{ position: 'relative' }">
        <div
          v-bind="wrapperProps"
          :style="{
            ...tableStyleObject.tableBodyContainerStyle,
            width: `${widthForWrapperProps}px`,
          }"
        >
          <div
            v-for="{ index: rowIndex, data } in listRows"
            :key="rowIndex"
            :style="styleForRow(data)"
          >
            <div :style="tableHeaderContainerStyle" v-if="rowIndex === 0">
              <div
                :style="customStyleFoHeaderCellContainer(columnIndex)"
                v-for="{ index: columnIndex } in listColumns"
                :key="getKeyForColumnHeader(columnIndex)"
              >
                <div :style="tableHeaderCellStyle(columnIndex)" class="table-header">
                  <TableHeaderButton
                    :title="getTitleForColumn(columnIndex)"
                    :disabledOverride="columnIndex === 0"
                    :id="id"
                    :columnIndex="columnIndex"
                    :iconPath="columnIcons[columnIndex]"
                    :logoIcon="logoIcons[columnIndex]"
                    @click.stop="showColumnMenu($event, columnIndex, false)"
                    @contextmenu.prevent.stop="showColumnMenu($event, columnIndex, false)"
                  />
                </div>
              </div>
              <AddColumnButton
                v-if="showAddColumn"
                :id="id"
                @click.stop="emit('clicked-add-column', $event)"
                @contextmenu.prevent.stop="emit('clicked-add-column', $event)"
              />
            </div>
            <div :style="{ display: 'flex' }" v-else>
              <TableCell
                v-for="{ index: columnIndex } in listColumns"
                :key="`${rowIndex}_${columnIndex}`"
                :row="tableData[rowIndex] ?? []"
                :rowIndex="rowIndex"
                :index="columnIndex"
                :style="{
                  width: `${widthsForView[tableMetadata.getRealIndex($parent, columnIndex)]}px` }"
                :cellOld="(tableData[rowIndex] ?? [])[columnIndex] ?? ''"
                :cell="getCellData(rowIndex, columnIndex)"
                :id="id"
                :colorFraction="colorFractions[rowIndex][columnIndex]"
                :showAddColumn="showAddColumn"
                :uniqueValues="columnUniqueValues[columnIndex]"
                :active="activeCell.row === rowIndex && activeCell.col === columnIndex"
                :isColumnComposite="isCompositeList[columnIndex]"
                :forceLoadingContent="forceLoadingContentList
                  ?.[tableMetadata.getColumnIdFromShownColumnIndex($parent, columnIndex)]
                  ?.[tableMetadata.getRealRowIndex($parent, rowIndex)] ?? false"
                @update-active-cell="handleUpdateActiveCell($event)"
              />
              <div v-if="showAddColumn" :style="tableStyleObject.addColumnCellStyle" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable arrow-body-style */
/* eslint-disable no-unused-vars */

import { computed, ref, toRefs, watch } from 'vue';
import { useStore } from 'vuex';

import { useVirtualGrid } from '@/utilities/useVirtualGrid';
import theme from '@/global/theme';

import { tableStyleObject } from '@/logic/tableHelpers/tableStyleHelpers';

import * as columnFormatting from '@/logic/tableHelpers/columnFormatting';

import TableCell from './TableCell.vue';
import TableHeaderButton from './TableHeaderButton.vue';
import AddColumnButton from './AddColumnButton.vue';

import * as tableMetadata from '@/logic/tableHelpers/tableMetadata';

// emits
const emit = defineEmits(['show-column-menu', 'clicked-add-column', 'clicked-on-cell']);

// props
const props = defineProps({
  tableData: Array,
  id: String,
  showAddColumn: Boolean,
  showIndex: Boolean,
  paddingForTable: String,
  colNamesForDraggable: Array,
  blockActive: Boolean,
  columnIcons: Array,
  logoIcons: Array,
  columnUniqueValues: Array,
  widthsForView: Array,
  isCompositeList: Array,
  forceLoadingContentList: Object,
  formatsForView: Array,
  headerTypeList: Array,
});

const { tableData, id, showAddColumn, paddingForTable,
  colNamesForDraggable, showIndex, blockActive, columnIcons, logoIcons,
  columnUniqueValues, widthsForView, isCompositeList, forceLoadingContentList, formatsForView,
  headerTypeList } = toRefs(props);

const store = useStore();

const headerStatusList = computed(() => store.getters['modernTables/headerStatus'](id.value));

const allRows = computed(() => {
  return tableData.value.map((i) => {
    if (i === 0) {
      return {
        height: 31,
      };
    }
    return {
      height: 32,
    };
  });
});

const allColumns = computed(() => {
  return tableData.value[0].map((val, i) => {
    // setHeaderPropertyForView  - use this vuex action in modernTables to update widths for table
    const realColumnIndex = tableMetadata.getRealIndex({ headerStatusList: headerStatusList.value }, i);
    return {
      width: widthsForView.value[realColumnIndex],
    };
  });
});

const filteredRows = computed(() => {
  return allRows.value;
});

const filteredColumns = computed(() => {
  return allColumns.value;
});

const { listRows, listColumns, containerProps, wrapperProps, scrollTo } = useVirtualGrid(
  filteredRows,
  filteredColumns,
  {
    itemHeight: (i) => (filteredRows.value[i].height),
    itemWidth: (i) => (filteredColumns.value[i].width),
    overscan: 5,
  },
);

const activeCell = ref({ row: 0, col: 0 });

const handleUpdateActiveCell = (data) => {
  activeCell.value = data;
  emit('clicked-on-cell', data);
};

const showColumnMenu = (event, index, dragging = false) => {
  emit('show-column-menu', { event, index, dragging });
};

watch(blockActive, (newVal, oldVal) => {
  if (oldVal && !newVal) {
    handleUpdateActiveCell({ row: -1, col: -1 });
  }
});

// computed styles TODO - need to figire out theme access
const color = theme.appTheme().headingText;
const border = computed(() => { return theme.appTheme().border; });
const fontSize = '14px';

const firstTableHeaderCellContainerStyle = computed(() => {
  return {
    margin: '0px',
    display: 'inline-flex',
    // position: 'sticky',
    position: 'relative',
    height: '100%',
    left: '0',
    // background: this.appTheme.tableBackground,
    zIndex: '1',
    width: '70px',
  };
});

const tableHeaderContainerStyle = computed(() => {
  return {
    ...tableStyleObject.defaultTableHeaderContainerStyle,
    // background: this.appTheme.tableBackground,
    color,
    borderTop: `1px solid ${border.value}`,
    // borderLeft: `1px solid ${this.appTheme.border}`,
    boxShadow: `${border.value} 0px 1px 0px`,
    height: '31px',
  };
});

/*eslint-disable*/
const colorFractions = computed(() => {
  // ideas is simple, we look at the actual value of a cell, comapre it to min and max from headerStats
  // and send back a linear mapping between minOpacity and maxOpacity
  const fractions = [];
  const numCols = tableData.value[0]?.length ?? 0;
  const numRows = tableData.value?.length;
  const minOpacity = 0.01;
  const maxOpacity = 1;
  for (let rowIdx = 0; rowIdx < numRows; rowIdx += 1) {
    fractions.push([]);
  }
  for (let colIdx = 0; colIdx < numCols; colIdx += 1) {
    fractions.push([]);
    let minValue = Infinity;
    let maxValue = -Infinity;
    for (let rowIdx = 0; rowIdx < numRows; rowIdx += 1) {
      let value = tableData.value[rowIdx][colIdx];
      if (value != null && !isNaN(value) && value?.length > 0) {
        value = parseFloat(value);
        minValue = Math.min(minValue, value);
        maxValue = Math.max(maxValue, value);
      }
    }
    for (let rowIdx = 0; rowIdx < numRows; rowIdx += 1) {
      let value = tableData.value[rowIdx][colIdx];
      if (value != null && !isNaN(value) && value?.length > 0) {
        value = parseFloat(value);
        let result;
        if (maxValue === minValue) result = maxOpacity;
        else result = minOpacity + ((value - minValue) / (maxValue - minValue)) * (maxOpacity - minOpacity);
        fractions[rowIdx].push(result);
      } else {
        fractions[rowIdx].push(null);
      }
    }
  }
  return fractions;
});

const tableHeaderCellStyle = (index) => {
  if (index === 0 && showIndex.value) {
    return {
      ...tableStyleObject.defaultTableHeaderCellStyle,
      fontSize,
      width: `${widthsForView.value[index]}px`,
      borderRight: `1px solid ${border.value}`,
      height: '31px',
    };
  }


  const realColumnIndex = tableMetadata.getRealIndex({ headerStatusList: headerStatusList.value }, index);

  const style = {
    ...tableStyleObject.defaultTableHeaderCellStyle,
    width: `${widthsForView.value[realColumnIndex]}px`,
    fontSize,
  };

  if (index === colNamesForDraggable.length - 1 && !showAddColumn) {
    return style;
  }

  return {
    ...style,
    borderRight: `1px solid ${border.value}`,
  };
};

const customStyleFoHeaderCellContainer = (columnIndex) => {
  if (columnIndex === 0 && showIndex.value) {
    return {
      ...firstTableHeaderCellContainerStyle.value,
      width: `${widthsForView.value[columnIndex]}px`,
    };
  }

  const realColumnIndex = tableMetadata.getRealIndex({ headerStatusList: headerStatusList.value }, columnIndex);
  return {
    ...tableStyleObject.cellContainerStyle,
    width: `${widthsForView.value[realColumnIndex]}px`,
  };
};

const getKeyForColumnHeader = (index) => {
  if (index === 0 && showIndex.value) return 'index';
  return colNamesForDraggable.value[index - 1]?.key ?? colNamesForDraggable.value[index - 1];
};

const getTitleForColumn = (index) => {
  if (showIndex.value) return colNamesForDraggable.value[index - 1]?.title ?? '';
  return colNamesForDraggable.value[index]?.title ?? '';
};

const widthForWrapperProps = computed(() => {
  const wrapperWidth = parseInt(wrapperProps.value.style.width.slice(0, -2), 10);
  if (showAddColumn.value) return wrapperWidth + 32;
  return wrapperWidth;
});

const styleForRow = (data) => {
  return {
    height: `${data.height}px`,
    display: 'flex',
    borderBottom: `1px solid ${border.value}`,
  };
};

const getCellData = (rowIndex, columnIndex) => {
  const realColumnIndex = tableMetadata.getRealIndex({ headerStatusList: headerStatusList.value }, columnIndex);
  if (formatsForView.value[realColumnIndex] != null) {
    return columnFormatting.formatValue(
      (tableData.value[rowIndex] ?? [])[columnIndex] ?? '',
      formatsForView.value[realColumnIndex]?.format,
      headerTypeList.value[realColumnIndex],
    );
  }
  return (tableData.value[rowIndex] ?? [])[columnIndex];
};

watch(allColumns, (newVal, oldVal) => {
  if (newVal.length - oldVal.length === 1) {
    scrollTo(0, newVal.length);
  }
});

</script>

<style scoped>
::-webkit-resizer {
  display: none;
}
</style>
