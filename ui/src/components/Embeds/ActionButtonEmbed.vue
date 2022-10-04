<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <IonButton
    expand="block"
    :fill="fill"
    :mode="mode"
    :shape="shape"
  >
    <Icon
      v-if="iconObject.icon"
      :isSecondary="iconObject.isSecondary"
      :src="`/src/assets/icons/${iconObject.icon}.svg`"
      :height='iconObject.iconSize ?? 18'
      :width='iconObject.iconSize ?? 18'
      :style="iconStyleToUse"
      :vProps="iconObject.vProps"
      :slot="iconObject.slot"
    />
    <span v-if="title && iconObject.slot !== 'icon-only'">{{ title }}</span>
  </IonButton>
</template>

<script>
/* eslint-disable max-len */
import * as directives from '@/helpers/directives';
import Icon from '@/components/Common/Icon.vue';
import { IonButton } from '@ionic/vue';

// accept hue and fill
// based on that we know what to do
// allow corner radius?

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
    iconObject: {
      type: Object,
      default() {
        return {};
      },
    },
    size: {
      type: String,
      default: 'normal',
    },
    fill: {
      type: String,
      default: 'default', // clear, default, outline, solid, undefined
    },
    mode: {
      type: String,
      default: 'md', // ios, md
    },
    shape: {
      type: String,
      default: undefined,
    },
  },
  data() {
    return {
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
          color: this.appTheme.primaryColor,
          activeColor: this.appTheme.primaryColor,
          hoverColor: this.appTheme.primaryColor,
          background: this.appTheme.mainBackground,
          activeBackground: this.appTheme.selectedActiveBackground,
          hoverBackground: this.appTheme.selectedBackground,
        },
        harmful: {
          color: 'rgba(238, 82, 83, 1.0)',
          activeColor: 'rgba(238, 82, 83, 1.0)',
          hoverColor: 'rgba(238, 82, 83, 1.0)',
          background: this.appTheme.mainBackground,
          activeBackground: 'rgba(238, 82, 83, 0.2)',
          hoverBackground: 'rgba(238, 82, 83, 0.2)',
        },
        primary: {
          color: this.appTheme.blueText,
          activeColor: this.appTheme.blueText,
          hoverColor: this.appTheme.blueText,
          background: this.appTheme.primaryColor,
          activeBackground: this.appTheme.primaryColorActive,
          hoverBackground: this.appTheme.primaryColorHover,
        },
        secondary: {
          color: this.appTheme.blueTextPure,
          activeColor: this.appTheme.blueTextPure,
          hoverColor: this.appTheme.blueTextPure,
          background: this.appTheme.mainBackground,
          activeBackground: this.appTheme.activeBackground,
          hoverBackground: this.appTheme.hoverBackground,
        },
        normal: {
          color: this.appTheme.headingText,
          activeColor: this.appTheme.headingText,
          hoverColor: this.appTheme.headingText,
          background: this.appTheme.mainBackground,
          activeBackground: this.appTheme.activeBackground,
          hoverBackground: this.appTheme.hoverBackground,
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
      return this.purposeMap[this.purposeToUse]?.color;
    },
    hoverBackground() {
      return this.purposeMap[this.purposeToUse]?.hoverBackground;
    },
    hoverColor() {
      return this.purposeMap[this.purposeToUse]?.color;
    },
    normalBackground() {
      return this.purposeMap[this.purposeToUse]?.background;
    },
    normalColor() {
      return this.purposeMap[this.purposeToUse]?.color;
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
    iconStyleToUse() {
      if (this.iconObject.slot === 'start') return { ...this.iconStyle, marginRight: this.appTheme.spacing.s1 };
      if (this.iconObject.slot === 'end') return { ...this.iconStyle, marginLeft: this.appTheme.spacing.s1 };
      return { ...this.iconStyle };
    },
    borderRadiusToUse() {
      return this.appTheme.borderRadius.extraLarge;
    },
  },
  methods: {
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
  }
</style>
