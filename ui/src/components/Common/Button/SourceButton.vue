<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <Icon
      v-if="icon"
      :src="icon"
      :height='14'
      :width='14'
      :style="iconStyle"
    />
    <div v-if="name" :style="titleStyle">{{ name }}</div>
    <div v-else :style="placeholderStyle">{{ safePlaceholder }}</div>
    <Icon
      v-if="!disabled && !hideDownButton"
      :isSecondary="true"
      :src="chevronDownIcon"
      :height='14'
      :width='14'
      :style="chevronStyle"
    />
  </div>
</template>
<script>
import Icon from '@/components/Common/Icon.vue';
import chevronDownIcon from '@/assets/icons/icon-chevron-down.svg';

export default {
  name: 'SourceButton',
  components: {
    Icon,
  },
  props: {
    placeholder: String,
    name: String,
    icon: String,
    disabled: {
      type: Boolean,
      default: false,
    },
    hideDownButton: {
      type: Boolean,
      default: false,
    },
    height: {
      type: Number,
      default: 24,
    },
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        display: 'inline-flex',
        alignItems: 'center',
        transition: 'background 20ms ease-in 0s',
        padding: '0 6px',
        userSelect: 'none',
        cursor: 'pointer',
        height: '24px',
        flexShrink: '1',
        whiteSpace: 'nowrap',
        borderRadius: '4px',
        fontSize: '0.875rem',
        lineHeight: '1.2',
      },
      iconStyle: {
        flexShrink: '0',
      },
      defaultTitleStyle: {
        fontSize: '0.875rem',
        lineHeight: '1.4',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        marginRight: '4px',
        fontWeight: '500',
        marginTop: '1px',
      },
      chevronDownIcon,
    };
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
        height: `${this.height}px`,
      };

      if (this.disabled) {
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
      } if (this.hovering) {
        return {
          ...style,
          background: this.appTheme.palette.neutral[50],
        };
      }

      return style;
    },
    chevronStyle() {
      return {
        ...this.iconStyle,
        marginTop: '2px',
      };
    },
    titleStyle() {
      if (!this.icon) {
        return this.defaultTitleStyle;
      }

      return {
        ...this.defaultTitleStyle,
        marginLeft: '6px',
      };
    },
    placeholderStyle() {
      return {
        ...this.titleStyle,
        fontWeight: '400',
        color: this.appTheme.subtitleText,
      };
    },
    chevron() {
      if (!this.name) return 'icon-chevron-down';
      return 'icon-chevron-down-black';
    },
    safePlaceholder() {
      if (this.placeholder && this.placeholder.length > 0) return this.placeholder;
      return 'Select a source';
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
    mouseUp() {
      this.active = false;
    },
  },
};
</script>
