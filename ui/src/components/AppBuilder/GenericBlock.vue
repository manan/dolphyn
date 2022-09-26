<template>
  <div
    :style="containerStyle"
    ref="target"
    :data-block-id="pageId"
    @dragover="dragOver"
    @mouseover="hovering = true"
    @mouseleave="hovering = false"
  >
    <div
      :style="grabContainerStyle"
      v-if="isActive"
      class="ghost-hide"
    >
      <Button
        :leftIcon="{
          icon: grabIcon,
          isSecondary: true,
          iconSize: 12,
        }"
        :title="title"
        :purpose="'primary'"
        :size="'small'"
        :style="{ height: '20px', padding: '0px 4px 0px 0px', borderRadius: 0, gap: '2px',
          cursor: 'move' }"
      />
    </div>

    <!-- <component :is="loadedComponent" v-bind="propsForComponent" /> -->
    <div :style="{ color: appTheme.headingText, fontSize: '1rem' }">{{ content }}</div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
/* eslint-disable object-property-newline */

import { ref, computed, inject, watchEffect, watch } from 'vue';
import { throttle } from 'lodash';
import * as helpers from '@/helpers/commonFunctions';

import { useDraggableInGrid } from '@/composables/draggable';
import { useUnitsConversionForComponent } from '@/composables/styles';

import { useBlockStore } from '@/store/blockStore';

import Button from '@/components/Common/Button/Button.vue';
import grabIcon from '@/assets/icons/icon-grab.svg';

export default {
  setup(props) {
    const blockStore = useBlockStore();
    const gridCount = inject('gridCount');
    const columnWidth = inject('columnWidth');
    const maxWidth = inject('maxWidth');
    // const density = inject('density');
    // const category = inject('category');
    const scrollPositionY = inject('scrollPositionY');

    // const adjustScrollCore = (pos, evt, timer) => {
    //   let scrollSpeed = 0;
    //   const topCutoff = window.innerHeight * 0.2;
    //   const bottomCutoff = window.innerHeight - topCutoff;
    //   // Scroll automatically as block is dragged to top of screen.
    //   // Increase up to four times the speed towards the edges.
    //   // console.log(pos.y, topCutoff, bottomCutoff);
    //   if (evt.y < topCutoff) {
    //     scrollSpeed = 0.5 + 2.5 * ((topCutoff - evt.y) / topCutoff);
    //     scrollSpeed *= -1;
    //   } else if (evt.y > bottomCutoff) {
    //     scrollSpeed = 0.5 + 2.5 * ((evt.y - bottomCutoff) / (window.innerHeight - bottomCutoff));
    //   }
    //   const scrollAmount = scrollSpeed * timer;
    //   const scroller = document.getElementById('scroller');
    //   scroller.scrollBy(0, scrollAmount);
    //   console.log(`scrolling in adjustScrollCore by ${scrollAmount}, event.y is ${evt.y}`);
    //   return { scrollAmount, scrollPositionY };
    // };

    // const adjustScroll = () => {
    //   const timer = 25;
    //   // return throttle((pos, evt) => {
    //   //   return adjustScrollCore(pos, timer);
    //   // }, timer);
    //   return (pos, evt) => {
    //     return adjustScrollCore(pos, evt, timer);
    //   };
    // };

    // const moveFunction = adjustScroll();

    const target = ref(null);
    const draggableResult = useDraggableInGrid(target, {
      initialValue: blockStore.translate(props.pageId),
      preventDefault: true,
      gridCount,
      columnWidth,
      // onMove: moveFunction,
    });

    const translateX = computed(() => blockStore.translate(props.pageId).x);
    const translateY = computed(() => blockStore.translate(props.pageId).y);
    const title = computed(() => blockStore.title(props.pageId));
    const content = computed(() => blockStore.title(props.pageId));
    const width = computed(() => blockStore.width(props.pageId));
    const height = computed(() => blockStore.height(props.pageId));

    const unitsOptions = { from: width.value, to: { density: props.density, display: props.category } };
    const widthUnits = useUnitsConversionForComponent(width.value.units, unitsOptions).convertedUnits;
    const heightUnits = useUnitsConversionForComponent(height.value.units, unitsOptions).convertedUnits;

    const updateUnits = () => {
      console.log('calling updateUnits');
      const unitsOptionsNew = { from: width.value, to: { density: props.density, display: props.category } };
      widthUnits.value = useUnitsConversionForComponent(width.value.units, unitsOptionsNew).convertedUnits.value;
      heightUnits.value = useUnitsConversionForComponent(height.value.units, unitsOptionsNew).convertedUnits.value;
    };

    watch(() => [props.density, props.category], updateUnits);

    const snappedX = computed(() => draggableResult.x.value - (draggableResult.x.value % columnWidth.value));
    const snappedY = computed(() => draggableResult.y.value - (draggableResult.y.value % columnWidth.value));
    return { blockStore, draggableResult, target, title, content, width, height, snappedX, snappedY, widthUnits, heightUnits, columnWidth };
  },
  props: {
    pageId: {
      type: String,
    },
    blockSelected: {
      type: Boolean,
      default: false,
    },
    category: {
      type: String,
      default: 'desktop',
    },
    density: {
      type: String,
      default: 'normal',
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
  },
  computed: {
    containerStyle() {
      const result = {
        width: `${this.widthUnits * this.columnWidth}px`,
        height: `${this.heightUnits * this.columnWidth}px`,
        position: 'absolute',
        transform: `translate3d(${this.snappedX}px, ${this.snappedY}px, 0px)`,
        display: 'flex',
        padding: '8px',
        justifyContent: 'center',
        alignItems: 'center',
        transition: 'transform 100ms ease-in-out',
        borderRadius: '2px',
        background: this.appTheme.mainBackground,
        willChange: 'transform',
      };
      if (this.isActive) {
        result.border = `1px solid ${this.appTheme.primaryColor}`;
      }
      if (this.isDragging) {
        result.cursor = 'move';
        result.zIndex = 1;
      }
      if (this.isAnyBlockDragging && !this.isActive) {
        result.border = `1px solid ${this.rgbWithOpacity(this.appTheme.primaryColor, 0.5)}`;
      }
      return result;
    },
    grabContainerStyle() {
      return {
        position: 'absolute',
        transform: 'translateY(-100%)',
        display: 'flex',
        gap: '1px',
        background: this.rgbWithOpacity(this.appTheme.primaryColor, this.softOpacity),
        fontSize: '0.5rem',
        color: this.appTheme.headingText,
        top: '0px',
        left: '-1px',
        alignItems: 'center',
        cursor: 'move',
      };
    },
    isActive() {
      return this.blockSelected || this.hovering || this.draggableResult.isDragging.value;
    },
    isDragging() {
      return this.draggableResult.isDragging.value;
    },
    isAnyBlockDragging() {
      return this.blockStore.isAnyBlockDragging;
    },
  },
  watch: {
    isDragging() {
      this.blockStore.updateIsDragging(this.pageId, { isDragging: this.isDragging });
    },
    snappedY() {
      this.blockStore.updateCurrentDraggingElementPosition({ y: this.snappedY });
    },
    snappedX() {
      this.blockStore.updateCurrentDraggingElementPosition({ x: this.snappedX });
    },
  },
  methods: {
    grabMouseDown() {

    },
    contextMenu(event) {

    },
  },
};
</script>

<style lang="scss" scoped>

</style>
