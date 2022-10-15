<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div :style="containerStyle">
      <div v-if="option.icon" :style="iconContainerStyle">
        <Icon
          :src="option.icon"
          :height='14'
          :width='14'
          :style="iconStyle"
        />
      </div>
      <div :style="textContainerStyle">
        <div :style="textStyle">{{ option.text }}</div>
      </div>
      <div v-if="isSelected" :style="checkContainerStyle">
        <Icon
          :src="checkIcon"
          :height='14'
          :width='14'
          :style="checkStyle"
        />
      </div>
    </div>
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';
import checkIcon from '@/assets/icons/icon-check.svg';

export default {
  name: 'SelectOption',
  components: {
    Icon,
  },
  props: {
    option: Object,
    isSelected: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        userSelect: 'none',
        transition: 'background 20ms ease-in 0s',
        cursor: 'pointer',
        width: 'calc(100% - 8px)',
        margin: '0 4px',
        borderRadius: '3px',
      },
      containerStyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: '100%',
        minHeight: '28px',
        fontSize: '0.875rem',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
      },
      iconStyle: {
        display: 'block',
        flexShrink: '0',
      },
      defaultTextContainerStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        minWidth: '0px',
        flex: '1 1 auto',
      },
      textStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        textTransform: 'capitalize',
      },
      checkContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
      },
      checkStyle: {
        display: 'block',
        flexShrink: '0',
      },
      checkIcon,
    };
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
      };

      if (this.active) {
        return {
          ...style,
          background: this.appTheme.palette.neutral[100],
        };
      } if (this.hovering) {
        return {
          ...style,
          background: this.appTheme.palette.neutral[50],
        };
      }
      return style;
    },
    textContainerStyle() {
      if (this.option.icon) return this.defaultTextContainerStyle;

      return {
        marginLeft: '14px',
        ...this.defaultTextContainerStyle,
      };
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
  mounted() {
  },
};
</script>

<style>
</style>
