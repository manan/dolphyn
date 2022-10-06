/* eslint-disable arrow-body-style */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable import/prefer-default-export */
import { useWindowSize, useEventListener, usePointer, useScroll, useElementBounding } from '@vueuse/core';
import { ref, type Ref, watch, watchEffect, unref } from 'vue';
import type { MaybeComputedRef } from '@vueuse/shared';

import layout from '@/global/layout';

const resolveUnref = (r) => {
  return typeof r === 'function' ? r() : unref(r);
};

export const getCategoryByWidth = (value) => {
  if (value < layout.state.deviceCategoryConfig.mobile.breakpoint) return 'mobile';
  if (value < layout.state.deviceCategoryConfig.tablet.breakpoint) return 'tablet';
  if (value < layout.state.deviceCategoryConfig.laptop.breakpoint) return 'laptop';
  return 'desktop';
};

export const getMaxWidthByCategory = (value) => layout.state.deviceCategoryConfig[value]?.maxWidth ?? 1200;
export const getDefaultHeightByCategory = (value) => layout.state.deviceCategoryConfig[value]?.defaultHeight ?? 700;
export const getBreakpointByCategory = (value) => layout.state.deviceCategoryConfig[value]?.breakpoint ?? 1500;

interface gridSetting {
  density?: MaybeComputedRef<string>,
  margin?: MaybeComputedRef<number>,
  displayMode: MaybeComputedRef<string>,
  totalStickyMenuWidth?: MaybeComputedRef<number>,
}

