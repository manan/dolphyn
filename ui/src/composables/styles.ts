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
import * as layoutFunctions from '@/logic/layout/components';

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
  const { width, height } = useWindowSize();
  const category = ref<string>(resolveUnref(options.displayMode) ?? 'laptop');

  const update = () => {
    width.value -= layout.getTotalStickyMenuWidth();
    category.value = getCategoryByWidth(width.value);
    if (resolveUnref(options.displayMode) == null) return;
    // if selected displayMode is smaller than the viewport derived mode, use the displayMode as the category
    if (layout.state.deviceCategoryConfig[category.value].breakpoint > layout.state.deviceCategoryConfig[resolveUnref(options.displayMode)].breakpoint) {
      category.value = resolveUnref(options.displayMode);
    }
    category.value = resolveUnref(options.displayMode);
    height.value -= 93; // 45 + 16 + 32
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { category, width, height };
};

export const useMaxAppWidth = (options: gridSetting) => {
  const { category, width, height } = useWindowCategory({ displayMode: options.displayMode });
  const maxWidth = ref(0);
  const defaultHeight = ref(500);
  const scaleX = ref(1);
  const scaleY = ref(1);
  const scale = ref(1);
  const update = () => {
    maxWidth.value = Math.min(getMaxWidthByCategory(category.value), width.value);
    if (maxWidth.value === width.value && category.value !== 'mobile') {
      maxWidth.value = width.value - 2 * resolveUnref(options.margin);
    }
    defaultHeight.value = getDefaultHeightByCategory(category.value);
    scaleX.value = maxWidth.value / getMaxWidthByCategory(category.value);
    scaleY.value = height.value / getDefaultHeightByCategory(category.value);
    scale.value = Math.min(scaleX.value, scaleY.value);
  };

  update();
  useEventListener('resize', update, { passive: true });
  return { maxWidth, category, width, scale, defaultHeight };
};

export const useGridSetting = (options: gridSetting) => {
  const displayMode = ref<string>(resolveUnref(options.displayMode) ?? 'desktop');
  // const density = resolveUnref(options.density);
  // const margin = resolveUnref(options.margin) ?? 32;

  const gridCount = ref(0);
  const columnWidth = ref(0);
  const maxWidth = ref(0);
  const defaultHeight = ref(0);
  const category = ref(resolveUnref(options.displayMode));
  const scale = ref(1);

  // const settings = layout.state.gridLevels[density];
  // const { category, maxWidth, defaultHeight, scale } = useMaxAppWidth({ margin, displayMode: options.displayMode });

  const update = () => {
    console.log(`updating grid config category: ${category.value}, density ${resolveUnref(options.density)}`);
    const margin = resolveUnref(options.margin) ?? 32;

    const settings = layout.state.gridLevels[resolveUnref(options.density)];
    const result = useMaxAppWidth({ margin, displayMode: options.displayMode });
    category.value = result.category.value;
    maxWidth.value = result.maxWidth.value;
    defaultHeight.value = result.defaultHeight.value;
    scale.value = result.scale.value;

    gridCount.value = settings[category.value];
    columnWidth.value = maxWidth.value / gridCount.value;
  };

  update();
  useEventListener('resize', update, { passive: true });
  watch(() => [resolveUnref(options.displayMode), resolveUnref(options.density), resolveUnref(options.totalStickyMenuWidth)], update);
  return { gridCount, columnWidth, maxWidth, category, defaultHeight, scale };
};

