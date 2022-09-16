<template>
  <div :style="containerStyle">
    <div  :style="sectionOneStyle">
      <!-- <ContextMenuToggleButton
        title="Heatmap"
        :isOn="isHeatmap"
        @click="toggleHeatmap"
      /> -->
      <RadioContextMenuButton
        v-for="fillState in fillStates"
        :key="fillState"
        :title="fillState.name"
        :isSelected="fillState.isSelected"
        @click="changeFillState(fillState)"
      />
    </div>
    <div :style="sectionNStyle" v-if="anyColor">
      <ColorButton
        v-for="color in colors"
        :key="color"
        :color="color.hex"
        :name="color.name"
        :isSelected="color.isSelected"
        @click="selectColumnColor(color.id)"
      />
    </div>
    <div :style="sectionNStyle" v-if="anyColor && isHeatmap">
      <MultiColorButton
        v-for="swatch in twoTones"
        :key="swatch"
        :name='swatch.name'
        :colors="swatch.colors"
        :isSelected="swatch.isSelected"
        @click="selectColumnColor(swatch.id)"
      />
    </div>
    <div :style="sectionNStyle" v-if="anyColor && isHeatmap">
      <MultiColorButton
        v-for="swatch in threeTones"
        :key="swatch"
        :name='swatch.name'
        :colors="swatch.colors"
        :isSelected="swatch.isSelected"
        @click="selectColumnColor(swatch.id)"
      />
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
import ColorButton from '@/components/Common/Color/ColorButton.vue';
import MultiColorButton from '@/components/Common/Color/MultiColorButton.vue';
// import ContextMenuToggleButton from '@/components/Common/Button/ContextMenuToggleButton.vue';
import RadioContextMenuButton from '@/components/Common/Button/RadioContextMenuButton.vue';

import * as columnColors from '@/logic/tableHelpers/columnColors';

export default {
  name: 'ColumnColors',
  components: {
    ColorButton,
    MultiColorButton,
    // ContextMenuToggleButton,
    RadioContextMenuButton,
  },
  props: {
    vProps: {
      type: Object,
    },
  },
  data() {
    return {
      fillStates: [
        {
          name: 'None',
          isSelected: false,
        },
        {
          name: 'Heatmap',
          isSelected: false,
        },
        {
          name: 'Bars',
          isSelected: false,
        },
      ],
      anyColor: false,
      isHeatmap: false,
      defaultContainerStyle: {
        width: '200px',
        minWidth: '180px',
        position: 'relative',
        overflow: 'hidden auto',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: '1',
        maxWidth: 'calc(100vw - 24px)',
        maxHeight: '80vh',
      },
      sectionOneStyle: {
        padding: '6px 0',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
      };
    },
    sectionNStyle() {
      return {
        ...this.sectionOneStyle,
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
        marginTop: '1px',
      };
    },
    colorConfig() {
      return this.vProps.colorConfig;
    },
    colors() {
      return columnColors.monoColors(this).map((x) => ({
        ...x,
        // isSelected: this.colorConfig.colorId === x.id,
      }));
    },
    twoTones() {
      return columnColors.twoTones(this).map((x) => ({
        ...x,
        // isSelected: this.colorConfig.colorId === x.id,
      }));
    },
    threeTones() {
      return columnColors.threeTones(this).map((x) => ({
        ...x,
        // isSelected: this.colorConfig.colorId === x.id,
      }));
    },
  },
  methods: {
    changeFillState(fillState) {
      this.fillStates.forEach((fs) => {
        fs.isSelected = false;
      });

      fillState.isSelected = true;
      if (fillState.name === 'None') {
        this.anyColor = false;
        this.emitter.emit('did-select-column-color', 'none');
        return;
      }

      if (fillState.name === 'Heatmap') {
        this.anyColor = true;
        this.isHeatmap = true;
        this.emitter.emit('did-change-column-heatmap-setting', this.isHeatmap);
        return;
      }

      if (fillState.name === 'Bars') {
        this.anyColor = true;
        this.isHeatmap = false;
        this.emitter.emit('did-change-column-heatmap-setting', this.isHeatmap);
      }
    },
    selectColumnColor(colorId) {
      this.emitter.emit('did-select-column-color', colorId);
    },
    toggleHeatmap() {
      this.isHeatmap = !this.isHeatmap;
      this.emitter.emit('did-change-column-heatmap-setting', this.isHeatmap);
    },
  },
  mounted() {
    this.isHeatmap = this.vProps.colorConfig.isHeatmap ?? false;

    if (this.vProps.colorConfig.colorId === 'none') {
      this.anyColor = false;
      this.fillStates[0].isSelected = true;
      return;
    }

    // some color has to be selected
    this.anyColor = true;

    if (this.isHeatmap) {
      // heatmap must be selected
      this.fillStates[1].isSelected = true;
      return;
    }

    // bars must be selected
    this.fillStates[2].isSelected = true;
  },
};
</script>
