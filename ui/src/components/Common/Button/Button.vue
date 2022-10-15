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
    <slot name="left">
      <Icon
        v-if="leftIcon.icon"
        :src="leftIcon.icon"
        :isSecondary="leftIcon.isSecondary"
        :height='leftIcon.iconSize ?? 14'
        :width='leftIcon.iconSize ?? 14'
        :style="iconStyleLeft"
        :vProps="leftIcon.vProps"
        :isFromLibrary="leftIcon.isFromLibrary"
        :isEmoji="leftIcon.isEmoji"
      />
    </slot>
    <slot name="content"><div :style="textStyle" v-if="title">{{ title }}</div></slot>
    <slot name="right">
      <Icon
        v-if="rightIcon.icon"
        :src="rightIcon.icon"
        :isSecondary="rightIcon.isSecondary"
        :height='rightIcon.iconSize ?? 14'
        :width='rightIcon.iconSize ?? 14'
        :style="iconStyleRight"
        :vProps="rightIcon.vProps"
        :isFromLibrary="rightIcon.isFromLibrary"
        :isEmoji="rightIcon.isEmoji"
      />
    </slot>
  </div>
</template>

<script>
/* eslint-disable max-len */
import * as directives from '@/helpers/directives';
import Icon from '@/components/Common/Icon.vue';

// isHarmful, isHelpful, isSmall, isLarge, isExtraLarge, isBlue, isSelected, isHovering (highlighting)
// purpose - harmful, helpful, primary, secondary
// size - small, large, extraLarge
// state - selected, hovering

export default {
  name: 'Button',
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
    isSubtitle: {
      type: Boolean,
      default: false,
    },
    leftIcon: {
      type: Object,
      default() {
        return {};
      },
    },
    rightIcon: {
      type: Object,
      default() {
        return {};
      },
    },
    purpose: {
      type: String,
      default: 'normal',
    },
    size: {
      type: String,
      default: 'normal',
    },
    state: {
      type: String,
      default: 'normal',
    },
    hasBorder: {
      type: Boolean,
      default: false,
    },
    alignment: {
      type: String,
      default: 'center',
    },
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        transition: 'background 20ms ease-in 0s',
        display: 'flex',
        alignItems: 'center',
        padding: '0 10px',
        height: '24px',
        userSelect: 'none',
        cursor: 'pointer',
        borderRadius: '6px',
        justifyContent: 'center',
        gap: '8px',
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
        helpful: {
          color: this.appTheme.palette.primary[500],
          activeColor: this.appTheme.palette.primary[500],
          hoverColor: this.appTheme.palette.primary[500],
          background: this.appTheme.palette.neutral[0],
          activeBackground: this.appTheme.palette.primary[700],
          hoverBackground: this.appTheme.palette.primary[600],
          border: this.hasBorder ? `0.5px solid ${this.appTheme.palette.primary[500]}` : null,
        },
        harmful: {
          color: 'rgba(238, 82, 83, 1.0)',
          activeColor: 'rgba(238, 82, 83, 1.0)',
          hoverColor: 'rgba(238, 82, 83, 1.0)',
          background: this.appTheme.palette.neutral[0],
          activeBackground: 'rgba(238, 82, 83, 0.2)',
          hoverBackground: 'rgba(238, 82, 83, 0.2)',
          border: this.hasBorder ? '0.5px solid rgba(238, 82, 83, 0.5)' : null,
        },
        primary: {
          color: this.getColorFromDict(this.getContrastColorDictFromBaseDict({ type: 'primary', level: 500 })),
          activeColor: this.getColorFromDict(this.getContrastColorDictFromBaseDict({ type: 'primary', level: 500 })),
          hoverColor: this.getColorFromDict(this.getContrastColorDictFromBaseDict({ type: 'primary', level: 500 })),
          background: this.appTheme.palette.primary[500],
          activeBackground: this.appTheme.palette.primary[700],
          hoverBackground: this.appTheme.palette.primary[600],
          border: null,
        },
        secondary: {
          color: this.appTheme.palette.primary[700],
          activeColor: this.appTheme.palette.primary[800],
          hoverColor: this.appTheme.palette.primary[900],
          background: this.appTheme.palette.neutral[0],
          activeBackground: this.appTheme.palette.neutral[100],
          hoverBackground: this.appTheme.palette.neutral[50],
          border: null,
        },
        normal: {
          color: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.palette.neutral[900],
          activeColor: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.palette.neutral[900],
          hoverColor: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.palette.neutral[900],
          background: this.state === 'selected' ? this.appTheme.palette.neutral[50] : this.appTheme.palette.neutral[0],
          activeBackground: this.appTheme.palette.neutral[100],
          hoverBackground: this.appTheme.palette.neutral[50],
          border: this.hasBorder ? `1px solid ${this.appTheme.palette.neutral[50]}` : null,
        },
      };
    },
    purposeToUse() {
      const allowedPurposes = Object.keys(this.purposeMap);
      if (allowedPurposes.includes(this.purpose)) return this.purpose;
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
    hasLeftIcon() {
      return this.leftIcon?.icon != null;
    },
    hasRightIcon() {
      return this.rightIcon?.icon != null;
    },
    hasOnlyOneIcon() {
      return (this.hasLeftIcon && !this.hasRightIcon) || (this.hasRightIcon && !this.hasLeftIcon);
    },
    isIconButton() {
      return this.hasNoTitle && this.hasOnlyOneIcon;
    },
    paddingToUse() {
      if (this.size === 'small') return '0 6px';
      if (this.size === 'large') return '0 12px';
      if (this.size === 'extraLarge') return '0 12px';
      return '0 10px';
    },
    heightToUse() {
      if (this.size === 'small') return '24px';
      if (this.size === 'large') return '28px';
      if (this.size === 'extraLarge') return '36px';
      return '26px';
    },
    fontSizeToUse() {
      if (this.isSubtitle || this.size === 'small') return '0.75rem';
      return '0.875rem';
    },
    buttonStyle() {
      if (this.active) {
        return {
          ...this.defaultStyle,
          justifyContent: this.alignment,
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
          justifyContent: this.alignment,
          background: this.hoverBackground,
          color: this.hoverColor,
          border: this.normalBorder,
          padding: this.paddingToUse,
          height: this.heightToUse,
        };
      }

      return {
        ...this.defaultStyle,
        justifyContent: this.alignment,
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
        justifyContent: this.alignment,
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
