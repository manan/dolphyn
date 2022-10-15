<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="editValue()"
    role="button"
  >
    <component
      v-if="hasNonEmptyValue"
      :is="loadedComponent"
      :vProps="propsData"
    />
    <div :style="emptyStyle" v-else>{{ placeholder }}</div>
  </div>
</template>

<script>
/* eslint-disable max-len */
import { isEmpty } from 'lodash';
import * as constants from '@/utilities/constants';
import TextType from './TextType.vue';
import PasswordType from './PasswordType.vue';

export default {
  name: 'ConnectionValue',
  props: {
    connection: Object,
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
        padding: '0 8px',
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
    placeholder() {
      if (this.isDatasourceType) return 'Select a source';
      if (this.connection.placeholder) return this.connection.placeholder;
      return 'Required';
    },
    isDatasourceType() {
      return this.connection.type === constants.DATA_CONFIG_TYPE_DATASOURCE;
    },
    isOfTextType() {
      return this.connection.type === constants.DATA_CONFIG_TYPE_TEXT
        || this.connection.type === constants.DATA_CONFIG_TYPE_PASSWORD
        || this.connection.type === constants.DATA_CONFIG_TYPE_FILE_UPLOAD;
    },
    hasNonEmptyValue() {
      if (this.connection.value == null) return false;
      if (this.isDatasourceType) return isEmpty(this.connection.value) === false;
      if (this.isOfTextType) return isEmpty(this.connection.value) === false;
      return true;
    },
    loadedComponent() {
      const components = {
        TextType,
        PasswordType,
      };

      if (this.isOfTextType) return TextType;
      return components[this.connection.type] ?? TextType;
    },
    propsData() {
      switch (this.connection.type) {
        case constants.DATA_CONFIG_TYPE_DATASOURCE:
          return {
            icon: this.connection.value[0].icon,
            name: this.connection.value[0].name,
          };
        default:
          return {
            name: this.connection.value,
            isPassword: this.connection.type === constants.DATA_CONFIG_TYPE_PASSWORD,
          };
      }
    },
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
      };

      const isFrozen = (!this.permissions.pageConfig.edit && !this.connection.isEditable) || this.isDatasourceType;
      if (isFrozen) {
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
        paddingLeft: '4px',
      };
    },
  },
  methods: {
    mouseOver() {
      this.hovering = true;
    },
    mouseLeave() {
      this.hovering = false;
    },
    mouseDown() {
      this.active = true;
    },
    editValue() {
      this.active = false;
    },
  },
};
</script>

<style>
</style>
