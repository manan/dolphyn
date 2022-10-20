<!-- eslint-disable max-len -->
<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <IonButton
    expand="block"
    :fill="fill"
    :mode="mode"
    :shape="shape"
    :style="wrapperStyle"
  >
    <Icon
      v-if="iconObject.icon"
      :isSecondary="iconObject.isSecondary"
      :src="(iconObject.isFromLibrary || iconObject.isEmoji) ? iconObject.icon : assetUrl(iconObject.icon)"
      :height='iconObject.iconSize ?? 20'
      :width='iconObject.iconSize ?? 20'
      :style="iconStyleToUse"
      :vProps="iconObject.vProps ?? iconVProps"
      :slot="iconObject.slot ?? 'start'"
      :isFromLibrary="iconObject.isFromLibrary"
      :isEmoji="iconObject.isEmoji"
    />
    <span
      v-if="title && iconObject.slot !== 'icon-only'"
      :style="{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: '1.5', fontSize }"
    >
      {{ title }}
    </span>
  </IonButton>
</template>

<script>
/* eslint-disable max-len */
import * as directives from '@/helpers/directives';
import { inject } from 'vue';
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
      default: 'Build Faces!',
    },
    iconObject: {
      type: Object,
      default() {
        return {};
      },
    },
    colorDict: {
      type: Object,
      default() {
        return {
          type: 'primary',
          level: 500,
        };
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
    shape: {
      type: String,
      default: undefined, // round, undefined
    },
    borderRadius: {
      type: String,
      default: '4px',
    },
    fontSize: {
      type: String,
      default: '1rem',
    },
    isUsedOutsideOfApp: {
      type: Boolean,
      default: false,
    },
  },
  setup() {
    const images = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];

    const displayMode = inject('displayMode');
    const appBackgroundColorDict = inject('appBackgroundColorDict');
    return { assetUrl, displayMode, appBackgroundColorDict };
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
    mode() {
      return 'ios'; // to be inferred from a central store TODO
    },
    isDesktopOrLaptop() {
      return this.displayMode === 'laptop' || this.displayMode === 'desktop';
    },
    normalBackgroundColorDict() {
      if (this.fill === 'default') return this.colorDict;
      if (this.fill === 'solid') return this.colorDict;
      if (this.fill === 'clear') return this.isUsedOutsideOfApp ? { type: 'neutral', level: 0 } : this.appBackgroundColorDict;
      if (this.fill === 'outline') return this.isUsedOutsideOfApp ? { type: 'neutral', level: 0 } : this.appBackgroundColorDict;
      return { type: 'neutral', level: 0 };
    },
    normalBackground() {
      return this.getColorFromDict(this.normalBackgroundColorDict);
    },
    hoverBackground() {
      return this.getColorFromDict(this.getHoverColorDictFromBaseDict(this.normalBackgroundColorDict));
    },
    activeBackground() {
      return this.getColorFromDict(this.getActiveColorDictFromBaseDict(this.normalBackgroundColorDict));
    },
    normalTextColorDict() {
      if (this.fill === 'default') return this.getContrastColorDictFromBaseDict(this.colorDict);
      if (this.fill === 'solid') return this.getContrastColorDictFromBaseDict(this.colorDict);
      if (this.fill === 'clear') return this.colorDict;
      if (this.fill === 'outline') return this.colorDict;
      return this.colorDict;
    },
    borderColorDict() {
      if (this.fill === 'default') return this.colorDict;
      if (this.fill === 'solid') return this.colorDict;
      if (this.fill === 'clear') return { type: 'neutral', level: 0 };
      if (this.fill === 'outline') return this.colorDict;
      return this.colorDict;
    },
    normalColor() {
      return this.getColorFromDict(this.normalTextColorDict);
    },
    borderColor() {
      return this.getColorFromDict(this.borderColorDict);
    },
    hoverColor() {
      if (this.normalTextColorDict.type === 'neutral' && this.normalTextColorDict.level === 0) return this.getColorFromDict(this.normalTextColorDict);
      return this.getColorFromDict(this.getHoverColorDictFromBaseDict(this.normalTextColorDict));
    },
    activeColor() {
      return this.getColorFromDict(this.getActiveColorDictFromBaseDict(this.normalTextColorDict));
    },
    paddingToUse() {
      if (this.size === 'small') return '0 6px';
      if (this.size === 'large') return '0 12px';
      if (this.size === 'extraLarge') return '0 12px';
      return '0 10px';
    },
    iconStyleToUse() {
      if (this.title.length === 0) return { ...this.iconStyle };
      if (this.iconObject.slot === 'start') return { ...this.iconStyle, marginRight: this.appTheme.spacing.s2 };
      if (this.iconObject.slot === 'end') return { ...this.iconStyle, marginLeft: this.appTheme.spacing.s2 };
      return { ...this.iconStyle };
    },
    iconVProps() {
      return { stroke: this.normalColor, height: this.iconObject?.iconSize ?? 20, width: this.iconObject?.iconSize ?? 20 };
    },
    wrapperStyle() {
      const style = { margin: '2px 0px' };
      if (this.isDesktopOrLaptop) return { ...style, height: '32px' };
      return { ...style };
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
    --background-hover-opacity: 1;
    --background-activated: v-bind(activeBackground);
    --background-activated-opacity: 1;
    --background-focused: v-bind(activeBackground);
    --background-focused-opacity: 1;

    --color: v-bind(normalColor);
    --color-hover: v-bind(hoverColor);
    --color-activated: v-bind(activeColor);
    --color-focused: v-bind(activeColor);

    --border-color: v-bind(borderColor);

    --border-radius: v-bind(borderRadius);

    --border-width: 1px;
  }

  .button {
    --smooth-corners: 4;
    mask-image: paint(smooth-corners);
  }

  .button-clear {
    font-size: v-bind(fontSize);
  }
</style>
