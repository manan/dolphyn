<!-- eslint-disable max-len -->
<template>
  <component
    v-if="isFromLibrary"
    :is="iconComponent"
    :style="{ height: vProps?.height ?? '18px', width: vProps.width ?? '18px',
      color: vProps?.fill ?? vProps?.stroke ?? 'stroke' }"
  />
  <div
    v-else-if="isEmoji"
    :style="{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: `${vProps.width ?? 16}px` }">
    {{ src }}
  </div>
  <inline-svg
    :src="src"
    :height="vProps?.height"
    :width="vProps?.width"
    :fill="vProps?.fill"
    :stroke="vProps?.stroke"
    v-else
  ></inline-svg>
</template>

<script>
import * as solid24 from '@heroicons/vue/24/solid';
import * as outline24 from '@heroicons/vue/24/outline';

export default {
  name: 'Icon',
  props: {
    src: {
      type: String,
      required: true,
    },
    flipColor: {
      type: Boolean,
      default: false,
    },
    isSecondary: {
      type: Boolean,
      default: false,
    },
    vProps: {
      type: Object,
      default() {
        return {};
      },
    },
    isFromLibrary: {
      type: Boolean,
      default: false,
    },
    isEmoji: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    computedStroke() {
      if (this.vProps.stroke) return this.vProps.stroke;
      if (this.isSecondary) return this.appTheme.secondaryIconStroke;
      if (this.flipColor) return this.appTheme.flippedPrimaryIconStroke;

      return this.appTheme.primaryIconStroke;
    },
    iconComponent() {
      if (this.vProps.fill != null) return solid24[this.src];
      return outline24[this.src];
    },
  },
};
</script>

<style>
svg > path {
  stroke: v-bind(computedStroke);
}
</style>
