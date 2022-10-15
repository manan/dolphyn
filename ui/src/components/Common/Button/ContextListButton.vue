<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div v-if="item.iconPath" :style="iconContainerStyle">
      <Icon
        :src="item.iconPath"
        height='18'
        width='18'
        :style="iconStyle"
      />
    </div>
    <div :style="textContainerStyle">
      <div :style="titleStyle">{{ item.name }}</div>
    </div>
    <div v-if="item.shortcut" :style="shortcutContainerStyle">
      <span :style="shortcutStyle">{{ item.shortcut }}</span>
    </div>
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';

export default {
  name: 'ContextListButton',
  emits: ['did-mouse-hover'],
  components: {
    Icon,
  },
  props: {
    item: Object,
    sIndex: Number,
    iIndex: Number,
  },
  data() {
    return {
      hovering: this.item.highlighting,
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
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: '0',
        height: '20px',
        width: '20px',
        marginLeft: '14px',
        borderRadius: '4px',
      },
      iconStyle: {
        flexShrink: '0',
      },
      defaultTextContainerStyle: {
        marginRight: '14px',
        flex: '1 1 auto',
        minWidth: '0px',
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
  computed: {
    highlighting() {
      return this.item.highlighting;
    },
    shortcut() {
      if (this.item.highlighting) {
        return this.item.shortcut;
      }

      return null;
    },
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
    shortcutStyle() {
      return {
        ...this.defaultShortcutStyle,
        color: this.appTheme.subtitleText,
      };
    },
    textContainerStyle() {
      let inset = 8;
      if (!this.item.iconPath) {
        inset = 14;
      }

      return {
        ...this.defaultTextContainerStyle,
        marginLeft: `${inset}px`,
      };
    },
  },
  watch: {
    highlighting(val) {
      this.hovering = val;
    },
    item: {
      deep: true,
      handler() {
        // console.log(this.item);
      },
    },
  },
  methods: {
    mouseOver() {
      this.hovering = true;
      this.$emit('did-mouse-hover', [this.sIndex, this.iIndex]);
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
  mounted() {
    // console.log(this.item);
  },
};
</script>

<style>
</style>
