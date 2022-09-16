<template>
  <div :style="containerStyle" />
</template>

<script>
export default {
  name: 'DragIndicator',
  props: {
    direction: {
      type: String,
      required: true,
    },
  },
  data() {
  },
  computed: {
    containerStyle() {
      if (this.direction === 'top' || this.direction === 'bottom') {
        return {
          position: 'absolute',
          [this.direction]: '0px',
          background: 'lightblue',
          height: '3px',
          width: '100%',
        };
      }
      return {
        position: 'absolute',
        [this.direction]: '0px',
        top: '0px',
        background: 'lightblue',
        height: '100%',
        width: '3px',
      };
    },
  },
};
</script>

<style>
</style>
