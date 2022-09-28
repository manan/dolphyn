<template>
  <div
    ref="resizer"
    :style="lineStyle"
    @mouseenter="handleMouseEnterOnLine($event)"
    @mouseleave="handleMouseLeaveOnLine($event)"
  >
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
/* eslint-disable object-curly-newline */
import { ref, computed, watch, onMounted, toRefs } from 'vue';
import { mapGetters } from 'vuex';
import resize from '@/global/resize';
import { useBlockStore } from '@/store/blockStore';
import { useResizerInGrid } from '@/composables/resizer';

export default {
  emits: ['updated-dimension', 'finished-resizing'],
  setup(props, context) {
    const blockStore = useBlockStore();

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

    // resizer
    const resizer = ref(null);
    const resizerResult = useResizerInGrid(resizer, {
      preventDefault: true,
      gridCount,
      columnWidth,
      direction,
      initialDim: initialDim.value,
      onStart,
      onEnd,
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

    watch(snappedDimension, () => {
      if (props.direction === 'right' || props.direction === 'bottom') {
        context.emit('updated-dimension', { units: initialDim.value + Math.floor(snappedDimension.value / props.columnWidth), display: props.display, density: props.density });
      }
      if (props.direction === 'left' || props.direction === 'top') {
        context.emit('updated-dimension', { units: initialDim.value - Math.floor(snappedDimension.value / props.columnWidth), display: props.display, density: props.density });
      }
    });

    const isResizing = computed(() => resizerResult.isResizing.value);
    watch(isResizing, () => {
      blockStore.setResizeBlockId(isResizing.value ? props.pageId : null);
      if (!isResizing.value) {
        context.emit('finished-resizing');
      }
    });

    const isAnyBlockDragging = computed(() => blockStore.isAnyBlockDragging);
    const isAnyBlockResizing = computed(() => blockStore.isAnyBlockResizing);

    return { blockStore, snappedDimension, resizer, resizerResult, isResizing, isAnyBlockDragging, isAnyBlockResizing };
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
      type: String, // right, left, top, down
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
  },
  inject: ['layout'],
  computed: {
    lineStyle() {
      let opacity = 0;
      if ((this.showLine && !this.isAnyBlockDragging && !this.isAnyBlockResizing) || this.isResizing) {
        opacity = 1;
      }

      if (this.direction === 'left' || this.direction === 'right') {
        return {
          [`border-${this.direction}`]: `${this.width}px solid ${this.appTheme.primaryColor}`,
          position: 'absolute',
          width: `${this.width * 3}px`,
          height: '100%',
          cursor: opacity === 1 ? 'ew-resize' : 'auto',
          [this.direction]: 0,
          top: 0,
          opacity,
          zIndex: 10,
          pointerEvents: 'auto',
        };
      }

      return {
        [`border-${this.direction}`]: `${this.width}px solid ${this.appTheme.primaryColor}`,
        position: 'absolute',
        height: `${this.width * 3}px`,
        width: '100%',
        cursor: opacity === 1 ? 'ns-resize' : 'auto',
        [this.direction]: 0,
        left: 0,
        opacity,
        zIndex: 10,
        pointerEvents: 'auto',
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
