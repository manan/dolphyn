<template>
  <div :style="progressBarOuterStyle">
    <div :style="progressBarInnerStyle">
      <div :style="percentStyle">
        {{percentDone}}%
      </div>
      <!-- <div>
        {{`(${amountDone}/${amountTotal})`}}
      </div> -->
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProgressBar',
  props: {
    width: Number,
    height: Number,
    amountDone: Number,
    amountTotal: Number,
  },
  data() {
    return {
      progressBarOuterStyle: {
        backgroundColor: 'rgb(230, 230, 230)',
        width: `${this.width}px`,
        height: `${this.height}px`,
      },
      percentStyle: {
        width: `${this.width / 2}px`,
        marginRight: '10px',
      },
    };
  },
  computed: {
    percentDone() {
      return ((100 * this.amountDone) / this.amountTotal).toFixed(1);
    },
    progressBarInnerStyle() {
      return {
        display: 'flex',
        justifyContent: 'space-between',
        backgroundColor: 'lawngreen',
        width: `${(this.width * this.amountDone) / this.amountTotal}px`,
        height: `${this.height}px`,
        paddingLeft: '4px',
        whiteSpace: 'nowrap',
        fontSize: `${this.height / 1.5}px`,
      };
    },
  },
};
</script>

<style>

</style>
