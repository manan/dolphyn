<!-- eslint-disable prefer-destructuring -->
<!-- eslint-disable max-len -->
<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <div
    :style="containerStyle" :data-block-id="pageId"
    @mouseover="hovering = true"
    @mouseleave="hovering = false"
  >
    <div ref="target" :style="{ width: '100%', height: '100%' }">
      <div :style="grabContainerStyle" v-if="isActive">
        <Button
          :leftIcon="{ icon: grabIcon, isSecondary: true, iconSize: 12, vProps: { stroke: 'white' } }"
          :title="title" :purpose="'primary'" :size="'small'"
          :style="grabButtonStyle"
        />
      </div>
      <div :style="componentStyle">
        <!-- {{ content }} -->
        <!-- <component :is="loadedComponent" v-bind="propsForComponent" /> -->
        <Embed :pageId="pageId" />
      </div>
    </div>
    <GenericBlockResizer
      :pageId="pageId" :direction="'right'" :columnWidth="columnWidth" :gridCount="gridCount"
      :widthUnits="widthUnits" :heightUnits="heightUnits" :density="density" :display="category" :blockSelected="blockSelected" :isDragging="isDragging"
      @updated-position="handleUpdatedPosition($event, 'right')"
      @finished-resizing="savePosition('right')"
    />
    <GenericBlockResizer
      :pageId="pageId" :direction="'bottom'" :columnWidth="columnWidth" :gridCount="gridCount"
      :widthUnits="widthUnits" :heightUnits="heightUnits" :density="density" :display="category" :blockSelected="blockSelected" :isDragging="isDragging"
      @updated-position="handleUpdatedPosition($event, 'bottom')"
      @finished-resizing="savePosition('bottom')"
      v-if="showVerticalResizer"
    />
    <GenericBlockResizer
      :pageId="pageId" :direction="'left'" :columnWidth="columnWidth" :gridCount="gridCount"
      :widthUnits="widthUnits" :heightUnits="heightUnits" :density="density" :display="category" :blockSelected="blockSelected" :isDragging="isDragging"
      @updated-position="handleUpdatedPosition($event, 'left')"
      @finished-resizing="savePosition('left')"
    />
    <GenericBlockResizer
      :pageId="pageId" :direction="'top'" :columnWidth="columnWidth" :gridCount="gridCount"
      :widthUnits="widthUnits" :heightUnits="heightUnits" :density="density" :display="category" :blockSelected="blockSelected" :isDragging="isDragging"
      @updated-position="handleUpdatedPosition($event, 'top')"
      @finished-resizing="savePosition('top')"
      v-if="showVerticalResizer"
    />
  </div>
</template>

<script>
/* eslint-disable vue/no-multiple-template-root */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
/* eslint-disable object-property-newline */
/* eslint-disable prefer-destructuring */

import { ref, computed, inject, watchEffect, watch } from 'vue';
import { throttle, isEqual } from 'lodash';
import * as helpers from '@/helpers/commonFunctions';

import { useDraggableInGrid } from '@/composables/draggable';
import { useUnitsConversionForComponent, useTranslateUnits } from '@/composables/styles';

import { useBlockStore } from '@/store/blockStore';
import { adjustScroll } from '@/helpers/scrollFunctions';
import * as definitions from '@/logic/definitions/components';

import Button from '@/components/Common/Button/Button.vue';
import grabIcon from '@/assets/icons/icon-grab.svg';
import Embed from '@/components/Embeds/Embed.vue';

import GenericBlockResizer from './GenericBlockResizer.vue';

