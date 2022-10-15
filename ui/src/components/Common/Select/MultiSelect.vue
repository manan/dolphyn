<template>
  <div
    role="button"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="showOptionsPopup"
    :style="containerStyle"
  >
    <div :style="optionContainerStyle">
      <div :style="selectStyle">
        <div v-if="selectedOptionsToShow.icon" style="margin-right: 6px;">
          <Icon
            :src="selectedOptionsToShow.icon"
            :height='14'
            :width='14'
            :style="iconStyle"
          />
        </div>
        <div :style="textStyle">{{ textToShow }}</div>
      </div>
    </div>
    <Icon
      :src="chevronDownIcon"
      :height='14'
      :width='14'
      :style="ddStyle"
    />
  </div>
</template>

<script>
/* eslint-disable max-len */

import Icon from '@/components/Common/Icon.vue';
import buttonMixin from '@/mixins/buttonMixin';
import * as helpers from '@/helpers/commonFunctions';

import chevronDownIcon from '@/assets/icons/icon-chevron-down.svg';

export default {
  name: 'Select',
  emits: ['selected-options'],
  mixins: [buttonMixin],
  components: {
    Icon,
  },
  props: {
    selectedOptions: Array,
    options: Array,
    defaultOption: {
      type: Object,
      default() {
        return {
          text: 'No value selected',
          id: null,
        };
      },
    },
    dragging: {
      type: Boolean,
      default: false,
    },
    showUnselectOption: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      nullOption: {
        text: 'No value selected',
        id: null,
      },
      sId: helpers.guid(),
      selectedOptionsToShow: [this.defaultOption],
      hovering: false,
      active: false,
      showOptions: false,
      defaultContainerStyle: {
        userSelect: 'none',
        marginRight: '8px',
        transition: 'background 20ms ease-in 0s',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        whiteSpace: 'nowrap',
        borderRadius: '4px',
        height: '32px',
        padding: '0 8px',
        maxWidth: '180px',
        cursor: 'pointer',
      },
      defaultOptionContainerStyle: {
        display: 'flex',
        minWidth: '0px',
      },
      selectStyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.5',
        fontSize: '0.875rem',
        minWidth: '0',
      },
      defaultDdStyle: {
        marginLeft: '6px',
        display: 'block',
        flexShrink: '0',
      },
      optionsStyle: {
        position: 'absolute',
        top: '100%',
        left: '0',
      },
      textStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      iconStyle: {
        display: 'block',
        flexShrink: '0',
      },
      resetFlag: false,
      chevronDownIcon,
    };
  },
  computed: {
    optionsToConsider() {
      if (this.showUnselectOption) return [this.nullOption, ...this.options];
      return this.options;
    },
    textToShow() {
      return this.selectedOptionsToShow.map((op) => op?.text).join(',');
    },
    containerStyle() {
      const style = {
        ...this.defaultContainerStyle,
        color: this.appTheme.palette.neutral[900],
        border: `1px solid ${this.appTheme.palette.neutral[100]}`,
        background: this.appTheme.palette.neutral[0],
      };

      if (this.active) {
        return {
          ...style,
          background: this.appTheme.palette.neutral[100],
        };
      } if (this.hovering) {
        return {
          ...style,
          background: this.appTheme.palette.neutral[50],
        };
      }
      return style;
    },
    optionContainerStyle() {
      return {
        ...this.defaultOptionContainerStyle,
        color: this.appTheme.palette.neutral[900],
      };
    },
    ddStyle() {
      if (this.optionsToConsider.length < 1) {
        return {
          ...this.defaultDdStyle,
          visibility: 'hidden',
        };
      }

      return this.defaultDdStyle;
    },
    selectedIdList() {
      return this.selectedOptions.map((op) => op?.id);
    },
  },
  watch: {
    selectedIdList: {
      deep: true,
      handler() {
        this.selectedOptionsToShow = this.selectedOptions;
      },
    },
  },
  methods: {
    constructEmitDataFromNewOptions(newOptions) {
      const result = newOptions.filter((op) => op?.id != null).map((op) => op?.value).join(',');
      return { value: result };
    },
    showOptionsPopup() {
      this.mouseUp(); // from buttonMixin

      if (this.dragging) return;

      if (this.options.length < 1) return;

      const rect = this.$el.getBoundingClientRect();

      const componentData = {
        width: rect.width,
        sId: this.sId,
        options: this.optionsToConsider,
        selectedIdList: this.selectedIdList,
        isMultiSelect: true,
      };

      const component = {
        name: 'SelectOptions',
        props: componentData,
      };

      this.showPopup2(component, rect, 180);
    },
    handleDidSelectOptionFromMenu(result) {
      // make sure sId is globally unique
      if (result.sId !== this.sId) return;

      if (this.selectedIdList.includes(result.id)) {
        // get rid of this result from selected list
        const idx = this.selectedOptionsToShow.map((op) => op?.id).indexOf(result.id);
        if (idx === -1) return;
        this.selectedOptionsToShow.splice(idx, 1);
        this.$emit('selected-options', this.constructEmitDataFromNewOptions(this.selectedOptionsToShow));
        return;
      }

      const { sId, ...originalOption } = result;
      if (originalOption.id == null) {
        this.selectedOptionsToShow = [];
      } else {
        this.selectedOptionsToShow.push(originalOption);
      }
      this.$emit('selected-options', this.constructEmitDataFromNewOptions(this.selectedOptionsToShow));
    },
  },
  created() {
    this.emitter.on('did-select-option-from-menu', this.handleDidSelectOptionFromMenu);
    if (this.selectedOptions.length > 0) {
      this.selectedOptionsToShow = this.selectedOptions;
    }
  },
  mounted() {
    // if selectedOptions is null and a non null defaultOption is provided, send it back as a the new selected optiom
    if (this.selectedOptions.length === 0 && this.defaultOption.id != null) {
      this.$emit('selected-options', this.constructEmitDataFromNewOptions([this.defaultOption]));
    }
  },
  unmounted() {
    this.emitter.off('did-select-option-from-menu', this.handleDidSelectOptionFromMenu);
  },
};
</script>
