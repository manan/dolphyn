<template>
  <div :style="containerStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
  >
    <div :style="verticalStyle" />
    <!-- <div :style="marginStyle" /> -->
    <div :style="paneStyle">
      <PaneMenu
        v-for='(menu, index) in stickyMenus.slice(0, 1)'
        :key="menu"
        :menu="menu"
        :index="index"
        :pageId="pageId"
        :side="side"
      />
    </div>
    <!-- <transition name="fade">
      <div :style="minimizeSidebarButtonStyle">
        <Button
          :isGrey="true"
          :leftIcon="{
            icon: chevronsRightIcon
          }"
          :tooltip="tooltips.minimize"
          @click.stop="minimizeSidebar()"
        />
      </div>
    </transition> -->
    <SidebarResizer
      :sidebarName="sidebarName"
      :direction="direction"
      v-if="side === 'left'"
    />
  </div>
</template>
<script>
/* eslint-disable max-len */
// import Button from '@/components/Common/Button/Button.vue';
import SidebarResizer from '@/components/Resizer/SidebarResizer.vue';
import chevronsRightIcon from '@/assets/icons/icon-chevrons-right.svg';

import PaneMenu from './PaneMenu.vue';

export default {
  name: 'AppSidePane',
  inject: ['layout'],
  props: {
    pageId: {
      type: String,
    },
    side: {
      type: String,
      default: 'right',
    },
  },
  components: {
    PaneMenu,
    // Button,
    SidebarResizer,
  },
  data() {
    return {
      hovering: false,
      defaultContainerStyle: {
        width: '300px',
        flexGrow: '0',
        flexShrink: '0',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        pointerEvents: 'none',
      },
      tooltips: {
        minimize: {
          title: 'Close Sidebar',
        },
      },
      chevronsRightIcon,
    };
  },
  computed: {
    sidebarName() {
      return this.layout.getStickyMenuKeyName(this.side);
    },
    direction() {
      if (this.side === 'left') return 'right';
      return 'left';
    },
    stickyMenus() {
      return this.layout.getStickyMenuItems(this.side);
    },
    containerStyle() {
      // const borderRadiusKey = this.side === 'right' ? 'borderTopLeftRadius' : 'borderTopRightRadius';
      return {
        ...this.defaultContainerStyle,
        width: `${this.layout.getStickyMenuWidth(this.side)}px`,
        // borderTop: `1px solid ${this.appTheme.palette.neutral[100]}`,
        // [borderRadiusKey]: '6px',
      };
    },
    verticalStyle() {
      return {
        position: 'absolute',
        inset: '0px 0px 0px -3px',
        height: '100vh',
        width: '3px',
        zIndex: '-1',
        display: 'block',
        transition: 'box-shadow 300ms ease-in 0s',
        pointerEvents: 'auto !important',
      };
    },
    marginStyle() {
      return {
        position: 'relative',
        pointerEvents: 'auto',
        marginTop: '45px',
      };
    },
    paneStyle() {
      return {
        position: 'relative',
        minHeight: '0px',
        display: 'flex',
        flexDirection: 'column',
        background: this.appTheme.mainbackground,
        marginRight: '0px',
        pointerEvents: 'auto',
        height: '100%',
      };
    },
    minimizeSidebarButtonStyle() {
      return {
        position: 'absolute',
        top: '11px',
        left: '4px',
        pointerEvents: 'auto',
      };
    },
  },
  methods: {
    mouseOver() {
      // this.hovering = true;
    },
    mouseLeave() {
      // this.hovering = false;
    },
    minimizeSidebar() {
      this.layout.popStickyMenu(this.side);
    },
  },
};
</script>
