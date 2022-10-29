<template>
  <div :style="frameStyle">
    <Blank v-if="!isAppPage && !isErrorPage" />
    <NotFound :error="error" v-if="isErrorPage" />
    <div v-if="isAppPage">
      <div :style="containerStyle" ref="app">
        <AppHeader :pageId="pageId"
          :displayMode="displayMode"
          :density="density"
          @selected-display-mode="changeDisplayMode($event)"
          @selected-density="changeDensity($event)"
          :style="{ borderBottom: `1px solid ${appTheme.palette.neutral[100]}`}"
        />
        <div :style="innerContainerStyle">
          <transition name="slide">
            <AppSidePane :style="stickyStyleLeft"
              :side="'left'" :pageId="pageId" v-if="isLeftStickyMenuShowing" />
          </transition>
          <div ref="editorWrapper" :style="scrollerStyle" id="editorWrapper">
            <AppEditor :pageId="pageId" :displayMode="displayMode" :density="density"
              :totalStickyMenuWidth="totalStickyMenuWidth" :scrollPositionY="y" />
          </div>
          <transition name="slide">
            <AppSidePane :style="stickyStyleRight"
              :side="'right'" :pageId="pageId" v-if="isRightStickyMenuShowing" />
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable object-curly-newline */
/* eslint-disable prefer-destructuring */

import { mapGetters } from 'vuex';
import { defineAsyncComponent, defineComponent, ref, provide, computed } from 'vue';

import * as helpers from '@/helpers/commonFunctions';
import * as pageLoaders from '@/logic/pageLoad/loaders';
import { useAppStore } from '@/store/appStore';

import { useScroll, useEventListener } from '@vueuse/core';

import AppSidePane from '@/components/AppBuilder/AppSidePane.vue';

const AppHeader = defineAsyncComponent(() => import('@/components/AppBuilder/AppHeader.vue'));
const AppEditor = defineAsyncComponent(() => import('@/components/AppBuilder/AppEditor.vue'));
const NotFound = defineAsyncComponent(() => import('@/views/NotFound.vue'));
const Blank = defineAsyncComponent(() => import('@/views/Blank.vue'));

