<template>
  <div
    :style="buttonStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    v-click-outside="clickedOutside"
    role="button"
  >
    <Icon
      :src="grabIcon"
      :isSecondary="true"
      :height='14'
      :width='14'
      :style="iconStyle"
    />
  </div>
</template>
<script>
import * as directives from '@/helpers/directives';
import buttonMixin from '@/mixins/buttonMixin';
import Icon from '@/components/Common/Icon.vue';
import grabIcon from '@/assets/icons/icon-grab.svg';

export default {
  name: 'Grab',
  mixins: [buttonMixin],
  components: {
    Icon,
  },
  data() {
    return {
      // tooltip: {
      //   title: 'Drag to move',
      // },
      hovering: false,
      active: false,
      defaultStyle: {
        userSelect: 'none',
        transition: 'background 20ms ease-in 0s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '18px',
        height: '24px',
        borderRadius: '4px',
        cursor: '-webkit-grab',
      },
      iconStyle: {
        userSelect: 'none',
        userDrag: 'none',
        flexShrink: '0',
        display: 'block',
      },
      grabIcon,
    };
  },
  directives: {
    'click-outside': directives.clickOutside,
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
  },
  methods: {
    clickedOutside() {
      this.active = false;
    },
  },
};
</script>
