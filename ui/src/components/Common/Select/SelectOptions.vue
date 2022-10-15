<template>
  <div :style="containerStyle">
    <div :style="scrollerStyle">
      <div style="padding: 6px 0;">
        <SelectOption
          v-for="option in vProps.options"
          :key="option"
          :option="option"
          :isSelected="checkIfSelected(option)"
          @click="selectOption(option)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import SelectOption from './SelectOption.vue';

export default {
  name: 'SelectOptions',
  inject: ['global'],
  components: {
    SelectOption,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      selectedIdListLocal: [],
      hovering: false,
      active: false,
      defaultContainerStyle: {
        borderRadius: '4px',
        overflow: 'hidden',
        zIndex: '2',
        height: '100%',
        maxHeight: '40vh',
        minWidth: '180px',
        width: '200px',
        display: 'flex',
        flexDirection: 'column',
      },
      scrollerStyle: {
        flexGrow: '1',
        minHeight: '0',
        overflow: 'hidden auto',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        width: `${this.vProps.width}px`,
        background: this.appTheme.palette.neutral[0],
        boxShadow: this.appTheme.popupBoxShadow,
      };
    },
  },
  methods: {
    selectOption(option) {
      const obj = {
        ...option,
        sId: this.vProps.sId,
      };

      this.emitter.emit('did-select-option-from-menu', obj);
      if (this.vProps.isMultiSelect) {
        if (this.selectedIdListLocal.includes(option.id)) {
          const idx = this.selectedIdListLocal.indexOf(option.id);
          this.selectedIdListLocal.splice(idx, 1);
        } else {
          this.selectedIdListLocal.push(option.id);
        }
        return;
      }
      this.hidePopup2();
    },
    checkIfSelected(option) {
      if (this.selectedIdListLocal.includes(option?.id)) return true;
      if (option?.id == null && this.vProps.selectedIdList.includes(undefined)) return true;
      return false;
    },
  },
  mounted() {
    this.selectedIdListLocal = this.vProps.selectedIdList;
  },
};
</script>
