<template>
  <div ref="resizer" :style="wrapperStyle">
    <div :style="lineStyle"></div>
    <div
      :style="pillStyle"
      @mouseenter="handleMouseEnterOnLine($event)"
      @mouseleave="handleMouseLeaveOnLine($event)"
      @mouseover.stop=""
    ></div>
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
/* eslint-disable object-curly-newline */
import { ref, computed, watch, onMounted, toRefs, inject } from 'vue';
import { mapGetters } from 'vuex';
import resize from '@/global/resize';
import { useBlockStore } from '@/store/blockStore';
import { useResizerInGrid } from '@/composables/resizer';
import layout from '@/global/layout';

export default {
  emits: ['updated-position', 'updated-translate', 'finished-resizing'],
  setup(props, context) {
    const blockStore = useBlockStore();

    const elPosRight = ref(0);

    onMounted(() => {
      const el = document.querySelector(`*[data-block-id="${props.pageId}"]`);
      if (el == null) return;
      const elPos = el.getBoundingClientRect();
      elPosRight.value = elPos.right;
    });

    const getDimUnits = () => {
      if (props.direction === 'left' || props.direction === 'right') return props.widthUnits;
      return props.heightUnits;
    };

    const initialDim = ref(getDimUnits());

    const onStart = (pos, e) => {
      initialDim.value = getDimUnits();
      return initialDim.value;
    };

    const onEnd = (pos, e) => {
      initialDim.value = getDimUnits();
      return initialDim.value;
    };

    const gridCount = toRefs(props).gridCount;
    const columnWidth = toRefs(props).columnWidth;
    const direction = toRefs(props).direction;
    const display = toRefs(props).display;
    const density = toRefs(props).density;
    const maxHeight = inject('maxHeight');

    const minUnits = computed(() => layout.getMinUnits(display.value, density.value));

    // resizer
    const resizer = ref(null);
    const resizerResult = useResizerInGrid(resizer, {
      preventDefault: true,
      gridCount,
      columnWidth,
      maxHeight,
      direction,
      initialDim: initialDim.value,
      onStart,
      onEnd,
      minUnits,
    });

    const roundToNearest = (val, unit) => {
      let result = val - (val % unit);
      if ((val % unit) / unit > 0.5) {
        result += unit;
      }
      return result;
    };

    const getResizedValue = () => {
      if (props.direction === 'left' || props.direction === 'right') return resizerResult.x.value;
      return resizerResult.y.value;
    };

    const snappedDimension = computed(() => roundToNearest(getResizedValue(), props.columnWidth));
    const isResizing = computed(() => resizerResult.isResizing.value);

    watch(snappedDimension, () => {
      if (!isResizing.value) return;
      if (props.direction === 'right') {
        context.emit('updated-position', { width: { units: initialDim.value + Math.floor(snappedDimension.value / props.columnWidth), display: props.display, density: props.density } });
      }
      if (props.direction === 'bottom') {
        context.emit('updated-position', { height: { units: initialDim.value + Math.floor(snappedDimension.value / props.columnWidth), display: props.display, density: props.density } });
      }
      if (props.direction === 'left') {
        const newUnitValue = initialDim.value - Math.floor(snappedDimension.value / props.columnWidth);
        // block rect right value never changes
        // block rect right - new width - editor rect left = new translate x
        // block rect bottom - new height - editor rect top = new translate y
        const el = document.querySelector(`*[data-block-id="${props.pageId}"]`);
        if (el == null) return;
        const elPos = el.getBoundingClientRect();
        const editor = document.getElementById('deepInnerEditor');
        if (editor == null) return;
        const editorPos = editor.getBoundingClientRect();
        let newTranslateValue = Math.max(elPos.right - newUnitValue * props.columnWidth - editorPos.left, 0);
        newTranslateValue = roundToNearest(newTranslateValue, props.columnWidth);
        // console.log({ newUnitValue, elPosRight: elPos.right, elPosRightValue: elPosRight.value, editorPosLeft: editorPos.left, newTranslateValue });
        context.emit('updated-position', { width: { units: newUnitValue, display: props.display, density: props.density }, x: { units: Math.floor(newTranslateValue / columnWidth.value), display: props.display, density: props.density } });
      }
      if (props.direction === 'top') {
        const newUnitValue = initialDim.value - Math.floor(snappedDimension.value / props.columnWidth);
        // block rect bottom value never changes
        // block rect bottom - new width - editor rect top = new translate y
        const el = document.querySelector(`*[data-block-id="${props.pageId}"]`);
        if (el == null) return;
        const elPos = el.getBoundingClientRect();
        const editor = document.getElementById('deepInnerEditor');
        if (editor == null) return;
        const editorPos = editor.getBoundingClientRect();
        let newTranslateValue = Math.max(elPos.bottom - newUnitValue * props.columnWidth - editorPos.top, 0);
        newTranslateValue = roundToNearest(newTranslateValue, props.columnWidth);
        // console.log({ newUnitValue, elPosRight: elPos.right, elPosRightValue: elPosRight.value, editorPosLeft: editorPos.left, newTranslateValue });
        context.emit('updated-position', { height: { units: newUnitValue, display: props.display, density: props.density }, y: { units: Math.floor(newTranslateValue / columnWidth.value), display: props.display, density: props.density } });
      }
    });

    watch(isResizing, () => {
      blockStore.setResizeBlockId(isResizing.value ? props.pageId : null);
      if (!isResizing.value) {
        context.emit('finished-resizing');
      }
    });

    const isAnyBlockDragging = computed(() => blockStore.isAnyBlockDragging);
    const isAnyBlockResizing = computed(() => blockStore.isAnyBlockResizing);

    return { blockStore, snappedDimension, resizer, resizerResult, isResizing, isAnyBlockDragging, isAnyBlockResizing, minUnits };
  },
  data() {
    return {
      width: 3,
      showLine: false,
    };
  },
  props: {
    pageId: {
      type: String,
    },
    direction: {
      type: String, // right, left, top, bottom
    },
    columnWidth: {
      type: Number,
    },
    gridCount: {
      type: Number,
    },
    widthUnits: {
      type: Number,
    },
    heightUnits: {
      type: Number,
    },
    display: {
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
    isDragging: {
      type: Boolean,
      default: false,
    },
  },
  inject: ['layout'],
  computed: {
    isHoveringOverResizer() {
      return this.showLine && !this.isAnyBlockDragging && !this.isAnyBlockResizing;
    },
    opacity() {
      return this.blockSelected ? 1 : 0;
    },
    showResizerCursor() {
      return this.opacity === 1 && !this.isResizing && !this.isAnyBlockResizing && !this.isDragging;
    },
    wrapperStyle() {
      if (this.direction === 'left' || this.direction === 'right') {
        return {
          position: 'absolute',
          height: '100%',
          [this.direction]: 0,
          top: 0,
          width: '5px',
        };
      }
      return {
        position: 'absolute',
        width: '100%',
        [this.direction]: 0,
        left: 0,
        height: '5px',
      };
    },
    lineStyle() {
      if (this.direction === 'left' || this.direction === 'right') {
        return {
          [`border-${this.direction}`]: `${this.width}px solid ${this.appTheme.palette.neutral[0]}`,
          position: 'absolute',
          width: '5px',
          height: '100%',
          cursor: this.showResizerCursor ? 'ew-resize' : 'auto',
          [this.direction]: 0,
          top: 0,
          opacity: this.opacity,
          zIndex: 10,
          pointerEvents: 'auto',
          borderRadius: this.appTheme.borderRadius.small,
        };
      }

      return {
        [`border-${this.direction}`]: `${this.width}px solid ${this.appTheme.palette.neutral[0]}`,
        position: 'absolute',
        height: '5px',
        width: '100%',
        cursor: this.showResizerCursor ? 'ns-resize' : 'auto',
        [this.direction]: 0,
        left: 0,
        opacity: this.opacity,
        zIndex: 10,
        pointerEvents: 'auto',
        borderRadius: this.appTheme.borderRadius.small,
      };
    },
    pillStyle() {
      let opacity = 0;
      if (this.blockSelected) {
        opacity = 1;
      }

      if (this.direction === 'left' || this.direction === 'right') {
        const horizontalTranslate = this.direction === 'right' ? 50 : -50;
        return {
          position: 'absolute',
          width: '8px',
          height: '20px',
          maxHeight: '80%',
          minHeight: '8px',
          cursor: this.showResizerCursor ? 'ew-resize' : 'auto',
          [this.direction]: 0,
          top: '50%',
          opacity: this.opacity,
          zIndex: 10,
          pointerEvents: 'auto',
          borderRadius: this.appTheme.borderRadius.large,
          background: this.isHoveringOverResizer || this.isResizing ? this.appTheme.palette.primary[500] : this.appTheme.palette.neutral[0],
          border: `1px solid ${this.appTheme.palette.primary[500]}`,
          transform: `translate(${horizontalTranslate}%, -50%)`,
        };
      }

      const verticalTranslate = this.direction === 'bottom' ? 50 : -50;
      return {
        position: 'absolute',
        height: '8px',
        width: '20px',
        maxWidth: '80%',
        minWidth: '8px',
        cursor: this.showResizerCursor ? 'ns-resize' : 'auto',
        [this.direction]: 0,
        left: '50%',
        opacity: this.opacity,
        zIndex: 10,
        pointerEvents: 'auto',
        borderRadius: this.appTheme.borderRadius.large,
        background: this.isHoveringOverResizer || this.isResizing ? this.appTheme.palette.primary[500] : this.appTheme.palette.neutral[0],
        border: `1px solid ${this.appTheme.palette.primary[500]}`,
        transform: `translate(-50%, ${verticalTranslate}%)`,
      };
    },
  },
  methods: {
    handleMouseEnterOnLine(evt) {
      this.showLine = true;
    },
    handleMouseLeaveOnLine(evt) {
      this.showLine = false;
    },
  },
};
</script>

<style>

</style>
