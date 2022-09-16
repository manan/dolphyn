<template>
  <span :style="containerStyle">{{ vProps.name }}</span>
</template>

<script>
export default {
  name: 'TextType',
  props: {
    vProps: {
      type: Object,
    },
  },
  data() {
    return {
      containerStyleDefault: {
        lineHeight: '1.5',
        wordBreak: 'break-word',
        whiteSpace: 'pre-wrap',
        pointerEvents: 'none',
      },
    };
  },
  computed: {
    containerStyle() {
      if (this.vProps.isRestrictedView) {
        return {
          lineHeight: '1.2',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        };
      }
      return this.containerStyleDefault;
    },
  },
};
</script>
