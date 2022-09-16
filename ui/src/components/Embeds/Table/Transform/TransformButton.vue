<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div :style="containerStyle">
      <div v-if="iconPath" :style="iconContainerStyle">
        <Icon
          :src="iconPath"
          :height='14'
          :width='14'
          :style="iconStyle"
        />
      </div>
      <div v-if="title" :style="textContainerStyle">
        <div :style="textStyle">{{ title }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';
import buttonMixin from '@/mixins/buttonMixin';

export default {
  name: 'ContextMenuButton',
  mixins: [buttonMixin],
  components: {
    Icon,
  },
  props: {
    title: String,
    iconPath: String,
    customStyle: Object,
    tooltipLocal: Object,
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        userSelect: 'none',
        transition: 'background 20ms ease-in 0s',
        cursor: 'pointer',
        width: 'calc(100% - 8px)',
        margin: '0 4px',
        borderRadius: '3px',
      },
      containerStyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: '100%',
        minHeight: '28px',
        fontSize: '0.875rem',
        padding: '0 8px',
      },
      iconContainerStyle: {
        display: 'flex',
        flexShrink: '0',
        alignItems: 'center',
        justifyContent: 'center',
        width: '22px',
        height: '22px',
      },
      iconStyle: {
        flexShrink: '0',
      },
      defaultTextContainerStyle: {
        marginLeft: '8px',
        marginRight: '14px',
        minWidth: '0px',
        flex: '1 1 auto',
      },
      textStyle: {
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
        color: this.appTheme.headingText,
        background: this.appTheme.popupBackground,
      };

      if (this.active) {
        return {
          ...style,
          background: this.appTheme.activeBackground,
        };
      } if (this.hovering) {
        return {
          ...style,
          background: this.appTheme.hoverBackground,
        };
      }

      return style;
    },
    textContainerStyle() {
      if (this.iconPath) return this.defaultTextContainerStyle;
      return {
        ...this.defaultTextContainerStyle,
        marginLeft: '14px',
      };
    },
  },
};
</script>
