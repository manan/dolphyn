<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
import StackedButton from '@/components/Common/Button/StackedButton.vue';

export default {
  setup() {
    return {};
  },
  components: {
    // StackedButton,
  },
  emits: ['selected-item-id'],
  inject: ['blockConfig'],
  props: {
    selectedId: {
      type: String,
    },
  },
  computed: {
    icons() {
      return this.blockConfig.state.options.icons.slice(0, 32);
    },
    containerStyle() {
      return {
        width: '270px',
        height: '100%',
        borderRadius: this.appTheme.borderRadius.large,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: this.appTheme.spacing.s4,
        padding: `${this.appTheme.spacing.s4} 0px`,
      };
    },
    sectionStyle() {
      return {
        padding: `0px ${this.appTheme.spacing.s4}`,
        width: '100%',
      };
    },

  },
  methods: {
  },
};
</script>

<style scoped>
.smooth {
  --smooth-corners: 4;
  mask-image: paint(smooth-corners);
}
</style>
