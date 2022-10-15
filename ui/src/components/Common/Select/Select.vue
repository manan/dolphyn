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
        <div v-if="selectedOptionToShow.icon" style="margin-right: 6px;">
          <Icon
            :src="selectedOptionToShow.icon"
            :height='14'
            :width='14'
            :style="iconStyle"
          />
        </div>
        <div :style="textStyle">{{ selectedOptionToShow.text }}</div>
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
  emits: ['selected-option'],
  mixins: [buttonMixin],
  components: {
    Icon,
  },
  props: {
    selectedOption: Object,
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
      selectedOptionToShow: this.defaultOption,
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
      return this.selectedOptionToShow?.text;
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
    selectedId() {
      return this.selectedOption?.id;
    },
  },
  watch: {
    selectedId() {
      if (this.selectedId == null) return;
      this.selectedOptionToShow = this.selectedOption;
      // correct the text of the selectedOption to be the latest text coming from options
      const optionsIds = this.optionsToConsider.map((x) => x.id);
      const idx = optionsIds.indexOf(this.selectedOption.id);
      if (idx >= 0) {
        this.selectedOptionToShow = {
          ...this.selectedOptionToShow,
        };
      }
    },
  },
  methods: {
    showOptionsPopup() {
      this.mouseUp(); // from buttonMixin

      if (this.dragging) return;

      if (this.options.length < 1) return;

      const rect = this.$el.getBoundingClientRect();

      const componentData = {
        width: rect.width,
        sId: this.sId,
        options: this.optionsToConsider,
        selectedIdList: [this.selectedId],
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
      if (result.id === this.selectedOption?.id) return;
      this.selectedOptionToShow = result;
      const { sId, ...originalOption } = result;
      this.$emit('selected-option', originalOption);
    },
  },
  created() {
    this.emitter.on('did-select-option-from-menu', this.handleDidSelectOptionFromMenu);
    if (!helpers.isObjectNullOrEmpty(this.selectedOption)) {
      this.selectedOptionToShow = this.selectedOption;
      // correct the text of the selectedOption to be the latest text coming from options
      const optionsIds = this.optionsToConsider.map((x) => x.id);
      const idx = optionsIds.indexOf(this.selectedOption.id);
      if (idx >= 0) {
        this.selectedOptionToShow = {
          ...this.selectedOptionToShow,
          text: this.optionsToConsider[idx].text,
        };
      }
    }
  },
  mounted() {
    // if selectedOption is null and a non null defaultOption is provided, send it back as a the new selected optiom
    if (helpers.isObjectNullOrEmpty(this.selectedOption) && this.defaultOption.id != null) {
      this.$emit('selected-option', this.defaultOption);
    }
  },
  unmounted() {
    this.emitter.off('did-select-option-from-menu', this.handleDidSelectOptionFromMenu);
  },
};
</script>
