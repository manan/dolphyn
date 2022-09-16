<template>
  <span :style="containerStyle">{{ vProps.name }}</span>
</template>

<script>
export default {
  name: 'PasswordType',
  props: {
    vProps: {
      type: Object,
    },
  },
  data() {
    return {
      containerStyle: {
        lineHeight: '1.5',
        wordBreak: 'break-word',
        whiteSpace: 'pre-wrap',
        pointerEvents: 'none',
      },
    };
  },
  computed: {
  },
};
</script>
