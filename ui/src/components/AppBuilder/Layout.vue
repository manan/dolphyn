<template>
  <div
    ref="modernEditor"
    :style="containerStyle"
    v-click-outside="clickedOutside"
  >
    <template
      v-for="(blockId, idx) in blocks"
      :key="blockId"
    >
      <GenericBlock
        :pageId="blockId"
        :parentPageId="pageId"
        :keyOverride="keyOverride"
        :runId="runId"
        :blockSelected="blockSelections[blockId] ?? false"
        @mouseup="handleMouseUpOnGenericBlock($event, idx)"
        @mousedown.stop="handleMouseDownOnGenericBlock($event, idx)"
        @click.stop="handleClickOnGenericBlock($event, idx)"
        @mousemove="handleMouseMove($event, idx)"
        :ref="el => { if (el) itemRefs[idx] = el }"
        @contextmenu="handleContextMenuOnEditor($event, idx)"
        @click-on-grab="handleContextMenuOnEditor($event, idx)"
        @grab-mousedown="handleGrabMouseDown"

        :draggable="isDraggable"
        :width="getWidthForBlock(blockId)"
        @drag="handleDrag($event)"
        @dragover="handleDragOver($event, blockId)"
        @dragstart="handleDragStart($event, blockId)"
        @dragend="handleDragEnd($event)"
        @dragover.prevent
        @dragenter.prevent
      />
      <LayoutSpacer
        v-if="flexDirection === 'row' && idx !== blocks.length - 1"
        @dragover="handleDragOverOnSpacer($event, blockId)"
        @mousedown.stop="mousePressed = false"
        :pageId="blockId"
        :nextPageId="blocks[idx + 1]"
        :parentPageId="pageId"
      />
    </template>
  </div>
</template>

<script>
/* eslint-disable no-console */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable max-len */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-return */
/* eslint-disable no-restricted-syntax */
/* eslint-disable vue/no-v-for-template-key */

import { mapGetters } from 'vuex';
import { cloneDeep, throttle } from 'lodash';
import { nextTick } from 'vue';

import * as helpers from '@/helpers/commonFunctions';

import drag from '@/global/drag';
import * as directives from '@/helpers/directives';

import * as selection from '@/logic/editorHelpers/selection';
import * as outputFunctions from '@/logic/editorHelpers/outputFunctions';
import * as lifeCycleFunctions from '@/logic/editorHelpers/lifeCycleFunctions';
import * as codeBlockFunctions from '@/logic/editorHelpers/codeBlockFunctions';

import * as componentHandlers from '@/logic/editorHelpers/componentHandlers';
import * as mouseHandlers from '@/logic/editorHelpers/mouseHandlers';
import * as keyHandlers from '@/logic/editorHelpers/keyHandlers';
import * as commandHandlers from '@/logic/editorHelpers/commandHandlers';

import GenericBlock from './GenericBlock.vue';
import LayoutSpacer from './LayoutSpacer.vue';

