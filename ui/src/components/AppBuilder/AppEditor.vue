<!-- eslint-disable max-len -->
<template>
  <div
    :style="containerStyle"
    ref="el"
    id="editor"
    v-click-outside="() => { showComponentMenu = false; selectedBlockId = null; } "
    @mouseleave="mouseLeaveEditor"
    @mouseover="mouseOverEditor"
  >
    <div :style="innerContainerStyle" ref="innerEl">
      <div :style="gridContainterStyle"
        @mousedown.stop="showMouseDownBox = true"
        @mouseup.stop="showMouseDownBox = false"
        @mousemove.stop="showMouseDownBox = false"
        @click.stop="handleClickedGridCell(gridX, gridY)"
      >
        <div v-for="count, columnIndex in (new Array(gridCount))" :key="columnIndex"
        :style="yAxisStyle(columnIndex)"></div>
        <div v-for="count, rowIndex in (new Array(gridCount))" :key="rowIndex"
        :style="xAxisStyle(rowIndex)"></div>
        <div :style="firstThirdLine" v-if="isAnyBlockDragging || isAnyBlockResizing"></div>
        <div :style="secondThirdLine" v-if="isAnyBlockDragging || isAnyBlockResizing"></div>
        <div :style="topBoundingLine" v-if="isAnyBlockDragging"></div>
        <!-- <div :style="bottomBoundingLine" v-if="isAnyBlockDragging"></div> -->
        <div :style="leftBoundingLine" v-if="isAnyBlockDragging"></div>
        <!-- <div :style="rightBoundingLine" v-if="isAnyBlockDragging"></div> -->
        <div :style="selectionBoxStyle" v-show="showComponentMenu && !(isAnyBlockDragging || isAnyBlockResizing)"></div>
        <div :style="hoverBoxStyle" v-show="showHoverBox && !(isAnyBlockDragging || isAnyBlockResizing)"></div>
      </div>
      <transition name="slide">
        <div v-if="showComponentMenu && !(isAnyBlockDragging || isAnyBlockResizing)" :style="componentMenuWrapperStyle">
          <Button
            :leftIcon="{
              icon: command.icon,
              iconSize: `${menuButtonWrapperConfig.height / 2}px`,
            }"
            :style="menuButtonStyle"
            :className="'macIcon'"
            v-for="command in commands" :key="command">
          </Button>
        </div>
      </transition>

      <GenericBlock
        v-for="id in allBlocks"
        :pageId="id" :category="category" :density="density" :blockSelected="selectedBlockId === id" :key="id"
        @mousedown="setSelectedBlockId(id)" @pointerdown="setSelectedBlockId(id)"
      />
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-destructuring */

import { computed, watch, watchEffect, ref, onMounted, reactive, inject, provide, toRefs } from 'vue';
import { useElementSize, useScroll, useElementBounding, usePointer } from '@vueuse/core';

import { useWindowCategory, useMaxAppWidth, useGridSetting, usePointerWithinElement } from '@/composables/styles';

import * as directives from '@/helpers/directives';
import * as commandWindow from '@/utilities/commandWindow';

import { useBlockStore } from '@/store/blockStore';

import Button from '@/components/Common/Button/Button.vue';
import plusIcon from '@/assets/icons/icon-plus.svg';

import GenericBlock from './GenericBlock.vue';

