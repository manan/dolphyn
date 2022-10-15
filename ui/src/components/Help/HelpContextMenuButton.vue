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
          height='14'
          width='14'
          :style="iconStyle"
        />
      </div>
      <div :style="textContainerStyle">
        <div :style="titleStyle">{{ title }}</div>
      </div>
    </div>
  </a>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';
import helpIcon from '@/assets/icons/icon-help.svg';

export default {
  name: 'HelpContextMenuButton',
  components: {
    Icon,
  },
  props: {
    title: String,
    href: String,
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
        fontSize: '0.875rem',
        lineHeight: '1.2',
        width: '100%',
        minHeight: '28px',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '14px',
      },
      iconStyle: {
        flexShrink: '0',
      },
      textContainerStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        flex: '1 1 auto',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        fontSize: '0.75rem',
        verticalAlign: '1px',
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
        color: this.appTheme.subtitleText,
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