export default {
  name: 'Layout',
  inject: ['global', 'socketEditor'],
  components: {
    GenericBlock,
    LayoutSpacer,
  },
  props: {
    pageId: {
      type: String,
    },
    runId: {
      type: String,
    },
  },
  directives: {
    'click-outside': directives.clickOutside,
  },
  data() {
    return {
      tag: 'layout',
      isDraggable: false,
      itemRefs: [],
      mousePressed: false,
      ignoreClickOnModernEditor: false,
      mousePressBeganAt: -1,
      selectionMenuContext: {},
      slashHelperContext: {},
      showingSelectionMenu: false,
      showingSlashHelper: false,
      blockIdHover: null,
      paddingBottom: 10,
      outputInputMap: {},
    };
  },
  computed: {
    isHorizontal() {
      return this.flexDirection === 'row';
    },
    page() {
      return this.pageObject(this.pageId, this.runId);
    },
    blocks() {
      return (this.page?.properties?.contains ?? []).filter((x) => x);
    },
    depth() {
      return this.page?.properties?.config?.depth ?? 0;
    },
    widths() {
      return this.page?.properties?.config?.widths ?? {};
    },
    command() {
      return this.global.state.editorCommand;
    },
    outputCommand() {
      return this.global.state.editorOutputCommand;
    },
    showingPopup() {
      return this.global.state.showingPopup;
    },
    flexDirection() {
      return this.page?.properties?.config?.flexDirection ?? 'column';
    },
    room() {
      return this.pageId;
    },
    containerStyle() {
      const paddingTop = this.depth === 1 ? 10 : 0;
      return {
        ...this.defaultContainerStyle,
        ...this.mixinWidthStyle,
        paddingTop: `${paddingTop}px`,
        paddingBottom: `${paddingTop}px`,
      };
    },
    keyOverride() {
      // tells blocks when to override keys
      return this.showingSlashHelper || this.showingSelectionMenu || this.showingContextList;
    },
    defaultContainerStyle() {
      if (!['column', 'row'].includes(this.flexDirection)) {
        console.warn('flexDirection must be \'row\' or \'column.\'');
        return {};
      }

      const result = {
        flexShrink: '0',
        flexGrow: '1',
        maxWidth: '100%',
        display: 'flex',
        flexDirection: this.flexDirection,
        fontSize: '0.875rem',
        lineHeight: '1.5',
        // paddingLeft: 'calc(96px + env(safe-area-inset-left))',
        // paddingRight: 'calc(96px + env(safe-area-inset-right))',
        // paddingBottom: '80px',
        // paddingTop: '20px',
        position: 'relative',
      };

      if (this.flexDirection === 'column') {
        result.alignItems = 'center';
      }
      return result;
    },
    adjustScroll() {
      const timer = 25;
      return throttle((evt) => {
        window.mouseX = evt.x;
        window.mouseY = evt.y;
        helpers.adjustScroll(timer);
      }, timer);
    },
    ...mapGetters('misc', ['outputView', 'showingMentionList', 'showingContextList', 'contextListContext', 'showingNotification']),
    ...mapGetters('misc', ['blockRunStatus']),
    ...mapGetters('editor', ['dragBlockId', 'dropBlockId', 'dropDirection', 'dragStatus', 'blockSelections']),
    ...mapGetters('modernPages', ['currPageId', 'pageObject', 'contains', 'outputs', 'configObject']),
    ...mapGetters('modernPages', ['codeCalcForPage']),
    ...mapGetters('codeEnv', ['inputsInPage']),
  },
  watch: {
    async command(currCommand) {
      if (this.pageId !== this.currPage?.pageId) return;
      if (currCommand === '') return;
      if (this.showingSlashHelper) {
        this.hideSlashHelper(true);
        this.analytics.track('Hide Slash Helper', { Escape: false });
      }
      await commandHandlers.dispatchCommands(this, currCommand);
      this.global.setCommand('');
    },
    showingPopup(isShowing) {
      if (this.pageId !== this.currPage?.pageId) return;
      if (isShowing) {
        if (this.showingSlashHelper) {
          this.hideSlashHelper();
        }
        if (this.showingSelectionMenu || this.showingSyncedBlockMenu) {
          selection.hideSelectionMenu(this);
        }
      }
    },
    async outputCommand(commandObj) {
      if (this.pageId !== this.currPage?.pageId) return;
      if (commandObj.command === '') return;

      if (commandObj.command === 'hide') {
        // not really hiding outputs anymore
      } else if (commandObj.command === 'delete') {
        await outputFunctions.deleteOutput(commandObj.id, this);
      } else if (commandObj.command === 'duplicate') {
        await outputFunctions.duplicateOutput(commandObj.id, this);
      } else if (commandObj.command === 'hideAll') {
        // not really hiding outputs anymore
      } else if (commandObj.command === 'deleteAll') {
        // not really deleting all outputs
      } else if (commandObj.command === 'interruptKernel') {
        this.$emit('interrupt-kernel');
      } else if (commandObj.command === 'restartKernel') {
        this.$emit('restart-kernel');
        const message = 'The kernel restarted. Please run the code again.';
        // outputFunctions.setErrorForIncompleteOutputs(this, message);
      } else if (commandObj.command === 'restartUserPod') {
        this.$emit('restart-user-pod');
        const message = 'The remote machine was restarted. Please run the code again.';
        // outputFunctions.setErrorForIncompleteOutputs(this, message);
      } else if (commandObj.command === 'runAll') {
        await commandHandlers.runAllCommand(this);
      } else if (commandObj.command === 'runAllBelow') {
        if (commandObj.codeRunRequestedFromInput) {
          this.codeRunRequestedFromInput = true;
        }
        await commandHandlers.runAllBelowCommand(this, commandObj.id);
      }
      // resetting global variable for output command
      this.global.setOutputCommand({
        command: '',
        id: null,
      });
    },
    currentSelectedDropIns(newVal) {
      if (this.pageId !== this.currPage?.pageId) return;
      // Push this to vuex so that dropins can update their
      this.$store.dispatch('editor/setCurrentSelectedDropIns', newVal);
    },
    dragStatus(newVal) {
      if (newVal === 'removeDraggedBlock' && this.blocks.includes(this.dragBlockId)) {
        this.removeDraggedBlockFromLayout();
        this.$store.dispatch('editor/setDragStatus', 'addDraggedBlock');
      }
      if (newVal === 'addDraggedBlock' && this.blocks.includes(this.dropBlockId)) {
        this.addDraggedBlockToLayout();
        this.$store.dispatch('editor/resetDrag', null);
      }
    },
    blocks: {
      deep: true,
      handler() {
        this.mousePressBeganAt = -1;
      },
    },
  },
  methods: {
    getWidthForBlock(blockId) {
      // :width="isHorizontal ? `calc(${widths[blockId]} * (100% - ${46 * (blocks.length - 1)}px))` : '100%'"
      if (this.isHorizontal) return `calc(${this.widths[blockId]} * (100% - ${46 * (this.blocks.length - 1)}px))`;
      return '100%';
    },
    isLayout(id) {
      return this.pageObject(id).pageType === 'layout';
    },
    moveUpParents(id, amount) {
      let result = id;
      for (let i = 0; i < amount; i += 1) {
        result = this.pageObject(result).parentId;
      }
      return result;
    },
    async createLayoutComponent(contains) {
      const widths = {};
      for (let i = 0; i < contains.length; i += 1) {
        widths[contains[i]] = 1 / contains.length;
      }
      const properties = {
        config: {
          widths,
          flexDirection: this.flexDirection === 'row' ? 'column' : 'row',
          depth: this.depth + 1,
        },
      };
      const pageId = await this.$store.dispatch('modernPages/createPage', { parentId: this.pageId, pageType: 'layout', properties, contains });
      contains.forEach((childId) => {
        this.$store.dispatch('modernPages/updateParentId', { pageId: childId, parentId: pageId });
      });
      return pageId;
    },
    addToLayoutComponent(id, addId, idx = null) {
      const tempBlocks = cloneDeep(this.pageObject(id).properties?.contains ?? []);
      if (idx === null) {
        tempBlocks.push(addId);
      } else {
        tempBlocks.splice(idx, 0, addId);
      }

      const widths = this.pageObject(id).properties.config.widths;
      if (widths) {
        widths[addId] = 1 / (Math.max(1, tempBlocks.length - 1));
        helpers.normalize(widths);
      }

      this.$store.dispatch('modernPages/updateContains', { pageId: id, contains: tempBlocks });
      this.$store.dispatch('modernPages/updateParentId', { pageId: addId, parentId: id });
      this.$store.dispatch('modernPages/updateConfig', { pageId: id, config: { widths } });
    },
    removeFromLayoutComponent(id, removeId) {
      const tempBlocks = cloneDeep(this.pageObject(id).properties?.contains ?? []);
      const idx = tempBlocks.indexOf(removeId);
      tempBlocks.splice(idx, 1);

      const widths = this.pageObject(id).properties.config.widths;
      if (widths) {
        delete widths[removeId];
        helpers.normalize(widths);
      }

      this.$store.dispatch('modernPages/updateContains', { pageId: id, contains: tempBlocks });
      this.$store.dispatch('modernPages/updateConfig', { pageId: id, config: { widths } });
    },
    unwrapLayoutComponent(id) {
      let tempBlocks = cloneDeep(this.pageObject(id).properties?.contains ?? []);
      tempBlocks = cloneDeep(this.pageObject(id).properties?.contains ?? []);
      const parentId = this.pageObject(id).parentId;
      const parent = this.pageObject(parentId);
      const parentBlocks = cloneDeep(parent.properties?.contains ?? []);
      const idxInParent = parentBlocks.indexOf(id);
      const tempWidths = cloneDeep(parent.properties.config.widths);
      this.removeFromLayoutComponent(parentId, id);
      for (let i = 0; i < tempBlocks.length; i += 1) {
        this.addToLayoutComponent(parentId, tempBlocks[i], idxInParent + i);
      }
      if (tempBlocks.length === 1 && parent.properties.config.depth === 1) {
        tempWidths[tempBlocks[0]] = tempWidths[id];
        delete tempWidths[id];
        this.$store.dispatch('modernPages/updateConfig', { pageId: parentId, config: { widths: tempWidths } });
      }
      this.$store.dispatch('modernPages/deletePage', id);
      this.$store.dispatch('modernPages/updateContains', { pageId: id, contains: [] });
    },
    setBlockIdActive(blockId, direction = 'top') {
      this.$store.dispatch('editor/setFocusDirection', direction);
    },
    handleMouseUpOnGenericBlock(event, idx) {
      if (this.shouldStopMouseEventPropagation(idx)) {
        event.stopPropagation();
      } else {
        this.ignoreClickOnModernEditor = true;
      }
      mouseHandlers.handleMouseUpOnGenericBlock(this, event, idx);
    },
    handleMouseDownOnGenericBlock(event, idx) {
      mouseHandlers.handleMouseDownOnGenericBlock(this, event, idx);
      this.$store.dispatch('editor/resetBlockSelections');
    },
    handleClickOnGenericBlock(event, idx) {
    },
    handleMouseMove(event, idx) {
      mouseHandlers.handleMouseMove(this, event, idx);
    },
    handleDrag(evt) {
      if (evt.clientY === 0 && evt.clientX === 0) return;
      if (this.dragBlockId === null) return;
      drag.handleDrag(evt, false);
      this.$store.dispatch('editor/setHoverBlockId', null);
      this.adjustScroll(evt);
    },
    handleDragStart(evt, blockId) {
      if (!this.isDraggable) return;
      evt.stopPropagation();
      drag.handleDragStart(evt);
      this.$store.dispatch('editor/resetBlockSelections');
      this.$store.dispatch('editor/setDragBlockId', blockId);
    },
    handleDragOver(evt, blockId) {
      if (this.dragBlockId === null) return;
      evt.stopPropagation();
      const rect = evt.currentTarget.getBoundingClientRect();
      const y = evt.y;
      const height = evt.currentTarget.offsetHeight;
      if (y < rect.top + height * 0.5) {
        const idx = this.blocks.indexOf(blockId);
        if (idx === 0) {
          this.$store.dispatch('editor/setDropDirection', 'top');
        } else {
          blockId = this.blocks[idx - 1];
          this.$store.dispatch('editor/setDropDirection', 'bottom');
        }
      } else {
        this.$store.dispatch('editor/setDropDirection', 'bottom');
      }
      this.$store.dispatch('editor/setDropBlockId', blockId);
    },
    handleDragOverOnSpacer(evt, blockId) {
      if (this.dragBlockId === null) return;
      evt.stopPropagation();
      this.$store.dispatch('editor/setDropBlockId', blockId);
      this.$store.dispatch('editor/setDropDirection', 'right');
    },
    async addDraggedBlockToLayout() {
      let direction = this.dropDirection;
      const horizontalToVertical = {
        top: 'left',
        bottom: 'right',
        left: 'top',
        right: 'bottom',
      };

      if (this.flexDirection === 'row') {
        for (const key in horizontalToVertical) {
          if (key === direction) {
            direction = horizontalToVertical[key];
            break;
          }
        }
      }
      const dropBlockId = this.dropBlockId;
      const dropIdx = this.blocks.indexOf(this.dropBlockId);
      if (direction === 'top') {
        this.addToLayoutComponent(this.pageId, this.dragBlockId, dropIdx);
      } else if (direction === 'bottom') {
        this.addToLayoutComponent(this.pageId, this.dragBlockId, dropIdx + 1);
      } else {
        const dropBlock = this.pageObject(this.dropBlockId);
        if (dropBlock.pageType === 'layout') {
          if (direction === 'left') {
            this.addToLayoutComponent(this.dropBlockId, this.dragBlockId, 0);
          } else {
            this.addToLayoutComponent(this.dropBlockId, this.dragBlockId);
          }
        } else {
          const tempWidths = cloneDeep(this.widths);
          this.removeFromLayoutComponent(this.pageId, this.dropBlockId);
          let contains;
          if (direction === 'left') {
            contains = [this.dragBlockId, this.dropBlockId];
          } else {
            contains = [this.dropBlockId, this.dragBlockId];
          }
          const newLayoutId = await this.createLayoutComponent(contains);
          this.addToLayoutComponent(this.pageId, newLayoutId, dropIdx);

          if (this.depth === 1) {
            tempWidths[newLayoutId] = tempWidths[dropBlockId];
            delete tempWidths[dropBlockId];
            this.$store.dispatch('modernPages/updateConfig', { pageId: this.pageId, config: { widths: tempWidths } });
          }
        }
      }
    },
    async removeDraggedBlockFromLayout() {
      let dropBlockId = this.dropBlockId;
      this.removeFromLayoutComponent(this.pageId, this.dragBlockId);
      if (this.blocks.length === 1 && this.depth > 0) {
        if (this.dropBlockId === this.pageId) {
          if ((this.dropDirection === 'left' || this.dropDirection === 'right') && this.isHorizontal) {
            return;
          }
          dropBlockId = this.blocks[0];
        }
        if (this.pageObject(this.blocks[0]).pageType === 'layout') {
          const nestedBlocks = this.pageObject(this.blocks[0])?.properties?.contains ?? [];
          if (dropBlockId === this.blocks[0]) {
            if (this.dropDirection === 'top') {
              dropBlockId = nestedBlocks[0];
            } else {
              dropBlockId = nestedBlocks[nestedBlocks.length - 1];
            }
          }
          this.unwrapLayoutComponent(this.blocks[0]);
        }
        this.unwrapLayoutComponent(this.pageId);
      }
      this.$store.dispatch('editor/setDropBlockId', dropBlockId);
    },
    handleDragEnd() {
      drag.handleDragEnd();
      this.isDraggable = false;
      this.$store.dispatch('editor/resetBlockSelections');
      if (!this.dragBlockId || !this.dropBlockId || this.dragBlockId === this.dropBlockId) {
        this.$store.dispatch('editor/resetDrag', true);
      } else {
        this.$store.dispatch('editor/setDragStatus', 'removeDraggedBlock');
      }
    },
    handleGrabMouseDown() {
      this.isDraggable = true;
    },
    handleContextMenuOnEditor(event, idx) {
      // if (!this.isFile) return;
      event.preventDefault();
      mouseHandlers.handleContextMenuOnEditor(this, event, idx);
      this.isDraggable = false;
    },
    handleMouseUpOnModernEditor(event) {
      // mouseHandlers.handleMouseUpOnModernEditor(this, event);
    },
    handleMouseMoveOnModernEditor(event) {
      // debounce
      // const temp = helpers.debounce(() => {
      //   mouseHandlers.handleMouseMoveOnModernEditor(this, event);
      // }, 10);
      // temp();

      // throttle
      // const temp = throttle(() => {
      //   mouseHandlers.handleMouseMoveOnModernEditor(this, event);
      // }, 100);
      // temp();

      mouseHandlers.handleMouseMoveOnModernEditor(this, event);
    },
    handleMouseLeaveOnModernEditor(event) {
    },
    handleCursorActivity(request) {
      const { id, parentId, isParentSynced, context, cursorState } = request;

      // if componentId is the same as the current page - return immediately
      if (request.componentId === this.currPageId) return;

      const { codeSelected, from, to, coords } = context;
      const { isSelected, hasFocus, blockSelected } = cursorState;

      // is the event coming from the same origin that was responsible exisint gselection meny
      const fromSameOrigin = id === this.selectionMenuContext.id;

      // is the request trying to show selection or hide selection
      const isSelectionRequested = (hasFocus || isSelected);

      // if request is trying to hide selection and it is not from the same origin, abandon it
      if (!isSelectionRequested && !fromSameOrigin) return;

      // if request hasFocus but not selected and block not selected - it means this component received focus
      // so we will gracefully send a message to all other components to remove focus
      if (hasFocus && !isSelected && !blockSelected) {
        // send remove focus event to all other code.vue
        this.setBlockIdActive(isParentSynced ? parentId : id);
      }

      // if request has isSelected to true but it does not have focus, that's an error - wipe out selection
      if (isSelected && !hasFocus) {
        this.selectionMenuContext = {};
        selection.hideSelectionMenu(this);
        return;
      }

      if (isSelected) {
        if (!this.canEdit) return;
        // check if codeSelected.trim().length > 0
        if (codeSelected.trim().length === 0) {
          this.selectionMenuContext = context;
          return;
        }

        // update context immediately
        this.selectionMenuContext = context;
        // if selection already showing, return
        // if (this.showingSelectionMenu) return;
        // set showingSelectionMenu to true and show selection
        const payload = {
          head: coords,
          coords,
          codeSelected,
          from,
          to,
          codeFirst: context.codeFirst ?? '',
          codeSecond: context.codeSecond ?? '',
          pageType: this.pageObject(this.pageId).pageType,
          id, // id of the selected component
        };
        this.emitter.emit('show-selection-menu', payload);
        this.showingSelectionMenu = true;
        this.showingSyncedBlockMenu = false;
        this.selectionMenuContext = context;
        return;
      }

      // Note: This code is responsible for rendering the menu for synced blocks
      // coords is coming from request.context - request is the object sent by the emitter from Code.vue
      if (isParentSynced && hasFocus) return;

      this.selectionMenuContext = {};
      selection.hideSelectionMenu(this);
    },
    async addNewDefaultComponentAfter(index) {
      if (index == null) return null;
      const codeSecondId = await this.createEmptyRichTextPage({ parentId: this.pageId });
      const tempBlocks = cloneDeep(this.blocks);
      const newIdx = index + 1;
      this.addToLayoutComponent(this.pageId, codeSecondId, newIdx);
      // tempBlocks.splice(newIdx, 0, codeSecondId);

      // this.$store.dispatch('modernPages/updateContains', { pageId: this.pageId, contains: tempBlocks });
      await nextTick();
      await helpers.sleep(50); // need a better to way to know when the component has finished rendering - so we can send a take focus event to it
      this.setBlockIdActive(codeSecondId);
      mouseHandlers.handleScroll(this, newIdx);
      return codeSecondId;
    },
    async handleDidSelectContextMenuAction(request) {
      if (request.originId !== this.pageId) return;
      const { contextMenuBlockId, cellIdList, action } = request;
      request.pageId = this.pageId;
      let indices = cellIdList.map((x) => this.blocks.indexOf(x));
      indices = indices.filter((x) => x >= 0);
      request.indices = indices;
      if (action === 'addAbove') {
        await this.addNewDefaultComponentAfter(indices[0] - 1);
        return;
      }
      if (action === 'addBelow') {
        await this.addNewDefaultComponentAfter(indices[0]);
        return;
      }
      if (action === 'addComment') {
        const rect = document.querySelector(`*[data-block-id="${this.blocks[indices[0]]}"]`).getBoundingClientRect();
        setTimeout(() => { mouseHandlers.showCommentInput(this, rect.left, rect.top, this.blocks[indices[0]]); }, 0);
        return;
      }
      if (action === 'delete') {
        if (cellIdList.length > 0 && this.blockSelections[cellIdList[0]]) {
          this.$store.dispatch('editor/setBlockDeletions', this.blockSelections);
          this.$store.dispatch('editor/resetBlockSelections');
        } else {
          this.$store.dispatch('editor/setBlockDeletions', Object.fromEntries(cellIdList.map((cellId) => [cellId, true])));
        }
        return;
      }
      if (action === 'duplicate') {
        if (cellIdList.length > 0 && this.blockSelections[cellIdList[0]]) {
          const blocksToDuplicate = Object.keys(this.blockSelections);
          const blocksInRootLayout = blocksToDuplicate.map((blockId) => {
            const parent = this.pageObject(this.moveUpParents(blockId, 1));
            return this.moveUpParents(blockId, parent.properties.config?.depth ?? 0);
          });
          const rootLayoutId = this.moveUpParents(this.pageId, this.depth);
          const rootLayoutBlocks = this.pageObject(rootLayoutId).properties?.contains ?? [];
          const bottommostIndex = Math.max(...blocksInRootLayout.map((id) => rootLayoutBlocks.indexOf(id)));
          const newBlockSelections = {};
          blocksToDuplicate.forEach(async (blockId, i) => {
            const newPageId = await this.$store.dispatch('modernPages/duplicatePage', { pageId: blockId });
            this.addToLayoutComponent(rootLayoutId, newPageId, bottommostIndex + i + 1);
            newBlockSelections[newPageId] = true;
          });
          this.$store.dispatch('editor/setBlockSelections', newBlockSelections);
        } else {
          await componentHandlers.duplicateComponents(this, cellIdList);
        }
        return;
      }
      if (action === 'run_this') {
        await commandHandlers.runMultipleBlocks(this, cellIdList);
        return;
      }
      if (action === 'run_from_top_to_this') {
        const cellId = cellIdList[0];
        // console.log(cellId, cellIdList);
        let cellIdsToRun = this.blocks.slice(0, this.blocks.indexOf(cellId));
        cellIdsToRun = [...cellIdsToRun, ...cellIdList];
        await commandHandlers.runMultipleBlocks(this, cellIdsToRun);
        return;
      }
      if (action === 'run_from_this_to_bottom') {
        const cellId = cellIdList[0];
        const cellIdsToRun = this.blocks.slice(this.blocks.indexOf(cellId));
        await commandHandlers.runMultipleBlocks(this, cellIdsToRun);
        return;
      }

      if (action === 'switchRichTextType') {
        const cellId = cellIdList[0];
        componentHandlers.switchRichTextType(this, cellId);
        return;
      }

      if (action === 'copy') {
        helpers.copyText(this.codeForPageAggregate(cellIdList[0]) ?? '');
        return;
      }
    },
    async handlePressedKeys(request) {
      const { id, keyCode } = request;

      let reprId = id;
      // if id is not available in blocks array, check if its parent is available
      // if not, we just return immediately
      // if parent is available, then we set reprId to parent id
      if (!this.blocks.includes(id)) {
        if (!this.blocks.includes(this.pageObject(id).parentId)) return;
        reprId = this.pageObject(id).parentId;
      }

      request.reprId = reprId;

      if (keyCode === 'Slash' || keyCode === '/') {
        keyHandlers.handleSlash(this, request);
        return;
      }

      if (keyCode === 'Cmd-C') {
        keyHandlers.handleCmdC(this, request);
        return;
      }

      if (keyCode === 'Shift-Enter') {
        await keyHandlers.handleShiftEnter(this, request);
        return;
      }

      if (keyCode === 'Escape') {
        await keyHandlers.handleEscape(this, request);
        return;
      }

      if (keyCode === 'Enter') {
        keyHandlers.handleEnter(this, request);
        return;
      }

      if (keyCode === 'Backspace') {
        // await keyHandlers.handleBackspace(this, request);
        return;
      }

      if (keyCode.length === 1) {
        keyHandlers.handleSingleChar(this, request);
        return;
      }
    },
    clickedOutside() {
    },
    shouldStopMouseEventPropagation(idx) {
      // const isTable = this.pageObject(this.blocks[idx])?.pageSubtype === 'table';
      // return !isTable;
      return false;
    },
    hideSlashHelper(executed = false) {
      this.emitter.emit('hide-command-window');
      this.showingSlashHelper = false;
      if (executed) {
        this.emitter.emit('replace-code', { id: this.slashHelperContext.id, searchTerm: this.searchTermInCommandPopup });
      }
    },
    showingCommandWindow() {
      this.showingSlashHelper = true;
    },
    hidingCommandWindow() {
      this.showingSlashHelper = false;
    },
    async createEmptyRichTextPage({ pageId, parentId, ...other }) {
      const content = [
        {
          type: 'paragraph',
        },
      ];
      const embedProps = {
        outputs: {
          md: {
            type: 'doc',
            content,
          },
          keys: [],
          textType: 'text', // text, h1, h2, h3, callout
        },
      };
      const result = await this.$store.dispatch('modernPages/createPage', { pageId, parentId, pageType: 'embed', pageSubtype: 'md', properties: { ...embedProps }, ...other });
      return result;
    },
  },
  async mounted() {
    this.$store.dispatch('editor/resetBlockSelections');
  },
  async created() {
    this.emitter.on('pressed-keys', this.handlePressedKeys);
    this.emitter.on('showing-command-window', this.showingCommandWindow);
    this.emitter.on('hiding-command-window', this.hidingCommandWindow);
    this.emitter.on('did-select-contextmenu-action', this.handleDidSelectContextMenuAction);
    // await lifeCycleFunctions.mountEditor(this);
  },
  async beforeUnmount() {
    this.emitter.off('pressed-keys', this.handlePressedKeys);
    this.emitter.off('showing-command-window', this.showingCommandWindow);
    this.emitter.off('hiding-command-window', this.hidingCommandWindow);
    this.emitter.off('did-select-contextmenu-action', this.handleDidSelectContextMenuAction);
    await lifeCycleFunctions.beforeUnmountLayout(this);
  },
  unmounted() {
  },
};
</script>
