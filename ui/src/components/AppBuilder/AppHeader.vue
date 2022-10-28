<!-- eslint-disable max-len -->
<template>
  <div :style="containerStyle">
    <div :style="topbarStyle">
      <div :style="headerStyle">
        <div style="display: flex; align-items: center; gap: 24px">
          <Button :leftIcon="{ icon: assetUrl('icon-home.svg'), iconSize: 20, vProps: { stroke: appTheme.palette.neutral[300] } }" :style="{ height: '32px', width: '32px' }" />
          <div>
            <Button
              :leftIcon="{ icon: assetUrl('icon-app-home.svg'), iconSize: 32, vProps: { fill: 'white', stroke: 'white' } }"
              :title="currentName"
              :style="{ height: '44px' }"
            />
          </div>
        </div>
        <div style="flex-grow: 1; flex-shrink: 1;" />
        <div style="flex-grow: 0.2; flex-shrink: 1;" />
        <div :style="{ display: 'flex', alignItems: 'stretch', flexGrow: 0, flexShrink: 0, gap: '4px' }">
          <Button
            :style="{ height: '28px' }"
            :leftIcon="{ icon: displayModeChoice.icon }"
            :state="displayMode === displayModeChoice.mode ? 'selected' : ''"
            @click.stop="$emit('selected-display-mode', displayModeChoice.mode)"
            v-for="displayModeChoice in displayModeChoices"
            :key="displayModeChoice.mode"
          />
        </div>
        <div style="flex-grow: 0.1; flex-shrink: 1;" />
        <div :style="{ border: `0.5px solid ${appTheme.palette.neutral[300]}`, borderRadius: '4px', width: '1px', height: '30px' }"></div>
        <div style="flex-grow: 0.1; flex-shrink: 1;" />
        <div :style="{ width: '180px', height: '36px', display: 'flex' }">
          <StyledSelect
            :items="densityList" :selectedId="density" @selected-item-id="handleSelectedDensity($event)"
          />
        </div>
        <div style="flex-grow: 1; flex-shrink: 1;" />
        <!-- <div :style="{ width: '180px', height: '36px', display: 'flex' }">
          <StyledSelect
            :items="themeList" :selectedId="themeName" @selected-item-id="theme.changeTheme($event)"
          />
        </div> -->
        <div style="flex-grow: 1; flex-shrink: 1;" />
        <div :style="{ display: 'flex', alignItems: 'stretch', flexGrow: 0, flexShrink: 0, gap: '4px' }">
          <Button
            :style="{ height: '28px' }"
            :leftIcon="{ icon: plusIcon, vProps: { stroke: appTheme.palette.neutral[900] } }"
            @click.stop="addBlock"
          />
        </div>
        <div style="flex-grow: 1; flex-shrink: 1;" />
        <div style="display: flex; align-items: stretch; flex-grow: 0; flex-shrink: 0; gap: 4px">
          <Button
            :leftIcon="{ icon: assetUrl('icon-settings.svg'), iconSize: 20, vProps: { stroke: appTheme.palette.neutral[300] } }"
            :style="{ height: '32px', width: '32px' }"
            :state="isAppConfigSticky('right') && isStickyMenuShowing('right') ? 'selected' : null"
            @click.stop="this.showPane('AppConfigPane')"
          />
          <Button
            :leftIcon="{ icon: assetUrl('icon-hammer.svg'), iconSize: 20, vProps: { stroke: appTheme.palette.neutral[300] } }"
            :style="{ height: '32px', width: '32px' }"
            :state="!isAppConfigSticky('right') && isStickyMenuShowing('right') ? 'selected' : null"
            @click.stop="this.showPane('PageConfigPane')"
          />
          <!-- <Button
            title="Share"
            :tooltip="tooltips.share"
            @click="sharePage($event)"
            :style="{ height: '28px' }"
            v-if="showShareButton"
          /> -->
          <!-- <Button
            title="Insert"
            :leftIcon="{ icon: insertIcon, iconSize: 18, vProps: { stroke: appTheme.palette.neutral[900] } }"
            :style="{ height: '28px' }"
            :tooltip="tooltips.insert"
            @click="toggleStickyMenu('insert')"
            :isStickyActiveBackground="isInsertSticky('right') && isStickyMenuShowing('right')"
            v-if="permissions.code.run"
          /> -->
          <!-- <Button
            :leftIcon="{ icon: commentIcon, iconSize: 18,  vProps: { stroke: appTheme.palette.neutral[900] } }"
            :style="{ height: '28px' }"
            :tooltip="tooltips.comment"
            data-header-button="comment"
            @click="toggleStickyMenu('comment')"
            :isStickyActiveBackground="isCommentSticky('right') && isStickyMenuShowing('right')"
            v-if="permissions.code.run"
          /> -->
          <!-- <Button
            :leftIcon="{ icon: moreIcon, iconSize: 18, vProps: { stroke: appTheme.palette.neutral[900] } }"
            :style="{ height: '28px' }"
            :tooltip="tooltips.more"
            @click="moreMenu($event)"
          /> -->
        </div>
        <div v-if="!isLoggedIn" :style="publicDivStyle">
          <div :style="dividerStyle" />
          <Button
            :style="{ height: '28px' }"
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
import { inject, ref, computed } from 'vue';

