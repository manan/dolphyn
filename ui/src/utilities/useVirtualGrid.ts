/* eslint-disable object-curly-newline */
/* eslint-disable arrow-body-style */

import { computed, ref, shallowRef, watch } from 'vue';
import { useElementSize } from '@vueuse/core';

// export interface UseVirtualListOptions {
//   /**
//    * item height, accept a pixel value or a function that returns the height
//    *
//    * @default 0
//    */
//   itemHeight: number | ((index: number) => number)
//   /**
//    * the extra buffer items outside of the view area
//    *
//    * @default 5
//    */
//   overscan?: number
// }

// export interface UseVirtualListItem<T> {
//   data: T
//   index: number
// }

export const dummy = null;

export function useVirtualGrid(listRows, listColumns, options) {
  const containerRef = ref();
  const size = useElementSize(containerRef);

  const currentListRows = ref([]);
  const currentListColumns = ref([]);

  const sourceRows = shallowRef(listRows);
  const sourceColumns = shallowRef(listColumns);

  const state = ref({ startRow: 0, endRow: 10, startColumn: 0, endColumn: 10 });
  const { itemHeight, itemWidth, overscan = 5 } = options;

  const getViewCapacityColumns = (containerWidth) => {
    if (typeof itemWidth === 'number') return Math.ceil(containerWidth / itemWidth);

    const { startColumn = 0 } = state.value;
    let sum = 0;
    let capacity = 0;
    for (let i = startColumn; i < sourceColumns.value.length; i += 1) {
      const width = itemWidth(i);
      sum += width;
      if (sum >= containerWidth) {
        capacity = i;
        return capacity - startColumn;
      }
      capacity += 1;
    }
    return capacity;
  };

  const getViewCapacityRows = (containerHeight) => {
    if (typeof itemHeight === 'number') return Math.ceil(containerHeight / itemHeight);

    const { startRow = 0 } = state.value;
    let sum = 0;
    let capacity = 0;
    for (let i = startRow; i < sourceRows.value.length; i += 1) {
      const height = itemHeight(i);
      sum += height;
      if (sum >= containerHeight) {
        capacity = i;
        return capacity - startRow;
      }
      capacity += 1;
    }
    return capacity;
  };

  const getOffsetLeft = (scrollLeft) => {
    if (typeof itemWidth === 'number') return Math.floor(scrollLeft / itemWidth) + 1;

    let sum = 0;
    let offset = 0;
    for (let i = 0; i < sourceColumns.value.length; i += 1) {
      const width = itemWidth(i);
      sum += width;
      if (sum >= scrollLeft) {
        offset = i;
        break;
      }
    }
    return offset + 1;
  };

  const getOffsetTop = (scrollTop) => {
    if (typeof itemHeight === 'number') {
      // return Math.floor(scrollTop / itemHeight) + 1
      return Math.floor(scrollTop / itemHeight) - 1;
    }

    let sum = 0;
    let offset = 0;
    for (let i = 0; i < sourceRows.value.length; i += 1) {
      const height = itemHeight(i);
      sum += height;
      if (sum >= scrollTop) {
        offset = i;
        break;
      }
    }
    // return offset + 1;
    return offset - 1;
  };

  const calculateRange = () => {
    const element = containerRef.value;
    if (element) {
      const offsetTop = getOffsetTop(element.scrollTop);
      const viewCapacityRows = getViewCapacityRows(element.clientHeight);

      const offsetLeft = getOffsetLeft(element.scrollLeft);
      const viewCapacityColumns = getViewCapacityColumns(element.clientWidth);

      const fromRow = offsetTop - overscan;
      const toRow = offsetTop + viewCapacityRows + overscan;

      const fromColumn = offsetLeft - overscan;
      const toColumn = offsetLeft + viewCapacityColumns + overscan;

      state.value = {
        startRow: fromRow < 0 ? 0 : fromRow,
        endRow: toRow > sourceRows.value.length ? sourceRows.value.length : toRow,
        startColumn: fromColumn < 0 ? 0 : fromColumn,
        endColumn: toColumn > sourceColumns.value.length ? sourceColumns.value.length : toColumn,
      };
      currentListRows.value = sourceRows.value
        .slice(state.value.startRow, state.value.endRow)
        .map((ele, index) => ({
          data: ele,
          index: index + state.value.startRow,
        }));

      currentListColumns.value = sourceColumns.value
        .slice(state.value.startColumn, state.value.endColumn)
        .map((ele, index) => ({
          data: ele,
          index: index + state.value.startColumn,
        }));
    }
  };

  watch([size.width, size.height, listRows, listColumns], () => {
    calculateRange();
  });

  const totalWidth = computed(() => {
    if (typeof itemWidth === 'number') return sourceColumns.value.length * itemWidth;
    return sourceColumns.value.reduce((sum, _, index) => sum + itemWidth(index), 0);
  });

  const totalHeight = computed(() => {
    if (typeof itemHeight === 'number') return sourceRows.value.length * itemHeight;
    return sourceRows.value.reduce((sum, _, index) => sum + itemHeight(index), 0);
  });

  const getDistanceTop = (index) => {
    if (typeof itemHeight === 'number') {
      const height = index * itemHeight;
      return height;
    }
    const height = sourceRows.value
      .slice(0, index)
      .reduce((sum, _, i) => sum + itemHeight(i), 0);
    return height;
  };

  const getDistanceLeft = (index) => {
    if (typeof itemWidth === 'number') {
      const width = index * itemWidth;
      return width;
    }
    const width = sourceColumns.value
      .slice(0, index)
      .reduce((sum, _, i) => sum + itemWidth(i), 0);
    return width;
  };

  const scrollTo = (indexRow, indexColumn) => {
    if (containerRef.value) {
      containerRef.value.scrollTop = getDistanceTop(indexRow);
      containerRef.value.scrollLeft = getDistanceLeft(indexColumn);
      calculateRange();
    }
  };

  const offsetTop = computed(() => getDistanceTop(state.value.startRow));
  const offsetLeft = computed(() => getDistanceLeft(state.value.startColumn));

  const wrapperProps = computed(() => {
    return {
      style: {
        height: `${totalHeight.value - offsetTop.value}px`,
        width: `${totalWidth.value - offsetLeft.value}px`,
        marginLeft: `${offsetLeft.value}px`,
        marginTop: `${offsetTop.value}px`,
      },
    };
  });

  const containerStyle = { overflow: 'auto' };

  return {
    listRows: currentListRows,
    listColumns: currentListColumns,
    scrollTo,
    containerProps: {
      ref: containerRef,
      onScroll: () => {
        calculateRange();
      },
      style: containerStyle,
    },
    wrapperProps,
  };
}
