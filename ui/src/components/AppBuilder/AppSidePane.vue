<template>
  <div :style="containerStyle"
    @mouseover="mouseOver()"
    @mouseleave="mouseLeave()"
  >
    <div :style="verticalStyle" />
    <div :style="marginStyle" />
    <div :style="paneStyle">
      <PaneMenu
        v-for='(menu, index) in stickyMenus.slice(0, 1)'
        :key="menu"
        :menu="menu"
        :index="index"
        :pageId="pageId"
      />
    </div>
    <transition name="fade">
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
    </transition>
    <SidebarResizer
      sidebarName="stickyMenu"
      direction="left"
    />
  </div>
</template>
<script>
import { mapGetters } from 'vuex';

import Button from '@/components/Common/Button/Button.vue';
import SidebarResizer from '@/components/Resizer/SidebarResizer.vue';
import chevronsRightIcon from '@/assets/icons/icon-chevrons-right.svg';

import PaneMenu from './PaneMenu.vue';

export default {
  name: 'AppSidePane',
  inject: ['global'],
  props: {
    pageId: {
      type: String,
    },
  },
  components: {
    PaneMenu,
    Button,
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
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        width: `${this.global.state.stickyMenu.width}px`,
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
    ...mapGetters('modernPages', ['stickyMenus']),
  },
  methods: {
    mouseOver() {
      // this.hovering = true;
    },
    mouseLeave() {
      // this.hovering = false;
    },
    minimizeSidebar() {
      this.$store.dispatch('modernPages/popStickyMenu');
    },
  },
};
</script>
