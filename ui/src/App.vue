<template>
  <div id="dolphyn-app-inner" :style="cssProps">
    <div v-if="showApp" :style="mainStyle">
      <router-view :key="$route?.fullPath" />
      <Performance v-if="isDevMode" />
      <TheOverlayContainer />
    </div>
    <div v-else>
      <router-view :key="$route?.fullPath" />
      <TheOverlayContainer />
    </div>

  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
import { nextTick, defineComponent } from 'vue';
import { mapGetters } from 'vuex';

import global from '@/global/global';
import socketEditor from '@/global/socketEditor';
import jwtActions from '@/global/magicAuth';

import theme from '@/global/theme';

import Performance from '@/components/Dev/Performance.vue';
import TheOverlayContainer from '@/components/Overlay/TheOverlayContainer.vue';
import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';
import * as authFunctions from '@/helpers/authFunctions';
import { useUserStore } from '@/store/userStore';
import { mapState } from 'pinia';

export default defineComponent({
  setup() {
    const userStore = useUserStore();
    return { userStore };
  },
  provide: {
    global,
    socketEditor,
    jwtActions,
    theme,
  },
  components: {
    TheOverlayContainer,
    Performance,
  },
  data() {
    return {
      showConfetti: false,
      mainStyle: {
        display: 'flex',
        background: 'white',
        position: 'relative',
        overflow: 'hidden',
        flex: '1',
      },
      lastKey: '',
    };
  },
  computed: {
    sideBarShowing() {
      // return this.showApp && this.isValidPage;
      return false;
    },
    accessToken() {
      return 'dolphyn_override';
    },
    isLoggedIn() {
      return true;
    },
    badPath() {
      return global.state.badPath;
    },
    showApp() {
      return this.isLoggedIn && !this.badPath;
    },
    isValidPage() {
      return this.currAnchor != null;
    },
    notificationsArrived() {
      return socketEditor.state.notificationsArrived;
    },
    notificationsArray() {
      return socketEditor.state.notificationsArray;
    },
    tableIdsArrived() {
      return Object.keys(socketEditor.state.tableDataArrived).filter((id) => socketEditor.state.tableDataArrived[id]);
    },
    pageIdsArrived() {
      return Object.keys(socketEditor.state.dataArrived).filter((id) => socketEditor.state.dataArrived[id]);
    },
    changeDataArrived() {
      return socketEditor.state.changeDataArrived;
    },
    focusStateDataArrived() {
      return socketEditor.state.focusStateDataArrived;
    },
    queryDataArrived() {
      return socketEditor.state.queryDataArrived;
    },
    isDevMode() {
      return import.meta.env.DEV;
    },
    cssProps() {
      const selectionBg = this.rgbWithOpacity(this.appTheme.primaryColor, this.softOpacity);
      return {
        '--selection-bg': selectionBg,
      };
    },
    blueColor() {
      return this.appTheme.primaryColor;
    },
    ...mapGetters('user', ['userData', 'isDolphynUser']),
    // ...mapState(useUserStore, ['userData', 'isDolphynUser']),
    ...mapGetters('modernPages', ['currAnchor', 'currPageId']),
    ...mapGetters('misc', ['currModalId']),
    ...mapGetters('editor', ['showingCodeBorder']),
  },
  watch: {
    accessToken(newVal, oldVal) {
      if (newVal) {
        if (this.$route.path === '/login' || this.$route.path === '/signup') {
          this.$router.push({ path: '/' });
          return;
        }
        if (!socketEditor.state.connected) {
          socketEditor.connectWebSocket();
          return;
        }
      }

      // if access token went from non null to null, force direct to /login
      if (newVal == null && oldVal != null) {
        this.$router.push({ path: '/login' });
      }
    },
    notificationsArrived(newVal) {
      if (!newVal) return;
      const notes = this.notificationsArray.filter((x) => x.recipientId === this.userData.userId);
      this.$store.dispatch('notifications/loadNotificationsFromWebSocket', notes);
      socketEditor.setNotificationsArrived(false);
    },
    sideBarShowing(newVal) {
      global.setSidebarIsClosed(!newVal);
    },
    showingCodeBorder() {
      window.localStorage.setItem('d_code_border', this.showingCodeBorder);
    },
    changeDataArrived(newVal) {
      const changeData = socketEditor.getChangeData(newVal[newVal.length - 1]);
      if (changeData.event.type === 'create') {
        const page = changeData.event.newValue;
        // console.log('Received create event from socket', changeData);
        this.$store.dispatch('modernPages/addPageToVuex', { page, isNewPage: true });
      } else if (changeData.event.type === 'change') {
        this.$store.dispatch('modernPages/update', {
          pageId: changeData.objectId,
          keyPath: changeData.event.keyPath,
          newValue: changeData.event.newValue,
          sync: false,
        });
        // console.log('Received edit event from socket', changeData);
      }
    },
    focusStateDataArrived(newVal) {
      const focusStateData = socketEditor.state.focusStateData[newVal[newVal.length - 1]];
      // console.log('focusStatedataarrived', focusStateData);
      if (focusStateData.action === 'addFocus') {
        this.$store.dispatch('editor/setFocusState', { pageId: focusStateData.pageId, userId: focusStateData.userId });
      } else if (focusStateData.action === 'removeFocus') {
        this.$store.dispatch('editor/removeFocusState', { pageId: focusStateData.pageId, userId: focusStateData.userId });
      } if (focusStateData.action === 'addLock') {
        this.$store.dispatch('editor/setLock', { pageId: focusStateData.pageId, userId: focusStateData.userId });
      } else if (focusStateData.action === 'removeLock') {
        this.$store.dispatch('editor/setLock', { pageId: focusStateData.pageId, userId: null });
      }
    },
    queryDataArrived(newVal) {
      const queryData = socketEditor.state.queryData[newVal[newVal.length - 1]];
      this.$store.dispatch('misc/setQueryData', queryData);
    },
  },
  methods: {
    closePopups() {
      this.emitter.emit('hide-tooltip');
      this.hidePopup();
      this.hidePopup2();
      this.hideSecondaryPopup();
    },
    cleanupFocus() {
      const currentFocus = socketEditor.getCurrentFocus();
      if (currentFocus) {
        const focusStateData = {
          pageId: currentFocus.pageId,
          userId: this.userData.userId,
          room: this.currPageId,
          action: 'removeFocus',
        };
        socketEditor.sendFocusState(focusStateData);
      }
    },
    cleanupBeforeUnload() {
      this.closePopups();
    },
    isAuthPath(path) {
      return ['/login', '/signup', '/invite', '/oauth'].includes(path);
    },
  },
  beforeCreate() {
    theme.initializeTheme();
  },
  async created() {
    if (this.isAuthPath(this.$route.path)) return;
    const t1 = performance.now();

    global.setSidebarIsClosed(!this.sideBarShowing);

    const t1b = performance.now();
    if (helpers.isObjectNullOrEmpty(this.userData)) {
      await this.$store.dispatch('user/getUserData', window.localStorage.getItem('d_user_id'));
    }

    const t1c = performance.now();

    if (helpers.isObjectNullOrEmpty(this.userStore.userData)) {
      await this.userStore.getUserData(window.localStorage.getItem('d_user_id'));
    }

    const t1cc = performance.now();

    let stickyMenus = window.localStorage.getItem('d_sticky_menus');
    if (stickyMenus == null) {
      stickyMenus = [];
    } else {
      stickyMenus = stickyMenus.split(',');
    }
    stickyMenus = stickyMenus.filter((x) => x != null && x !== '');
    this.$store.dispatch('modernPages/setStickyMenus', stickyMenus.slice(0, 1));

    const t1d = performance.now();
    // await authFunctions.pullWorkspaceData(this, this.userData);
    authFunctions.pullWorkspaceData(this, this.userData);

    authFunctions.pullWorkspaceDataSecondary(this, this.userData);

    const t2 = performance.now();
    // this.logPerformance('app-sidebar-closed', t1, t1b);
    this.logPerformance('app-user-data', t1b, t1c);
    this.logPerformance('app-user-data-pinia', t1c, t1cc);
    this.logPerformance('app-sticky-menus', t1cc, t1d);
    this.logPerformance('app-workspace-data', t1d, t2);
    this.logPerformance('app-create', t1, t2);
  },
  async mounted() {
    if (this.isAuthPath(this.$route.path)) return;
    const t1 = performance.now();
    if (helpers.isObjectNullOrEmpty(this.userData)) {
      await this.$store.dispatch('user/getUserData', window.localStorage.getItem('d_user_id'));
    }

    if (!socketEditor.state.connected) {
      socketEditor.connectWebSocket();
    }

    if (helpers.isObjectNullOrEmpty(this.userData)) return;

    if (socketEditor.state.connected) {
      if (this.userData.orgId != null) {
        logger.log('joining socketEditor room');
        const room = `org-${this.userData.orgId}`;
        socketEditor.joinRoom(room, this.userData);
      }
    }
    socketEditor.joinRoom(this.userData.userId, this.userData);

    window.addEventListener('beforeunload', this.cleanupBeforeUnload);

    this.analyticsInit(this.userData);
    const t2 = performance.now();
    this.logPerformance('app-mount', t1, t2);
  },
});
</script>

<style>
@import './assets/css/root.css';

@font-face {
    font-family: 'Menlo-Regular';
    src: url('./assets/fonts/Menlo-Regular.woff') format('woff');
}

@font-face {
    font-family: 'DejaVuSansMono';
    src: url('./assets/fonts/DejaVuSansMono.ttf') format('opentype');
}

@font-face {
    font-family: 'SF Mono';
    src: url('./assets/fonts/SF-Mono-Regular.otf') format('opentype');
}

#dolphyn-app-inner {
  font-family: 'Inter', -apple-system, 'Verdana';
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  height: initial;
  line-height: 1.5;
  color: #333;
}

* {
  box-sizing: border-box;
  accent-color: v-bind(blueColor);
}

*, *:focus {
  outline: 0;
}

#crisp-chatbox .cc-unoo {
  display: none !important;
}

::selection {
  background-color: var(--selection-bg);
}
</style>
