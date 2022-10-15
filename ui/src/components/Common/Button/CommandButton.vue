<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
    tabindex="-1"
  >
    <div :style="iconContainerStyle">
      <Icon
        :src="command.icon"
        :style="iconStyle"
        v-if="command.icon"
      />
    </div>
    <div :style="textContainerStyle">
      <div :style="titleStyle">{{command.title}}</div>
      <div :style="subtitleStyle">{{command.subtitle}}</div>
    </div>
  </div>
</template>

<script>
import * as commandWindow from '@/utilities/commandWindow';
import Icon from '@/components/Common/Icon.vue';

export default {
  name: 'CommandButton',
  emits: ['did-mouse-hover'],
  components: {
    Icon,
  },
  props: {
    command: Object,
    tooltipLocal: Object,
    sIndex: Number,
    cIndex: Number,
    sectionTitle: {
      type: String,
      default: '',
    },
    highlighted: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    highlighted(val) {
      this.hovering = val;
    },
  },
  data() {
    return {
      commandWindowIsShowing: false,
      hovering: this.highlighted,
      active: false,
      defaultStyle: {
        display: 'flex',
        alignItems: 'center',
        transition: 'background 20ms ease-in 0s',
        padding: '4px 0',
        userSelect: 'none',
        cursor: 'pointer',
        flexShrink: '1',
        whiteSpace: 'nowrap',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        width: '100%',
        minHeight: '45px',
        outline: '0',
      },
      defaultIconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
        marginTop: '1px',
        alignSelf: 'flex-start',
        height: '46px',
        width: '46px',
        borderRadius: '4px',
      },
      defaultIconStyle: {
        height: '20px',
        width: '20px',
        flexGrow: '0',
        flexShrink: '0',
        objectFit: 'cover',
      },
      textContainerStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        flex: '1 1 auto',
        minWidth: '0px',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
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
    subtitleStyle() {
      return {
        ...this.titleStyle,
        marginTop: '2px',
        fontSize: '0.75rem',
        color: this.appTheme.subtitleText,
      };
    },
    iconStyle() {
      return {
        ...this.defaultIconStyle,
        // background: this.appTheme.palette.neutral[0],
        // marginLeft: '14px',
        // marginTop: '1px',
        // marginRight: '4px',
      };
    },
    iconContainerStyle() {
      return {
        ...this.defaultIconContainerStyle,
        boxShadow: `${this.appTheme.palette.neutral[100]} 0px 0px 0px 1px`,
      };
    },
  },
  methods: {
    mouseOver() {
      this.hovering = true;
      this.showTooltip();
      this.$emit('did-mouse-hover', [this.sIndex, this.cIndex]);
    },
    mouseLeave() {
      this.hovering = false;
      this.hideTooltip();
    },
    mouseDown() {
      this.active = true;
    },
    mouseUp() {
      this.active = false;
    },
    showTooltip() {
      if (!this.commandWindowIsShowing) return;

      // Initialize the payload
      const payload = {
        anchor: this.$el.getBoundingClientRect(),
        from: 'left',
      };

      if (this.sectionTitle === commandWindow.dataConnections.title) {
        payload.title = this.command.subtitle;
      } else {
        payload.name = 'CommandTooltip';
        payload.props = {
          image: this.command.tooltip.image,
          description: this.command.tooltip.description,
        };
      }

      this.emitter.emit('show-tooltip', payload);
    },
    hideTooltip() {
      this.emitter.emit('hide-tooltip');
    },
    showingCommandWindow() {
      this.commandWindowIsShowing = true;
    },
    hidingCommandWindow() {
      this.commandWindowIsShowing = false;
    },
  },
  mounted() {
    this.emitter.on('showing-command-window', this.showingCommandWindow);
    this.emitter.on('hiding-command-window', this.hidingCommandWindow);
  },
  beforeUnmount() {
    // this.hideTooltip();

    // Unwatch for command window
    this.emitter.off('showing-command-window', this.showingCommandWindow);
    this.emitter.off('hiding-command-window', this.hidingCommandWindow);
  },
};
</script>

<style>
</style>
