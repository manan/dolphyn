<template>
  <div :style="containerStyle" @mouseover="handleMouseOver()" @mouseleave="handleMouseLeave()">
    <canvas :style="chartContainerStyle"></canvas>
    <div :style="statsContainerStyle">
      <div v-for="stat in stats" :key="stat" :style="statsStyle">
        <div :style="statNameStyle">{{ stat.name }}</div>
        <div :style="statValueStyle">{{ stat.value }}</div>
      </div>
    </div>
    <Button
      :leftIcon="{
        icon: iconForCopy,
      }"
      :style="{ position: 'absolute', top: '4px', right: '4px' }"
      v-if="hovering"
      @click.stop="handleCopy()"
    />
  </div>
</template>

<script>
/* eslint-disable no-new */
import { mapGetters } from 'vuex';
import Chart from 'chart.js/auto';
import Button from '@/components/Common/Button/Button.vue';

import checkIcon from '@/assets/icons/icon-check.svg';
import copyLinkIcon from '@/assets/icons/icon-url.svg';

export default {
  name: 'ColumnInfo',
  components: {
    Button,
  },
  props: {
    index: Number,
    realIndex: Number,
    id: String, // tableId
    randomKey: Number,
    columnsLength: Number,
    showingAddColumn: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    this.chart = null;
    return {
      clickedCopy: false,
      hovering: false,
      series: [],
      defaultContainerStyle: {
        width: '180px',
        whiteSpace: 'normal',
        cursor: 'text',
        userSelect: 'text',
        position: 'relative',
      },
      defaultChartContainerStyle: {
        width: '100%',
        height: '60px !important',
        padding: '0 14px',
        marginTop: '14px',
      },
      statsContainerStyle: {
        padding: '6px 0',
      },
      defaultStatsStyle: {
        display: 'flex',
        alignItems: 'center',
        padding: '0 4px',
        fontWeight: 400,
      },
      statNameStyle: {
        flex: '1',
      },
      statValueStyleDefault: {
        marginLeft: 'auto',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        flex: '2',
      },
      chartOptionsDefault: {
        hover: { mode: null },
        scales: {
          x: {
            display: true,
            ticks: {
              autoSkip: true,
              maxTicksLimit: 6,
              display: false,
            },
            stacked: false,
            gridLines: {
              display: false,
              drawBorder: false,
              drawOnChartArea: false,
              tickMarkLength: 0,
            },
            grid: {
              display: false,
              drawBorder: false,
              drawOnChartArea: false,
              tickMarkLength: 0,
            },
          },
          y: {
            display: false,
            ticks: {
              autoSkip: true,
              maxTicksLimit: 3,
              precision: 1,
              display: false,
              beginAtZero: true,
            },
            gridLines: {
              display: false,
              drawBorder: true,
              drawOnChartArea: false,
              tickMarkLength: 0,
            },
            grid: {
              display: false,
              drawBorder: true,
              drawOnChartArea: false,
              tickMarkLength: 0,
            },
            stacked: false,
          },
        },
        plugins: {
          tooltip: { enabled: false },
          legend: {
            display: false,
          },
        },
        maintainAspectRatio: true,
        animation: {
          duration: 200,
          easing: 'easeInOutQuart',
        },
        dataset: {
        },
        elements: {
          bar: {
            borderRadius: 2,
          },
        },
      },
      checkIcon,
      copyLinkIcon,
    };
  },
  computed: {
    iconForCopy() {
      if (this.clickedCopy) return this.checkIcon;
      return this.copyLinkIcon;
    },
    chartOptions() {
      const result = this.chartOptionsDefault;
      result.scales.x.grid.color = this.appTheme.mainBackground;
      result.scales.y.grid.color = this.appTheme.mainBackground;
      return result;
    },
    statValueStyle() {
      return {
        ...this.statValueStyleDefault,
        color: this.appTheme.headingText,
      };
    },
    containerStyle() {
      if (this.realIndex <= 0) {
        return {
          ...this.defaultContainerStyle,
          zIndex: '1',
          borderRight: `1px solid ${this.appTheme.border}`,
          width: '70px',
          background: this.appTheme.tableBackground,
          position: 'sticky',
          left: '0px',
        };
      }

      if (!this.showingAddColumn && this.index === this.columnsLength - 1) {
        return this.defaultContainerStyle;
      }

      return {
        ...this.defaultContainerStyle,
        borderRight: `1px solid ${this.appTheme.border}`,
      };
    },
    statsStyle() {
      return {
        ...this.defaultStatsStyle,
        fontSize: '0.75rem',
        color: this.appTheme.subtitleText,
        gap: '4px',
      };
    },
    chartContainerStyle() {
      return {
        ...this.defaultChartContainerStyle,
      };
    },
    stats() {
      if (this.realIndex <= 0) return [];
      return this.headerStatsForColumn(this.id, this.columnId);
    },
    plotData() {
      if (this.realIndex <= 0) {
        return {
          labels: [],
          values: [],
        };
      }
      return this.headerPlotDataForColumn(this.id, this.realIndex);
    },
    columnId() {
      if (this.realIndex >= this.headersForView.length) return '0';
      return this.headersForView[this.realIndex].id ?? '0';
    },
    headersForView() {
      return this.headers(this.id);
    },
    ...mapGetters('modernTables', ['headerStatsForColumn', 'headerPlotDataForColumn', 'headers']),
    ...mapGetters('modernPages', ['currPage']),
  },
  watch: {
    randomKey() {
      this.updateChart();
    },
    clickedCopy(val) {
      if (val === true) {
        setTimeout(() => { this.clickedCopy = false; }, 1000);
      }
    },
  },
  methods: {
    updateChart() {
      // console.log('inside watcher that updates chart');
      if (this.chart == null) {
        this.createChart();
        return;
      }
      this.chart.data.labels = [];
      this.chart.data.labels = [...this.plotData.labels];

      const newDict = { data: this.plotData.values };

      this.chart.data.datasets[0] = {
        ...this.chart.data.datasets[0],
        ...newDict,
      };

      // console.log(`updating chart for index ${this.realIndex}`);
      this.chart.update();
    },
    createChart() {
      if (this.chart != null) {
        this.chart.destroy();
      }
      // Set the globals
      const chartElement = this.$el.querySelector('canvas').getContext('2d');

      this.chart = new Chart(chartElement, {
        type: 'bar',
        data: {
          labels: this.plotData.labels,
          datasets: [{
            label: 'Group A',
            data: this.plotData.values,
            backgroundColor: this.appTheme.charts.green,
            barThickness: 12,
            maxBarThickness: 14,
          }],
        },
        options: this.chartOptions,
      });
    },
    handleMouseOver() {
      this.hovering = true;
    },
    handleMouseLeave() {
      this.hovering = false;
    },
    handleCopy() {
      this.clickedCopy = true;
      navigator.clipboard.writeText(JSON.stringify(this.stats)).then(() => {}, () => {});
    },
  },
  created() {
  },
  mounted() {
    this.createChart();
  },
  beforeUnmount() {
    this.chart.destroy();
  },
};
</script>
