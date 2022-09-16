<template>
  <div
    ref="spacer"
    :style="spacerStyle"
    @mouseover="handleMouseOverOnSpacer($event)"
    @mouseleave="handleMouseLeaveOnSpacer($event)"
    @mousedown="handleMouseDownOnSpacer($event)"
    @mouseup="handleMouseUpOnSpacer($event)"
    draggable="false"
  >
    <div
      ref="line"
      :style="lineStyle"
      @mouseenter="handleMouseEnterOnLine($event)"
      @mouseleave="handleMouseLeaveOnLine($event)"
    >
    </div>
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
      width: 46,
      showLine: false,
      hideIcons: false,
      isDragging: false,
      buttons: 0,
    };
  },
  props: {
    parentPageId: {
      type: String,
    },
    pageId: {
      type: String,
    },
    nextPageId: {
      type: String,
    },
  },
  computed: {
    spacerStyle() {
      let zIndex = 0;
      if (this.hideIcons || this.isDragging) {
        zIndex = 1;
      }
      return {
        width: `${this.width}px`,
        position: 'relative',
        flexGrow: 0,
        flexShrink: 0,
        alignSelf: 'stretch',
        backgroundColor: this.appTheme.mainBackground,
        cursor: 'col-resize',
        zIndex,
      };
    },
    lineStyle() {
      let opacity = 0;
      if ((this.showLine && !this.buttons) || this.isDragging) {
        opacity = 1;
      }
      return {
        backgroundColor: 'lightgray',
        width: '4px',
        height: '100%',
        margin: '0 auto',
        opacity,
      };
    },
    parentPage() {
      return this.pageObject(this.parentPageId);
    },
    widths() {
      return this.parentPage.properties.config.widths;
    },
    ...mapGetters('modernPages', ['pageObject']),
    ...mapGetters('editor', ['dragBlockId']),
  },
  methods: {
    handleMouseEnterOnLine(evt) {
      this.hideIcons = true;
    },
    handleMouseLeaveOnLine(evt) {
      this.hideIcons = false;
    },
    handleMouseUp(evt) {
      this.stopDrag();
    },
    handleMouseUpOnSpacer(evt) {
      this.buttons = evt.buttons;
    },
    handleMouseLeaveOnSpacer() {
      this.showLine = false;
      this.hideIcons = false;
    },
    handleMouseOverOnSpacer(evt) {
      this.buttons = evt.buttons;
      if (this.dragBlockId === null) {
        this.showLine = true;
      }
    },
    stopDrag() {
      if (this.isDragging) {
        this.isDragging = false;
        this.$store.dispatch('modernPages/updateConfig', { pageId: this.parentPageId, config: { width: this.widths } });
      }
    },
    handleMouseDownOnSpacer(evt) {
      this.isDragging = true;
      const leftElement = document.querySelector(`*[data-block-id="${this.pageId}"]`);
      resize.resizeStart(evt, this.handleMouseMove, this.handleMouseUp, leftElement);
    },
    handleMouseMove(evt) {
      if (this.isDragging) {
        this.updateWidths(evt);
      }
    },
    updateWidths(evt) {
      const widths = this.widths;
      const leftElement = document.querySelector(`*[data-block-id="${this.pageId}"]`);
      const rightElement = document.querySelector(`*[data-block-id="${this.nextPageId}"]`);

      const { newLeftWidth, newRightWidth, totalWidth } = resize.computeNewWidths(evt, leftElement, rightElement);

      const totalWidthFraction = widths[this.pageId] + widths[this.nextPageId];
      // distance left and right measured as a fraction of total width
      let leftWidthFraction = (newLeftWidth / totalWidth) * totalWidthFraction;
      let rightWidthFraction = (newRightWidth / totalWidth) * totalWidthFraction;

      // Don't let the width be less than 5 times the original width
      const minWidth = 1 / (5 * (this.parentPage?.properties?.contains ?? []).length);
      if (leftWidthFraction < minWidth) {
        leftWidthFraction = minWidth;
        rightWidthFraction = totalWidthFraction - leftWidthFraction;
      }
      if (rightWidthFraction < minWidth) {
        rightWidthFraction = minWidth;
        leftWidthFraction = totalWidthFraction - rightWidthFraction;
      }

      widths[this.pageId] = leftWidthFraction;
      widths[this.nextPageId] = rightWidthFraction;
    },
  },
};
</script>

<style>

</style>
