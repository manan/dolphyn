<!-- eslint-disable max-len -->
<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <IonList
    :mode="mode"
    :inset="inset"
    lines="none"
    :style="{ borderRadius }"
  >
    <ion-item
      v-for="item, idx in items"
      :key="idx"
      :lines="idx === items.length - 1 ? 'none' : 'full'"
      button detail="false">
      <IonCheckbox slot="start" v-if="hasCheckbox" :checked="item.checkbox"></IonCheckbox>
      <div v-if="item.iconObject?.icon" slot="start">
        <Icon
          v-if="item.iconObject?.icon"
          :isSecondary="item.iconObject.isSecondary"
          :src="(item.iconObject?.isFromLibrary || item.iconObject?.isEmoji) ? item.iconObject?.icon : assetUrl(item.iconObject?.icon)"
          :style="iconStyleToUse"
          :vProps="item.iconObject?.vProps ?? iconVProps"
          :isFromLibrary="item.iconObject?.isFromLibrary"
          :isEmoji="item.iconObject?.isEmoji"
          slot="start"
        />
      </div>
      <IonAvatar v-else-if="item.iconObject?.avatar" slot="start">
        <img alt="Silhouette" :src="imageUrl(item.iconObject?.avatar)" />
      </IonAvatar>
      <IonThumbnail v-else-if="item.iconObject?.thumbnail" slot="start">
        <img alt="Silhouette" :src="item.iconObject?.thumbnail" />
      </IonThumbnail>
      <IonAvatar :style="{ display: 'flex', justifyContent: 'center', alignItems: 'center' }"  v-else slot="start">
        <div :style="{ height: '32px', width: '32px', borderRadius: '1000px', background: appTheme.palette.neutral[100] }"></div>
      </IonAvatar>
      <IonLabel :style="{ padding: 0 }">
        <div :style="{ marginTop: '0px', marginBottom: isCompact ? '0px' : '4px', fontSize: fontSizeTitle, fontWeight: 500 }">{{ item.title ?? 'Title' }}</div>
        <div :style="{ marginTop: '0px', marginBottom: '0px', fontSize: fontSizeSubtitle, fontWeight: 400, color: subtitleColor }">{{ item.subtitle }}</div>
      </IonLabel>
      <div slot="end">
        <Icon
          :isSecondary="true"
          :src="'ChevronRightIcon'"
          :style="iconStyleToUse"
          :vProps="{ stroke: mutedColor, height: 14, width: 14 }"
          :isFromLibrary="true"
          slot="end"
        />
      </div>
    </ion-item>
  </IonList>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */

import { inject } from 'vue';
import Icon from '@/components/Common/Icon.vue';
import { IonItem, IonLabel, IonList, IonAvatar, IonThumbnail, IonCheckbox } from '@ionic/vue';

// may need 2 flavours - serious and playful - series is for more compact list view, playful is for more spacious list view

export default {
  name: 'ListEmbed',
  components: {
    Icon,
    IonList,
    IonItem,
    IonAvatar,
    IonThumbnail,
    IonLabel,
    IonCheckbox,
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
          type: 'neutral',
          level: 0,
        };
      },
    },
    borderRadius: {
      type: String,
      default: '8px',
    },
    look: {
      type: String, // compact, spacious
      default: 'compact',
    },
    hasCheckbox: {
      type: Boolean,
      default: false,
    },
  },
  setup() {
    const icons = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => icons[Object.keys(icons).find((path) => path.endsWith(name))];

    const images = import.meta.globEager('@/assets/images/*.png', { as: 'url' });
    const imageUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];

    const displayMode = inject('displayMode');
    return { assetUrl, imageUrl, displayMode };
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
    isCompact() {
      return this.look === 'compact';
    },
    fontSizeTitle() {
      return this.isCompact ? '0.875rem' : '1rem';
    },
    fontSizeSubtitle() {
      return this.isCompact ? '0.75rem' : '0.875rem';
    },
    normalBackgroundColorDict() {
      return this.colorDict;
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
      return this.getContrastColorDictFromBaseDict(this.colorDict);
    },
    subtitleColor() {
      return this.getColorFromDict(this.getSubtitleColorDictFromBaseDict(this.colorDict));
    },
    mutedColor() {
      return this.getColorFromDict(this.getContrastMutedColorDictFromBaseDict(this.colorDict));
    },
    borderColorDict() {
      return this.colorDict;
    },
    normalColor() {
      return this.getColorFromDict(this.normalTextColorDict);
    },
    borderColor() {
      return this.appTheme.palette.neutral[100];
    },
    hoverColor() {
      if (this.normalTextColorDict.type === 'neutral' && this.normalTextColorDict.level === 0) return this.getColorFromDict(this.normalTextColorDict);
      return this.getColorFromDict(this.getHoverColorDictFromBaseDict(this.normalTextColorDict));
    },
    activeColor() {
      return this.getColorFromDict(this.getActiveColorDictFromBaseDict(this.normalTextColorDict));
    },
    iconStyleToUse() {
      return { ...this.iconStyle };
    },
    iconDims() {
      // ion-thumbnail takes up 56 X 56
      return this.isCompact ? 24 : 30; // TOOD - not sure which sizes to pick - images are 36 X 26 when coming from ion-avatar
    },
    iconVProps() {
      return { stroke: this.normalColor, height: this.iconDims, width: this.iconDims };
    },
  },
};
</script>

<style scoped>
ion-item {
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
  --border-width: 1px;
  --inner-padding-bottom: 0px;
  --inner-padding-end: 0px;
  --inner-padding-top: 0px;
}

ion-checkbox {
  --size: 24px;
  --background-checked: v-bind(subtitleColor);
  --background: v-bind(normalBackground);
}

ion-checkbox::part(container) {
  border-radius: 6px;
  border: 2px solid v-bind(borderColor);
}

</style>
