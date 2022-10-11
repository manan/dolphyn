<template>
  <div
    ref="line"
    :style="lineStyle"
    @mouseenter="handleMouseEnterOnLine($event)"
    @mouseleave="handleMouseLeaveOnLine($event)"
    @mousedown="handleMouseDownOnLine($event)"
  >
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */

import { mapGetters } from 'vuex';
import resize from '@/global/resize';

export default {
  data() {
    return {
      width: 3,
      widthForLocalStorage: null,
      showLine: false,
      isDragging: false,
    };
  },
  props: {
    sidebarName: {
      type: String,
    },
    direction: {
      type: String,
    },
  },
  inject: ['layout'],
  computed: {
    lineStyle() {
      let opacity = 0;
      if (this.showLine || this.isDragging) {
        opacity = 1;
      }
      return {
        [`border-${this.direction}`]: `${this.width}px solid ${this.appTheme.palette.neutral[100]}`,
        position: 'absolute',
        width: `${this.width * 3}px`,
        height: '100%',
        cursor: 'col-resize',
        [this.direction]: 0,
        top: 0,
        opacity,
        zIndex: 10,
        pointerEvents: 'auto',
      };
    },
    ...mapGetters('editor', ['dragBlockId']),
    ...mapGetters('modernTables', ['headers']),
  },
  methods: {
    handleMouseEnterOnLine(evt) {
      this.showLine = true;
    },
    handleMouseLeaveOnLine(evt) {
      this.showLine = false;
    },
    handleMouseUp() {
      this.stopDrag();
    },
    stopDrag() {
      if (this.isDragging) {
        this.isDragging = false;
        localStorage.setItem(`d_${this.sidebarName}_width`, this.widthForLocalStorage);
      }
    },
    handleMouseDownOnLine(evt) {
      this.isDragging = true;
      resize.resizeStart(evt, this.handleMouseMove, this.handleMouseUp, this.$parent.$el, this.direction);
    },
    handleMouseMove(evt) {
      if (this.isDragging) {
        this.updateWidths(evt);
      }
    },
    updateWidths(evt) {
      const minWidth = this.direction === 'left' ? 320 : 320;
      const maxWidth = this.direction === 'left' ? 600 : 600;
      const newWidth = Math.min(Math.max(minWidth, resize.computeNewWidths(evt, this.$parent.$el, null, this.direction).newLeftWidth), maxWidth);
      this.widthForLocalStorage = newWidth;
      this.layout.updateSidebarWidth(newWidth, this.sidebarName);
    },
  },
};
</script>

<style>

</style>
