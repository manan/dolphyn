<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div>
      <img v-if="item.fallbackImage" :src="item.fallbackImage" align="absmiddle" :style="iconStyle">
      <template v-else :style="iconStyle">
        {{ item.emoji }}
      </template>
    </div>
    <div>:{{ item.name }}:</div>
  </div>
</template>

<script>

export default {
  name: 'EmojiButton',
  components: {
  },
  props: {
    item: {
      type: Object,
    },
    highlighting: {
      type: Boolean,
      default: false,
      required: false,
    },
  },
  data() {
    return {
      hovering: this.highlighting,
      active: false,
      defaultStyle: {
        userSelect: 'none',
        transition: 'background 20ms ease-in 0s',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: '4px 6px 4px 14px',
        gap: '8px',
      },
      defaultIconStyle: {
        height: '12px',
        width: '12px',
        flexShrink: '0',
      },
    };
  },
  computed: {
    buttonStyle() {
      if (this.active) {
        return {
          ...this.defaultStyle,
          background: this.appTheme.palette.neutral[100],
        };
      } if (this.hovering) {
        return {
          ...this.defaultStyle,
          background: this.appTheme.palette.neutral[50],
        };
      }

      return this.defaultStyle;
    },
    iconStyle() {
      if (this.text) {
        return {
          ...this.defaultIconStyle,
          marginRight: '4px',
        };
      }

      return this.defaultIconStyle;
    },
  },
  watch: {
    highlighting(val) {
      this.hovering = val;
    },
  },
  methods: {
    mouseOver() {
      this.hovering = true;
    },
    mouseLeave() {
      this.hovering = false;
    },
    mouseDown() {
      this.active = true;
    },
    mouseUp() {
      this.active = false;
    },
  },
};
</script>

<style>
</style>
