<template>
  <div
    ref="button"
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    @keydown.enter="pressedEnter()"
    @keydown.down.prevent
    @keydown.up.prevent
    role="button"
  >
    <Button
      :leftIcon="{
        icon,
        iconSize: 28
      }"
      :style="logoStyle"
      v-if="icon"
    />
    <div :style="textContainerStyle">
      <div>
        <div :style="titleStyle" v-if="title">{{ title }}</div>
        <div :style="subtitleStyle" v-if="subtitle">{{ subtitle }}</div>
      </div>
    </div>
    <slot name="right" :style="{ flexShrink: 0, flexGrow: 0 }">
      <Button
        :leftIcon="{
          icon: forwardIcon,
          iconSize: 18,
          isSecondary: true,
        }"
        :style="{ height: '28px', width: '28px' }"
      />
    </slot>
  </div>
</template>

<script>
import Button from '@/components/Common/Button/Button.vue';
import forwardIcon from '@/assets/icons/icon-chevron-right.svg';

export default {
  name: 'MenuButtonForInsert',
  emits: ['did-mouse-hover', 'focus'],
  inject: ['layout'],
  components: {
    Button,
  },
  props: {
    title: String,
    subtitle: String,
    icon: String,
    focused: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      active: false,
      harmfulColor: 'rgba(238, 82, 83, 1.0)',
      hovering: this.highlighting,
      defaultStyle: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        // whiteSpace: 'nowrap',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        width: '100%',
        padding: '8px',
        borderRadius: '6px',
        gap: '8px',
      },
      defaultIconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // marginLeft: '14px',
        marginRight: '8px',
      },
      defaultIconStyle: {
        height: '18px',
        width: '18px',
        flexShrink: '0',
      },
      defaultTextContainerStyle: {
        // marginRight: '14px',
        flex: '1 1 auto',
        maxWidth: '400px',
        minWidth: '0px',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      shortcutContainerStyle: {
        marginLeft: '4px',
        flexShrink: '0',
        whiteSpace: 'nowrap',
        width: '200px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      defaultShortcutStyle: {
        fontSize: '0.75rem',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        width: '20px',
      },
      defaultLogoStyle: {
        height: '46px',
        width: '46px',
        borderRadius: '6px',
        background: 'white',
      },
      forwardIcon,
    };
  },
  watch: {
    focused(newVal) {
      if (newVal) {
        this.$refs.button.focus({ preventScroll: true });
        this.$emit('focus');
      }
    },
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[900],
      };

      if (this.active || this.focused) {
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
      return {
        ...this.defaultTextContainerStyle,
        maxWidth: `${this.layout.getStickyMenuWidth('right')}px`,
      };
    },
    subtitleStyle() {
      const color = this.appTheme.subtitleText;
      return {
        ...this.titleStyle,
        marginTop: '2px',
        fontSize: '0.75rem',
        color,
      };
    },
    logoStyle() {
      return {
        ...this.defaultLogoStyle,
        border: `1px solid ${this.appTheme.palette.neutral[100]}`,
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
    mouseUp() {
      this.active = false;
    },
    pressedEnter() {
      if (this.focused) {
        this.$refs.button.click();
      }
    },
  },
};
</script>

<style>
</style>
