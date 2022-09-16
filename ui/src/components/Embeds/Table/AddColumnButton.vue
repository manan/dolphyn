<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <!-- <div :style="iconContainerStyle">
      <img :src="imgSrcPath('icon-add')" :style="iconStyle" />
    </div> -->
    <Icon :src="plusIcon" :style="iconStyle" :isSecondary="true" />
  </div>
</template>

<script>
import buttonMixin from '@/mixins/buttonMixin';
import Icon from '@/components/Common/Icon.vue';
import plusIcon from '@/assets/icons/icon-plus.svg';

export default {
  name: 'AddColumnButton',
  mixins: [buttonMixin],
  components: {
    Icon,
  },
  props: {
    id: String,
  },
  data() {
    return {
      hovering: false,
      active: false,
      defaultStyle: {
        transition: 'background 20ms ease-in 0s',
        userSelect: 'none',
        cursor: 'pointer',
        display: 'flex',
        // justifyContent: 'flex-start',
        alignItems: 'center',
        justifyContent: 'center',
        // flexGrow: '1',
        width: '32px',
      },
      iconContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
      },
      iconStyle: {
        height: '16px',
        width: '16px',
        flexShrink: '0',
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        marginRight: 'auto',
        minWidth: '0px',
      },
      plusIcon,
    };
  },
  computed: {
    buttonStyle() {
      const style = {
        ...this.defaultStyle,
        color: this.appTheme.headingText,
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
  },
  methods: {
  },
};
</script>

<style>
</style>
