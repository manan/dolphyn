<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <IonButton
    expand="block"
    fill="solid"
    mode="ios"
  >
    <!-- <Icon
      v-if="leftIcon.icon"
      :src="leftIcon.icon"
      :isSecondary="leftIcon.isSecondary"
      :height='leftIcon.iconSize ?? 14'
      :width='leftIcon.iconSize ?? 14'
      :style="iconStyleLeft"
      :vProps="leftIcon.vProps"
    /> -->
    <Icon
      :src="plusIcon"
      :height="18"
      :width="18"
      :style="iconStyleLeft"
      :vProps="{ fill: 'white', stroke: 'white' }"
      slot="start"
    />
    {{ title }}
    <!-- <Icon
      :src="plusIcon"
      :height="18"
      :width="18"
      :vProps="{ fill: 'white', stroke: 'white' }"
      slot="icon-only"
    /> -->
    <!-- <Icon
      v-if="rightIcon.icon"
      :src="rightIcon.icon"
      :isSecondary="rightIcon.isSecondary"
      :height='rightIcon.iconSize ?? 14'
      :width='rightIcon.iconSize ?? 14'
      :style="iconStyleRight"
      :vProps="rightIcon.vProps"
    /> -->
  </IonButton>
</template>

<script>
/* eslint-disable max-len */
import * as directives from '@/helpers/directives';
import Icon from '@/components/Common/Icon.vue';
import { IonButton } from '@ionic/vue';
import plusIcon from '@/assets/icons/icon-plus.svg';

// isHarmful, isHelpful, isSmall, isLarge, isExtraLarge, isBlue, isSelected, isHovering (highlighting)
// purpose - harmful, helpful, primary, secondary
// size - small, large, extraLarge
// state - selected, hovering

export default {
  name: 'ActionButton',
  components: {
    Icon,
    IonButton,
  },
  directives: {
    'click-outside': directives.clickOutside,
  },
  props: {
    title: {
      type: String,
      default: 'new',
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
      default: 'primary',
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
      plusIcon,
    };
  },
  computed: {
    purposeMap() {
      return {
        helpful: {
          color: this.appTheme.primaryColor,
          activeColor: this.appTheme.primaryColor,
          hoverColor: this.appTheme.primaryColor,
          background: this.appTheme.mainBackground,
          activeBackground: this.appTheme.selectedActiveBackground,
          hoverBackground: this.appTheme.selectedBackground,
          border: this.hasBorder ? `0.5px solid ${this.appTheme.blueBackground}` : null,
        },
        harmful: {
          color: 'rgba(238, 82, 83, 1.0)',
          activeColor: 'rgba(238, 82, 83, 1.0)',
          hoverColor: 'rgba(238, 82, 83, 1.0)',
          background: this.appTheme.mainBackground,
          activeBackground: 'rgba(238, 82, 83, 0.2)',
          hoverBackground: 'rgba(238, 82, 83, 0.2)',
          border: this.hasBorder ? '0.5px solid rgba(238, 82, 83, 0.5)' : null,
        },
        primary: {
          color: this.appTheme.blueText,
          activeColor: this.appTheme.blueText,
          hoverColor: this.appTheme.blueText,
          background: this.appTheme.primaryColor,
          activeBackground: this.appTheme.primaryColorActive,
          hoverBackground: this.appTheme.primaryColorHover,
          border: null,
        },
        secondary: {
          color: this.appTheme.blueTextPure,
          activeColor: this.appTheme.blueTextPure,
          hoverColor: this.appTheme.blueTextPure,
          background: this.appTheme.mainBackground,
          activeBackground: this.appTheme.activeBackground,
          hoverBackground: this.appTheme.hoverBackground,
          border: null,
        },
        normal: {
          color: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.headingText,
          activeColor: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.headingText,
          hoverColor: this.isSubtitle ? this.appTheme.subtitleText : this.appTheme.headingText,
          background: this.state === 'selected' ? this.appTheme.hoverBackground : this.appTheme.mainBackground,
          activeBackground: this.appTheme.activeBackground,
          hoverBackground: this.appTheme.hoverBackground,
          border: this.hasBorder ? `1px solid ${this.appTheme.border}` : null,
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
        marginRight: '4px',
      };
    },
    iconStyleRight() {
      return {
        ...this.iconStyle,
        marginLeft: '0px',
      };
    },
    borderRadiusToUse() {
      return this.appTheme.borderRadius.extraLarge;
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

<style scoped>
  ion-button {
    --background: v-bind(normalBackground);
    --background-hover: v-bind(hoverBackground);
    --background-activated: v-bind(activeBackground);
    --background-focused: v-bind(activeBackground);

    --color: v-bind(normalColor);
    --color-hover: v-bind(hoverColor);
    --color-activated: v-bind(activeColor);

    /* --border-radius: v-bind(borderRadiusToUse); */

    /* --border-radius: 0;
    --border-color: #000;
    --border-style: solid;
    --border-width: 1px;

    --box-shadow: 0 2px 6px 0 rgb(0, 0, 0, 0.25);

    --ripple-color: deeppink;

    --padding-top: 10px;
    --padding-bottom: 10px; */
  }
</style>
