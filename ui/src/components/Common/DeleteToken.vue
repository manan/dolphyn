<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <Icon
      :src="closeIcon"
      :height='14'
      :width='14'
      :style="iconStyle"
    />
  </div>
</template>
<script>
import Icon from '@/components/Common/Icon.vue';
import closeIcon from '@/assets/icons/icon-close.svg';

export default {
  name: 'DeleteToken',
  components: {
    Icon,
  },
  props: {
    withoutBg: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        flexGrow: '0',
        flexShrink: '0',
        margin: '0 2px',
        width: '18px',
        height: '18px',
        borderRadius: '4px',
      },
      iconStyle: {
        flexShrink: '0',
        opacity: '0.4',
      },
      closeIcon,
    };
  },
  computed: {
    buttonStyle() {
      if (this.withoutBg) {
        if (this.active) {
          return {
            ...this.defaultStyle,
            opacity: '0.4',
          };
        } if (this.hovering) {
          return {
            ...this.defaultStyle,
            opacity: '0.7',
          };
        }
      } else {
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
      }
      return this.defaultStyle;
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
