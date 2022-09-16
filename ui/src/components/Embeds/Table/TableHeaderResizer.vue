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

import * as tableMetadata from '@/logic/tableHelpers/tableMetadata';

export default {
  data() {
    return {
      width: 4,
      showLine: false,
      isDragging: false,
    };
  },
  props: {
    id: {
      type: String,
    },
    columnIndex: {
      type: Number,
    },
  },
  computed: {
    lineStyle() {
      let opacity = 0;
      if (this.showLine || this.isDragging) {
        opacity = 1;
      }
      return {
        position: 'absolute',
        backgroundColor: this.appTheme.primaryColor,
        width: `${this.width}px`,
        height: '100%',
        cursor: 'col-resize',
        right: 0,
        opacity,
      };
    },
    header() {
      return this.headers(this.id);
    },
    ...mapGetters('editor', ['dragBlockId']),
    ...mapGetters('modernTables', ['headers', 'headerStatus']),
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
        this.$store.dispatch('modernTables/setHeaderPropertyForView', { id: this.id, name: 'width', value: this.header.map((h) => h.width + 0.00001) });
      }
    },
    handleMouseDownOnLine(evt) {
      this.isDragging = true;
      resize.resizeStart(evt, this.handleMouseMove, this.handleMouseUp, this.$parent.$el);
    },
    handleMouseMove(evt) {
      if (this.isDragging) {
        this.updateWidths(evt);
      }
    },
    updateWidths(evt) {
      const minWidth = 70;
      const newWidth = Math.max(minWidth, resize.computeNewWidths(evt, this.$parent.$el).newLeftWidth);
      const columnIndexToUse = tableMetadata.getRealIndex({ headerStatusList: this.headerStatus(this.id) }, this.columnIndex);
      this.header[columnIndexToUse].width = newWidth;
    },
  },
};
</script>

<style>

</style>
