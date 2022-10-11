<template>
  <div
    :style="style"
  ></div>
</template>

<script>

import * as helpers from '@/helpers/commonFunctions';
/* eslint-disable object-curly-newline */
/* eslint-disable consistent-return */

export default {
  props: {
    getElements: {
      type: Function,
    },
    highlightAreaId: {
      type: String,
    },
  },
  data() {
    return {
      // All coordinates are relative to the parent
      startX: null,
      startY: null,
      endX: null,
      endY: null,
      show: false,
      scrollInterval: null,
    };
  },
  computed: {
    style() {
      if (this.highlighterRect) {
        const { left, width, top, height } = this.highlighterRect;
        const parentRect = this.getParentRect();
        const parentLeft = parentRect.left;
        const parentTop = parentRect.top;
        return {
          position: 'absolute',
          left: `${left - parentLeft}px`,
          top: `${top - parentTop}px`,
          opacity: '0.2',
          height: `${height}px`,
          width: `${width}px`,
          backgroundColor: this.appTheme.palette.primary[500],
        };
      }
      return {
        display: 'none',
      };
    },
    parentElement() {
      return this.$parent.$el;
    },
    highlighterRect() {
      if (this.show && this.startX !== null && this.startY !== null
      && this.endX !== null && this.endY !== null) {
        const left = Math.min(this.startX, this.endX);
        const right = Math.max(this.startX, this.endX);
        const top = Math.min(this.startY, this.endY);
        const bottom = Math.max(this.startY, this.endY);
        const width = right - left;
        const height = bottom - top;
        return { left, right, top, bottom, width, height };
      }
      return null;
    },
    highlightedBlocks() {
      const highlighted = [];
      const rect1 = this.highlighterRect;
      if (this.show && rect1?.right) {
        this.elements.forEach((element) => {
          if (element === null) return true;
          const rect2 = this.getRectWithScroll(element);
          if (helpers.intersect(rect1, rect2)) {
            highlighted.push(element);
          }
        });
      }
      return highlighted;
    },
  },
  methods: {
    getParentRect() {
      return this.getRectWithScroll(this.parentElement);
    },
    getScrollY() {
      return document.getElementById('scroller').scrollTop;
    },
    getRectWithScroll(element) {
      const { left, right, top, bottom, width, height } = element.getBoundingClientRect();
      const rect = { left, right, top, bottom, width, height };
      rect.top += this.getScrollY();
      rect.bottom += this.getScrollY();
      return rect;
    },
    handleMouseDown(evt) {
      document.body.style.userSelect = 'none';
      this.startX = evt.x;
      this.startY = evt.y + this.getScrollY();
      this.show = true;
      this.elements = this.getElements();
      this.$emit('highlightstart', this.highlightedBlocks);
      const timer = 25;
      this.scrollInterval = setInterval(() => {
        if (this.endX && helpers.distance(this.startX, this.startY, this.endX, this.endY) > 20) {
          helpers.adjustScroll(timer);
        }
      }, timer);
    },
    handleMouseMove(evt) {
      if (this.show) {
        this.endX = evt.x;
        this.endY = evt.y + this.getScrollY();
        window.mouseX = evt.x;
        window.mouseY = evt.y;
        this.$emit('highlight', this.highlightedBlocks);
      }
    },
    handleMouseUp() {
      if (this.show) {
        document.body.style.userSelect = 'auto';
        this.show = false;
        this.startX = null;
        this.startY = null;
        this.endX = null;
        this.endY = null;
        clearInterval(this.scrollInterval);
        this.$emit('highlightend', this.highlightedBlocks);
      }
    },
  },
  mounted() {
    document.getElementById(this.highlightAreaId).addEventListener('mousedown', (evt) => {
      this.handleMouseDown(evt);
    });
    document.addEventListener('mousemove', (evt) => {
      this.handleMouseMove(evt);
    });
    document.addEventListener('mouseup', (evt) => {
      this.handleMouseUp(evt);
    });
  },
};
</script>

<style>

</style>
