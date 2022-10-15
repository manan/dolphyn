<template>
  <div :style="containerStyle">
    <div :style="styles" class="spinner spinner--circle-2"></div>
  </div>
</template>

<script>
export default {
  name: 'LoaderCircle',
  props: {
    size: {
      default: '20',
    },
    stroke: {
      default: '2',
    },
    borderTopColor: {
      type: String,
    },
  },
  data() {
    return {
      containerStyle: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        // margin: 'auto',
        minWidth: '180px',
        padding: '20px 24px',
      },
    };
  },
  computed: {
    styles() {
      return {
        width: `${this.size}px`,
        height: `${this.size}px`,
        border: `${this.stroke}px solid ${this.appTheme.palette.primary[500]}`,
        borderTopColor: this.borderTopColor ?? this.appTheme.palette.neutral[0],
        // margin: '20px auto',
      };
    },
  },
};
</script>
<style scoped>
  .spinner {
    box-sizing: border-box;
    border-radius: 100%;
    border: 10px solid rgba(255, 255, 255, 0.2);
    animation: circle-2-spin 2s infinite linear;
  }
  @keyframes circle-2-spin {
    100% {
      transform: rotate(360deg);
    }
  }
</style>
