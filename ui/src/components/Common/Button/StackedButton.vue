<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @click="mouseUp()"
    v-click-outside="mouseUp"
    role="button"
  >
    <slot name="top">
      <Icon
        v-if="topIcon.icon"
        :src="topIcon.icon"
        :isSecondary="topIcon.isSecondary"
        :height='topIcon.iconSize ?? 14'
        :width='topIcon.iconSize ?? 14'
        :style="iconStyleLeft"
        :vProps="topIcon.vProps"
      />
    </slot>
    <slot name="content">
      <div :style="textStyle" v-if="title">{{ title }}</div>
    </slot>
  </div>
</template>

<script>
/* eslint-disable max-len */
import * as directives from '@/helpers/directives';
import Icon from '@/components/Common/Icon.vue';

export default {
  name: 'StackedButton',
  components: {
    Icon,
  },
  directives: {
    'click-outside': directives.clickOutside,
  },
  props: {
    title: {
      type: String,
      default: '',
    },
    topIcon: {
      type: Object,
      default() {
        return {};
      },
    },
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
        transition: 'background 20ms ease-in 0s',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 10px',
        height: '24px',
        userSelect: 'none',
        cursor: 'pointer',
        borderRadius: '6px',
        justifyContent: 'center',
        // gap: '8px',
      },
      defaultTextStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: '1 1 auto',
        whiteSpace: 'nowrap',
        minWidth: '0',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
        fontSize: '0.875rem',
        fontWeight: '500',
      },
      iconStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: '0',
      },
    };
  },
  computed: {
    purposeMap() {
      return {
        normal: {
          color: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.headingText,
          activeColor: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.headingText,
          hoverColor: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.headingText,
          background: this.isSelected ? this.appTheme.palette.neutral[50] : this.appTheme.palette.neutral[0],
          activeBackground: this.appTheme.palette.neutral[200],
          hoverBackground: this.appTheme.palette.neutral[100],
          border: this.hasBorder ? `1px solid ${this.appTheme.palette.neutral[100]}` : null,
        },
      };
    },
    purposeToUse() {
      return 'normal';
    },
    activeBackground() {
      return this.purposeMap[this.purposeToUse]?.activeBackground;
    },
    activeColor() {
      return this.purposeMap[this.purposeToUse]?.activeColor;
    },
    hoverBackground() {
      return this.purposeMap[this.purposeToUse]?.hoverBackground;
    },
    hoverColor() {
      return this.purposeMap[this.purposeToUse]?.hoverColor;
    },
    normalBackground() {
      return this.purposeMap[this.purposeToUse]?.background;
    },
    normalColor() {
      return this.purposeMap[this.purposeToUse]?.color;
    },
    normalBorder() {
      return this.purposeMap[this.purposeToUse]?.border;
    },
    hasNoTitle() {
      return this.title.length === 0;
    },
    paddingToUse() {
      return '0 10px';
    },
    heightToUse() {
      return '26px';
    },
    fontSizeToUse() {
      return '0.875rem';
    },
    buttonStyle() {
      if (this.active) {
        return {
          ...this.defaultStyle,
          background: this.activeBackground,
          color: this.activeColor,
          border: this.normalBorder,
          padding: this.paddingToUse,
          height: this.heightToUse,
        };
      }

      if (this.hovering) {
        return {
          ...this.defaultStyle,
          background: this.hoverBackground,
          color: this.hoverColor,
          border: this.normalBorder,
          padding: this.paddingToUse,
          height: this.heightToUse,
        };
      }

      return {
        ...this.defaultStyle,
        background: this.normalBackground,
        color: this.normalColor,
        border: this.normalBorder,
        padding: this.paddingToUse,
        height: this.heightToUse,
      };
    },
    textStyle() {
      return {
        ...this.defaultTextStyle,
        fontSize: this.fontSizeToUse,
      };
    },
    iconStyleLeft() {
      return {
        ...this.iconStyle,
        marginRight: '0px',
      };
    },
    iconStyleRight() {
      return {
        ...this.iconStyle,
        marginLeft: '0px',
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
