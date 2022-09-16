<template>
  <div :style="containerStyle">
    <div :style="topbarStyle">
      <div :style="headerStyle">
        <div style="display: flex; align-items: center;">
          <div>
            <Button
              :leftIcon="{
                icon: pageFilledIcon,
                iconSize: 18,
              }"
              :title="currentName"
              :style="{
                height: '28px',
              }"
              :hasBorder="true"
            />
          </div>
        </div>
        <div style="flex-grow: 1; flex-shrink: 1;" />
        <div style="display: flex; align-items: stretch; flex-grow: 0; flex-shrink: 0; gap: 4px">
          <Button
            title="Share"
            :tooltip="tooltips.share"
            @click="sharePage($event)"
            :style="{
              height: '28px',
            }"
            v-if="showShareButton"
          />
          <Button
            title="Insert"
            :leftIcon="{
              icon: insertIcon,
              iconSize: 18,
            }"
            :style="{
              height: '28px',
            }"
            :tooltip="tooltips.insert"
            @click="toggleStickyMenu('insert')"
            :isStickyActiveBackground="insertSticky && isStickyMenuShowing"
            v-if="permissions.code.run"
          />
          <Button
            :leftIcon="{
              icon: commentIcon,
              iconSize: 18,
            }"
            :style="{
              height: '28px',
            }"
            :tooltip="tooltips.comment"
            data-header-button="comment"
            @click="toggleStickyMenu('comment')"
            :isStickyActiveBackground="commentSticky && isStickyMenuShowing"
            v-if="permissions.code.run"
          />
          <Button
            :leftIcon="{
              icon: moreIcon,
              iconSize: 18,
            }"
            :style="{
              height: '28px',
            }"
            :tooltip="tooltips.more"
            @click="moreMenu($event)"
          />
        </div>
        <div v-if="!isLoggedIn" :style="publicDivStyle">
          <div :style="dividerStyle" />
          <Button
            :style="{
              height: '28px',
            }"
            title="Log in"
            @click="navToLogin()"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
import { mapState, mapGetters } from 'vuex';
import * as logger from '@/utilities/logger';
import * as helpers from '@/helpers/commonFunctions';
import * as constants from '@/utilities/constants';
import * as insertMenu from '@/utilities/insertMenu';

import expandIcon from '@/assets/icons/icon-expand.svg';
import menuIcon from '@/assets/icons/icon-menu.svg';
import maximizeIcon from '@/assets/icons/icon-chevrons-right.svg';
import pageFilledIcon from '@/assets/icons/icon-page-with-lines.svg';
import commentIcon from '@/assets/icons/icon-comment.svg';
import insertIcon from '@/assets/icons/icon-blocks.svg';
import moreIcon from '@/assets/icons/icon-more.svg';

import Button from '@/components/Common/Button/Button.vue';

