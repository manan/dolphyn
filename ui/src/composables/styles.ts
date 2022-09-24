/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable import/prefer-default-export */
import { useWindowSize, useEventListener, usePointer, useScroll, useElementBounding } from '@vueuse/core';
import { ref, type Ref, watch, watchEffect } from 'vue';

import layout from '@/global/layout';

export const getCategoryByWidth = (value) => {
  if (value < layout.state.deviceCategoryConfig.mobile.breakpoint) return 'mobile';
  if (value < layout.state.deviceCategoryConfig.tablet.breakpoint) return 'tablet';
  if (value < layout.state.deviceCategoryConfig.laptop.breakpoint) return 'laptop';
  return 'desktop';
};

export const getMaxWidthByCategory = (value) => layout.state.deviceCategoryConfig[value]?.maxWidth ?? 1200;

export const getBreakpointByCategory = (value) => layout.state.deviceCategoryConfig[value]?.breakpoint ?? 1500;

export const useWindowCategory = ({ displayMode }) => {
  const { width } = useWindowSize();
  const category = ref(displayMode);

  const update = () => {
    width.value -= layout.getTotalStickyMenuWidth();
    category.value = getCategoryByWidth(width.value);
    if (displayMode == null) return;
    // if selected displayMode is smaller than the viewport derived mode, use the displayMode as the category
    if (layout.state.deviceCategoryConfig[category.value].breakpoint > layout.state.deviceCategoryConfig[displayMode].breakpoint) {
      category.value = displayMode;
    }
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { category, width };
};

export const useMaxAppWidth = ({ margin = 20, displayMode = 'laptop' }) => {
  const { category, width } = useWindowCategory({ displayMode });
  const maxWidth = ref(0);
  const update = () => {
    maxWidth.value = Math.min(getMaxWidthByCategory(category.value), width.value);
    if (maxWidth.value === width.value && category.value !== 'mobile') {
      maxWidth.value = width.value - 2 * margin;
    }
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { maxWidth, category, width };
};

interface gridSetting {
  density: Ref | string,
  margin: number,
  displayMode: Ref | string,
  totalStickyMenuWidth: Ref | number,
}

export const useGridSetting = ({ density, margin = 20, displayMode, totalStickyMenuWidth }: gridSetting) => {
  const refDisplayMode = ref(displayMode);
  const refDensity = ref(density);
  const refTotalStickyMenuWidth = ref(totalStickyMenuWidth);

  const gridCount = ref(0);
  const columnWidth = ref(0);

  const settings = layout.state.gridLevels[refDensity.value];
  const { category, maxWidth } = useMaxAppWidth({ margin, displayMode: refDisplayMode.value });

  const update = () => {
    gridCount.value = settings[category.value];
    columnWidth.value = maxWidth.value / gridCount.value;
    // console.log(`gridCount is ${gridCount.value}, category is ${category.value}, displayMode is ${refDisplayMode.value}`);
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { gridCount, columnWidth, maxWidth };
};

export const usePointerWithinElement = (el) => {
  const elementResult = useElementBounding(el);
  const pointerResult = usePointer();
  const scrollResult = useScroll(el);
  const x = ref(0);
  const y = ref(0);

  const update = () => {
    x.value = pointerResult.x.value - elementResult.x.value + scrollResult.x.value;
    y.value = pointerResult.y.value - elementResult.y.value + scrollResult.y.value;
  };

  useEventListener(el, 'pointerdown', update, { passive: true });
  useEventListener(el, 'pointermove', update, { passive: true });
  useEventListener(el, 'pointerleave', update, { passive: true });
  useEventListener(el, 'scroll', update, { passive: true });
  return { x, y };
};
