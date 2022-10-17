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
      <!-- <div :style="componentStyle">
        <Embed :pageId="pageId" @click="handleClickOnEmbed"/>
      </div> -->
      <Embed :pageId="pageId" @click="handleClickOnEmbed"/>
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

import { useSound } from '@vueuse/sound';
import snapFingers from '@/assets/sounds/snap-fingers-2.mp3';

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
    });

    const currentDraggingElementPosition = inject('currentDraggingElementPosition');

    // play snap or lock sound
    const snapSound = useSound(snapFingers, { volume: 0.25 });

    return { blockStore, draggableResult, target, title, content, columnWidth, gridCount, storedWidth, storedHeight, storedX, storedY, currentDraggingElementPosition, positionObject, prevDensityDisplay, snapSound };
  },
  inject: ['layout'],
  emits: ['show-confetti'],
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
      startPositionForDrag: {},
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
        // background: this.appTheme.palette.neutral[0],
        willChange: 'transform',
      };
      if (this.isActive) {
        result.outline = `1px solid ${this.appTheme.palette.primary[500]}`;
      }
      if (this.areOtherBlocksBeingChanged) {
        result.outline = `1px solid ${this.rgbWithOpacity(this.appTheme.palette.primary[500], 0.5)}`;
      }
      if (this.isDragging || this.isResizing) {
        result.cursor = 'default';
      } else {
        result.cursor = 'revert';
      }
      result.zIndex = this.isActive || this.isDragging || this.isResizing ? 1 : 'revert';
      return result;
    },
    grabContainerStyle() {
      return {
        position: 'absolute',
        transform: 'translateY(calc(-100% - 2px))',
        display: 'flex',
        gap: '1px',
        background: this.rgbWithOpacity(this.appTheme.palette.primary[500], this.softOpacity),
        fontSize: '0.5rem',
        color: this.appTheme.palette.neutral[900],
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
      const result = {
        color: this.appTheme.palette.neutral[900],
        fontSize: '1rem',
        width: '100%',
        height: '100%',
        padding: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      };
      if (this.isListEmbed) {
        result.alignItems = 'flex-start';
        result.overflow = 'scroll';
        result.paddingRight = 0;
        result.paddingLeft = 0;
        return result;
      }
      return result;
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
    isListEmbed() {
      return definitions.isListEmbed(this.blockStore.page(this.pageId));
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
      if (this.isDragging) {
        this.startPositionForDrag = JSON.parse(JSON.stringify(this.positionObject));
      }
      if (!this.isDragging) {
        // if block has actually moved, play sound
        if (!isEqual(this.startPositionForDrag, this.positionObject)) {
          // this.snapSound.play();
        }
        this.blockStore.updatePosition(this.pageId, { positionObject: this.positionObject, display: this.category, density: this.density });
      }
    },
    snappedY() {
      this.currentDraggingElementPosition.y = this.snappedY;
    },
    snappedX() {
      this.currentDraggingElementPosition.x = this.snappedX;
    },
    category(newVal, oldVal) {
      this.prevDensityDisplay = {
        ...this.prevDensityDisplay,
        display: oldVal,
        density: this.density,
      };
      const obj = this.calculateNewPosition(this.positionObject, { prevDensityDisplay: this.prevDensityDisplay, currentDensityDisplay: { density: this.density, display: this.category } });
      this.positionObject = {
        ...this.positionObject,
        ...obj,
      };
    },
    density(newVal, oldVal) {
      this.prevDensityDisplay = {
        ...this.prevDensityDisplay,
        display: this.category,
        density: oldVal,
      };
      const obj = this.calculateNewPosition(this.positionObject, { prevDensityDisplay: this.prevDensityDisplay, currentDensityDisplay: { density: this.density, display: this.category } });
      this.positionObject = {
        ...this.positionObject,
        ...obj,
      };
    },
  },
  methods: {
    calculateNewPosition(positionObject, { prevDensityDisplay, currentDensityDisplay }) {
      const areDisplaysTheSame = prevDensityDisplay.display === currentDensityDisplay.display;
      const positionByDisplay = this.blockStore.positionByDisplay(this.pageId, currentDensityDisplay.display);
      if (positionByDisplay.setByUser) {
        // console.log(`set by user ${JSON.stringify(positionByDisplay)}`);
        // use these settings
        // are we changing density? (it means we are already on this display)
        // are changing display? (it means we are on on some other display - and shouldnt use the regular conversion method)
        const isStoredDensityTheSame = positionByDisplay.density === currentDensityDisplay.density;
        if (!areDisplaysTheSame && isStoredDensityTheSame) {
          return { width: positionByDisplay.width, height: positionByDisplay.height, x: positionByDisplay.x, y: positionByDisplay.y };
        }
        if (!areDisplaysTheSame && !isStoredDensityTheSame) {
          const from = { display: currentDensityDisplay.display, density: positionByDisplay.density };
          const newWidth = useUnitsConversionForComponent(positionByDisplay.width, { from, to: currentDensityDisplay, dimension: 'width' }).convertedUnits;
          const newHeight = useUnitsConversionForComponent(positionByDisplay.height, { from, to: currentDensityDisplay, dimension: 'height' }).convertedUnits;
          const newX = useTranslateUnits(positionByDisplay.x, { from, to: currentDensityDisplay, dimension: 'x', blocks: this.blockStore.allBlockPages, id: this.pageId, newWidth, newHeight }).convertedUnits;
          const newY = useTranslateUnits(positionByDisplay.y, { from, to: currentDensityDisplay, dimension: 'y', blocks: this.blockStore.allBlockPages, id: this.pageId, newWidth, newHeight }).convertedUnits;
          return { width: newWidth, height: newHeight, x: newX, y: newY };
        }
      }
      const newWidth = useUnitsConversionForComponent(positionObject.width, { from: prevDensityDisplay, to: currentDensityDisplay, dimension: 'width' }).convertedUnits;
      const newHeight = useUnitsConversionForComponent(positionObject.height, { from: prevDensityDisplay, to: currentDensityDisplay, dimension: 'height' }).convertedUnits;
      const newX = useTranslateUnits(positionObject.x, { from: prevDensityDisplay, to: currentDensityDisplay, dimension: 'x', blocks: this.blockStore.allBlockPages, id: this.pageId, newWidth, newHeight }).convertedUnits;
      const newY = useTranslateUnits(positionObject.y, { from: prevDensityDisplay, to: currentDensityDisplay, dimension: 'y', blocks: this.blockStore.allBlockPages, id: this.pageId, newWidth, newHeight }).convertedUnits;
      return { width: newWidth, height: newHeight, x: newX, y: newY };
    },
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
    },
    savePosition(direction) {
      // play sound
      // this.snapSound.play();
      this.blockStore.updatePosition(this.pageId, { positionObject: this.positionObject, display: this.category, density: this.density });
    },
    showConfetti() {
      this.$emit('show-confetti', { transform: 'translate(100px, 0px)' });
    },
    handleClickOnEmbed() {
      const config = this.blockStore.config(this.pageId);
      if (config?.actions?.selectedId == null) return;
      if (config?.actions?.selectedId.includes('confetti')) {
        this.showConfetti();
      }
    },
  },
};
</script>

<style lang="scss" scoped>

</style>
