<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <component
      v-if="hasNonEmptyValue"
      :is="loadedComponent"
      :vProps="propsData"
    />
    <div :style="emptyStyle" v-else>{{ emptyString }}</div>
  </div>
</template>

<script>
/* eslint-disable max-len */

// max-len
import buttonMixin from '@/mixins/buttonMixin';
import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';
import TextType from './TextType.vue';
import TagType from './TagType.vue';
import UserType from './UserType.vue';

export default {
  name: 'PageMetaValueItem',
  mixins: [buttonMixin],
  props: {
    meta: Object,
  },
  data() {
    return {
      defaultComponent: 'TextType',
      hovering: false,
      active: false,
      defaultStyle: {
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        borderRadius: '4px',
        width: '100%',
        minHeight: '34px',
        fontSize: '0.875rem',
        fontWeight: '500',
        overflow: 'hidden',
        padding: '6px 8px 7px',
      },
      defaultEmptyStyle: {
        lineHeight: '1.2',
        wordBreak: 'break-word',
        whiteSpace: 'pre-wrap',
        pointerEvents: 'none',
      },
    };
  },
  computed: {
    emptyString() {
      return this.meta.emptyString ?? 'Empty';
    },
    canEdit() {
      return this.permissions.pageMeta.edit;
    },
    disabled() {
      return !this.meta.isEditable;
    },
    loadedComponent() {
      const components = {
        TextType,
        TagType,
        UserType,
      };

      return components[this.componentName];
    },
    isTextComponent() {
      return (this.meta.type === constants.PROPERTY_TYPE_TEXT
        || this.meta.type === constants.PROPERTY_TYPE_URL
        || this.meta.type === constants.PROPERTY_TYPE_NUMBER
        || this.meta.type === constants.PROPERTY_TYPE_CREATED_TIME
        || this.meta.type === constants.PROPERTY_TYPE_LAST_EDITED_TIME);
    },
    isTagComponent() {
      return (this.meta.type === constants.PROPERTY_TYPE_SELECT
        || this.meta.type === constants.PROPERTY_TYPE_MULTI_SELECT);
    },
    isUserComponent() {
      return (this.meta.type === constants.PROPERTY_TYPE_PERSON
        || this.meta.type === constants.PROPERTY_TYPE_CREATED_BY
        || this.meta.type === constants.PROPERTY_TYPE_LAST_EDITED_BY);
    },
    componentName() {
      if (this.isTextComponent) return 'TextType';
      if (this.isTagComponent) return 'TagType';
      if (this.isUserComponent) return 'UserType';
      return 'TextType';
    },
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
      };

      if (this.isTagComponent || this.isUserComponent) {
        style.padding = '0 8px';
      }

      if (!this.meta.isEditable || !this.canEdit) {
        if (this.hovering) {
          return {
            ...style,
            background: this.appTheme.palette.neutral[50],
          };
        }
        return {
          ...style,
          cursor: 'default',
        };
      }

      if (this.active) {
        return {
          ...style,
          background: this.appTheme.palette.neutral[100],
        };
      }
      if (this.hovering) {
        return {
          ...style,
          background: this.appTheme.palette.neutral[50],
        };
      }

      return style;
    },
    emptyStyle() {
      return {
        ...this.defaultEmptyStyle,
        color: this.appTheme.subtitleText,
      };
    },
    propsData() {
      const result = {
        name: this.meta.value,
        items: this.meta.value,
      };
      result.isRestrictedView = this.meta.isRestrictedView ?? false;

      switch (this.meta.type) {
        case constants.PROPERTY_TYPE_TEXT:
          return result;
        case constants.PROPERTY_TYPE_NUMBER:
          return result;
        case constants.PROPERTY_TYPE_URL:
          return result;
        case constants.PROPERTY_TYPE_SELECT:
          return result;
        case constants.PROPERTY_TYPE_MULTI_SELECT:
          return result;
        case constants.PROPERTY_TYPE_PERSON:
          return result;
        case constants.PROPERTY_TYPE_LAST_EDITED_BY:
          return result;
        case constants.PROPERTY_TYPE_CREATED_BY:
          return result;
        case constants.PROPERTY_TYPE_CREATED_TIME:
          return {
            ...result,
            name: helpers.readableDate(this.meta.value),
          };
        case constants.PROPERTY_TYPE_LAST_EDITED_TIME:
          return {
            ...result,
            name: helpers.readableDate(this.meta.value),
          };
        default:
          return result;
      }
    },
    hasNonEmptyValue() {
      if (this.meta.value == null) return false;

      if (this.isTextComponent) return this.meta.value !== '';

      if (this.isTagComponent || this.isUserComponent) return this.meta.value.length > 0;

      return true;
    },
  },
  methods: {
    handleSelect(componentName) {
      const rect = this.$el.getBoundingClientRect();
      const componentData = { width: rect.width };

      const component = {
        name: componentName,
        props: componentData,
      };

      this.showPopup(component, rect, 0);
    },
  },
};
</script>

<style>
</style>
