<template>
  <a
    target="_blank"
    :href="href"
    :style="aStyle"
  >
    <div
      :style="buttonStyle"
      @mouseover="mouseOver()"
      @mouseleave="mouseLeave()"
      @mousedown="mouseDown()"
      @mouseup="mouseUp()"
      role="button"
    >
      <div :style="iconContainerStyle">
        <Icon
          :src="helpIcon"
          :isSecondary="true"
          :height='iconSize'
          :width='iconSize'
          :style="iconStyle"
        />
      </div>
      <div :style="textStyle">{{ text }}</div>
    </div>
  </a>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';
import helpIcon from '@/assets/icons/icon-help.svg';

export default {
  name: 'HelpTextButton',
  components: {
    Icon,
  },
  props: {
    text: String,
    href: String,
    large: {
      type: Boolean,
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
        flexShrink: '0',
        whiteSpace: 'nowrap',
        height: '24px',
        borderRadius: '4px',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        minWidth: '0px',
        paddingLeft: 'calc(8px + env(safe-area-inset-left))',
        paddingRight: 'calc(12px + env(safe-area-inset-right))',
        paddingTop: '4px',
        paddingBottom: '4px',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '0px',
        marginRight: '6px',
      },
      iconStyle: {
        flexShrink: '0',
      },
      defaultTextStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        fontSize: '0.75rem',
        lineHeight: '1.4',
      },
      aStyle: {
        display: 'block',
        cursor: 'pointer',
        textDecoration: 'none',
        userSelect: 'none',
      },
      helpIcon,
    };
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.palette.neutral[500],
      };

      if (this.large) {
        style.padding = '0 6px';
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
    textStyle() {
      if (this.large) {
        return {
          ...this.defaultTextStyle,
          fontSize: '0.875rem',
        };
      }

      return {
        ...this.defaultTextStyle,
      };
    },
    iconSize() {
      if (this.large) return 18;
      return 14;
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
