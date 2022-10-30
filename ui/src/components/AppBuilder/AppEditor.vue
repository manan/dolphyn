<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<!-- eslint-disable max-len -->
<template>
  <div
    :style="containerStyle"
    ref="el"
    id="editor"
    v-click-outside="() => { showComponentMenu = false; } "
    @mouseleave="mouseLeaveEditor"
    @mouseover="mouseOverEditor"
  >
    <div v-if="displayMode === 'mobile'" :style="{ position: 'absolute', top: '0px', left: '0px', right: '0px', height: '44px', background: headerBackground }">
      <Icon :src="assetUrl('icon-phone-top.svg')" :vProps="{ fill: getColorFromDict(getContrastColorDictFromBaseDict(headerBackgroundDict)), stroke: getColorFromDict(getContrastColorDictFromBaseDict(headerBackgroundDict)) }" />
    </div>
    <div :style="{ paddingTop: displayMode === 'mobile' ? '44px' : '0px', paddingBottom: displayMode === 'mobile' ? '34px' : '0px', ...innerContainerStyle }" ref="innerEl">
      <ion-header v-if="showHeader" mode="ios" :class="{ 'ion-no-border': !headerHasBorder }" :style="{}">
        <ion-toolbar :style="{}">
          <ion-title :style="{ color: getColorFromDict(getContrastColorDictFromBaseDict(headerBackgroundDict)) }">Header</ion-title>
        </ion-toolbar>
      </ion-header>
      <div :style="{ ...deepInnerContainerStyle }" ref="deepInnerEl" id="deepInnerEditor">
        <div :style="gridContainterStyle"
          @mousedown.stop="showMouseDownBox = true"
          @mouseup.stop="showMouseDownBox = false"
          @mousemove.stop="showMouseDownBox = false"
          @click.stop="handleClickedGridCell(gridX, gridY)"
          v-if="isShowingGrid"
        >
          <div v-for="count, columnIndex in (new Array(gridCount))" :key="columnIndex"
          :style="yAxisStyle(columnIndex)"></div>
          <div v-for="count, rowIndex in (new Array(numRows))" :key="rowIndex"
          :style="xAxisStyle(rowIndex)"></div>
          <div :style="firstThirdLine" v-if="isAnyBlockDragging || isAnyBlockResizing"></div>
          <div :style="secondThirdLine" v-if="isAnyBlockDragging || isAnyBlockResizing"></div>
          <div :style="topBoundingLine" v-if="isAnyBlockDragging"></div>
          <div :style="leftBoundingLine" v-if="isAnyBlockDragging"></div>
          <div :style="selectionBoxStyle" v-show="showComponentMenu && !(isAnyBlockDragging || isAnyBlockResizing) && selectedBlockId == null"></div>
          <div :style="hoverBoxStyle" v-show="showHoverBox && !(isAnyBlockDragging || isAnyBlockResizing)"></div>
        </div>
        <div :style="{ height: '100%', width: '100%' }" @click="handleClickOnGhost($event)"></div>

        <GenericBlock
          v-for="id in allBlocks"
          :pageId="id" :category="category" :density="density" :blockSelected="selectedBlockId === id" :key="id"
          @mousedown="setSelectedBlockId(id)" @pointerdown="setSelectedBlockId(id)"
          @show-confetti="handleShowConfetti($event)"
          @mouseover.stop="mouseOverGenericBlock"
        />
        <div :style="{ position: 'absolute', left: 'calc(50% - 200px)', top: 'calc(50% - 200px)', zIndex: 2 }">
          <Particles
            id="tsparticles"
            :particlesInit="particlesInit"
            :options="{ preset: 'confetti', fullScreen: { enable: false } }"
            v-if="showConfetti"
            :style="{ position: 'absolute', height: '400px', width: '400px' }"
          />
        </div>
      </div>
      <ion-footer mode="ios" class="ion-no-border">
        <ion-toolbar>
          <ion-title>Footer</ion-title>
        </ion-toolbar>
      </ion-footer>
      <!-- <ion-page>
        <ion-tabs>
          <ion-router-outlet></ion-router-outlet>
          <ion-tab-bar slot="bottom">
            <ion-tab-button tab="home">
              <Icon :src="assetUrl('icon-home.svg')" />
              <ion-label>Home</ion-label>
            </ion-tab-button>
            <ion-tab-button tab="speakers">
              <Icon :src="assetUrl('icon-person.svg')" />
              <ion-label>Speakers</ion-label>
            </ion-tab-button>
          </ion-tab-bar>
        </ion-tabs>
      </ion-page> -->
    </div>
    <div v-if="displayMode === 'mobile'" :style="{ position: 'absolute', bottom: '0px', left: '0px', right: '0px', height: '34px', background: footerBackground }">
      <Icon :src="assetUrl('icon-phone-bottom.svg')" />
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-destructuring */

import { computed, watch, watchEffect, ref, onMounted, reactive, inject, provide, toRefs } from 'vue';
import { useElementSize, useScroll, useElementBounding, usePointer, onClickOutside } from '@vueuse/core';

