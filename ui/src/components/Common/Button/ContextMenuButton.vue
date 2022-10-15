<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div v-if="iconPath" :style="iconContainerStyle">
      <Icon
        :src="iconPath"
        :height='computedIconSize'
        :width='computedIconSize'
        :style="iconStyle"
        :vProps="vProps"
      />
    </div>
    <div :style="textContainerStyle">
      <div :style="titleStyle">{{ title }}</div>
      <div v-if="subtitle" :style="subtitleStyle">{{ subtitle }}</div>
    </div>
    <div v-if="shortcut" :style="shortcutContainerStyle">
      <span :style="shortcutStyle">{{ shortcut }}</span>
    </div>
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';

export default {
  name: 'ContextMenuButton',
  emits: ['did-mouse-hover'],
  components: {
    Icon,
  },
  props: {
    title: String,
    subtitle: String,
    iconPath: String,
    shortcut: String,
    index: Number,
    highlighting: {
      type: Boolean,
      default: false,
    },
    isBlue: {
      type: Boolean,
      default: false,
    },
    isHarmful: {
      type: Boolean,
      default: false,
    },
    iconSize: {
      type: Number,
      required: false,
    },
    vProps: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      harmfulColor: 'rgba(238, 82, 83, 1.0)',
      hovering: this.highlighting,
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
      defaultIconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
      },
      iconStyle: {
        flexShrink: '0',
      },
      defaultTextContainerStyle: {
        marginRight: '14px',
        flex: '1 1 auto',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      shortcutContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
      },
      defaultShortcutStyle: {
        fontSize: '0.75rem',
        whiteSpace: 'nowrap',
      },
    };
  },
  watch: {
    highlighting(val) {
      this.hovering = val;
    },
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
      };

      if (this.isHarmful) {
        style.color = this.harmfulColor;
      }

      if (this.subtitle) {
        style.minHeight = '45px';
        style.padding = '4px 0';
      }

      if (this.isBlue) {
        // eslint-disable-next-line prefer-destructuring
        style.color = this.appTheme.palette.primary[500];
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
    iconContainerStyle() {
      if (this.iconSize) {
        return this.defaultIconContainerStyle;
      }

      const style = {
        ...this.defaultIconContainerStyle,
        flexShrink: '0',
        height: '20px',
        width: '20px',
        borderRadius: '4px',
      };

      if (this.subtitle) {
        return {
          ...style,
          alignSelf: 'flex-start',
          marginTop: '1px',
        };
      }

      return style;
    },
    computedIconSize() {
      if (this.iconSize) return this.iconSize;
      return 18;
    },
    shortcutStyle() {
      let color = this.appTheme.subtitleText;
      if (this.isHarmful) {
        color = this.harmfulColor;
      }
      return {
        ...this.defaultShortcutStyle,
        color,
      };
    },
    textContainerStyle() {
      let inset = 8;
      if (!this.iconPath) {
        inset = 14;
      }

      return {
        ...this.defaultTextContainerStyle,
        marginLeft: `${inset}px`,
      };
    },
    subtitleStyle() {
      let color = this.appTheme.subtitleText;
      if (this.isHarmful) {
        color = this.harmfulColor;
      }
      return {
        ...this.titleStyle,
        marginTop: '2px',
        fontSize: '0.75rem',
        color,
      };
    },
  },
  methods: {
    mouseOver() {
      this.hovering = true;
      this.$emit('did-mouse-hover', this.index);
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

<style>
</style>
