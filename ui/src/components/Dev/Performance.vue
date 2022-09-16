<template>
  <div :style="containerStyle">
    <div
      v-for="measurement in measures"
      :key="measurement"
      :style="styleForMeasurement(measurement)"
    >
      <div :style="nameStyle">{{ measurement.name }}</div>
      <div :style="valueStyle">{{ Number(measurement.value).toFixed(3) }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Performance',
  data() {
    return {
      measures: [],
      containerStyle: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        userSelect: 'none',
        transition: 'color 700ms ease 0s',
        position: 'absolute',
        bottom: '60px',
        right: '16px',
        fontSize: '0.75rem',
        fontWeight: '500',
        zIndex: '1001',
      },
      defaultMeasurementStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        minWidth: '180px',
      },
      nameStyle: {
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
      },
      valueStyle: {
        textAlign: 'right',
      },
    };
  },
  computed: {
  },
  methods: {
    styleForMeasurement(measurement) {
      let color = '#78e08f';
      if (measurement.value >= 100) color = '#eb2f06';
      else if (measurement.value >= 50) color = '#f6b93b';

      return {
        ...this.defaultMeasurementStyle,
        color,
      };
    },
    showPerformance(event) {
      if (this.measures.length >= 20) this.measures.shift();
      this.measures.push(event);
    },
  },
  mounted() {
    this.emitter.on('show-performance', this.showPerformance);
  },
  beforeUnmount() {
    this.emitter.off('show-performance', this.showPerformance);
  },
};
</script>