export default {
  setup(props) {
    const el = ref(null);
    const { x, y } = usePointerWithinElement(el);

    const { displayMode, density, totalStickyMenuWidth } = toRefs(props);

    // grid calc logic
    const { gridCount, columnWidth, maxWidth, category } = useGridSetting({ displayMode, density, totalStickyMenuWidth });
    const update = () => {
      const gridSettingResult = useGridSetting({ displayMode: props.displayMode, density: props.density, totalStickyMenuWidth: props.totalStickyMenuWidth });
      maxWidth.value = gridSettingResult.maxWidth.value;
      gridCount.value = gridSettingResult.gridCount.value;
      columnWidth.value = gridSettingResult.columnWidth.value;
      category.value = gridSettingResult.category.value;
    };

    watch(() => [props.displayMode, props.density, props.totalStickyMenuWidth], update);
    const yWithScroll = computed(() => y.value + props.scrollPositionY);
    const gridY = computed(() => Math.floor(yWithScroll.value / columnWidth.value));
    const gridX = computed(() => Math.floor((x.value) / columnWidth.value));

    // set up generic block for loop
    const blockStore = useBlockStore();
    const allBlocks = computed(() => blockStore.allBlocks);
    const isAnyBlockDragging = computed(() => blockStore.isAnyBlockDragging);
    const isAnyBlockResizing = computed(() => blockStore.isAnyBlockResizing);
    const currentDraggingElementPosition = computed(() => blockStore.currentDraggingElementPositionGetter);

    // provide gridCount and columnWidth
    provide('gridCount', gridCount);
    provide('columnWidth', columnWidth);
    provide('maxWidth', maxWidth);

    const selectedBlockId = inject('selectedBlockId');

    return { maxWidth, gridCount, columnWidth, plusIcon, el, x, y, gridX, gridY, yWithScroll, blockStore, allBlocks, isAnyBlockDragging, isAnyBlockResizing, currentDraggingElementPosition, category, selectedBlockId };
  },
  inject: ['layout'],
  props: {
    pageId: {
      type: String,
    },
    displayMode: {
      type: String,
    },
    totalStickyMenuWidth: {
      type: Number,
    },
    density: {
      type: String,
      default: 'normal',
    },
    scrollPositionY: {
      type: Number,
      default: 0,
    },
  },
  components: {
    Button,
    GenericBlock,
  },
  emits: ['clicked-grid-cell'],
  directives: {
    'click-outside': directives.clickOutside,
  },
  data() {
    return {
      showComponentMenu: false,
      showHoverBox: false,
      showMouseDownBox: false,
      componentMenuPosition: { x: 0, y: 0, gridX: 0, gridY: 0 },
    };
  },
  computed: {
    containerStyle() {
      return {
        display: 'flex',
        border: `1px solid ${this.appTheme.border}`,
        borderRadius: '6px',
        width: '100%',
        maxWidth: `${this.maxWidth}px`,
        // overflow: 'hidden auto', // TODO - decide if we want scroll outside editor OR on editor
      };
    },
    innerContainerStyle() {
      return {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        minHeight: `${this.maxWidth}px`,
      };
    },
    gridContainterStyle() {
      return {
        position: 'absolute',
        height: '100%',
        width: '100%',
        display: 'block',
      };
    },
    selectionBoxStyle() {
      const result = {
        position: 'absolute',
        transform: `translate3d(${this.componentMenuPosition.gridX * this.columnWidth}px, ${this.componentMenuPosition.gridY * this.columnWidth}px, 0px)`,
        border: `1px solid ${this.appTheme.primaryColor}`,
        padding: `${this.columnWidth / 2 - 0.5}px`,
        pointerEvents: 'none',
        background: this.rgbWithOpacity(this.appTheme.primaryColor, 0.5),
        borderRadius: '2px',
      };
      if (this.gridX === this.gridCount - 1) {
        result.paddingRight = `${this.columnWidth / 2 - 2.5}px`;
      }
      return result;
    },
    hoverBoxStyle() {
      const result = {
        position: 'absolute',
        transform: `translate3d(${this.gridX * this.columnWidth}px, ${this.gridY * this.columnWidth}px, 0px)`,
        border: `1px solid ${this.rgbWithOpacity(this.appTheme.primaryColor, this.showMouseDownBox ? 1 : this.softOpacity)}`,
        padding: `${this.columnWidth / 2 - 0.5}px`,
        pointerEvents: 'none',
        background: this.rgbWithOpacity(this.appTheme.primaryColor, this.showMouseDownBox ? 0.5 : this.softOpacity),
        borderRadius: '2px',
      };
      if (this.gridX === this.gridCount - 1) {
        result.paddingRight = `${this.columnWidth / 2 - 2.5}px`;
      }
      return result;
    },
    componentMenuWrapperStyle() {
      return {
        // position: 'absolute',
        // left: `${componentMenuPosition.x}px`,
        // top: `${componentMenuPosition.y}px`,
        position: 'fixed',
        bottom: '8px',
        left: `${this.layout.getStickyMenuWidth('left')}px`,
        right: `${this.layout.getStickyMenuWidth('right')}px`,
        width: `${this.menuButtonWrapperConfig.width}px`,
        height: `${this.menuButtonWrapperConfig.height}px`,
        display: 'flex',
        margin: 'auto',
        alignItems: 'stretch',
        gap: `${this.menuButtonWrapperConfig.gap}px`,
        background: this.appTheme.hoverBackground,
      };
    },
    firstThirdLine() {
      const columnIndex = this.gridCount / 3;
      const dist = this.columnWidth * columnIndex;
      const result = {
        height: '100%',
        transform: `translateX(${dist}px)`,
        width: '0px',
        borderLeft: `1px dashed ${this.appTheme.primaryColor}`,
        position: 'absolute',
      };
      if (Number.isInteger(columnIndex)) return result;
      result.display = 'none';
      return result;
    },
    secondThirdLine() {
      const columnIndex = (2 * this.gridCount) / 3;
      const dist = this.columnWidth * columnIndex;
      const result = {
        height: '100%',
        transform: `translateX(${dist}px)`,
        width: '0px',
        border: `0.5px dashed ${this.appTheme.primaryColor}`,
        position: 'absolute',
      };
      if (Number.isInteger(columnIndex)) return result;
      result.display = 'none';
      return result;
    },
    topBoundingLine() {
      const result = {
        width: '100%',
        transform: `translateY(${this.currentDraggingElementPosition.y}px)`,
        height: '0px',
        border: `0.5px dashed ${this.appTheme.colors.red}`,
        position: 'absolute',
        transition: 'transform 100ms ease-in-out',
        willChange: 'transform',
      };
      return result;
    },
    bottomBoundingLine() {
      const result = {
        width: '100%',
        transform: `translateY(${this.currentDraggingElementPosition.y}px)`,
        height: '0px',
        border: `0.5px dashed ${this.appTheme.colors.red}`,
        position: 'absolute',
      };
      return result;
    },
    leftBoundingLine() {
      const result = {
        height: '100%',
        transform: `translateX(${this.currentDraggingElementPosition.x}px)`,
        width: '0px',
        border: `0.5px dashed ${this.appTheme.colors.red}`,
        position: 'absolute',
        transition: 'transform 100ms ease-in-out',
        willChange: 'transform',
      };
      return result;
    },
    rightBoundingLine() {
      const result = {
        width: '100%',
        transform: `translateY(${this.currentDraggingElementPosition.y}px)`,
        height: '0px',
        border: `0.5px dashed ${this.appTheme.colors.red}`,
        position: 'absolute',
      };
      return result;
    },
    primaryColor() {
      return this.appTheme.primaryColor;
    },
    menuButtonStyle() {
      return { height: '100%', background: this.rgbWithOpacity(this.appTheme.primaryColor, 0.5), width: `${this.menuButtonWrapperConfig.height}px` };
    },
    menuButtonWrapperConfig() {
      const height = 48;
      const gap = 8;
      const numButtons = this.commands.length;
      return {
        height,
        width: numButtons * height + gap * (numButtons - 1),
        gap,
      };
    },
    commands() {
      return [
        ...commandWindow.basics.subcommands,
        ...commandWindow.textBlocks.subcommands,
        ...commandWindow.inputBlocks.subcommands,
      ];
    },
  },
  methods: {
    getGridRowStyle(rowIndex) {
      return {
        height: `${this.columnWidth}px`,
        borderBottom: rowIndex === this.gridCount - 1 ? null : `1px solid ${this.appTheme.border}`,
        display: 'flex',
      };
    },
    getGridColumnStyle(columnIndex) {
      return {
        width: `${this.columnWidth}px`,
        borderRight: columnIndex === this.gridCount - 1 ? null : `1px solid ${this.appTheme.border}`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      };
    },
    getGridButtonStyle(rowIndex, columnIndex) {
      const isTopLeftCorner = rowIndex === 0 && columnIndex === 0;
      const isTopRightCorner = (rowIndex === 0 && columnIndex === this.gridCount - 1);
      const isBottomLeftCorner = (rowIndex === this.gridCount - 1 && columnIndex === 0);
      const isBottomRightCorner = (rowIndex === this.gridCount - 1 && columnIndex === this.gridCount - 1);
      return {
        padding: '0px',
        height: '100%',
        width: '100%',
        borderRadius: '0px',
        borderTopLeftRadius: isTopLeftCorner ? '6px' : '0px',
        borderTopRightRadius: isTopRightCorner ? '6px' : '0px',
        borderBottomLeftRadius: isBottomLeftCorner ? '6px' : '0px',
        borderBottomRightRadius: isBottomRightCorner ? '6px' : '0px',
      };
    },
    handleClickedGridCell(rowIndex, columnIndex) {
      this.$emit('clicked-grid-cell', { rowIndex, columnIndex });
      if (rowIndex === this.componentMenuPosition.gridX && columnIndex === this.componentMenuPosition.gridY) {
        this.showComponentMenu = !this.showComponentMenu;
      } else {
        this.showComponentMenu = true;
      }
      this.componentMenuPosition.x = this.x;
      this.componentMenuPosition.y = this.yWithScroll;
      this.componentMenuPosition.gridX = rowIndex;
      this.componentMenuPosition.gridY = columnIndex;
      this.selectedBlockId = null;
    },
    yAxisStyle(columnIndex) {
      const dist = this.columnWidth * columnIndex;
      const result = {
        // background: this.appTheme.border,
        height: '100%',
        transform: `translateX(${dist}px)`,
        width: '0px',
        border: `0.5px solid ${this.appTheme.border}`,
        position: 'absolute',
      };
      if (columnIndex === 0) {
        result.display = 'none';
      }
      return result;
    },
    xAxisStyle(rowIndex) {
      const dist = this.columnWidth * rowIndex;
      const result = {
        // background: this.appTheme.border,
        width: '100%',
        transform: `translateY(${dist}px)`,
        height: '0px',
        border: `0.5px solid ${this.appTheme.border}`,
        position: 'absolute',
      };
      if (rowIndex === 0) {
        result.display = 'none';
      }
      return result;
    },
    mouseLeaveEditor() {
      this.showHoverBox = false;
    },
    mouseOverEditor() {
      this.showHoverBox = true;
    },
    setSelectedBlockId(id) {
      this.selectedBlockId = id;
    },
  },
};

</script>

<style scoped>
.macIcon:hover {
  transform: scale(1.2) translateY(-10px);
}

.macIcon {
  transition: transform 200ms !important;
}

</style>