export const usePointerWithinElement = (el) => {
  const pointerResult = usePointer();
  const scrollResult = useScroll(el);
  const x = ref(0);
  const y = ref(0);

  const update = () => {
    const elementResult = useElementBounding(el);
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
  componentType?: string;
  blocks?: any[];
  id?: string;
  newWidth?: number;
  newHeight?: number;
}

export const useUnitsConversionForComponent = (units: number, options: UnitsConversionOptions) => {
  const from = unref(options.from);
  const to = unref(options.to);
  const dimension = unref(options.dimension);
  const componentType = unref(options.componentType) ?? 'actionButton';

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

  const isOnTheSameDisplay = from.display === to.display;
  const fromMobile = from.display === 'mobile';
  const toMobile = to.display === 'mobile';
  const fromTablet = from.display === 'tablet';
  const toTablet = to.display === 'tablet';
  const fromLaptop = from.display === 'laptop';
  const toLaptop = to.display === 'laptop';
  const fromDesktop = from.display === 'desktop';
  const toDesktop = to.display === 'desktop';

  const isLargeDimension = units / fromGridCount >= 0.25;

  // console.log({ fromColumnWidth, toColumnWidth, dimension, from: JSON.stringify(from), to: JSON.stringify(to) });

  const advancedHeightCalc = () => {
    let result = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 1);
    if (result * toColumnWidth > 46 && componentType === 'actionButton') return result;
    result += 1;
    return result;
  };

  // if dimension is height, maintain the length
  if (dimension === 'height') {
    convertedUnits = advancedHeightCalc();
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

  // if going to Mobile, we only really allow 1 or 0.5 * gridCount or gridCount as the new length
  if (toMobile) {
    convertedUnits = Math.max(Math.round((fromColumnWidth * units) / toColumnWidth), 1);
    if (convertedUnits <= 1) return { convertedUnits };
    if (convertedUnits <= 0.5 * toGridCount) {
      convertedUnits = Math.floor(0.5 * toGridCount);
    } else {
      convertedUnits = toGridCount;
    }
    return { convertedUnits };
  }

  // if going from desktop to laptop, and width is very large, scale it
  if (fromDesktop && toLaptop && isLargeDimension) {
    convertedUnits = Math.max(Math.floor(((units * toGridCount) / fromGridCount)), 1);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // maintain length
  convertedUnits = Math.max(Math.round((fromColumnWidth * units) / toColumnWidth), 1);
  convertedUnits = Math.min(convertedUnits, toGridCount);
  return { convertedUnits };
};

export const useAutoLayout = (id, options: UnitsConversionOptions) => {
  const from = unref(options.from);
  const to = unref(options.to);
  const blocks = unref(options.blocks);
  const orderedBlocks = layoutFunctions.orderComponents(blocks, { display: from.display });

  const toDensity = layout.state.gridLevels[to.density];
  const toGridCount = toDensity[to.display];

  const newWidths: number[] = [];
  const newHeights: number[] = [];

  const newX: number[] = [];
  const newY: number[] = [];

  let yFilledSoFar = 0;
  let xRemainingOnCurrentLine = toGridCount;
  let nextYJump = 1;

  const getNewUnit = (i, dimension) => {
    const orderedPosition = orderedBlocks[i].position[from.display];
    const unit = orderedPosition[dimension];

    // if unit is 0 or stored density for the from display is different from the from.density, use desktop density and desktop units to convert
    if (unit === 0 || orderedPosition.density !== from.density) {
      const desktopPosition = orderedBlocks[i].position.desktop;
      return useUnitsConversionForComponent(desktopPosition[dimension], { from: { display: 'desktop', density: desktopPosition.density }, to: options.to, dimension }).convertedUnits;
    }

    // use standard from and to values to convert
    return useUnitsConversionForComponent(unit, { from: options.from, to: options.to, dimension }).convertedUnits;
  };

  for (let i = 0; i < orderedBlocks.length; i += 1) {
    const orderedPosition = orderedBlocks[i].position[from.display];
    const newWidthUnit = getNewUnit(i, 'width');
    newWidths.push(newWidthUnit);
    const newHeightUnit = getNewUnit(i, 'height');
    newHeights.push(newHeightUnit);

    let newXUnit = 0;
    let newYUnit = 0;

    const isCurrentElementBelowPreviousOne = i > 0 && orderedPosition.y > orderedBlocks[i - 1].position[from.display].y;

    // can fit in current line -> has x remaining that can accommodate the width and current element was not below previous one in the previous layout
    if (xRemainingOnCurrentLine >= newWidthUnit && !isCurrentElementBelowPreviousOne) {
      newXUnit = toGridCount - xRemainingOnCurrentLine;
      newYUnit = yFilledSoFar;
      xRemainingOnCurrentLine -= newWidthUnit;
      nextYJump = Math.max(nextYJump, newHeightUnit);
    } else {
      newXUnit = 0;
      yFilledSoFar += nextYJump;
      newYUnit = yFilledSoFar;
      xRemainingOnCurrentLine = toGridCount - newWidthUnit;
      nextYJump = Math.max(nextYJump, newHeightUnit);
    }

    newX.push(newXUnit);
    newY.push(newYUnit);
  }

  const indexInOrderedBlocks = orderedBlocks.map((b) => b.id).indexOf(id);
  return { x: newX[indexInOrderedBlocks], y: newY[indexInOrderedBlocks] };
};

export const useTranslateUnits = (units: number, options: UnitsConversionOptions) => {
  const from = unref(options.from);
  const to = unref(options.to);
  const dimension = unref(options.dimension);
  const id = unref(options.id);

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

  const isOnTheSameDisplay = from.display === to.display;
  const fromMobile = from.display === 'mobile';
  const toMobile = to.display === 'mobile';
  const fromTablet = from.display === 'tablet';
  const toTablet = to.display === 'tablet';
  const fromLaptop = from.display === 'laptop';
  const toLaptop = to.display === 'laptop';
  const fromDesktop = from.display === 'desktop';
  const toDesktop = to.display === 'desktop';

  // if on the same display, maintain the length
  if (isOnTheSameDisplay) {
    convertedUnits = Math.max(Math.ceil((fromColumnWidth * units) / toColumnWidth), 0);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if from mobile, maintain the length
  if (fromMobile) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  if (toMobile || toTablet) {
    const { x, y } = useAutoLayout(id, options);
    if (dimension === 'x') convertedUnits = x;
    else convertedUnits = y;
    return { convertedUnits };
  }

  // if from tablet to laptop or to desktop, maintain the length
  if (fromTablet && (toLaptop || toDesktop)) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if from laptop to desktop, maintain the length
  if (fromLaptop && toDesktop) {
    convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
    convertedUnits = Math.min(convertedUnits, toGridCount);
    return { convertedUnits };
  }

  // if from desktop to laptop, make sure we dont exceed the edges for x
  if (fromDesktop && toLaptop) {
    if (dimension === 'x') {
      const newWidth = unref(options.newWidth) ?? 1;
      convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
      if (convertedUnits + newWidth >= toGridCount) {
        convertedUnits = toGridCount - newWidth;
      }
      convertedUnits = Math.min(convertedUnits, toGridCount);
      return { convertedUnits };
    }
  }

  // all other cases, maintain the length
  convertedUnits = Math.max(Math.floor((fromColumnWidth * units) / toColumnWidth), 0);
  convertedUnits = Math.min(convertedUnits, toGridCount);

  return { convertedUnits };
};
