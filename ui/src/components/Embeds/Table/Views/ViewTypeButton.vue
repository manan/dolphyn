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
      <img :src="imgSrcPath(view.icon)" :style="iconStyle" />
    </div> -->
    <Icon :src="view.icon"
      :style="{ ...iconStyle, marginLeft: '10px', marginTop: '1px', alignSelf: 'flex-start' }" />
    <div :style="textContainerStyle">
      <div :style="titleStyle">{{ view.name }}</div>
      <div :style="descriptionStyle">{{ view.description }}</div>
    </div>
    <Icon v-if="isSelected" :src="checkIcon"
      :style="{ ...iconStyle, marginLeft: 'auto', marginRight: '14px' }" />
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';
import checkIcon from '@/assets/icons/icon-check.svg';

export default {
  name: 'ViewTypeButton',
  components: {
    Icon,
  },
  props: {
    view: Object,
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
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        minHeight: '45px',
        fontSize: '0.875rem',
        padding: '4px 0',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
        marginTop: '1px',
        alignSelf: 'flex-start',
      },
      iconStyle: {
        height: '14px',
        width: '14px',
        flexShrink: '0',
      },
      textContainerStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        minWidth: '0px',
        flex: '1 1 auto',
      },
      titleStyleDefault: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      checkContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        minWidth: '0px',
        width: '14px',
        flexShrink: '0',
        alignSelf: 'flex-start',
        marginTop: '3px',
      },
      checkIcon,
    };
  },
  computed: {
    titleStyle() {
      return {
        ...this.titleStyleDefault,
        color: this.appTheme.headingText,
      };
    },
    buttonStyle() {
      if (this.active) {
        return {
          ...this.defaultStyle,
          background: this.appTheme.activeBackround,
        };
      } if (this.hovering) {
        return {
          ...this.defaultStyle,
          background: this.appTheme.hoverBackground,
        };
      }

      return this.defaultStyle;
    },
    descriptionStyle() {
      return {
        ...this.titleStyle,
        whiteSpace: 'normal',
        color: this.appTheme.subtitleText,
        marginTop: '2px',
        lineHeight: '1.4',
        fontSize: '0.75rem',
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
};
</script>

<style>
</style>
