/* eslint-disable arrow-body-style */
/* eslint-disable nonblock-statement-body-position */
/* eslint-disable object-curly-newline */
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

export function useVirtualListHorizontal(list, options) {
  const containerRef = ref();
  const size = useElementSize(containerRef);

  const currentList = ref([]);
  const source = shallowRef(list);

  const state = ref({ start: 0, end: 10 });
  const { itemWidth, overscan = 5 } = options;

  const getViewCapacity = (containerWidth) => {
    if (typeof itemWidth === 'number') return Math.ceil(containerWidth / itemWidth);

    const { start = 0 } = state.value;
    let sum = 0;
    let capacity = 0;
    for (let i = start; i < source.value.length; i += 1) {
      const width = itemWidth(i);
      sum += width;
      if (sum >= containerWidth) {
        capacity = i;
        return capacity - start;
      }
      capacity += 1;
    }
    return capacity;
  };

  const getOffset = (scrollLeft) => {
    if (typeof itemWidth === 'number') return Math.floor(scrollLeft / itemWidth) + 1;

    let sum = 0;
    let offset = 0;
    for (let i = 0; i < source.value.length; i += 1) {
      const width = itemWidth(i);
      sum += width;
      if (sum >= scrollLeft) {
        offset = i;
        break;
      }
    }
    return offset + 1;
  };

  const calculateRange = () => {
    const element = containerRef.value;
    if (element) {
      const offset = getOffset(element.scrollLeft);
      const viewCapacity = getViewCapacity(element.clientWidth);

      const from = offset - overscan;
      const to = offset + viewCapacity + overscan;
      state.value = {
        start: from < 0 ? 0 : from,
        end: to > source.value.length
          ? source.value.length
          : to,
      };
      currentList.value = source.value
        .slice(state.value.start, state.value.end)
        .map((ele, index) => ({
          data: ele,
          index: index + state.value.start,
        }));
    }
  };

  watch([size.width, size.height, list], () => {
    calculateRange();
  });

  const totalWidth = computed(() => {
    if (typeof itemWidth === 'number') return source.value.length * itemWidth;
    return source.value.reduce((sum, _, index) => sum + itemWidth(index), 0);
  });

  const getDistanceLeft = (index) => {
    if (typeof itemWidth === 'number') {
      const width = index * itemWidth;
      return width;
    }
    const width = source.value
      .slice(0, index)
      .reduce((sum, _, i) => sum + itemWidth(i), 0);
    return width;
  };

  const scrollTo = (index) => {
    if (containerRef.value) {
      containerRef.value.scrollLeft = getDistanceLeft(index);
      calculateRange();
    }
  };

  const offsetLeft = computed(() => getDistanceLeft(state.value.start));
  const wrapperProps = computed(() => {
    return {
      style: {
        height: '100%',
        width: `${totalWidth.value - offsetLeft.value}px`,
        marginLeft: `${offsetLeft.value}px`,
      },
    };
  });

  const containerStyle = { overflowX: 'auto' };

  return {
    list: currentList,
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
