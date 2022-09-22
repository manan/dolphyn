<template>
  <div :style="containerStyle" ref="el">
    <div :style="innerContainerStyle">
      <div v-for="count, index in (new Array(gridCount))" :key="index"
        :style="getGridRowStyle(index)">
        <div v-for="innerCount, innerIndex in (new Array(gridCount))" :key="innerIndex"
          :style="getGridColumnStyle(innerIndex)">
          <!-- <Button
            :leftIcon="{ icon: plusIcon, iconSize: 24, isSecondary: true }"
            :title="`${gridCount}`"
            :style="getGridButtonStyle(index, innerIndex)"
          /> -->
          <Button
            :title="`${gridCount}`"
            :style="getGridButtonStyle(index, innerIndex)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
import { computed, watch, watchEffect, ref } from 'vue';
import { useElementSize } from '@vueuse/core';

import { useWindowCategory, useMaxAppWidth, useGridSetting } from '@/composables/styles';
import Button from '@/components/Common/Button/Button.vue';
import plusIcon from '@/assets/icons/icon-plus.svg';

export default {
  setup(props) {
    const { gridCount, columnWidth, maxWidth } = useGridSetting({ displayMode: props.displayMode, density: props.density, totalStickyMenuWidth: props.totalStickyMenuWidth });

    const update = () => {
      const gridSettingResult = useGridSetting({ displayMode: props.displayMode, density: props.density, totalStickyMenuWidth: props.totalStickyMenuWidth });
      maxWidth.value = gridSettingResult.maxWidth.value;
      gridCount.value = gridSettingResult.gridCount.value;
      columnWidth.value = gridSettingResult.columnWidth.value;
    };

    watchEffect(update);

    return { maxWidth, gridCount, columnWidth, plusIcon };
  },
  props: {
    pageId: {
      type: String,
    },
    displayMode: {
      type: String,
    },
    totalStickyMenuWidth: {
      type: Number,
    },
    density: {
      type: String,
      default: 'normal',
    },
  },
  components: {
    Button,
  },
  computed: {
    containerStyle() {
      return {
        display: 'flex',
        border: `1px solid ${this.appTheme.border}`,
        borderRadius: '6px',
        width: '100%',
        maxWidth: `${this.maxWidth}px`,
      };
    },
    innerContainerStyle() {
      return {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      };
    },
  },
  methods: {
    getGridRowStyle(rowIndex) {
      return {
        height: `${this.columnWidth}px`,
        borderBottom: rowIndex === this.gridCount - 1 ? null : `1px solid ${this.appTheme.border}`,
        display: 'flex',
      };
    },
    getGridColumnStyle(columnIndex) {
      return {
        width: `${this.columnWidth}px`,
        borderRight: columnIndex === this.gridCount - 1 ? null : `1px solid ${this.appTheme.border}`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      };
    },
    getGridButtonStyle(rowIndex, columnIndex) {
      const isTopLeftCorner = rowIndex === 0 && columnIndex === 0;
      const isTopRightCorner = (rowIndex === 0 && columnIndex === this.gridCount - 1);
      const isBottomLeftCorner = (rowIndex === this.gridCount - 1 && columnIndex === 0);
      const isBottomRightCorner = (rowIndex === this.gridCount - 1 && columnIndex === this.gridCount - 1);
      return {
        padding: '0px',
        height: '100%',
        width: '100%',
        borderRadius: '0px',
        borderTopLeftRadius: isTopLeftCorner ? '6px' : '0px',
        borderTopRightRadius: isTopRightCorner ? '6px' : '0px',
        borderBottomLeftRadius: isBottomLeftCorner ? '6px' : '0px',
        borderBottomRightRadius: isBottomRightCorner ? '6px' : '0px',
      };
    },
  },
};

</script>

<style scoped>
.grid {
  background-image: repeating-linear-gradient(0deg,transparent,transparent 69px,#88F 69px,#88F 70px),repeating-linear-gradient(-90deg,transparent,transparent 69px,#88F 69px,#88F 70px);
  background-size: 70px 70px;
  height: 100%;
  position: absolute;
  width: 100%;
}
</style>
