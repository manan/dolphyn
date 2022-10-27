<!-- eslint-disable max-len -->
<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <div
    :mode="mode"
    :inset="false"
    lines="none"
    :style="wrapperStyle"
  >
    <template v-if="orientation === 'horizontal'">
      <div
        v-for="item, idx in items"
        :key="idx"
        :style="{ flexShrink: 0, maxWidth: `${widthPercentage}%`, flexBasis: `${widthPercentage}%`, scrollSnapAlign: 'center', margin: `${this.marginCalc}px` }"
      >
        <ion-card
          :mode="mode"
          button
          :style="{ borderRadius, margin: '0px', marginBottom: '8px' }"
        >
          <div  :style="{ width: '100%', position: 'relative', paddingBottom: `${(1 / aspectRatio * 100)}%`, display: 'flex', justifyContent: 'center', alignItems: 'center' }">
            <img alt="Silhouette" :style="{ width: '100%', height: '100%', position: 'absolute', left: '0px', top: '0px', objectFit: 'cover', maxWidth: '100%', verticalAlign: 'middle' }" :src="imageUrl(item.iconObject?.avatar)" v-if="item.iconObject?.avatar" />
            <IonAvatar :style="{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'absolute', left: '0px', top: '0px', objectFit: 'cover', width: '100%', height: '100%' }"  v-else >
              <div :style="{ width: '100%', height: '100%', background: appTheme.palette.neutral[100] }"></div>
            </IonAvatar>
            <div :style="{ position: 'absolute', top: '0px', left: '0px', width: '100%', height: '100%', background: textPosition === 'overlay' ? rgbWithOpacity(appTheme.palette.neutral[700], 0.6) : 'transparent' }">
              <div v-if="overlayButton" :style="{ position: 'absolute', top: '8px', right: '8px', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }"
                @click="item.isFavourite = !item.isFavourite"
              >
                <Icon
                  :src="overlayButton"
                  :style="iconStyleToUse"
                  :vProps="{ ...iconVProps, fill: item.isFavourite ? appTheme.palette.neutral[0] : null }"
                  :isFromLibrary="true"
                />
              </div>
              <div v-if="overlayTag" :style="{ position: 'absolute', top: '8px', left: '8px', width: 'fit-content', maxWidth: '30%' , height: '20px', textAlign: 'center', display: 'flex', alignItems: 'center', padding: '2px 4px', borderRadius: '100px', background: appTheme.palette.neutral[900], color: appTheme.palette.neutral[0], fontSize: fontSizeSubtitle, fontWeight: 400, textTransform: 'uppercase' }"
              >
                <span class="ellipsis">{{ overlayTag }}</span>
              </div>
              <div :style="{ position: 'absolute', top: '50%', left: '8px', right: '8px', transform: `translateY(-50%)`, display: 'flex', flexDirection: 'column', alignItems: 'center' }" v-if="textPosition === 'overlay'">
                <div class="ellipsis" :style="{ fontSize: fontSizeTitle, fontWeight: 500, color: appTheme.palette.neutral[0] }">{{ item.title }}</div>
                <div class="ellipsis" :style="{ fontSize: fontSizeSubtitle, fontWeight: 400, color: appTheme.palette.neutral[100] }">{{ item.details }}</div>
              </div>
            </div>
          </div>
        </ion-card>
        <div :style="{ display: 'block', width: '100%' }" v-if="textPosition === 'below'">
          <div class="ellipsis" :style="{ fontSize: fontSizeTitle, fontWeight: 500, color: appTheme.palette.neutral[900] }">{{ item.title }}</div>
          <div class="ellipsis" :style="{ fontSize: fontSizeSubtitle, fontWeight: 400, color: subtitleColor }">{{ item.details }}</div>
        </div>
      </div>
    </template>
    <template v-else>
      <div
        v-for="itemRow, idx in itemsVerticalSplit"
        :key="idx"
        :style="itemRowStyle"
      >
        <div
          v-for="item, idx in itemRow"
          :key="idx"
          :style="{ scrollSnapAlign: 'center', margin: '16px', display: 'block' }"
        >
          <ion-card
            :mode="mode"
            button
            :style="{ borderRadius, margin: '0px', marginBottom: '8px' }"
          >
            <div  :style="{ width: '100%', position: 'relative', paddingBottom: `${(1 / aspectRatio * 100)}%`, display: 'flex', justifyContent: 'center', alignItems: 'center' }">
              <img alt="Silhouette" :style="{ width: '100%', height: '100%', position: 'absolute', left: '0px', top: '0px', objectFit: 'cover', maxWidth: '100%', verticalAlign: 'middle' }" :src="imageUrl(item.iconObject?.avatar)" v-if="item.iconObject?.avatar" />
              <IonAvatar :style="{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'absolute', left: '0px', top: '0px', objectFit: 'cover', width: '100%', height: '100%' }"  v-else >
                <div :style="{ width: '100%', height: '100%', background: appTheme.palette.neutral[100] }"></div>
              </IonAvatar>
              <div :style="{ position: 'absolute', top: '0px', left: '0px', width: '100%', height: '100%', background: textPosition === 'overlay' ? rgbWithOpacity(appTheme.palette.neutral[700], 0.6) : 'transparent' }">
                <div v-if="overlayButton" :style="{ position: 'absolute', top: '8px', right: '8px', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }"
                  @click="item.isFavourite = !item.isFavourite"
                >
                  <Icon
                    :src="overlayButton"
                    :style="iconStyleToUse"
                    :vProps="{ ...iconVProps, fill: item.isFavourite ? appTheme.palette.neutral[0] : null }"
                    :isFromLibrary="true"
                  />
                </div>
                <div v-if="overlayTag" :style="{ position: 'absolute', top: '8px', left: '8px', width: 'fit-content', maxWidth: '30%' , height: '20px', textAlign: 'center', display: 'flex', alignItems: 'center', padding: '2px 4px', borderRadius: '100px', background: appTheme.palette.neutral[900], color: appTheme.palette.neutral[0], fontSize: fontSizeSubtitle, fontWeight: 400, textTransform: 'uppercase' }"
                >
                  <span class="ellipsis">{{ overlayTag }}</span>
                </div>
                <div :style="{ position: 'absolute', top: '50%', left: '8px', right: '8px', transform: `translateY(-50%)`, display: 'flex', flexDirection: 'column', alignItems: 'center' }" v-if="textPosition === 'overlay'">
                  <div class="ellipsis" :style="{ fontSize: fontSizeTitle, fontWeight: 500, color: appTheme.palette.neutral[0] }">{{ item.title }}</div>
                  <div class="ellipsis" :style="{ fontSize: fontSizeSubtitle, fontWeight: 400, color: appTheme.palette.neutral[100] }">{{ item.details }}</div>
                </div>
              </div>
            </div>
          </ion-card>
          <div :style="{ display: 'block', width: '100%' }" v-if="textPosition === 'below'">
            <div class="ellipsis" :style="{ fontSize: fontSizeTitle, fontWeight: 500, color: appTheme.palette.neutral[900] }">{{ item.title }}</div>
            <div class="ellipsis" :style="{ fontSize: fontSizeSubtitle, fontWeight: 400, color: subtitleColor }">{{ item.details }}</div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */

