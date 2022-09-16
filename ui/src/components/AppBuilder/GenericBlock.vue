<template>
  <div
    :style="containerStyle"
    @dragover="dragOver"
    @mouseover="hovering = true"
    @mouseleave="hovering = false"
    v-if="showBlock"
    ref="target"
    :data-block-id="pageId"
  >
    <div
      :style="plusStyle"
      @mouseover="plusHover = true"
      @mouseleave="plusHover = false"
      @mousedown="addNewComponent($event)"
      v-if="showPlusButton"
      class="ghost-hide"
    >
      <Icon
        :src="plusIcon"
        :isSecondary="true"
        height='16'
        width='16'
        :style="iconStyle"
      />
    </div>
    <div
      :style="grabContainerStyle"
      v-if="showGrabButton"
      class="ghost-hide"
    >
      <Grab
        @mousedown.stop="grabMouseDown"
        @click.stop="contextMenu($event)"
      />
    </div>
    <component :is="loadedComponent" v-bind="propsForComponent" />
    <div v-if="blockSelected" :style="blockSelectedStyle" />
    <DragIndicator
      v-if="showDragIndicator"
      :direction="dropDirection"
    />
    <!-- <Button
      :style="runButtonStyle"
      :leftIcon="{
        icon: playIcon,
        isSecondary: true,
      }"
      @mousedown="runCell()"
      v-if="showPlusButton"
    /> -->
    <!-- <div
      :style="usersContainerStyle"
      v-if="pageType !== 'layout'"
    >
      <UserIcon
        v-for="user in focusUserIds"
        :key="user"
        :user="getUserFromId(user)"
        :hasTooltip="true"
        :overlap="true"
      />
    </div> -->
    <!-- <div
      :style="commentsContainerStyle"
      v-if="numAnnotations > 0"
    >
      <CommentBox
        :annotations="annotations"
      />
    </div> -->
  </div>
</template>

<script>
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */

import { nextTick } from 'vue';
import { mapGetters } from 'vuex';
// import * as directives from '@/helpers/directives';
import * as helpers from '@/helpers/commonFunctions';

import Button from '@/components/Common/Button/Button.vue';
import Icon from '@/components/Common/Icon.vue';

import Embed from '@/components/Embeds/Embed.vue';
import Grab from '@/components/Common/Grab.vue';
import socketEditor from '@/global/socketEditor';

import plusIcon from '@/assets/icons/icon-plus.svg';
import playIcon from '@/assets/icons/icon-play.svg';

import * as definitions from '@/logic/definitions/components';

// import CommentBox from '@/components/Comments/CommentBox.vue';
import DragIndicator from './DragIndicator.vue';
import Layout from './Layout.vue';

