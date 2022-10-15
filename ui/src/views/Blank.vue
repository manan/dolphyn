<template>
  <div :style="pageStyle">
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import themeMixin from '@/mixins/themeMixin';
import overlayMixin from '@/mixins/overlayMixin';

export default defineComponent({
  name: 'Blank',
  mixins: [themeMixin, overlayMixin],
  props: {
  },
  computed: {
    pageStyle() {
      return {
        height: '100vh',
        width: '100vw',
        background: this.appTheme.palette.neutral[0],
      };
    },
  },
  mounted() {
  },
});
</script>
