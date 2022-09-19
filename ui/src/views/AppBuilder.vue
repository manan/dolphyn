<template>
  <div :style="frameStyle">
    <Blank v-if="!isAppPage && !isErrorPage" />
    <NotFound :error="error" v-if="isErrorPage" />
    <div v-if="isAppPage">
      <div :style="containerStyle" ref="app">
        <AppHeader :pageId="pageId" />
        <div :style="innerContainerStyle">
          <div ref="scroller" :style="scrollerStyle" id="scroller">
            <AppEditor :pageId="pageId" />
          </div>
        </div>
      </div>
      <transition name="slide">
        <AppSidePane :style="stickyStyle" :pageId="pageId" v-if="isStickyMenuShowing" />
      </transition>
    </div>
  </div>
</template>

<script>
/* eslint-disable max-len */

import { mapGetters } from 'vuex';
import { defineAsyncComponent, defineComponent } from 'vue';

import * as helpers from '@/helpers/commonFunctions';
import * as pageLoaders from '@/logic/pageLoad/loaders';

import AppSidePane from '@/components/AppBuilder/AppSidePane.vue';

const AppHeader = defineAsyncComponent(() => import('@/components/AppBuilder/AppHeader.vue'));
// const AppSidePane = defineAsyncComponent(() => import('@/components/AppBuilder/AppSidePane.vue'));
const AppEditor = defineAsyncComponent(() => import('@/components/AppBuilder/AppEditor.vue'));
const NotFound = defineAsyncComponent(() => import('@/views/NotFound.vue'));
const Blank = defineAsyncComponent(() => import('@/views/Blank.vue'));

export default defineComponent({
  name: 'AppBuilder',
  inject: ['global', 'jwtActions', 'socketEditor'],
  components: {
    NotFound,
    AppHeader,
    AppSidePane,
    AppEditor,
    Blank,
  },
  data() {
    return {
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
        // width: '100%',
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
        flexGrow: '1',
        position: 'relative',
        marginRight: '0px',
        marginBottom: '0px',
        overflow: 'hidden auto',
      },
      innerContainerStyleDefault: {
        display: 'flex',
        overflow: 'hidden auto',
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
  watch: {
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
      let width = screen.width - this.global.state.sidebar.width;

      if (this.global.state.sidebar.isClosed) {
        width = screen.width;
      }

      return {
        ...this.defaultFrameStyle,
        background: this.appTheme.mainBackground,
        width: `${width}px`,
      };
    },
    stickyStyle() {
      return {
        flexGrow: '0',
        flexShrink: '0',
        // zIndex: '102',
        borderLeft: `1px solid ${this.appTheme.border}`,
        alignSelf: 'flex-end',
        position: 'absolute',
        right: '0px',
        top: '0px',
        height: '100vh',
        width: `${this.global.state.stickyMenu.width}px`,
      };
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.mainBackground,
      };
    },
    innerContainerStyle() {
      let { width } = this.widthWithSidebar;
      if (this.isStickyMenuShowing) {
        width = `calc(${this.widthWithSidebar.width} - ${this.global.state.stickyMenu.width}px)`;
      }

      return {
        ...this.innerContainerStyleDefault,
        // ...this.widthWithSidebar,
        width,
      };
    },
    scrollerStyle() {
      return {
        ...this.defaultScrollerStyle,
        paddingBottom: '80px',
      };
    },
    isLoggedIn() {
      return this.jwtActions.isLoggedIn();
    },
    isStickyMenuShowing() {
      return this.stickyMenus.length > 0;
    },
    ...mapGetters('modernPages', ['pageObject', 'stickyMenus']),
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
  },
  async created() {
    // TODO - handle this more cleanly down the road
    // if (!this.isLoggedIn) {
    //   this.$router.push({ path: '/login' });
    //   return;
    // }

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

    // this.$store.dispatch('modernPages/constructPageMetaData', { pageId: this.pageId });

    // if (!helpers.isObjectNullOrEmpty(this.userData)) {
    //   this.joinSocketRooms();
    // }

    if (this.pageObj) {
      if (this.pageObj?.properties?.title) {
        document.title = `${this.pageObj?.properties?.title} | Dolphyn`;
      }
    }
  },
});
</script>
