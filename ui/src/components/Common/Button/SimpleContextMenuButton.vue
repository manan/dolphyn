<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <!-- <div :style="iconContainerStyle">
      <img v-if="item.icon" :src="imgSrcPath(item.icon)" :style="iconStyle" />
    </div> -->
    <div :style="iconContainerStyle">
      <Icon :src="item.icon" :style="iconStyle" />
    </div>
    <div :style="nameStyle">{{ item.name }}</div>
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';

export default {
  name: 'SimpleContextMenuButton',
  emits: ['did-mouse-hover'],
  components: {
    Icon,
  },
  props: {
    item: {
      type: Object,
      required: true,
    },
    index: {
      type: Number,
      required: false,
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
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        minHeight: '28px',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
      },
      defaultNameStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        flex: '1 1 auto',
        whiteSpace: 'no-wrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      iconStyle: {
        height: '18px',
        width: '18px',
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
          background: this.appTheme.hoverBackground,
        };
      }
      return this.defaultStyle;
    },
    nameStyle() {
      return {
        ...this.defaultNameStyle,
        color: this.appTheme.palette.neutral[900],
      };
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
      this.$emit('did-mouse-hover', this.index);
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
