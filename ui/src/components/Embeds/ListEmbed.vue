<!-- eslint-disable max-len -->
<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <IonList
    :mode="mode"
    :inset="inset"
    lines="none"
    :style="{ borderRadius }"
  >
    <IonItem
      v-for="item, idx in items"
      :key="idx"
      :lines="idx === items.length - 1 ? 'none' : 'full'"
      button detail="true">
      <IonLabel v-if="item.iconObject?.icon" slot="start">
        <Icon
          v-if="item.iconObject?.icon"
          :isSecondary="item.iconObject.isSecondary"
          :src="(item.iconObject?.isFromLibrary || item.iconObject?.isEmoji) ? item.iconObject?.icon : assetUrl(item.iconObject?.icon)"
          :height='item.iconObject?.iconSize ?? 20'
          :width='item.iconObject?.iconSize ?? 20'
          :style="iconStyleToUse"
          :vProps="item.iconObject?.vProps ?? iconVProps"
          :isFromLibrary="item.iconObject?.isFromLibrary"
          :isEmoji="item.iconObject?.isEmoji"
          slot="start"
        />
      </IonLabel>
      <IonLabel>
        <div :style="{ marginTop: '0px', marginBottom: '0px', fontSize: '0.875rem', fontWeight: 700 }">{{ item.title }}</div>
        <div :style="{ marginTop: '0px', marginBottom: '0px', fontSize: '0.75rem', fontWeight: 400, color: subtitleColor }">{{ item.subtitle }}</div>
      </IonLabel>
    </IonItem>
  </IonList>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */

import { inject } from 'vue';
import Icon from '@/components/Common/Icon.vue';
import { IonItem, IonLabel, IonList } from '@ionic/vue';

// may need 2 flavours - serious and playful - series is for more compact list view, playful is for more spacious list view

export default {
  name: 'ListEmbed',
  components: {
    Icon,
    IonList,
    IonItem,
  },
  props: {
    items: {
      type: Array,
      default() {
        return [
          {
            title: 'GTO',
            subtitle: 'long term winning',
            iconObject: {
              icon: 'TrashIcon',
              isFromLibrary: true,
            },
          },
          {
            title: 'Exploitative',
            subtitle: 'short term winning',
            iconObject: {
              icon: '💪',
              // isFromLibrary: true,
              isEmoji: true,
            },
          },
        ];
      },
    },
    lines: {
      type: String,
      default: 'none',
    },
    inset: {
      type: Boolean,
      default: false,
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
    borderRadius: {
      type: String,
      default: '4px',
    },
  },
  setup() {
    const images = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];

    const displayMode = inject('displayMode');
    return { assetUrl, displayMode };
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
      return this.colorDict;
    },
    normalBackground() {
      return this.getColorFromDict(this.normalBackgroundColorDict);
    },
    hoverBackground() {
      return this.getHoverColorFromBaseDict(this.normalBackgroundColorDict);
    },
    activeBackground() {
      return this.getActiveColorFromBaseDict(this.normalBackgroundColorDict);
    },
    normalTextColorDict() {
      return this.getContrastColorDictFromBaseDict(this.colorDict);
    },
    subtitleColor() {
      return this.getColorFromDict(this.getSubtitleColorDictFromBaseDict(this.colorDict));
    },
    borderColorDict() {
      return this.colorDict;
    },
    normalColor() {
      return this.getColorFromDict(this.normalTextColorDict);
    },
    borderColor() {
      return this.appTheme.palette.neutral[300];
    },
    hoverColor() {
      if (this.normalTextColorDict.type === 'neutral' && this.normalTextColorDict.level === 0) return this.getColorFromDict(this.normalTextColorDict);
      return this.getHoverColorFromBaseDict(this.normalTextColorDict);
    },
    activeColor() {
      return this.getActiveColorFromBaseDict(this.normalTextColorDict);
    },
    iconStyleToUse() {
      return { ...this.iconStyle };
    },
    iconVProps() {
      return { stroke: this.normalColor, height: 20, width: 20 };
    },
  },
};
</script>

<style scoped>
ion-item {
  --background: v-bind(normalBackground);
  --background-hover: v-bind(hoverBackground);
  --background-activated: v-bind(activeBackground);
  --background-focused: v-bind(activeBackground);
  --color: v-bind(normalColor);
  --color-hover: v-bind(hoverColor);
  --color-activated: v-bind(activeColor);
  --color-focused: v-bind(activeColor);
  --inner-padding-bottom: 8px;
  --inner-padding-top: 8px;
  --border-color: v-bind(borderColor);
  --border-width: 1px;
}

</style>