export const useWindowCategory = (options: gridSetting) => {
  const { width } = useWindowSize();
  const category = ref<string>(resolveUnref(options.displayMode) ?? 'laptop');

  const update = () => {
    width.value -= layout.getTotalStickyMenuWidth();
    category.value = getCategoryByWidth(width.value);
    if (resolveUnref(options.displayMode) == null) return;
    // if selected displayMode is smaller than the viewport derived mode, use the displayMode as the category
    if (layout.state.deviceCategoryConfig[category.value].breakpoint > layout.state.deviceCategoryConfig[resolveUnref(options.displayMode)].breakpoint) {
      category.value = resolveUnref(options.displayMode);
    }
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { category, width };
};

export const useMaxAppWidth = (options: gridSetting) => {
  const { category, width } = useWindowCategory({ displayMode: options.displayMode });
  const maxWidth = ref(0);
  const defaultHeight = ref(500);
  const update = () => {
    maxWidth.value = Math.min(getMaxWidthByCategory(category.value), width.value);
    if (maxWidth.value === width.value && category.value !== 'mobile') {
      maxWidth.value = width.value - 2 * resolveUnref(options.margin);
    }
    defaultHeight.value = getDefaultHeightByCategory(category.value);
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { maxWidth, category, width, defaultHeight };
};

export const useGridSetting = (options: gridSetting) => {
  const displayMode = ref<string>(resolveUnref(options.displayMode) ?? 'desktop');
  const density = resolveUnref(options.density);
  const margin = resolveUnref(options.margin) ?? 20;

  const gridCount = ref(0);
  const columnWidth = ref(0);

  const settings = layout.state.gridLevels[density];
  const { category, maxWidth, defaultHeight } = useMaxAppWidth({ margin, displayMode: options.displayMode });

  const update = () => {
    gridCount.value = settings[category.value];
    columnWidth.value = maxWidth.value / gridCount.value;
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { gridCount, columnWidth, maxWidth, category, defaultHeight };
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

export interface UnitsConversionOptionsWithGridCount {
  from: {
    gridCount: number;
    maxWidth: number;
    units?: number;
  },
  to: {
    gridCount: number;
    maxWidth: number;
    units?: number;
  },
}

export interface UnitsConversionOptions {
  from: {
    density: string;
    display: string;
    units?: number;
  },
  to: {
    density: string;
    display: string;
    units?: number;
  },
  dimension: string;
}

export const useUnitsConversionForComponent = (units: number, options: UnitsConversionOptions) => {
  const from = unref(options.from);
  const to = unref(options.to);
  const dimension = unref(options.dimension);

  let convertedUnits = units;

  if (from.density === to.density && from.display === to.display) {
    convertedUnits = units;
    return { convertedUnits };
  }

  const fromDensity = layout.state.gridLevels[from.density];
  const toDensity = layout.state.gridLevels[to.density];

  const fromGridCount = fromDensity[from.display];
  const toGridCount = toDensity[to.display];

  const fromMaxWidth = layout?.state?.deviceCategoryConfig[from.display]?.maxWidth;
  const toMaxWidth = layout?.state?.deviceCategoryConfig[to.display]?.maxWidth;

  const fromColumnWidth = fromMaxWidth / fromGridCount;
  const toColumnWidth = toMaxWidth / toGridCount;

  const bigScreens = ['desktop', 'laptop'];
  const areBothDisplaysBig = bigScreens.includes(from.display) && bigScreens.includes(to.display);
  const isWidthRelativelyLarge = (units / fromGridCount) >= 0.1;
  const isOnTheSameDisplay = from.display === to.display;
  const fromMobile = from.display === 'mobile';

  // if dimension is height, maintain the length
  if (dimension === 'height') {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 1);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if on the same display, maintain the length
  if (isOnTheSameDisplay) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 1);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if from mobile, maintain the length
  if (fromMobile) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 1);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if width is relatively large, maintain the ratio
  if (isWidthRelativelyLarge && !areBothDisplaysBig) {
    convertedUnits = Math.max(Math.floor(((units * fromColumnWidth) / fromMaxWidth) * (toMaxWidth / toColumnWidth)), 1);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if areBothDisplaysBig, maintain width
  if (areBothDisplaysBig) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 1);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // maintain width?
  // convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 1);
  convertedUnits = Math.max(Math.floor(((units * fromColumnWidth) / fromMaxWidth) * (toMaxWidth / toColumnWidth)), 1);
  convertedUnits = Math.min(convertedUnits, toGridCount);
  return { convertedUnits };
};

export const useTranslateUnits = (units: number, options: UnitsConversionOptions) => {
  const from = unref(options.from);
  const to = unref(options.to);
  const dimension = unref(options.dimension);

  let convertedUnits = units;

  if (from.density === to.density && from.display === to.display) {
    convertedUnits = units;
    return { convertedUnits };
  }

  const fromDensity = layout.state.gridLevels[from.density];
  const toDensity = layout.state.gridLevels[to.density];

  const fromGridCount = fromDensity[from.display];
  const toGridCount = toDensity[to.display];

  const fromMaxWidth = layout?.state?.deviceCategoryConfig[from.display]?.maxWidth;
  const toMaxWidth = layout?.state?.deviceCategoryConfig[to.display]?.maxWidth;

  const fromColumnWidth = fromMaxWidth / fromGridCount;
  const toColumnWidth = toMaxWidth / toGridCount;

  const bigScreens = ['desktop', 'laptop'];
  const areBothDisplaysBig = bigScreens.includes(from.display) && bigScreens.includes(to.display);
  const isRelativelyLarge = (units / fromGridCount) >= 0.1;
  const isOnTheSameDisplay = from.display === to.display;
  const fromMobile = from.display === 'mobile';

  // if on the same display, maintain the length
  if (isOnTheSameDisplay) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if from mobile, maintain the length
  if (fromMobile) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if is relatively large, maintain the ratio
  if (isRelativelyLarge) {
    convertedUnits = Math.max(Math.floor(((units * fromColumnWidth) / fromMaxWidth) * (toMaxWidth / toColumnWidth)), 0);
    return { convertedUnits };
  }

  // if areBothDisplaysBig, maintain length
  if (areBothDisplaysBig) {
    // convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
    convertedUnits = Math.max(Math.floor(((units * fromColumnWidth) / fromMaxWidth) * (toMaxWidth / toColumnWidth)), 0);
    return { convertedUnits };
  }

  // maintain length
  // convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
  convertedUnits = Math.max(Math.floor(((units * fromColumnWidth) / fromMaxWidth) * (toMaxWidth / toColumnWidth)), 0);

  return { convertedUnits };
};
