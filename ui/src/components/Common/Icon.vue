<template>
  <inline-svg
    :src="src"
    :height="vProps?.height"
    :width="vProps?.width"
    :fill="vProps?.fill"
    :stroke="vProps?.stroke"
  ></inline-svg>
</template>

<script>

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
  },
  computed: {
    computedStroke() {
      if (this.vProps.stroke) return this.vProps.stroke;
      if (this.isSecondary) return this.appTheme.secondaryIconStroke;
      if (this.flipColor) return this.appTheme.flippedPrimaryIconStroke;

      return this.appTheme.primaryIconStroke;
    },
  },
};
</script>

<style>
svg > path {
  stroke: v-bind(computedStroke);
}
</style>
