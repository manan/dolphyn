<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <Grab v-if="canMove" :style="grabStyle" />
    <!-- <div v-if="icon" :style="iconContainerStyle">
      <img :src="icon" :style="iconStyle" />
    </div> -->
    <Icon v-if="icon" :src="icon" :style="iconStyle" />
    <div :style="textContainerStyle">
      <div :style="titleStyle">{{ title }}</div>
    </div>
    <Toggle :style="toggleStyle" :isOn="isOn" />
  </div>
</template>

<script>
import buttonMixin from '@/mixins/buttonMixin';
import Icon from '@/components/Common/Icon.vue';
import Toggle from '@/components/Common/Toggle.vue';
import Grab from '@/components/Common/Grab.vue';

export default {
  name: 'ContextMenuToggleButton',
  mixins: [buttonMixin],
  components: {
    Icon,
    Toggle,
    Grab,
  },
  props: {
    title: String,
    isOn: Boolean,
    canMove: {
      type: Boolean,
      default: false,
    },
    icon: {
      type: String,
      required: false,
    },
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        display: 'flex',
        alignItems: 'center',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        flexShrink: '1',
        whiteSpace: 'nowrap',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        width: 'calc(100% - 8px)',
        margin: '0 4px',
        borderRadius: '3px',
        minHeight: '28px',
      },
      grabStyle: {
        marginLeft: '10px',
        marginRight: '-8px',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
      },
      iconStyle: {
        width: '14px',
        height: '14px',
        display: 'block',
        flexShrink: '0',
        marginLeft: '10px',
      },
      defaultTextContainerStyle: {
        marginLeft: '14px',
        marginRight: '14px',
        flex: '1 1 auto',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      toggleStyle: {
        marginRight: '14px',
        marginLeft: 'auto',
        flexShrink: '0',
      },
    };
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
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
    textContainerStyle() {
      if (this.icon) {
        return {
          ...this.defaultTextContainerStyle,
          marginLeft: '8px',
        };
      }

      return this.defaultTextContainerStyle;
    },
  },
  methods: {
  },
};
</script>

<style>
</style>
