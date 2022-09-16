<template>
  <div :style="containerStyle">
  </div>
</template>
<script>
export default {
  name: 'AdvancedTransform',
  props: {
    vProps: Object,
  },
  data() {
    return {
      defaultContainerStyle: {
        width: '960px',
        height: '80vh',
        display: 'flex',
        overflow: 'hidden',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
      };
    },
  },
};
</script>