export default {
  setup() {
    return {
      expandIcon,
      menuIcon,
      maximizeIcon,
      pageFilledIcon,
      commentIcon,
      insertIcon,
      moreIcon,
    };
  },
  props: {
    pageId: {
      type: String,
    },
  },
  components: {
    Button,
  },
  inject: ['jwtActions', 'global'],
  data() {
    return {
      containerStyle: {
        width: '100%',
        maxWidth: '100vw',
      },
      topbarStyle: {
        width: '100%',
        maxWidth: '100vw',
        height: '45px',
        position: 'relative',
      },
      expandSidebarContainerStyle: {
        display: 'flex',
        alignItems: 'center',
      },
      headerStyle: {
        // position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
        height: '45px',
        padding: '0 12px',
        // left: '0',
        // right: '0',
        // bottom: '0',
      },
      defaultAsPageContainerStyle: {
        display: 'flex',
        paddingRight: '8px',
        marginRight: '8px',
      },
      defaultDisconnectedStyle: {
        display: 'flex',
        alignItems: 'center',
        padding: '0 6px',
        height: '24px',
        borderRadius: '4px',
        margin: '0 18px',
        whiteSpace: 'nowrap',
        fontSize: '0.875rem',
        color: '#ff9f43',
        cursor: 'default',
      },
      publicDivStyle: {
        display: 'flex',
        alignItems: 'center',
      },
      defaultDividerStyle: {
        flex: '0 0 auto',
        width: '1px',
        height: '16px',
        margin: '0 8px',
      },
      bannerStyleDefault: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        whiteSpace: 'nowrap',
        padding: '0px 12px',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        cursor: 'default',
        minHeight: '44px',
      },
      runAllContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        fontWeight: '500',
        gap: '1px',
        marginRight: '4px',
      },
      runAllDownButtonStyle: {
        marginLeft: '0px',
        borderTopLeftRadius: '0px',
        borderBottomLeftRadius: '0px',
        boxShadow: 'rgb(55 53 47 / 16%) 1px 0px 0px inset',
      },
      tooltips: {
        share: {
          title: 'Share to the web',
        },
        more: {
          title: 'Style, export, and more...',
        },
        comment: {
          title: 'Show comments',
        },
        insert: {
          title: 'Insert blocks',
        },
      },
    };
  },
  computed: {
    pageToUse() {
      return this.pageObject(this.pageId);
    },
    pageAccess() {
      return this.pageToUse?.access;
    },
    currentName() {
      if (this.pageToUse?.properties?.title === '') {
        return 'Untitled';
      }
      return this.pageToUse.properties?.title;
    },
    isUserDataEmpty() {
      return helpers.isObjectNullOrEmpty(this.userData);
    },
    isLoggedIn() {
      return this.jwtActions.isLoggedIn();
    },
    usersContainerStyle() {
      return {
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        marginLeft: '9px',
        marginRight: '15px',
        marginTop: '-2px',
      };
    },
    liveUsers() {
      let users = this.socketEditor.getPageUsers(this.pageId);
      if (users == null || users.length === 1) return [];

      const d = new Date();
      const unixMonthAgo = d.setMonth(d.getMonth() - 1) / 1000;

      users = users.filter((u) => u.activity.timeOfLastEvent >= unixMonthAgo);

      const activeUsers = users.filter((u) => u.activity.lastEventName === constants.EVENT_OPEN_PAGE);
      const inActiveUsers = users.filter((u) => u.activity.lastEventName === constants.EVENT_EXIT_PAGE);
      activeUsers.sort((a, b) => ((a.activity.timeOfLastEvent < b.activity.timeOfLastEvent) ? 1 : -1));
      inActiveUsers.sort((a, b) => ((a.activity.timeOfLastEvent < b.activity.timeOfLastEvent) ? 1 : -1));
      return [...activeUsers, ...inActiveUsers];
    },
    inPresentationMode() {
      return this.pageToUse?.properties?.outputs?.presentationMode === true;
    },
    showShareButton() {
      return this.pageAccess != null && this.permissions.page.share;
    },
    canEdit() {
      return this.permissions.code?.edit;
    },
    isStickyMenuShowing() {
      return this.stickyMenus.length;
    },
    commentSticky() {
      return this.stickyMenus.filter((m) => m.name === 'CommentHouse').length > 0;
    },
    insertSticky() {
      return this.stickyMenus.filter((m) => m.name === 'InsertListMenu').length > 0;
    },
    dividerStyle() {
      return {
        ...this.defaultDividerStyle,
        background: this.appTheme.border,
      };
    },
    ...mapState(['modernPages']),
    ...mapGetters('modernPages', ['currPage', 'currAnchor', 'pageType']),
    ...mapGetters('modernPages', ['pageObject', 'stickyMenus', 'isScheduled']),
    ...mapGetters('editor', ['editorIsActive']),
    ...mapGetters('user', ['userData', 'allUsers']),
    ...mapGetters('kernels', ['kernelStatusForPage']),

  },
  methods: {
    sharePage(event) {
      const { access, pageId } = this.pageToUse;
      const componentData = {
        pageId,
        isPublic: access.public.isPublic,
        publicPermissions: access.public.publicPermissions,
        access,
      };

      const rect = event.currentTarget.getBoundingClientRect();

      const component = {
        name: 'ShareComponent',
        props: componentData,
      };

      this.showPopup(component, rect, 400);
    },
    moreMenu(event) {
      const rect = event.currentTarget.getBoundingClientRect();
      const componentData = {
        pageType: this.pageTypeComputed,
        pageId: this.pageId,
      };

      const component = {
        name: 'MoreMenu',
        props: componentData,
      };

      this.showPopup(component, rect, 240);
    },
    navigateViaBreadcrumb(event, pageId) {
      if (event.ctrlKey || event.metaKey) {
        const link = pageId;
        window.open(link, '_blank');
        return;
      }
      if (this.editorIsActive) {
        this.global.setOpenAsPageNextPath(`/${pageId}`);
        this.global.setOpenAsPage(true);
        document.querySelector('body').classList.remove('overflow-hidden');
        if (this.inModal) {
          this.hideModal(0);
        } else {
          this.$router.push({ path: `/apps/view/${pageId}` });
        }
      } else {
        this.global.setOpenAsPage(false);
        if (this.inModal) {
          this.hideModal(0);
        }
        this.$router.push({ path: `/apps/view/${pageId}` });
      }
    },
    showSidebar() {
      this.global.setSidebarIsClosed(false);
      this.sidebarIcon = this.menuIcon;
    },
    sidebarIconHoverEnter() {
      this.sidebarIcon = this.maximizeIcon;
    },
    sidebarIconHoverLeave() {
      this.sidebarIcon = this.menuIcon;
    },
    showAndClickHeaderButton(event) {
      this.fleetingButton = event.buttonName;
      this.$nextTick(() => {
        if (this.$refs[event.buttonName] == null) return;
        this.$refs[event.buttonName].$el.click();
      });
    },
    cleanUpButtons() {
      this.fleetingButton = '';
    },
    navToLogin() {
      window.location.href = '/login';
    },
    toggleStickyMenu(name) {
      if (this.isStickyMenuShowing) {
        if (this.doesNameAndMenuMatch(name)) {
          this.$store.dispatch('modernPages/popStickyMenu');
          return;
        }
        this.overrideStickyMenu(name);
        return;
      }
      this.overrideStickyMenu(name);
    },
    doesNameAndMenuMatch(name) {
      if (name === 'comment' && this.commentSticky) return true;
      if (name === 'insert' && this.insertSticky) return true;
      return false;
    },
    overrideStickyMenu(name) {
      if (name === 'comment') {
        this.$store.dispatch('modernPages/pushStickyMenu', {
          name: 'CommentHouse',
          displayName: 'Comments',
          context: {
            hasCloseButton: true,
            includeNestedBlocks: true,
          },
        });
      }
      if (name === 'insert') {
        const row = insertMenu.root;
        this.$store.dispatch('modernPages/pushStickyMenu', {
          name: 'InsertListMenu',
          displayName: 'Insert',
          context: {
            ...row,
            allRows: row.children,
            displayId: 'insert',
            hasCloseButton: true,
            pageId: this.pageId,
          },
        });
      }
    },
    handleOverrideStickyMenu(request) {
      const { name, toggle } = request;
      if (!toggle) {
        this.overrideStickyMenu(name);
        return;
      }
      this.toggleStickyMenu(name);
    },
  },
  watch: {

  },
  created() {

  },
};
</script>

<style lang="scss" scoped>

</style>