export default {
  setup(props) {
    const blockStore = useBlockStore();
    const gridCount = inject('gridCount');
    const columnWidth = inject('columnWidth');
    const maxHeight = inject('maxHeight');

    const title = computed(() => blockStore.title(props.pageId));
    const content = computed(() => blockStore.title(props.pageId));

    const positionByDisplay = computed(() => blockStore.positionByDisplay(props.pageId, props.category));

    const storedWidth = computed(() => useUnitsConversionForComponent(positionByDisplay.value.width, { from: { display: props.category, density: positionByDisplay.value.density }, to: { density: props.density, display: props.category }, dimension: 'width' }).convertedUnits);
    const storedHeight = computed(() => useUnitsConversionForComponent(positionByDisplay.value.height, { from: { display: props.category, density: positionByDisplay.value.density }, to: { density: props.density, display: props.category }, dimension: 'height' }).convertedUnits);
    const storedX = computed(() => positionByDisplay.value.x);
    const storedY = computed(() => positionByDisplay.value.y);

    const positionObject = ref({
      width: storedWidth.value,
      height: storedHeight.value,
      x: storedX.value,
      y: storedY.value,
    });

    const prevDensityDisplay = ref({
      density: props.density,
      display: props.category,
    });

    const positionObjectNormalized = computed(() => {
      return {
        width: positionObject.value.width,
        height: positionObject.value.height,
        x: positionObject.value.x * columnWidth.value,
        y: positionObject.value.y * columnWidth.value,
      };
    });

    const onMove = adjustScroll();
    const target = ref(null);
    const draggableResult = useDraggableInGrid(target, {
      initialValue: positionObjectNormalized,
      preventDefault: true,
      gridCount,
      columnWidth,
      maxHeight,
      onMove,
    });

    const roundToNearest = (val, unit) => {
      let result = val - (val % unit);
      if ((val % unit) / unit > 0.5) {
        result += unit;
      }
      return result;
    };

    watch(() => [draggableResult.x.value, draggableResult.y.value], () => {
      const tempDict = {
        x: roundToNearest(parseFloat(draggableResult.x.value), columnWidth.value) / columnWidth.value,
        y: roundToNearest(parseFloat(draggableResult.y.value), columnWidth.value) / columnWidth.value,
      };
      positionObject.value = {
        ...positionObject.value,
        ...tempDict,
      };
      console.log(`M5 new position object is ${JSON.stringify(positionObject.value)}`);
    });

    const currentDraggingElementPosition = inject('currentDraggingElementPosition');

    return { blockStore, draggableResult, target, title, content, columnWidth, gridCount, storedWidth, storedHeight, storedX, storedY, currentDraggingElementPosition, positionObject, prevDensityDisplay };
  },
  props: {
    pageId: {
      type: String,
    },
    category: {
      type: String,
      default: 'desktop',
    },
    density: {
      type: String,
      default: 'normal',
    },
    blockSelected: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      hovering: false,
      grabIcon,
    };
  },
  components: {
    Button,
    GenericBlockResizer,
    Embed,
  },
  computed: {
    widthUnits() {
      return this.positionObject.width;
    },
    heightUnits() {
      return this.positionObject.height;
    },
    xUnits() {
      return this.positionObject.x;
    },
    yUnits() {
      return this.positionObject.y;
    },
    snappedX() {
      return this.xUnits * this.columnWidth;
    },
    snappedY() {
      return this.yUnits * this.columnWidth;
    },
    containerStyle() {
      const result = {
        width: `${this.widthUnits * this.columnWidth - 1}px`,
        height: `${this.heightUnits * this.columnWidth - 1}px`,
        position: 'absolute',
        transform: `translate3d(${this.snappedX + 1}px, ${this.snappedY + 1}px, 0px)`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transition: 'transform 30ms ease-in-out, width 30ms ease-in-out, height 30ms ease-in-out',
        borderRadius: this.appTheme.borderRadius.small,
        background: this.appTheme.mainBackground,
        willChange: 'transform',
      };
      if (this.isActive) {
        result.outline = `1px solid ${this.appTheme.primaryColor}`;
        result.zIndex = 1;
      }
      if (this.areOtherBlocksBeingChanged) {
        result.outline = `1px solid ${this.rgbWithOpacity(this.appTheme.primaryColor, 0.5)}`;
      }
      if (this.isDragging || this.isResizing) {
        result.cursor = 'default';
        result.zIndex = 1;
      } else {
        result.cursor = 'revert';
        result.zIndex = 'revert';
      }
      return result;
    },
    grabContainerStyle() {
      return {
        position: 'absolute',
        transform: 'translateY(calc(-100% - 2px))',
        display: 'flex',
        gap: '1px',
        background: this.rgbWithOpacity(this.appTheme.primaryColor, this.softOpacity),
        fontSize: '0.5rem',
        color: this.appTheme.headingText,
        top: '0px',
        left: '-1px',
        alignItems: 'center',
        cursor: 'move',
        borderRadius: this.appTheme.borderRadius.small,
      };
    },
    grabButtonStyle() {
      return { height: '18px', padding: '0px 4px 0px 0px', borderRadius: this.appTheme.borderRadius.small, gap: '2px', cursor: 'move' };
    },
    componentStyle() {
      return {
        color: this.appTheme.headingText,
        fontSize: '1rem',
        width: '100%',
        height: '100%',
        padding: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      };
    },
    isActive() {
      return this.hovering || this.isDragging || this.isResizing || this.blockSelected;
    },
    isDragging() {
      return this.draggableResult.isDragging.value;
    },
    isResizing() {
      return this.blockStore.isResizing(this.pageId);
    },
    isAnyBlockDragging() {
      return this.blockStore.isAnyBlockDragging;
    },
    isAnyBlockResizing() {
      return this.blockStore.isAnyBlockResizing;
    },
    areOtherBlocksBeingChanged() {
      return (this.isAnyBlockDragging || this.isAnyBlockResizing) && !this.isActive;
    },
    isActionButton() {
      return definitions.isActionButton(this.blockStore.page(this.pageId));
    },
    showVerticalResizer() {
      return !this.isActionButton;
    },
  },
  watch: {
    isDragging() {
      this.blockStore.setDragBlockId(this.isDragging ? this.pageId : null);
      this.currentDraggingElementPosition.x = this.snappedX;
      this.currentDraggingElementPosition.y = this.snappedY;
      // if (!this.isDragging) this.blockStore.updateTranslateValues(this.pageId, { x: this.positionObject.x, y: this.positionObject.y });
      if (!this.isDragging) this.blockStore.updatePosition(this.pageId, { positionObject: this.positionObject, display: this.category, density: this.density });
    },
    snappedY() {
      this.currentDraggingElementPosition.y = this.snappedY;
    },
    snappedX() {
      this.currentDraggingElementPosition.x = this.snappedX;
    },
    // storedWidth: {
    //   deep: true,
    //   handler(newVal, oldVal) {
    //     if (isEqual(newVal, oldVal)) return;
    //     if (isEqual(newVal, this.positionObject.width)) return;
    //     this.positionObject.width = { ...newVal };
    //   },
    // },
    // storedHeight: {
    //   deep: true,
    //   handler(newVal, oldVal) {
    //     if (isEqual(newVal, oldVal)) return;
    //     if (isEqual(newVal, this.positionObject.height)) return;
    //     this.positionObject.height = { ...newVal };
    //   },
    // },
    // storedX(newVal, oldVal) {
    //   if (newVal === oldVal) return;
    //   if (isEqual(newVal, this.positionObject.x)) return;
    //   this.positionObject.x = { ...newVal };
    // },
    // storedY(newVal, oldVal) {
    //   if (newVal === oldVal) return;
    //   if (isEqual(newVal, this.positionObject.y)) return;
    //   this.positionObject.y = { ...newVal };
    // },
    category(newVal, oldVal) {
      this.prevDensityDisplay.display = oldVal;
      console.log(`changing category, position is ${JSON.stringify(this.positionObject)}`);
      const newWidth = useUnitsConversionForComponent(this.positionObject.width, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'width' }).convertedUnits;
      const newHeight = useUnitsConversionForComponent(this.positionObject.height, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'height' }).convertedUnits;
      const newX = useTranslateUnits(this.positionObject.x, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'x' }).convertedUnits;
      const newY = useTranslateUnits(this.positionObject.y, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'y' }).convertedUnits;
      const obj = { width: newWidth, height: newHeight, x: newX, y: newY };
      this.positionObject = {
        ...this.positionObject,
        ...obj,
      };
      console.log(`M3 new position object is ${JSON.stringify(this.positionObject)}`);
    },
    density(newVal, oldVal) {
      this.prevDensityDisplay.density = oldVal;
      console.log(`changing density, position is ${JSON.stringify(this.positionObject)}`);
      const newWidth = useUnitsConversionForComponent(this.positionObject.width, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'width' }).convertedUnits;
      const newHeight = useUnitsConversionForComponent(this.positionObject.height, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'height' }).convertedUnits;
      const newX = useTranslateUnits(this.positionObject.x, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'x' }).convertedUnits;
      const newY = useTranslateUnits(this.positionObject.y, { from: this.prevDensityDisplay, to: { density: this.density, display: this.category }, dimension: 'y' }).convertedUnits;
      const obj = { width: newWidth, height: newHeight, x: newX, y: newY };
      this.positionObject = {
        ...this.positionObject,
        ...obj,
      };
      console.log(`M2 new position object is ${JSON.stringify(this.positionObject)}`);
    },
    widthUnits(newVal, oldVal) {
      console.log(`*** widthunits changed from ${oldVal} to ${newVal}`);
    },
  },
  methods: {
    handleUpdatedPosition(posObject, direction) {
      const newDict = {};
      if ('width' in posObject) {
        newDict.width = posObject.width.units;
      }
      if ('x' in posObject) {
        newDict.x = posObject.x.units;
      }
      if ('height' in posObject) {
        newDict.height = posObject.height.units;
      }
      if ('y' in posObject) {
        newDict.y = posObject.y.units;
      }
      this.positionObject = {
        ...this.positionObject,
        ...newDict,
      };
      console.log(`M1 - ${direction}, ${JSON.stringify(posObject)} new position object is ${JSON.stringify(this.positionObject)}`);
    },
    savePosition(direction) {
      // if (direction === 'right') {
      //   this.blockStore.updateWidth(this.pageId, { ...(this.positionObject.width) });
      // }
      // if (direction === 'bottom') {
      //   this.blockStore.updateHeight(this.pageId, { ...(this.positionObject.height) });
      // }
      // if (direction === 'left') {
      //   this.blockStore.updateWidth(this.pageId, { ...(this.positionObject.width) });
      //   this.blockStore.updateTranslateValues(this.pageId, { x: this.positionObject.x, y: this.positionObject.y });
      // }
      // if (direction === 'top') {
      //   this.blockStore.updateHeight(this.pageId, { ...(this.positionObject.height) });
      //   this.blockStore.updateTranslateValues(this.pageId, { x: this.positionObject.x, y: this.positionObject.y });
      // }
      this.blockStore.updatePosition(this.pageId, { positionObject: this.positionObject, display: this.category, density: this.density });
    },
  },
};
</script>

<style lang="scss" scoped>

</style>