import { useBlockStore } from '@/store/blockStore';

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
import smartphoneIcon from '@/assets/icons/icon-smartphone.svg';
import tabletIcon from '@/assets/icons/icon-tablet.svg';
import laptopIcon from '@/assets/icons/icon-laptop.svg';
import desktopIcon from '@/assets/icons/icon-desktop.svg';
import sparseIcon from '@/assets/icons/icon-sparse-density.svg';
import normalDensityIcon from '@/assets/icons/icon-normal-density.svg';
import denseIcon from '@/assets/icons/icon-dense-density.svg';
import emptyGridIcon from '@/assets/icons/icon-square.svg';
import plusIcon from '@/assets/icons/icon-plus.svg';
import closeIcon from '@/assets/icons/icon-close.svg';

import Button from '@/components/Common/Button/Button.vue';
import StyledSelect from '@/components/Common/Dropdowns/StyledSelect.vue';

export default {
  setup() {
    const blockStore = useBlockStore();
    const selectedBlockId = inject('selectedBlockId');

    const theme = inject('theme');
    const themeName = computed(() => theme.state.themeName);
    const themeList = computed(() => theme.state.themeList);

    const isShowingGrid = inject('isShowingGrid');

    const images = import.meta.globEager('@/assets/icons/*.svg', { as: 'url' });
    const assetUrl = (name) => images[Object.keys(images).find((path) => path.endsWith(name))];

    return {
      blockStore,
      expandIcon,
      menuIcon,
      maximizeIcon,
      pageFilledIcon,
      commentIcon,
      insertIcon,
      moreIcon,
      smartphoneIcon,
      tabletIcon,
      laptopIcon,
      desktopIcon,
      plusIcon,
      closeIcon,
      selectedBlockId,
      theme,
      themeName,
      themeList,
      isShowingGrid,
      assetUrl,
    };
  },
  props: {
    pageId: {
      type: String,
    },
    displayMode: {
      type: String,
    },
    density: {
      type: String,
      default: 'normal',
    },
  },
  components: {
    Button,
    StyledSelect,
  },
  inject: ['jwtActions', 'layout', 'theme'],
  emits: ['selected-display-mode', 'selected-density'],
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        // overflow: 'hidden',
        height: '45px',
        padding: '0 12px',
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
      displayModeChoices: [
        {
          mode: 'mobile',
          icon: smartphoneIcon,
        },
        {
          mode: 'tablet',
          icon: tabletIcon,
        },
        {
          mode: 'laptop',
          icon: laptopIcon,
        },
        {
          mode: 'desktop',
          icon: desktopIcon,
        },
      ],
      densityList: [
        {
          id: 'normal',
          icon: normalDensityIcon,
          name: 'Normal',
        },
        {
          id: 'dense',
          icon: denseIcon,
          name: 'Dense',
        },
        {
          id: 'none',
          icon: emptyGridIcon,
          name: 'No Grid',
        },
      ],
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
    dividerStyle() {
      return {
        ...this.defaultDividerStyle,
        background: this.appTheme.palette.neutral[100],
      };
    },
    ...mapGetters('modernPages', ['currPage', 'currAnchor', 'pageType']),
    ...mapGetters('modernPages', ['pageObject', 'isScheduled']),
    ...mapGetters('editor', ['editorIsActive']),
    ...mapGetters('user', ['userData', 'allUsers']),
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
    isStickyMenuShowing(side = 'right') {
      return this.layout.isStickyMenuShowing(side);
    },
    isCommentSticky(side = 'right') {
      return this.layout.getStickyMenuItems(side).filter((m) => m.name === 'CommentHouse').length > 0;
    },
    isInsertSticky(side = 'right') {
      return this.layout.getStickyMenuItems(side).filter((m) => m.name === 'InsertListMenu').length > 0;
    },
    isAppConfigSticky(side = 'right') {
      return this.layout.getStickyMenuItems(side).filter((m) => m.name === 'AppConfigPane').length > 0;
    },
    toggleStickyMenu(name, side = 'right') {
      if (this.isStickyMenuShowing(side)) {
        if (this.doesNameAndMenuMatch(name, side)) {
          this.layout.popStickyMenu(side);
          return;
        }
        this.overrideStickyMenu(name, side);
        return;
      }
      this.overrideStickyMenu(name, side);
    },
    doesNameAndMenuMatch(name, side = 'right') {
      if (name === 'comment' && this.isCommentSticky(side)) return true;
      if (name === 'insert' && this.isInsertSticky(side)) return true;
      return false;
    },
    overrideStickyMenu(name, side = 'right') {
      if (name === 'comment') {
        this.layout.pushStickyMenu({
          name: 'CommentHouse',
          displayName: 'Comments',
          context: {
            hasCloseButton: true,
          },
        }, side);
      }
      if (name === 'insert') {
        const row = insertMenu.root;
        this.layout.pushStickyMenu({
          name: 'InsertListMenu',
          displayName: 'Insert',
          context: {
            ...row,
            allRows: row.children,
            displayId: 'insert',
            hasCloseButton: true,
            pageId: this.pageId,
          },
        }, side);
      }
    },
    handleOverrideStickyMenu(request) {
      const { name, toggle, side = 'right' } = request;
      if (!toggle) {
        this.overrideStickyMenu(name, side);
        return;
      }
      this.toggleStickyMenu(name, side);
    },
    showPane(name, side = 'right') {
      this.layout.pushStickyMenu({
        name,
        displayName: '',
        context: {
          hasCloseButton: false,
        },
      }, side);
    },
    addBlock() {
      const action = this.blockStore.createPage({ display: this.displayMode, density: this.density });
      action.then((id) => { this.selectedBlockId = id; });
    },
    handleSelectedDensity(value) {
      if (value === 'none') {
        this.isShowingGrid = !this.isShowingGrid;
        return;
      }
      this.isShowingGrid = true;
      this.$emit('selected-density', value);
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