export default {
  name: 'GenericBlock',
  inject: ['global'],
  components: {
    Button,
    Grab,
    Icon,
    DragIndicator,
    // CommentBox,
  },
  emits: ['click-on-grab', 'grab-mousedown'],
  props: {
    pageId: {
      type: String,
      required: true,
    },
    parentPageId: {
      type: String,
      required: true,
    },
    keyOverride: {
      type: Boolean,
      default: false,
    },
    blockSelected: {
      type: Boolean,
      default: false,
    },
    blockHovered: {
      type: Boolean,
      default: false,
    },
    dragging: {
      type: Boolean,
      default: false,
    },
    runId: {
      type: String,
    },
    width: {
      type: String,
      default: '100%',
    },
  },
  // directives: {
  //   'click-outside': directives.clickOutside,
  // },
  data() {
    return {
      minusHover: false,
      plusHover: false,
      hovering: false,
      active: false,
      runButtonStyle: {
        position: 'absolute',
        top: '4px',
        right: '3px',
      },
      usersContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        position: 'absolute',
        top: '10px',
        right: 'calc(100% + 50px)',
        gap: '1px',
      },
      codeStatusButtonStyleDefault: {
        position: 'absolute',
        top: '10px',
        left: '-16px',
        borderRadius: '50%',
        height: '6px',
        width: '6px',
        backgroundColor: 'red',
        isolation: 'isolate',
      },
      defaultContainerStyle: {
        width: '100%',
        maxWidth: '100%',
        // maxWidth: '1200px',
        // overflow: 'hidden',
      },
      defaultBlockSelectedStyle: {
        position: 'absolute',
        pointerEvents: 'none',
        inset: '0px',
        zIndex: '99',
      },
      defaultBlockOutlineStyle: {
        position: 'absolute',
        // inset: '-3px -6px',
        // inset: '0px -2px',
        inset: '0px 0px',
        pointerEvents: 'none',
        borderRadius: '4px',
        // transition: 'opacity 100ms ease-in-out',
      },
      defaultPlusStyle: {
        position: 'absolute',
        height: '24px',
        padding: '2px 0px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      iconStyle: {
        flexShrink: '0',
      },
      defaultGrabContainerStyle: {
        position: 'absolute',
        top: '1px',
        left: '-18px',
        width: '22px',
        marginLeft: '-22px',
      },
      plusIcon,
      playIcon,
    };
  },
  computed: {
    focusUserIds() {
      return this.focusIdForBlocks?.[this.pageId]?.filter((userId) => userId !== this.liveUser.userId) ?? [];
    },
    liveUser() {
      return this.userData;
    },
    hasRunId() {
      return this.runId != null;
    },
    page() {
      return this.pageObject(this.pageId, this.runId);
    },
    parentPage() {
      return this.pageObject(this.parentPageId);
    },
    annotations() {
      return Object.values(this.page?.annotations ?? {}).filter((anno) => !anno.isResolved);
    },
    numAnnotations() {
      return this.annotations.length;
    },
    configForPage() {
      return this.page?.properties?.config ?? {};
    },
    codeForPage() {
      return this.page?.properties?.code ?? '';
    },
    idInModernEditor() {
      let id = this.pageId;
      while (this.pageObject(this.pageObject(id)?.parentId)?.pageType !== 'file') {
        id = this.pageObject(id)?.parentId;
      }
      return id;
    },
    isParentPageFile() {
      return this.parentPage?.pageType === 'file';
    },
    isParentInPresentationMode() {
      return this.parentPage?.properties?.outputs?.presentationMode === true;
    },
    showDragIndicator() {
      return this.pageId === this.dropBlockId && (this.pageId !== this.dragBlockId || this.dropDirection === 'top');
    },
    blocks() {
      return this.parentPage?.properties?.contains ?? [];
    },
    blockActive() {
      return this.blockIdActive === this.pageId;
    },
    canEdit() {
      return this.permissions.code.edit && !this.hasRunId;
    },
    showPlusButton() {
      return this.showPlus && this.showingCodeBorder && (this.conditionForCellButtons) && this.canEdit && !this.isLayout;
    },
    showPlus() {
      if (this.isEmbed) return true;
      return false;
    },
    showGrabButton() {
      return this.conditionForCellButtons && this.canEdit && !this.isLayout;
    },
    conditionForCellButtons() {
      return this.hoverBlockId === this.pageId;
    },
    codeStatus() {
      return '';
    },
    numCodeLines() {
      return this.codeForPage.split('\n').length;
    },
    isCodeEmpty() {
      return this.codeForPage === '';
    },
    pageType() {
      return this.page?.pageType ?? '';
    },
    pageSubtype() {
      return this.page?.pageSubtype ?? '';
    },
    lookupKey() {
      if (this.pageType === 'embed') return this.pageSubtype;
      return this.pageType;
    },
    isLayout() {
      return this.pageType === 'layout';
    },
    isEmbed() {
      return ['embed'].includes(this.pageType);
    },
    isRichText() {
      return definitions.isRichText(this.page);
    },
    isCallout() {
      return definitions.isCallout(this.page);
    },
    isInputParameter() {
      return definitions.isInput(this.page);
    },
    isTableOrChart() {
      return this.isTable || this.isChart;
    },
    isTable() {
      return definitions.isTable(this.page);
    },
    isChart() {
      return definitions.isChart(this.page);
    },
    isTableDisplayOnly() {
      return this.isTable && this.outputs?.data?.isDisplayOnly;
    },
    showInPresentationMode() {
      const backup = this.isRichText || this.isInputParameter || this.isTable || this.isChart;
      return this.pageObject(this.pageId)?.properties?.outputs?.showInPresentationMode ?? backup;
    },
    showBlock() {
      if (this.isParentInPresentationMode) {
        return this.showInPresentationMode;
      }
      if (this.isEmbed || this.isTable || this.isChart || this.isLayout) return true;
      return false;
    },
    loadedComponent() {
      const components = {
        layout: Layout,
      };
      return components[this.pageType] ?? Embed;
    },
    propsForComponent() {
      return {
        pageId: this.pageId,
        keyOverride: this.keyOverride,
        blockSelected: this.blockSelected,
        blockActive: this.blockActive,
        parentPageId: this.parentPageId,
        runId: this.runId,
      };
    },
    tooltips() {
      return {
        run: {
          title: 'Run block',
          subtitle: 'Shift + Enter',
        },
      };
    },
    tooltip() {
      return this.tooltips.status;
    },
    outputs() {
      return this.page?.properties?.outputs ?? {};
    },
    parentId() {
      return this.page.parentId;
    },
    isRunQueued() {
      return this.blockRunStatus[this.pageId] === 'queued';
    },
    isRunSuccessful() {
      return this.blockRunStatus[this.pageId] === 'success';
    },
    isRunErrorneous() {
      return this.blockRunStatus[this.pageId] === 'error';
    },
    isRunInProgress() {
      return this.blockRunStatus[this.pageId] === 'inProgress';
    },
    isRunNull() {
      return this.blockRunStatus[this.pageId] == null;
    },
    borderColor() {
      if (!this.canEdit) return this.appTheme.border;
      // if (this.active) return this.appTheme.primaryColor;
      if (this.blockSelected) return this.appTheme.selectedBackground;
      return this.appTheme.border;
    },
    isStickyMenuShowing() {
      return this.isParentPageFile && this.stickyMenus.length > 0 && !this.isModalShowing;
    },
    blockOutlineStyle() {
      // let opacity = '0.5'; // default
      // let color = this.appTheme.border; // default
      let color = this.appTheme.lightGreenBorder;
      let borderThickness = '1';
      if (this.active) {
        // opacity = '1';
        color = this.appTheme.greenBorder;
        borderThickness = '1';
      } else if (this.hovering) {
        // opacity = '0.5';
        color = this.appTheme.lightGreenBorder;
        borderThickness = '1';
      }

      const borderBottom = `${borderThickness}px solid ${color}`;
      const borderRadius = '4px';

      return {
        ...this.defaultBlockOutlineStyle,
        border: `${borderThickness}px solid ${color}`,
        // opacity,
        borderRadius,
        borderBottom,
      };
    },
    commentsContainerStyle() {
      const style = {
        position: 'absolute',
        top: '13px',
        right: '-40px',
      };
      if (this.isTable) {
        style.top = '4px';
        delete style.right;
        style.left = `calc(${this.widthForTableHeader} + ${this.paddingForTable} + 4px)`;
      }
      return style;
    },
    // widthForTable() {
    //   let width = '900px';
    //   if (!this.isModalShowing && !this.isStickyMenuShowing) {
    //     width = this.widthWithSidebar.width;
    //   }

    //   if (!this.isModalShowing && this.isStickyMenuShowing) {
    //     width = `calc(${this.widthWithSidebar.width} - ${this.global.state.stickyMenu.width}px)`;
    //   }

    //   if (this.isModalShowing && this.isStickyMenuShowing) {
    //     width = '900px';
    //   }

    //   if (this.isModalShowing && !this.isStickyMenuShowing) {
    //     width = '960px';
    //   }
    //   return width;
    // },
    widthForTable() {
      let width = this.isWideScreen ? '100%' : '900px';
      if (!this.isModalShowing && !this.isStickyMenuShowing) {
        width = this.widthWithSidebar.width;
      }

      if (!this.isModalShowing && this.isStickyMenuShowing) {
        width = `calc(${this.widthWithSidebar.width} - ${this.global.state.stickyMenu.width}px)`;
      }

      if (this.isModalShowing && this.isStickyMenuShowing) {
        width = this.isWideScreen ? '100%' : '900px';
      }

      if (this.isModalShowing && !this.isStickyMenuShowing) {
        width = this.isWideScreen ? '100%' : '960px';
      }
      return width;
    },
    containerStyle() {
      const border = null;
      let borderRadius = null;
      let borderBottom;
      let boxShadow;

      const marginTop = '1px';
      const marginBottom = '1px';

      let maxWidth = '100%';
      let width = this.width;
      if (this.isTable) {
        maxWidth = this.widthForTable;
        width = this.widthForTable;
      }

      let overflow = null;
      if (this.isRichText) {
        overflow = 'visible';
      }

      let opacity = '1';
      if (this.isRunQueued) {
        opacity = '0.4';
      }

      if (this.isRunInProgress) {
        opacity = '0.8';
      }

      if (this.isCallout) borderRadius = '6px';

      return {
        ...this.defaultContainerStyle,
        marginTop,
        marginBottom,
        position: 'relative',
        border,
        borderRadius,
        borderBottom,
        boxShadow,
        maxWidth,
        width,
        overflow,
        opacity,
      };
    },
    paddingForTable() {
      return `calc(calc(${this.widthForTable} - ${this.widthForTableHeader})/2)`;
    },
    leftPosition() {
      return `calc(${this.paddingForTable} - 24px)`;
    },
    widthForTableHeader() {
      const widthWithViewport = `calc(${this.widthForTable} - 2 * calc(96px + env(safe-area-inset-left)))`;
      return `min(${widthWithViewport}, ${this.widthWithoutPadding})`;
    },
    widthWithoutPadding() {
      return this.isWideScreen ? 'calc(100% - 192px)' : '708px';
    },
    blockSelectedStyle() {
      const selectionBg = this.rgbWithOpacity(this.appTheme.primaryColor, this.softOpacity);

      return {
        ...this.defaultBlockSelectedStyle,
        opacity: '1',
        background: selectionBg,
        color: 'white',
      };
    },
    grabContainerStyle() {
      const leftOriginal = '-4';
      const left = leftOriginal;

      let top = '1';

      if (this.isRichText) {
        top = '10';
      }

      if (this.isCallout) {
        top = '1';
      }

      const result = {
        ...this.defaultGrabContainerStyle,
        left: `${left}px`,
        top: `${top}px`,
      };

      if (this.isTable) {
        result.left = `calc(${this.paddingForTable} - 4px)`;
        result.zIndex = 100;
        result.top = '5px';
      }

      return result;
    },
    plusStyle() {
      const style = this.grabContainerStyle;
      let left = parseInt(style.left.slice(0, -2), 10);
      left -= 20;

      let top = parseInt(style.top.slice(0, -2), 10);
      top += 0;

      const result = {
        ...this.grabContainerStyle,
        ...this.defaultPlusStyle,
        left: `${left}px`,
        top: `${top}px`,
      };

      if (this.isTable) {
        result.left = `calc(${this.paddingForTable} - 24px)`;
        result.zIndex = 100;
        result.top = '5px';
      }

      if (this.plusHover) {
        return {
          ...result,
          background: this.appTheme.hoverBackground,
          cursor: 'pointer',
          color: this.appTheme.border,
          borderRadius: '4px',
        };
      }
      return {
        ...result,
        color: this.appTheme.border,
      };
    },
    isWideScreen() {
      return this.global.state.isWideScreen;
    },
    ...mapGetters('modernPages', ['pageObject', 'currPageId', 'stickyMenus']),
    ...mapGetters('editor', ['showingCodeBorder', 'editorInModal', 'focusIdForBlocks', 'dragBlockId', 'dropBlockId', 'dropDirection', 'hoverBlockId', 'blockIdActive', 'blockSelections']),
    ...mapGetters('misc', ['isModalWide', 'isModalShowing', 'blockRunStatus']),
    ...mapGetters('user', ['userData', 'getUserFromId']),
  },
  watch: {
    blockActive(newVal) {
      this.active = this.blockActive;
      this.updateFocusState(newVal);
    },
  },
  methods: {
    grabMouseDown() {
      if (!this.blockSelections[this.pageId]) {
        this.$store.dispatch('editor/resetBlockSelections');
      }
      this.$emit('grab-mousedown');
    },
    contextMenu(event) {
      if (this.dragging) return;
      this.$emit('click-on-grab', event);
    },
    runCell() {
      this.emitter.emit('run-cell', { id: this.pageId, pageId: this.currPageId });
    },
    addNewComponent(event) {
      this.plusHover = false;
      this.emitter.emit('click-on-plus', { id: this.pageId, idInModernEditor: this.idInModernEditor });
    },
    updateFocusState(isFocused) {
      let focusState;
      if (isFocused) {
        this.$store.dispatch('editor/setFocusState', { pageId: this.pageId, userId: this.userData.userId });
        focusState = {
          pageId: this.pageId,
          userId: this.userData.userId,
          room: this.parentPageId,
          action: 'addFocus',
        };
        socketEditor.setCurrentFocus(focusState);
      } else {
        this.$store.dispatch('editor/removeFocusState', { pageId: this.pageId, userId: this.userData.userId });
        focusState = {
          pageId: this.pageId,
          userId: this.userData.userId,
          room: this.parentPageId,
          action: 'removeFocus',
        };
        if (socketEditor.getCurrentFocus()?.pageId === this.pageId) {
          socketEditor.setCurrentFocus(null);
        }
      }
      socketEditor.sendFocusState(focusState);
    },
    removefocusState() {
      if (this.blockActive) {
        this.updateFocusState(false);
      }
    },
  },
  created() {
  },
  mounted() {
    this.active = this.blockActive;
  },
  beforeUnmount() {
    this.removefocusState();
  },
  unmounted() {
  },
};
</script>

<style scoped>

</style>