import { inject } from 'vue';
import Icon from '@/components/Common/Icon.vue';
import { IonCard, IonCardHeader, IonList, IonCardTitle, IonCardSubtitle, IonCardContent, IonAvatar } from '@ionic/vue';

export default {
  name: 'TileEmbed',
  components: {
    Icon,
    // IonList,
    IonCard,
    // IonCardHeader,
    // IonCardTitle,
    // IonCardSubtitle,
    // IonCardContent,
    IonAvatar,
  },
  props: {
    items: {
      type: Array,
      default() {
        return [
          {
            header: 'GTO',
            title: 'long term winning',
            details: '',
            isFavourite: false,
            iconObject: {
              icon: 'TrashIcon',
              isFromLibrary: true,
            },
          },
          {
            header: 'Exploitative',
            title: 'short term winning',
            details: '',
            isFavourite: false,
            iconObject: {
              icon: '💪',
              isEmoji: true,
            },
          },
        ];
      },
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
      default: '4px',
    },
    look: {
      type: String, // compact, spacious
      default: 'compact',
    },
    aspectRatio: {
      type: Number,
      default: 1,
    },
    tilesPerRow: {
      type: Number,
      default: 1,
    },
    orientation: {
      type: String,
      default: 'vertical',
    },
    overlayButton: {
      type: String,
      default: null,
    },
    overlayTag: {
      type: String,
      default: null,
    },
    overlayAvatarText: {
      type: String,
      default: null,
    },
    overlayCaption: {
      type: String,
      default: null,
    },
    textPosition: {
      type: String,
      default: 'below',
    },
  },
  setup() {
    const icons = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => icons[Object.keys(icons).find((path) => path.endsWith(name))];

    const images = import.meta.globEager('@/assets/images/*.png', { as: 'url' });
    const imageUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];

    const displayMode = inject('displayMode');
    const appBackgroundColorDict = inject('appBackgroundColorDict');
    return { assetUrl, imageUrl, displayMode, appBackgroundColorDict };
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
    itemsVerticalSplit() {
      const numRows = Math.ceil(this.items.length / this.tilesPerRow);
      const result = [];
      for (let i = 0; i < numRows; i += 1) {
        const tempResult = this.items.slice(i * this.tilesPerRow, i * this.tilesPerRow + this.tilesPerRow).filter((x) => x != null);
        result.push(tempResult);
      }
      return result;
    },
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
      return { stroke: this.appTheme.palette.neutral[0], height: this.iconDims, width: this.iconDims };
    },
    wrapperStyle() {
      const result = {
        background: 'transparent',
        display: 'flex',
        flexDirection: this.orientation === 'vertical' ? 'column' : 'row',
        scrollSnapType: 'inline mandatory',
        scrollBehavior: 'smooth',
      };
      if (this.orientation === 'horizontal') {
        result.overflowX = 'auto';
      }
      return result;
    },
    itemRowStyle() {
      // return { width: '100%', display: 'flex', justifyContent: 'center', margin: 'auto' };
      return { display: 'grid', columnGap: '0px', gridTemplateColumns: `repeat(${this.tilesPerRow}, minmax(0, 1fr))` };
    },
    widthPercentage() {
      if (this.tilesPerRow === 1) return 80;
      if (this.tilesPerRow === 2) return 40;
      if (this.tilesPerRow === 3) return 27;
      if (this.tilesPerRow === 4) return 22;
      return 80;
    },
    marginCalc() {
      if (this.tilesPerRow === 1) return 16;
      if (this.tilesPerRow === 2) return 12;
      if (this.tilesPerRow === 3) return 8;
      if (this.tilesPerRow === 4) return 4;
      return 16;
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

/* iOS places the subtitle above the title */
ion-card-header.ios {
  display: flex;
  flex-flow: column-reverse;
}

ion-card {
  --background: v-bind(normalBackground);
  box-shadow: none;
}

.ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

</style>
