<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <span :style="keyStyle">{{ keyName }}</span>
    <span :style="valueStyle">{{ value }}</span>
  </div>
</template>

<script>
import buttonMixin from '@/mixins/buttonMixin';

export default {
  name: 'ValueButton',
  mixins: [buttonMixin],
  props: {
    keyName: String,
    value: String,
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'auto',
        cursor: 'not-allowed',
        whiteSpace: 'nowrap',
        lineHeight: '1.2',
        width: '100%',
        // maxWidth: '180px',
        height: '32px',
        padding: '0 8px',
        overflow: 'hidden',
      },
      defaultKeyStyle: {
        fontSize: '0.625rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        marginTop: '2px',
        marginRight: '4px',
        userSelect: 'none',
      },
      valueStyle: {
        display: 'flex',
        alignItems: 'center',
        height: '100%',
        fontSize: '0.875rem',
      },
    };
  },
  computed: {
    buttonStyle() {
      if (this.disabled) {
        return {
          ...this.defaultStyle,
          cursor: 'default',
        };
      }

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
    keyStyle() {
      return {
        ...this.defaultKeyStyle,
        color: this.appTheme.subtitleText,
      };
    },
    disabled() {
      return true;
    },
  },
};
</script>

<style>
</style>
