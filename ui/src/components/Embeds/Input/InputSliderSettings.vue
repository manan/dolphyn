<template>
  <div :style="containerStyle">
    <div :style="rowStyle">
      <label>Min</label>
      <Input
        placeholder="Enter min"
        v-model="minValue"
        @did-enter="handleTextValueChange($event)"
      />
    </div>
    <div :style="rowStyle">
      <label>Max</label>
      <Input
        placeholder="Enter max"
        v-model="maxValue"
        @did-enter="handleTextValueChange($event)"
      />
    </div>
    <div :style="rowStyle">
      <label>Step</label>
      <Input
        placeholder="Enter step"
        v-model="stepValue"
        @did-enter="handleTextValueChange($event)"
      />
    </div>
    <Button
      title="Save"
      :purpose="'primary'"
      :style="{ marginLeft: '0px', height: '32px', width: '150px' }"
      @click.stop="save()"
    />
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-destructuring */

import { mapGetters } from 'vuex';

import Input from '@/components/Common/Input.vue';
import Button from '@/components/Common/Button/Button.vue';

export default {
  name: 'InputSliderSettings',
  components: {
    Input,
    Button,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      minValue: '0',
      maxValue: '10',
      stepValue: '1',
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        maxHeight: '40vh',
        minWidth: '150px',
        padding: '16px',
        gap: '16px',
      },
    };
  },
  computed: {
    id() {
      return this.vProps.id;
    },
    inputParameter() {
      return this.pageObject(this.id)?.properties?.outputs?.inputParameter ?? {};
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.palette.neutral[0],
      };
    },
    textStyle() {
      return {
        color: this.appTheme.palette.neutral[900],
        fontSize: '0.875rem',
        marginBottom: '4px',
        marginLeft: '2px',
        marginTop: '8px',
      };
    },
    rowStyle() {
      return {
        display: 'flex',
        alignItems: 'baseline',
        flex: '1',
        gap: '16px',
        color: this.appTheme.palette.neutral[900],
      };
    },
    ...mapGetters('modernPages', ['currPage', 'pageObject', 'currPageId']),
  },
  methods: {
    save() {
      this.$store.dispatch('modernPages/updateOutputs', {
        pageId: this.id,
        outputs: {
          inputParameter: {
            ...this.inputParameter,
            minValue: this.minValue,
            maxValue: this.maxValue,
            stepValue: this.stepValue,
          },
        },
      });
      this.hidePopup();
    },
  },
  mounted() {
    this.minValue = this.inputParameter?.minValue ?? 0;
    this.maxValue = this.inputParameter?.maxValue ?? 10;
    this.stepValue = this.inputParameter?.stepValue ?? 1;
  },
};
</script>

<style scoped>

</style>
