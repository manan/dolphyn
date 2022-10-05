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
    const storedWidth = computed(() => blockStore.width(props.pageId));
    const storedHeight = computed(() => blockStore.height(props.pageId));
    const storedX = computed(() => blockStore.x(props.pageId));
    const storedY = computed(() => blockStore.y(props.pageId));

    const positionObject = ref({
      width: { ...(storedWidth.value) },
      height: { ...(storedHeight.value) },
      x: { ...(storedX.value) },
      y: { ...(storedY.value) },
    });

    const positionObjectNormalized = computed(() => {
      return {
        width: positionObject.value.width,
        height: positionObject.value.height,
        x: useTranslateUnits(positionObject.value.x.units, { from: positionObject.value.x, to: { density: props.density, display: props.category } }).convertedUnits * columnWidth.value,
        y: useTranslateUnits(positionObject.value.y.units, { from: positionObject.value.y, to: { density: props.density, display: props.category } }).convertedUnits * columnWidth.value,
      };
    });

    const onMove = adjustScroll();
    const target = ref(null);
    const draggableResult = useDraggableInGrid(target, {
      // initialValue: { x: positionObject.value.x, y: positionObject.value.y },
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
        x: { units: roundToNearest(parseFloat(draggableResult.x.value), columnWidth.value) / columnWidth.value, density: props.density, display: props.category },
        y: { units: roundToNearest(parseFloat(draggableResult.y.value), columnWidth.value) / columnWidth.value, density: props.density, display: props.category },
      };
      positionObject.value = {
        ...positionObject.value,
        ...tempDict,
      };
    });

    const currentDraggingElementPosition = inject('currentDraggingElementPosition');

    return { blockStore, draggableResult, target, title, content, columnWidth, gridCount, storedWidth, storedHeight, storedX, storedY, currentDraggingElementPosition, positionObject };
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
      const width = this.positionObject.width;
      const result = useUnitsConversionForComponent(width.units, { from: width, to: { density: this.density, display: this.category }, dimension: 'width' }).convertedUnits;
      // if (this.pageId === 'def') console.log(width.units, result);
      return result;
    },
    heightUnits() {
      const height = this.positionObject.height;
      const result = useUnitsConversionForComponent(height.units, { from: height, to: { density: this.density, display: this.category }, dimension: 'height' }).convertedUnits;
      return result;
    },
    xUnits() {
      const x = this.positionObject.x;
      // return x.units; // TODO - add transformer function here
      const result = useTranslateUnits(x.units, { from: x, to: { density: this.density, display: this.category } }).convertedUnits;
      return result;
    },
    yUnits() {
      const y = this.positionObject.y;
      // return y.units; // TODO - add transformer function here
      const result = useTranslateUnits(y.units, { from: y, to: { density: this.density, display: this.category } }).convertedUnits;
      return result;
    },
    snappedX() {
      return this.xUnits * this.columnWidth;
    },
    snappedY() {
      return this.yUnits * this.columnWidth;
    },
    containerStyle() {
      // if (this.pageId === 'def') console.log(`width units are ${this.widthUnits}`);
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
      if (!this.isDragging) this.blockStore.updateTranslateValues(this.pageId, { x: this.positionObject.x, y: this.positionObject.y });
    },
    snappedY() {
      this.currentDraggingElementPosition.y = this.snappedY;
    },
    snappedX() {
      this.currentDraggingElementPosition.x = this.snappedX;
    },
    storedWidth: {
      deep: true,
      handler(newVal, oldVal) {
        if (isEqual(newVal, oldVal)) return;
        if (isEqual(newVal, this.positionObject.width)) return;
        this.positionObject.width = { ...newVal };
      },
    },
    storedHeight: {
      deep: true,
      handler(newVal, oldVal) {
        if (isEqual(newVal, oldVal)) return;
        if (isEqual(newVal, this.positionObject.height)) return;
        this.positionObject.height = { ...newVal };
      },
    },
    storedX(newVal, oldVal) {
      if (newVal === oldVal) return;
      if (isEqual(newVal, this.positionObject.x)) return;
      this.positionObject.x = { ...newVal };
    },
    storedY(newVal, oldVal) {
      if (newVal === oldVal) return;
      if (isEqual(newVal, this.positionObject.y)) return;
      this.positionObject.y = { ...newVal };
    },
  },
  methods: {
    handleUpdatedPosition(posObject, direction) {
      this.positionObject = {
        ...this.positionObject,
        ...posObject,
      };
    },
    savePosition(direction) {
      if (direction === 'right') {
        this.blockStore.updateWidth(this.pageId, { ...(this.positionObject.width) });
      }
      if (direction === 'bottom') {
        this.blockStore.updateHeight(this.pageId, { ...(this.positionObject.height) });
      }
      if (direction === 'left') {
        this.blockStore.updateWidth(this.pageId, { ...(this.positionObject.width) });
        this.blockStore.updateTranslateValues(this.pageId, { x: this.positionObject.x, y: this.positionObject.y });
      }
      if (direction === 'top') {
        this.blockStore.updateHeight(this.pageId, { ...(this.positionObject.height) });
        this.blockStore.updateTranslateValues(this.pageId, { x: this.positionObject.x, y: this.positionObject.y });
      }
    },
  },
};
</script>

<style lang="scss" scoped>

</style>