export default defineComponent({
  setup(props) {
    const editorWrapper = ref(null);
    const { x, y } = useScroll(editorWrapper);
    const update = () => {
      const scrollResult = useScroll(editorWrapper);
      x.value = scrollResult.x.value;
      y.value = scrollResult.y.value;
    };
    useEventListener(editorWrapper, 'resize', { passive: true });

    const selectedBlockId = ref(null);
    provide('selectedBlockId', selectedBlockId);

    const displayMode = ref('mobile');
    provide('displayMode', displayMode);

    const isShowingGrid = ref(true);
    provide('isShowingGrid', isShowingGrid);

    // app store and config
    const appStore = useAppStore();
    const appBackgroundColorDict = computed(() => {
      const id = appStore.config(props.pageId)?.background?.selectedId;
      const result = { type: 'neutral', level: 0 };
      if (id === null) return result;
      result.type = id.split(' ')[0];
      result.level = parseInt(id.split(' ')[1], 10);
      return result;
    });
    provide('appBackgroundColorDict', appBackgroundColorDict);
    const appHeaderStyle = computed(() => appStore.config(props.pageId)?.headerStyle?.selectedId);
    provide('appHeaderStyle', appHeaderStyle);

    return { x, y, editorWrapper, selectedBlockId, displayMode, isShowingGrid, appBackgroundColorDict, appStore, appHeaderStyle };
  },
  name: 'AppBuilder',
  inject: ['global', 'jwtActions', 'socketEditor', 'layout'],
  components: {
    NotFound,
    AppHeader,
    AppSidePane,
    AppEditor,
    Blank,
  },
  data() {
    return {
      density: 'normal',
      pageObj: null,
      vObj: null,
      respStatus: null,
      defaultFrameStyle: {
        flexGrow: '1',
        flexShrink: '1',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        maxHeight: '100%',
      },
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        flex: '1',
        maxWidth: '100%',
        maxHeight: '100%',
        zIndex: '1',
        flexGrow: '1',
        flexShrink: '1',
      },
      defaultScrollerStyle: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: '1',
        position: 'relative',
        marginRight: '0px',
        marginBottom: '0px',
        overflow: 'hidden auto',
      },
      innerContainerStyleDefault: {
        display: 'flex',
        marginRight: '0px',
        marginBottom: '0px',
        flexGrow: '1',
        flexShrink: '1',
        maxHeight: '100%',
      },
      error: '',
    };
  },
  props: {
    pageId: {
      type: String,
      default: '',
    },
  },
  computed: {
    ...mapGetters('modernPages', ['currAnchor', 'currAnchorId', 'currPage', 'pageMetaSchemasForTeam']),
    ...mapGetters('modernPages', ['childrenForPage', 'pageMetaArray']),
    ...mapGetters('user', ['userData']),
    isErrorPage() {
      return this.global.state.badPath;
    },
    isAppPage() {
      if (this.pageObj == null) return false;
      return ['file'].includes(this.pageObj.pageType);
    },
    showBlank() {
      if (this.pageObj == null) return true;
      return false;
    },
    frameStyle() {
      if (!this.isLoggedIn) {
        return {
          ...this.defaultFrameStyle,
        };
      }

      if (this.isErrorPage) {
        return {
          ...this.defaultFrameStyle,
        };
      }

      const { screen } = window;
      const { width } = screen;

      return {
        ...this.defaultFrameStyle,
        background: this.appTheme.palette.neutral[0],
        width: `${width}px`,
      };
    },
    stickyStyleRight() {
      const result = {
        flexGrow: '0',
        flexShrink: '0',
        borderLeft: `1px solid ${this.appTheme.palette.neutral[100]}`,
        height: '100%',
        width: `${this.layout.getStickyMenuWidth('right')}px`,
        position: 'relative',
      };
      if (!this.layout.state.floatingPanes) return result;
      result.position = 'absolute';
      result.top = '0px';
      result.right = 0;
      result.background = this.appTheme.palette.neutral[0];
      return result;
    },
    stickyStyleLeft() {
      const result = {
        flexGrow: '0',
        flexShrink: '0',
        borderRight: `1px solid ${this.appTheme.palette.neutral[100]}`,
        height: '100%',
        width: `${this.layout.getStickyMenuWidth('left')}px`,
        position: 'relative',
      };
      if (!this.layout.state.floatingPanes) return result;
      result.position = 'absolute';
      result.top = '0px';
      result.left = 0;
      result.background = this.appTheme.palette.neutral[0];
      return result;
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.palette.neutral[0],
      };
    },
    innerContainerStyle() {
      return {
        ...this.innerContainerStyleDefault,
        width: '100%',
        position: 'relative',
      };
    },
    scrollerStyle() {
      return {
        ...this.defaultScrollerStyle,
        paddingTop: '32px',
        paddingBottom: '80px',
        paddingLeft: '32px',
        paddingRight: '32px',
        background: this.appTheme.palette.neutral[50],
      };
    },
    totalStickyMenuWidth() {
      return this.layout.getTotalStickyMenuWidth();
    },
    isLoggedIn() {
      return this.jwtActions.isLoggedIn();
    },
    isRightStickyMenuShowing() {
      return this.layout.isStickyMenuShowing('right');
    },
    isLeftStickyMenuShowing() {
      return this.layout.isStickyMenuShowing('left');
    },
    ...mapGetters('modernPages', ['pageObject']),
  },
  methods: {
    async handleAnonymousUser() {
      await this.$store.dispatch('user/getAllUsers', this.pageObj.ownerId);
      await this.$store.dispatch('modernPages/fetchAllPagesForRootAnonymous', {
        userId: this.pageObj.ownerId,
        orgId: this.pageObj.orgId,
      });
      await this.$store.dispatch('modernPages/fetchAllPageMetaSchemasAnonymous', {
        userId: this.pageObj.ownerId,
        orgId: this.pageObj.orgId,
      });
    },
    joinSocketRooms() {
      const room = `org-${this.userData.orgId}`;
      this.socketEditor.joinRoom(room, this.userData);
    },
    changeDisplayMode(mode) {
      this.displayMode = mode;
    },
    changeDensity(den) {
      this.density = den;
    },
  },
  watch: {
    density(newVal, oldVal) {
      // console.log(`density changed from ${oldVal} to ${newVal}, displayMode is ${this.displayMode}`);
    },
    displayMode(newVal, oldVal) {
      // console.log(`displayMode changed from ${oldVal} to ${newVal}, density is ${this.density}`);
    },
  },
  async created() {
    if (this.isLoggedIn) {
      await pageLoaders.setupForLoggedInUser({ userData: this.userData });
    }

    const res = await this.$store.dispatch('modernPages/getPageObjectSmart', this.pageId);

    this.pageObj = res.page;
    this.respStatus = res.status;
    this.global.setCorePageRendered(true);

    // if page object is null, handle it immediately and return
    if (this.pageObj == null) {
      pageLoaders.handlePageDoesNotExist(this);
      return;
    }

    // if page is not public and user is not logged in - do not continue
    if (!this.pageObj?.access?.public?.isPublic && !this.isLoggedIn) {
      this.$router.replace({
        path: '/login',
        query: { redirect: this.pageId },
      });
      return;
    }

    this.global.setBadPath(false);
    this.$store.dispatch('modernPages/setCurrAnchor', this.pageObj);
    this.$store.dispatch('modernPages/setCurrPageId', { pageId: this.pageObj.pageId });

    if (helpers.isObjectNullOrEmpty(this.userData)) {
      await this.handleAnonymousUser();
    }

    if (this.pageObj) {
      if (this.pageObj?.properties?.title) {
        document.title = `${this.pageObj?.properties?.title} | Dolphyn`;
      }
    }
  },
  mounted() {
    this.layout.pushStickyMenu({
      name: 'AppConfigPane',
      displayName: '',
      context: {
        hasCloseButton: false,
      },
    });
  },
});
</script>
