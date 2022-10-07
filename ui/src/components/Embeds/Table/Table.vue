<!-- eslint-disable max-len -->
<template>
  <div>
    <canvas id="canvas" :style="tableCanvasStyle">
    </canvas>
  </div>
</template>

<script>
export default {
  setup() {
    return {};
  },
  data() {
    return {

    };
  },
  computed: {
    tableCanvasStyle() {
      return {
        contain: 'strict',
        display: 'block',
        cursor: 'default',
        width: '1000px',
        height: '600px',
      };
    },
  },
};
</script>

<style scoped>
#canvas {
  border: 1px solid black;
}
</style>
