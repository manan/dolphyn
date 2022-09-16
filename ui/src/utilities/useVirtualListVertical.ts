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

export function useVirtualListVertical(list, options) {
  const containerRef = ref();
  const size = useElementSize(containerRef);

  const currentList = ref([]);
  const source = shallowRef(list);

  const state = ref({ start: 0, end: 10 });
  const { itemHeight, overscan = 5 } = options;

  const getViewCapacity = (containerHeight) => {
    if (typeof itemHeight === 'number') return Math.ceil(containerHeight / itemHeight);

    const { start = 0 } = state.value;
    let sum = 0;
    let capacity = 0;
    for (let i = start; i < source.value.length; i += 1) {
      const height = itemHeight(i);
      sum += height;
      if (sum >= containerHeight) {
        capacity = i;
        return capacity - start;
      }
      capacity += 1;
    }
    return capacity;
  };

  const getOffset = (scrollTop) => {
    if (typeof itemHeight === 'number') return Math.floor(scrollTop / itemHeight) + 1;

    let sum = 0;
    let offset = 0;
    for (let i = 0; i < source.value.length; i += 1) {
      const height = itemHeight(i);
      sum += height;
      if (sum >= scrollTop) {
        offset = i;
        break;
      }
    }
    return offset + 1;
  };

  const calculateRange = () => {
    const element = containerRef.value;
    if (element) {
      const offset = getOffset(element.scrollTop);
      const viewCapacity = getViewCapacity(element.clientHeight);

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

  const totalHeight = computed(() => {
    if (typeof itemHeight === 'number') return source.value.length * itemHeight;
    return source.value.reduce((sum, _, index) => sum + itemHeight(index), 0);
  });

  const getDistanceTop = (index) => {
    if (typeof itemHeight === 'number') {
      const height = index * itemHeight;
      return height;
    }
    const height = source.value
      .slice(0, index)
      .reduce((sum, _, i) => sum + itemHeight(i), 0);
    return height;
  };

  const scrollTo = (index) => {
    if (containerRef.value) {
      containerRef.value.scrollTop = getDistanceTop(index);
      calculateRange();
    }
  };

  const offsetTop = computed(() => getDistanceTop(state.value.start));
  const wrapperProps = computed(() => {
    return {
      style: {
        width: '100%',
        height: `${totalHeight.value - offsetTop.value}px`,
        marginTop: `${offsetTop.value}px`,
      },
    };
  });

  const containerStyle = { overflowY: 'auto' };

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

export const dummy = null;
