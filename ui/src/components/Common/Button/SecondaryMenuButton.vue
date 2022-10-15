<template>
  <div
    :style="buttonStyle"
    @mousedown="mouseDown()"
    @mouseup="mouseUp()"
    role="button"
  >
    <div v-if="iconPath" :style="iconContainerStyle">
      <Icon
        :src="iconPath"
        height='18'
        width='18'
        :style="iconStyle"
      />
    </div>
    <div :style="textContainerStyle">
      <div :style="titleStyle">{{ title }}</div>
    </div>
    <div :style="arrowContainerStyle">
      <span :style="arrowStyle">▶</span>
    </div>
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';

export default {
  name: 'SecondaryMenuButton',
  emits: ['did-mouse-hover'],
  components: {
    Icon,
  },
  props: {
    title: String,
    iconPath: String,
    menu: Object,
    triggerShowMenu: String,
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
      },
      titleStyle: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      arrowContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
      },
      defaultArrowStyle: {
        fontSize: '0.75rem',
        whiteSpace: 'nowrap',
      },
    };
  },
  watch: {
    triggerShowMenu(val) {
      // Only show the menu if its name matches
      // the triggered menus name
      if (val.length <= 0) {
        this.hideMenu();
      }

      // Check if the right popup is showing
      // if not - just change the hovering flag and return
      if (this.menu.name !== val) {
        this.hovering = false;
        return;
      }

      this.showMenu();
    },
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
    arrowStyle() {
      return {
        ...this.defaultArrowStyle,
        color: this.appTheme.subtitleText,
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
      return {
        ...this.titleStyle,
        marginTop: '2px',
        fontSize: '0.75rem',
        color: this.appTheme.subtitleText,
      };
    },
  },
  methods: {
    showMenu() {
      this.hovering = true;
      const component = {
        name: this.menu.name,
        props: this.menu.props,
      };

      const anchor = this.$el.getBoundingClientRect();
      this.showSecondaryPopup(component, anchor, false, true);
    },
    hideMenu() {
      this.hovering = false;
      this.hideSecondaryPopup();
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
