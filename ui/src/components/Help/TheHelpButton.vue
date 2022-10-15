<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp($event)"
    role="button"
  >
    ?
  </div>
</template>

<script>
export default {
  name: 'TheHelpButton',
  data() {
    return {
      hovering: false,
      active: false,
      defaultButtonStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        transition: 'color 700ms ease 0s',
        cursor: 'pointer',
        position: 'absolute',
        bottom: '16px',
        right: '16px',
        height: '36px',
        width: '36px',
        borderRadius: '100%',
        fontSize: '1.25rem',
        fontWeight: '500',
        zIndex: '8',
      },
    };
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultButtonStyle,
        background: this.appTheme.palette.neutral[0],
        boxShadow: this.appTheme.buttonBoxShadow,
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
  },
  methods: {
    mouseOver() {
      this.hovering = true;
      this.showTooltip();
    },
    mouseLeave() {
      this.hovering = false;
      this.hideTooltip();
    },
    mouseDown() {
      this.active = true;
    },
    mouseUp(event) {
      this.analytics.track('Help button click');
      this.active = false;

      const rect = event.currentTarget.getBoundingClientRect();
      const anchor = {
        top: rect.top,
        left: rect.left,
        height: rect.height,
        width: rect.width,
        tooCloseToBottom: true,
      };

      const component = {
        name: 'HelpMenu',
        props: {},
      };

      this.showPopup(component, anchor, 208);
    },
    showTooltip() {
      const payload = {
        anchor: this.$el.getBoundingClientRect(),
        from: 'bottom',
        title: 'Help, feedback & shortcuts',
      };

      this.emitter.emit('show-tooltip', payload);
    },
    hideTooltip() {
      this.emitter.emit('hide-tooltip');
    },
  },
  beforeUnmount() {
    this.hideTooltip();
  },
};
</script>
