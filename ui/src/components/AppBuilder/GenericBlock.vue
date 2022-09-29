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
        {{ content }}
        <!-- <component :is="loadedComponent" v-bind="propsForComponent" /> -->
      </div>
    </div>
    <GenericBlockResizer
      :pageId="pageId" :direction="'right'" :columnWidth="columnWidth" :gridCount="gridCount"
      :widthUnits="widthUnits" :heightUnits="heightUnits" :density="density" :display="category" :blockSelected="blockSelected"
      @updated-dimension="handleUpdatedDimension($event, 'right')"
      @finished-resizing="saveDimension('right')"
    />
    <GenericBlockResizer
      :pageId="pageId" :direction="'bottom'" :columnWidth="columnWidth" :gridCount="gridCount"
      :widthUnits="widthUnits" :heightUnits="heightUnits" :density="density" :display="category" :blockSelected="blockSelected"
      @updated-dimension="handleUpdatedDimension($event, 'bottom')"
      @finished-resizing="saveDimension('bottom')"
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
import { useUnitsConversionForComponent } from '@/composables/styles';

import { useBlockStore } from '@/store/blockStore';
import { adjustScroll } from '@/helpers/scrollFunctions';

import Button from '@/components/Common/Button/Button.vue';
import grabIcon from '@/assets/icons/icon-grab.svg';

import GenericBlockResizer from './GenericBlockResizer.vue';

export default {
  setup(props) {
    const blockStore = useBlockStore();
    const gridCount = inject('gridCount');
    const columnWidth = inject('columnWidth');
    const maxHeight = inject('maxHeight');

    const onMove = adjustScroll();
    const target = ref(null);
    const draggableResult = useDraggableInGrid(target, {
      initialValue: blockStore.translate(props.pageId),
      preventDefault: true,
      gridCount,
      columnWidth,
      maxHeight,
      onMove,
    });

    const title = computed(() => blockStore.title(props.pageId));
    const content = computed(() => blockStore.title(props.pageId));
    const storedWidth = computed(() => blockStore.width(props.pageId));
    const storedHeight = computed(() => blockStore.height(props.pageId));
    const storedX = computed(() => blockStore.translate(props.pageId).x);
    const storedY = computed(() => blockStore.translate(props.pageId).y);

    const translateX = ref(storedX.value);
    const translateY = ref(storedY.value);

    watch(() => [draggableResult.x.value, draggableResult.y.value], () => {
      translateX.value = draggableResult.x.value;
      translateY.value = draggableResult.y.value;
    });

    const currentDraggingElementPosition = inject('currentDraggingElementPosition');

    return { blockStore, draggableResult, target, title, content, columnWidth, gridCount, storedWidth, storedHeight, storedX, storedY, translateX, translateY, currentDraggingElementPosition };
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
      width: { ...this.storedWidth },
      height: { ...this.storedHeight },
    };
  },
  components: {
    Button,
    GenericBlockResizer,
  },
  computed: {
    widthUnits() {
      const width = this.width;
      return useUnitsConversionForComponent(width.units, { from: width, to: { density: this.density, display: this.category } }).convertedUnits;
    },
    heightUnits() {
      const height = this.height;
      return useUnitsConversionForComponent(height.units, { from: height, to: { density: this.density, display: this.category } }).convertedUnits;
    },
    snappedX() {
      return this.translateX - (this.translateX % this.columnWidth);
    },
    snappedY() {
      return this.translateY - (this.translateY % this.columnWidth);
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
        transition: 'transform 30ms ease-in-out',
        borderRadius: this.appTheme.borderRadius.small,
        background: this.appTheme.mainBackground,
        willChange: 'transform',
      };
      if (this.isActive) {
        result.outline = `1px solid ${this.appTheme.primaryColor}`;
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
  },
  watch: {
    isDragging() {
      this.blockStore.setDragBlockId(this.isDragging ? this.pageId : null);
      this.currentDraggingElementPosition.x = this.snappedX;
      this.currentDraggingElementPosition.y = this.snappedY;
      if (!this.isDragging) this.blockStore.updateTranslateValues(this.pageId, { x: this.translateX, y: this.translateY });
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
        if (isEqual(newVal, this.width)) return;
        this.width = { ...newVal };
      },
    },
    storedHeight: {
      deep: true,
      handler(newVal, oldVal) {
        if (isEqual(newVal, oldVal)) return;
        if (isEqual(newVal, this.height)) return;
        this.height = { ...newVal };
      },
    },
    storedX(newVal, oldVal) {
      if (newVal === oldVal) return;
      if (newVal === this.translateX) return;
      this.translateX = newVal;
    },
    storedY(newVal, oldVal) {
      if (newVal === oldVal) return;
      if (newVal === this.translateY) return;
      this.translateY = newVal;
    },
  },
  methods: {
    handleUpdatedDimension(dimensionObject, direction) {
      if (direction === 'right' || direction === 'left') {
        this.width = { ...dimensionObject };
      }
      if (direction === 'top' || direction === 'bottom') {
        this.height = { ...dimensionObject };
      }
    },
    saveDimension(direction) {
      if (direction === 'right' || direction === 'left') {
        this.blockStore.updateWidth(this.pageId, { ...this.width });
      }
      if (direction === 'top' || direction === 'bottom') {
        this.blockStore.updateHeight(this.pageId, { ...this.height });
      }
    },
  },
};
</script>

<style lang="scss" scoped>

</style>