import { useWindowCategory, useGridSetting, usePointerWithinElement } from '@/composables/styles';

import * as directives from '@/helpers/directives';
import * as commandWindow from '@/utilities/commandWindow';

import { useBlockStore } from '@/store/blockStore';
import { useAppStore } from '@/store/appStore';

import Button from '@/components/Common/Button/Button.vue';
import plusIcon from '@/assets/icons/icon-plus.svg';
import Icon from '@/components/Common/Icon.vue';

import { loadFull } from 'tsparticles';
import { loadConfettiPreset } from 'tsparticles-preset-confetti';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonFooter, IonPage, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge, IonRouterOutlet } from '@ionic/vue';

import GenericBlock from './GenericBlock.vue';

const useScaling = false;

export default {
  setup(props) {
    const el = ref(null);
    const deepInnerEl = ref(null);
    const { x, y } = usePointerWithinElement(deepInnerEl);

    const { displayMode, density, totalStickyMenuWidth } = toRefs(props);

    // grid calc logic
    const { gridCount, columnWidth, maxWidth, category, defaultHeight, scale } = useGridSetting({ displayMode, density, totalStickyMenuWidth });
    const maxHeight = computed(() => defaultHeight.value - (defaultHeight.value % columnWidth.value) + (defaultHeight.value % columnWidth.value));

    const yWithScroll = computed(() => y.value + props.scrollPositionY);
    const gridY = computed(() => Math.floor(yWithScroll.value / ((useScaling ? scale.value : 1) * columnWidth.value)));
    const gridX = computed(() => Math.floor((x.value) / ((useScaling ? scale.value : 1) * columnWidth.value)));
    const numRows = computed(() => Math.ceil(maxHeight.value / columnWidth.value));

    // set up generic block for loop
    const blockStore = useBlockStore();
    const allBlocks = computed(() => blockStore.allBlocks);
    const isAnyBlockDragging = computed(() => blockStore.isAnyBlockDragging);
    const isAnyBlockResizing = computed(() => blockStore.isAnyBlockResizing);
    const currentDraggingElementPosition = ref({ x: 0, y: 0 });
    // provide gridCount and columnWidth
    provide('gridCount', gridCount);
    provide('columnWidth', columnWidth);
    provide('maxWidth', maxWidth);
    provide('maxHeight', maxHeight);
    provide('displayMode', displayMode);
    provide('currentDraggingElementPosition', currentDraggingElementPosition);

    const selectedBlockId = inject('selectedBlockId');

    // confetti
    const particlesInit = async (engine) => {
      await loadConfettiPreset(engine);
    };

    const confettiBlockPosition = ref({});
    const showConfetti = ref(false);

    // show component menu
    const showComponentMenu = ref(false);

    // click outside handler
    onClickOutside(el, (event) => {
      showComponentMenu.value = false;
      if (event.target.id === 'editorWrapper') {
        selectedBlockId.value = null;
      }
    });

    // grid showing
    const isShowingGrid = inject('isShowingGrid');

    const appBackgroundColorDict = inject('appBackgroundColorDict');
    const appHeaderStyle = inject('appHeaderStyle');

    const images = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];

    return { maxWidth, maxHeight, numRows, gridCount, columnWidth, plusIcon, el, deepInnerEl, x, y, gridX, gridY, yWithScroll, blockStore, allBlocks, isAnyBlockDragging, isAnyBlockResizing, currentDraggingElementPosition, category, selectedBlockId, particlesInit, confettiBlockPosition, showConfetti, showComponentMenu, scale, isShowingGrid, appBackgroundColorDict, assetUrl, appHeaderStyle };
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
    // Button,
    GenericBlock,
    // IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonFooter,
    Icon,
    // IonPage,
    // IonTabs,
    // IonTabBar,
    // IonTabButton,
    // IonLabel,
    // IonRouterOutlet,
  },
  emits: ['clicked-grid-cell'],
  directives: {
    'click-outside': directives.clickOutside,
  },
  data() {
    return {
      showHoverBox: false,
      showMouseDownBox: false,
      componentMenuPosition: { x: 0, y: 0, gridX: 0, gridY: 0 },
      confettiId: null,
    };
  },
  computed: {
    containerStyle() {
      return {
        display: 'flex',
        // border: `1px solid ${this.appTheme.palette.primary[50]}`,
        borderRadius: this.isLargeScreen ? this.appTheme.borderRadius.large : this.appTheme.borderRadius.giant,
        width: '100%',
        maxWidth: `${this.maxWidth}px`,
        transition: 'width 400ms ease-in-out',
        outline: `4px solid ${this.appTheme.palette.primary[700]}`,
        overflow: 'hidden',
        scrollbarWidth: 'thin',
        transform: useScaling ? `scale(${this.scale})` : 'revert',
        // background: this.getColorFromDict(this.appBackgroundColorDict),
        position: 'relative',
      };
    },
    innerContainerStyle() {
      return {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        overflow: 'hidden auto',
      };
    },
    deepInnerContainerStyle() {
      return {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        minHeight: this.displayMode === 'mobile' ? `${this.maxHeight - 44 - 34 - (this.showHeader ? 44 : 0) - 44}px` : `${this.maxHeight}px`,
        overflow: 'hidden auto',
        background: this.getColorFromDict(this.appBackgroundColorDict),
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
        border: `1px solid ${this.appTheme.palette.primary[500]}`,
        padding: `${this.columnWidth / 2 - 0.5}px`,
        pointerEvents: 'none',
        background: this.rgbWithOpacity(this.appTheme.palette.primary[500], 0.5),
        borderRadius: '2px',
      };
      if (this.gridX === this.gridCount - 1) {
        result.paddingRight = `${this.columnWidth / 2 - 1}px`;
      }
      return result;
    },
    hoverBoxStyle() {
      const result = {
        position: 'absolute',
        transform: `translate3d(${this.gridX * this.columnWidth}px, ${this.gridY * this.columnWidth}px, 0px)`,
        border: `1px solid ${this.rgbWithOpacity(this.appTheme.palette.primary[500], this.showMouseDownBox ? 1 : this.softOpacity)}`,
        padding: `${this.columnWidth / 2 - 0.5}px`,
        pointerEvents: 'none',
        background: this.rgbWithOpacity(this.appTheme.palette.primary[500], this.showMouseDownBox ? 0.5 : this.softOpacity),
        borderRadius: '2px',
      };
      if (this.gridX === this.gridCount - 1) {
        result.paddingRight = `${this.columnWidth / 2 - 1}px`;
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
        background: this.appTheme.palette.neutral[50],
      };
    },
    firstThirdLine() {
      const columnIndex = this.gridCount / 3;
      const dist = this.columnWidth * columnIndex;
      const result = {
        height: '100%',
        transform: `translateX(${dist}px)`,
        width: '0px',
        borderLeft: `1px dashed ${this.appTheme.palette.primary[500]}`,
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
        border: `0.5px dashed ${this.appTheme.palette.primary[500]}`,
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
    menuButtonStyle() {
      return { height: '100%', background: this.rgbWithOpacity(this.appTheme.palette.primary[500], 0.5), width: `${this.menuButtonWrapperConfig.height}px` };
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
    isLargeScreen() {
      return this.category === 'desktop' || this.category === 'laptop';
    },
    showHeader() {
      return this.appHeaderStyle !== 'none';
    },
    headerHasBorder() {
      return this.appHeaderStyle === 'plainWithBorder';
    },
    headerBackgroundDict() {
      if (this.appHeaderStyle === 'colored') return { type: 'primary', level: 500 };
      if (this.appHeaderStyle === 'none') return { type: 'neutral', level: 0 };
      return { type: 'neutral', level: 0 };
    },
    headerBackground() {
      return this.getColorFromDict(this.headerBackgroundDict);
    },
    footerBackground() {
      return this.appTheme.palette.primary[500];
    },
  },
  methods: {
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
      const { type, level } = this.getContrastCloseColorDictFromBaseDict(this.appBackgroundColorDict);
      const result = {
        height: `${this.maxHeight}px`,
        transform: `translateX(${dist}px)`,
        width: '0px',
        border: `0.5px solid ${this.appTheme.palette[type][level]}`,
        position: 'absolute',
      };
      if (columnIndex === 0) {
        result.display = 'none';
      }
      return result;
    },
    xAxisStyle(rowIndex) {
      const dist = this.columnWidth * rowIndex;
      const { type, level } = this.getContrastCloseColorDictFromBaseDict(this.appBackgroundColorDict);
      const result = {
        width: '100%',
        transform: `translateY(${dist}px)`,
        height: '0px',
        border: `0.5px solid ${this.appTheme.palette[type][level]}`,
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
    mouseOverGenericBlock() {
      this.showHoverBox = false;
    },
    setSelectedBlockId(id) {
      this.selectedBlockId = id;
    },
    handleShowConfetti(style) {
      this.confettiBlockPosition = { position: 'absolute', width: '500px', height: '500px' };
      this.showConfetti = false;
      this.showConfetti = true;
      this.confettiId = setTimeout(() => {
        this.showConfetti = false;
      }, 2000);
    },
    hideConfig() {
      this.layout.popStickyMenu('right');
    },
    showConfig() {
      this.layout.pushStickyMenu({
        name: 'ConfigPane',
        displayName: '',
        context: {
          blockId: this.selectedBlockId,
        },
      }, 'right');
    },
    handleClickOnGhost(event) {
      this.selectedBlockId = null;
    },
  },
  watch: {
    selectedBlockId() {
      if (this.selectedBlockId == null) {
        this.hideConfig();
        return;
      }
      this.showConfig();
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

ion-header {
  --ion-toolbar-background: v-bind(headerBackground);
}

ion-footer {
  --ion-toolbar-background: v-bind(footerBackground);
}

</style>
