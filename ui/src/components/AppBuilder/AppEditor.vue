<template>
  <div
    ref="modernEditor"
    :style="containerStyle"
    tabindex="-1"
    @dragover="handleDragOver($event)"
    @dragleave="handleDragLeave($event)"
    @mouseup="handleMouseUpOnModernEditor"
    @mousemove="handleMouseMoveOnModernEditor"
    @mousedown="handleMouseDownOnModernEditor"
    @mouseleave.stop="handleMouseLeaveOnModernEditor"
    v-click-outside="clickedOutside"
  >
    <LoaderCircle
      v-if="showLoader"
      :size="20"
    />
    <template v-else>
      <Layout
        ref="rootLayout"
        :pageId="pageId"
        flexDirection="column"
      />
      <Highlighter
        :getElements="() => nestedBlockElements"
        @highlightstart="handleHighlightStart"
        @highlight="handleHighlight"
        @highlightend="handleHighlightEnd"
        highlightAreaId="scroller"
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

import { mapState, mapGetters } from 'vuex';
import { cloneDeep, uniq } from 'lodash';
import { nextTick } from 'vue';

import * as helpers from '@/helpers/commonFunctions';
import * as tableFunctions from '@/helpers/tableFunctions';

import * as logger from '@/utilities/logger';
import * as constants from '@/utilities/constants';

import * as directives from '@/helpers/directives';

import LoaderCircle from '@/components/Common/LoaderCircle.vue';
import Layout from '@/components/AppBuilder/Layout.vue';
import Highlighter from '@/components/Common/Highlighter.vue';

import * as selection from '@/logic/editorHelpers/selection';
import * as outputFunctions from '@/logic/editorHelpers/outputFunctions';
import * as lifeCycleFunctions from '@/logic/editorHelpers/lifeCycleFunctions';
import * as codeBlockFunctions from '@/logic/editorHelpers/codeBlockFunctions';
import * as commands from '@/logic/editorHelpers/commands';
import * as embeds from '@/logic/editorHelpers/embeds';
import * as templates from '@/logic/editorHelpers/templates';
import * as componentHandlers from '@/logic/editorHelpers/componentHandlers';
import * as mouseHandlers from '@/logic/editorHelpers/mouseHandlers';
import * as workspace from '@/logic/editorHelpers/workspace';
import * as keyHandlers from '@/logic/editorHelpers/keyHandlers';
import * as commandHandlers from '@/logic/editorHelpers/commandHandlers';

export default {
  setup() {
    return {};
  },
  props: {
    pageId: {
      type: String,
    },
  },
  components: {
    LoaderCircle,
    Layout,
    Highlighter,
  },
  inject: ['global', 'socketEditor', 'theme'],
  emits: ['runcode', 'interrupt-kernel', 'restart-kernel', 'restart-user-pod', 'runcode-auto-complete'],
  directives: {
    'click-outside': directives.clickOutside,
  },
  data() {
    return {
      tag: 'editor',
      mousePressed: false,
      ignoreClickOnModernEditor: false,
      mousePressBeganAt: -1,
      intervalId: null,
      loadingContent: true,
      itemRefs: [],
      currentSelectedDropIns: [],
      selectionMenuContext: {},
      paddingTop: 20, // this is used in click offset and container style
      defaultContainerStyle: {
        flexShrink: '0',
        flexGrow: '1',
        maxWidth: '100%',
        // display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        fontSize: '0.875rem',
        lineHeight: '1.5',
        paddingLeft: 'calc(96px + env(safe-area-inset-left))',
        paddingRight: 'calc(96px + env(safe-area-inset-right))',
        paddingBottom: '80px',
        paddingTop: '20px',
        position: 'relative',
      },
      innerEmptyStyle: {
        height: '100%',
        width: '100%',
      },
    };
  },
  computed: {
    hasRunId() {
      return this.runId != null;
    },
    showLoader() {
      return this.loadingContent || this.pullingDataForPage(this.pageId);
    },
    socketConnected() {
      return this.socketEditor.state.connected;
    },
    socketData() {
      return this.socketEditor.state.data;
    },
    room() {
      if (this.currPage) {
        return this.currPage.pageId;
      }
      return '';
    },
    keyOverride() {
      // tells blocks when to override keys
      return this.showingSlashHelper || this.showingSelectionMenu || this.showingContextList;
    },
    flipPosition() {
      return {
        top: 'bottom',
        bottom: 'top',
      };
    },
    page() {
      return this.pageObject(this.pageId, this.runId);
    },
    blocks() {
      return this.page?.properties?.contains ?? [];
    },
    nestedBlocks() {
      return this.getNestedBlocks();
    },
    nestedBlockElements() {
      return this.nestedBlocks.map((blockId) => this.getElementFromBlockId(blockId));
    },
    isWideScreen() {
      return this.global.state.isWideScreen;
    },
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        ...this.mixinWidthStyle,
        paddingTop: `${this.paddingTop}px`,
        width: this.isWideScreen ? '100%' : '900px',
        // width: '100%',
      };
    },
    draggableStyle() {
      return {
        ...this.containerStyle,
        padding: '0px',
      };
    },
    isFile() {
      if (this.currPage == null) return false;
      return this.currPage.pageType === 'file';
    },
    canEdit() {
      return this.permissions.code.edit;
    },
    canRun() {
      return this.permissions.code.run && !this.hasRunId;
    },
    annotationsObj() {
      return this.annotations(this.currPage?.pageId);
    },
    contentChanged() {
      return this.codeChanged || this.commentChanged;
    },
    ...mapGetters('apiStore', ['defaultApiTemplate']),
    ...mapGetters('blocks', ['getCodeBlockByID']),
    ...mapGetters('codeEnv', ['currentVarsFlag', 'varDataFrameList', 'inputsInPage']),
    ...mapGetters('data', ['dataIdToImport']),
    ...mapGetters('editor', ['editorInModal', 'editorHasFocus', 'isShowingParamDocs', 'blockIdActive', 'blockSelections', 'blockDeletions']),
    ...mapGetters('editor', ['showingLineNumbers', 'editorSmallText']),
    ...mapGetters('editor', ['autoCompleteListFromJupyter', 'wordList']),
    ...mapGetters('editor', ['dragBlockId', 'dragStatus']),
    ...mapGetters('misc', ['searchTermInContextList', 'searchTermInCommandPopup', 'blockRunStatus']),
    ...mapGetters('misc', ['outputView', 'showingMentionList', 'showingContextList', 'contextListContext', 'showingNotification']),
    ...mapGetters('models', ['allModels']),
    ...mapGetters('modernPages', ['currAnchor', 'currPage', 'rootPageByType', 'inputId']),
    ...mapGetters('modernPages', ['currPageId', 'pageObject', 'contains', 'outputs']),
    ...mapGetters('modernPages', ['annotations', 'configArray', 'configObject']),
    ...mapGetters('modernTables', ['tableInfo', 'views', 'headersFromTableDock', 'headerIDsFromTableDock']),
    ...mapGetters('modernTables', ['chartInfoVuex', 'chartOptions', 'chartType', 'chartTypeOption']),
    ...mapGetters('user', ['userData']),
    ...mapState(['user', 'modernPages']),
    ...mapGetters('modernPages', ['allComponents', 'getCodeForDataIdPages']),
    ...mapGetters('modernPages', ['codeForPageAggregate', 'pullingDataForPage', 'codeCalcForPage']),
  },
  watch: {
    async blockDeletions(newVal) {
      await this.deleteNestedBlocks(this.pageId, newVal);
      if (this.blocks.length === 0) {
        this.addNewCodeComponentAfter(-1);
      }
    },
    async dataIdToImport(id) {
      if (this.pageId !== this.currPage?.pageId) return;
      if (id === '') return;

      // cleanup the code that was typed to search
      this.emitter.emit('replace-code', { id: this.slashHelperContext.id, searchTerm: this.searchTermInContextList, fromSlashHelper: false });

      let codeData;
      let directDF = false;

      // id starsWith _ means this is an existing data frame already in memory
      if (id.startsWith('_')) {
        codeData = id.slice(1);
        directDF = true;
      } else {
        // id does not start with _, this means it is a data page ID
        codeData = this.getCodeForDataIdPages(id);
      }

      // clean up the dataIdToImprt and searchTerm props
      this.$store.dispatch('data/setDataIdToImport', '');
      this.$store.dispatch('misc/setSearchTerm', '');

      // codeData will be null if there is some error in reading the data ID info on our side
      // if (codeData == null || codeData === '') return;

      // for cases where specific data page is being imported, we retrieved the full page object
      // if it is not of file upload type, we return
      if (!directDF) {
        const dataPageObject = this.pageObject(id);
        if (dataPageObject == null) return;
        const subtype = dataPageObject.pageSubtype;
        if (subtype != null && subtype !== constants.DATA_CONFIG_FILE_UPLOAD) {
          // we assume the data page is sql compatible - that's not always true
          // DEBT - will need more nuanced handling here
          // await embeds.createSQL(this, id);
          if (subtype === constants.DATA_CONFIG_MONGODB) {
            await embeds.createJSON(this, id);
            return;
          }
          if (subtype === constants.DATA_CONFIG_POSTGRES || subtype === constants.DATA_CONFIG_SNOWFLAKE) {
            await embeds.createSQL(this, id);
            return;
          }
          embeds.pasteCodeForDataSource(this, id);
          return;
        }
      }

      const { codeFirst, codeSecond } = this.slashHelperContext;
      const componentId = await componentHandlers.createOutput(this, { code: codeData, pageSubtype: this.outputView, fromDolphynComponent: true });

      let codeSecondId = null;

      // add the second code (it's an empty component) only if we are at the end
      if (componentHandlers.nearTheEnd(this, this.slashHelperContext.id) && componentHandlers.allowEmptyCodeIfNearTheEnd()) {
        codeSecondId = await this.createEmptyRichTextPage({ parentId: this.pageId });
      }

      componentHandlers.addNewComponent(this, { codeFirst, codeFirstId: this.slashHelperContext.id, codeSecondId, componentId, deleteCodeFirst: true });
      await this.runCode(codeData, componentId);
      await nextTick();

      const componentIdx = this.blocks.indexOf(componentId);
      mouseHandlers.handleScroll(this, componentIdx, { block: 'center' });
    },
    blocks: {
      deep: true,
      handler() {
        this.mousePressBeganAt = -1;
      },
    },
  },
  methods: {
    getNestedBlocks(id = this.pageId) {
      const nestedBlocks = [];
      const blocks = this.pageObject(id)?.properties?.contains ?? [];
      blocks.forEach((blockId) => {
        const block = this.pageObject(blockId);
        if (block.pageType === 'layout') {
          nestedBlocks.push(...this.getNestedBlocks(blockId));
        } else {
          nestedBlocks.push(blockId);
        }
      });
      return nestedBlocks;
    },
    async deleteNestedBlocks(id, deletionBlocks) {
      const layout = this.$refs.rootLayout;
      const blocks = this.pageObject(id).properties?.contains ?? [];
      blocks.forEach((blockId) => {
        const block = this.pageObject(blockId);
        if (block.pageType === 'layout') {
          this.deleteNestedBlocks(blockId, deletionBlocks);
          const blocksInLayout = block?.properties?.contains ?? [];
          if (blocksInLayout.length <= 1) {
            if (blocksInLayout.length === 1 && this.pageObject(blocksInLayout[0]).pageType === 'layout') {
              layout.unwrapLayoutComponent(blocksInLayout[0]);
            }
            layout.unwrapLayoutComponent(blockId);
          }
        } else if (deletionBlocks[blockId]) {
          layout.removeFromLayoutComponent(id, blockId);
        }
      });
    },
    getElementFromBlockId(id) {
      return document.querySelector(`*[data-block-id="${id}"]`);
    },
    getNestedBlocksWithinHeight(event) {
      const nestedBlocks = this.nestedBlocks;
      const withinHeightBlocks = [];
      nestedBlocks.forEach((blockId) => {
        const rect = this.getElementFromBlockId(blockId)?.getBoundingClientRect();
        if (rect == null) return;
        if (event.y >= rect.top && event.y <= rect.bottom) {
          withinHeightBlocks.push({
            id: blockId,
            x: rect.left,
          });
        }
      });
      return withinHeightBlocks;
    },
    getHoveredNestedBlockId(event) {
      const withinHeightBlocks = this.getNestedBlocksWithinHeight(event);
      let minDistanceByX = Infinity;
      let focusedBlockId = null;
      withinHeightBlocks.forEach((block) => {
        const distanceByX = Math.abs(event.x - block.x);
        if (distanceByX < minDistanceByX) {
          focusedBlockId = block.id;
          minDistanceByX = distanceByX;
        }
      });
      return focusedBlockId;
    },
    getFocusedNestedBlockId(event) {
      const distanceFromEdge = (edge) => {
        let mouseX = event.x;
        let mouseY = event.y;
        let x1 = edge.x1;
        let x2 = edge.x2;
        let y = edge.y1;
        if (Math.abs(edge.x1 - edge.x2) < 0.1) {
          [mouseX, mouseY] = [mouseY, mouseX];
          x1 = edge.y1;
          x2 = edge.y2;
          y = edge.x1;
        }
        if (x1 <= mouseX && mouseX <= x2) {
          return Math.abs(mouseY - y);
        }
        return Math.min(helpers.distance(x1, y, mouseX, mouseY), helpers.distance(x2, y, mouseX, mouseY));
      };
      const nestedBlocks = this.nestedBlocks;
      let minDist = Infinity;
      let closestBlockId;
      nestedBlocks.forEach((blockId) => {
        const rect = this.getElementFromBlockId(blockId)?.getBoundingClientRect();
        if (!rect) {
          return;
        }
        ['top', 'bottom'].forEach((direction) => {
          const verticalEdge = {
            x1: rect.left,
            x2: rect.right,
            y1: rect[direction],
            y2: rect[direction],
          };
          const dist = distanceFromEdge(verticalEdge);
          if (dist < minDist) {
            minDist = dist;
            closestBlockId = blockId;
          }
        });
        ['left', 'right'].forEach((direction) => {
          const horizontalEdge = {
            x1: rect[direction],
            x2: rect[direction],
            y1: rect.top,
            y2: rect.bottom,
          };
          const dist = distanceFromEdge(horizontalEdge);
          if (dist < minDist) {
            minDist = dist;
            closestBlockId = blockId;
          }
        });
      });
      return closestBlockId;
    },
    setBlockIdActive(blockId, direction = 'top') {
      if (this.blockIdActive !== blockId) {
        this.$store.dispatch('editor/setFocusDirection', direction);
        this.$store.dispatch('editor/setBlockIdActive', blockId);
      }
    },
    handleMouseLeaveOnModernEditor(event) {
      this.$store.dispatch('editor/setHoverBlockId', null);
    },
    handleMouseUpOnModernEditor(event) {
      mouseHandlers.handleMouseUpOnModernEditor(this, event);
      const focusedBlockId = this.getFocusedNestedBlockId(event);
      this.setBlockIdActive(focusedBlockId, 'direct');
    },
    handleMouseDownOnModernEditor() {
      this.$store.dispatch('editor/resetBlockSelections');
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

      // Show drag and plus icons on elements which the mouse is within the height, and if there are multiple, show the one with the closest x value
      mouseHandlers.handleMouseMoveOnModernEditor(this, event);
      const focusedBlockId = this.getHoveredNestedBlockId(event);
      this.$store.dispatch('editor/setHoverBlockId', focusedBlockId);
    },
    // Edge cases for draggability
    handleDragOver(evt) {
      if (!this.dragBlockId) return;
      const rootLayout = this.$refs.rootLayout.$el;
      const rootLayoutRect = rootLayout.getBoundingClientRect();
      let dropDirection;
      if (evt.clientY < rootLayoutRect.top) {
        dropDirection = 'top';
      } else if (evt.clientY > rootLayoutRect.bottom) {
        dropDirection = 'bottom';
      } else if (evt.clientX < rootLayoutRect.left) {
        dropDirection = 'left';
      } else if (evt.clientX > rootLayoutRect.right) {
        dropDirection = 'right';
      } else {
        return;
      }
      this.$store.dispatch('editor/setDropDirection', dropDirection);
      const children = Array.from(rootLayout.children);
      const result = [];
      children.forEach((c) => {
        const rect = c.getBoundingClientRect();
        result.push(rect.top ?? 0);
      });
      let i = 0;
      while (i + 1 < result.length && evt.clientY > result[i + 1]) {
        i += 1;
      }
      this.$store.dispatch('editor/setDropBlockId', (this.page?.properties?.contains ?? [])[i]);
    },
    handleDragLeave(evt) {
      if (evt.clientX === 0 && evt.clientY === 0) return;
      const modernEditorRect = this.$refs.modernEditor.getBoundingClientRect();
      if (evt.x <= modernEditorRect.left || evt.x >= modernEditorRect.right || evt.y <= modernEditorRect.top || evt.y >= modernEditorRect.bottom) {
        this.$store.dispatch('editor/setDropBlockId', null);
      }
    },
    handleHighlightStart() {
    },
    handleHighlight(elements) {
      this.$store.dispatch('editor/setBlockSelections', Object.fromEntries(elements.map((e) => [e.getAttribute('data-block-id'), true])));
    },
    handleHighlightEnd() {
      this.$parent.$el.addEventListener('mousedown', this.handleRemoveBlockSelection, { once: true });
    },
    clickedOutside() {
      if (this.contextListContext === 'EditorRightClick') return;
      this.mousePressBeganAt = -1;
      this.setBlockIdActive(null);
    },
    shouldStopMouseEventPropagation(idx) {
      const isTable = this.pageObject(this.blocks[idx])?.pageSubtype === 'table';
      return !isTable;
    },
    // from Editor.vue
    async runCode(code, id) {
      if (!this.canRun && !this.codeRunRequestedFromInput) return;
      if (this.currPage == null) return;

      // emitting runcode event, initiating variable state update
      const tempObj = { code, id };
      this.$emit('runcode', tempObj);
      this.codeChanged = true;
      this.emitter.emit('get-current-variables-in-kernel', { pageId: this.pageId });
    },
    hidePopupInOverlay() {
      this.hideRelevantPopup();
    },
    isEqual(a, b) {
      if (a.line === b.line && a.ch === b.ch) return true;
      return false;
    },
    async setupDataView(opIncoming, id) {
      this.emitter.emit('get-current-variables-in-kernel', { pageId: this.pageId });

      const codeForTable = this.pageObject(id).properties.code ?? '';

      const table = tableFunctions.createElementFromHTML(opIncoming.data.html);
      const dataArray = tableFunctions.tableToArrays(table);
      const extractedInfo = tableFunctions.extractFromTableData(dataArray); // types, totalRows, columnNames
      const rowsAndColumns = tableFunctions.getRowColumnCountFromHTML(opIncoming.data.html);

      let { totalRows } = rowsAndColumns;
      if (totalRows === -1) {
        totalRows = extractedInfo.totalRows;
      }
      let dfName = null;
      let manual = true;

      const isDisplayOnly = !(this.pageObject(id).properties.fromDolphynComponent);
      // console.log(this.pageObject(id).properties);
      if (!isDisplayOnly) {
        dfName = codeForTable.split('\n').slice(-1)[0].split('.')[0];
        manual = false;
      }
      // getting dfname by parsing code for this table
      if (dfName == null) {
        const codeLines = codeForTable.split('\n');
        const onlyCodeLines = helpers.getOnlyCodeLines(codeLines);
        dfName = onlyCodeLines.slice(-1)[0];
        // just in case df name still has a . access
        dfName = dfName.split('.')[0];
      }

      // setting up origin of table/chart
      const origin = {
        source: 'dolphyn',
      };
      if (manual) {
        origin.source = 'manual';
      }

      const dataObj = {
        id,
        parentId: this.currPage.pageId,
        dataArray,
        codeForTable,
        codeForTableOperations: '',
        rawString: opIncoming.data.plain,
        headerType: extractedInfo.types,
        totalRows,
        dfName,
        origin,
      };
      await this.$store.dispatch('modernTables/updateOutputAsTable', dataObj);

      if (this.outputView !== '') {
        opIncoming.data.view = this.outputView;
      } else {
        opIncoming.data.view = 'table';
      }
      this.$store.dispatch('misc/setOutputView', '');

      if (opIncoming.data.view === 'chart') {
        // console.log('updating data if for chart');
        // console.log({ id, name: codeForTable, parentId: this.pageId });
        this.$store.dispatch('modernTables/updateDataIdForChart', { id, name: codeForTable, parentId: this.pageId });
      }

      this.emitter.emit('run-df-info', { pageId: this.pageId, dataId: id, dfName, manual });

      // this.$store.dispatch('modernTables/setPropertyForTable', { id, name: 'totalRows', value: totalRows });
      // this.$store.dispatch('modernTables/forceTableStateUpdate', { id });
    },
    async handleAddCodeFromComponent(result) {
      if (result.pageId !== this.pageId) return;
      const { code } = result;
      const { componentId } = result;

      // check if component even exists
      const idx = this.blocks.indexOf(componentId);
      if (idx === -1) return;

      // check if next component is a code component
      // const newFlag = componentHandlers.checkIfNextIdIsOfGivenType(this, componentId, 'code', 'next');
      const newFlag = false; // we always create a second code.vue
      if (newFlag) {
        // if yes, add codeSecond to the beginnign of that code component
        // const codeSecondId = this.blocks[idx + 1];
        // this.emitter.emit('add-code-to-editor', { id: codeSecondId, code, pos: 0 });
        return;
      }
      // if not, create a new Code.vue with codeSecond
      const codeSecondId = await this.createEmptyRichTextPage({ parentId: this.pageId });
      const tempBlocks = cloneDeep(this.blocks);
      tempBlocks.splice(idx + 1, 0, codeSecondId);
      this.$store.dispatch('modernPages/updateContains', { pageId: this.pageId, contains: tempBlocks });
      await nextTick();
      // this.setBlockIdActive(codeSecondId, 'bottom');
      mouseHandlers.handleScroll(this, this.blocks.indexOf(codeSecondId));
    },
    async addDataQueryEmbed(request) {
      // console.log('inside addDataQueryEmbed');
      // console.log(request);
      const { sourceId, df } = request;
      if (request.pageId !== this.pageId) return;
      if (this.pageObject(sourceId) == null) return;
      if (df != null) {
        const code = request?.code ?? df;
        await embeds.createTablePure(this, { sourceId, code, composite: request.composite, query: request.query });
        return;
      }
      const subtype = this.pageObject(sourceId).pageSubtype;
      if (subtype === constants.DATA_CONFIG_MONGODB) {
        await embeds.createJSONPure(this, sourceId);
        return;
      }
      if (subtype === constants.DATA_CONFIG_POSTGRES || subtype === constants.DATA_CONFIG_SNOWFLAKE) {
        await embeds.createSQLPure(this, sourceId);
        return;
      }
      if (subtype === constants.DATA_CONFIG_FILE_UPLOAD) {
        await embeds.createTablePure(this, { sourceId, code: this.getCodeForDataIdPages(sourceId) ?? '' });
        return;
      }

      await this.handleAddCodeFromComponent({
        pageId: this.pageId,
        code: this.getCodeForDataIdPages(sourceId) ?? '',
        componentId: sourceId,
      });
    },
    handleRemoveBlockSelection(request) {
      this.$store.dispatch('editor/resetBlockSelections');
      this.mousePressBeganAt = -1;
    },
    async addNewAddCodeComponent(request) {
      if (request.pageId !== this.pageId) return;
      const idx = componentHandlers.getIndexForBlock(this, request.id, request.slotId);
      if (idx === -1) return;
      const codeSecondId = await this.createEmptyRichTextPage({ parentId: this.pageId });
      const tempBlocks = cloneDeep(this.blocks);

      let { incrementIndex } = request;
      incrementIndex = incrementIndex ?? 0;
      const newIdx = idx + 1 + incrementIndex;
      tempBlocks.splice(newIdx, 0, codeSecondId);

      this.$store.dispatch('modernPages/updateContains', { pageId: this.pageId, contains: tempBlocks });
      await nextTick();
      await helpers.sleep(50); // need a better to way to know when the component has finisghed rendering - so we can send a take focus evejt to it
      this.setBlockIdActive(codeSecondId);
      mouseHandlers.handleScroll(this, newIdx);
      this.ignoreClickOnModernEditor = true;
    },
    handleDeleteComponent(request) {
      if (request.pageId !== this.pageId) return;

      const idx = componentHandlers.getIndexForBlock(this, request.id, request.slotId);
      if (idx === -1) return;

      let { otherIds } = request;
      otherIds = otherIds ?? [];

      request.indices = [idx];

      otherIds.forEach((oId) => {
        request.indices.push(componentHandlers.getIndexForBlock(this, oId, 0));
      });

      componentHandlers.deleteComponentsByIndex(this, request);
    },
    async handleRunCell(request) {
      if (request.pageId !== this.pageId) return;
      const idx = componentHandlers.getIndexForBlock(this, request.id, request.slotId);
      if (idx === -1) return;
      const codeFirst = this.codeForPageAggregate(request.id);
      const codeSecond = '';
      const context = { codeFirst, codeSecond, codeSelected: codeFirst };
      const keyCode = 'Shift-Enter';
      request.context = context;
      request.keyCode = keyCode;
      await this.handlePressedKeys(request);
    },
    async handlePressedKeys(request) {
      const { id, keyCode } = request;

      let reprId = id;
      // if id is not available in blocks array, check if its parent is available
      // if not, we just return immediately
      // if parent is available, then we set reprId to parent id
      const nestedBlocks = this.nestedBlocks;
      if (!nestedBlocks.includes(id)) {
        if (!nestedBlocks.includes(this.pageObject(id).parentId)) return;
        reprId = this.pageObject(id).parentId;
      }

      request.reprId = reprId;

      if (keyCode === 'Slash' || keyCode === '/') {
        // keyHandlers.handleSlash(this, request);
        return;
      }

      if (keyCode === 'Cmd-M') {
        await keyHandlers.handleCmdM(this, request);
        return;
      }

      if (keyCode === 'Cmd-C') {
        // keyHandlers.handleCmdC(this, request);
        return;
      }

      if (keyCode === 'Cmd-A') {
        keyHandlers.handleCmdA(this, request);
        return;
      }

      if (keyCode === 'Shift-Enter') {
        // await keyHandlers.handleShiftEnter(this, request);
        return;
      }

      if (keyCode === 'Escape') {
        // await keyHandlers.handleEscape(this, request);
        return;
      }

      if (keyCode === 'ArrowUp' || keyCode === 'ArrowLeft') {
        if (nestedBlocks.includes(this.blockIdActive)) {
          const newBlockId = nestedBlocks[Math.max(0, nestedBlocks.indexOf(this.blockIdActive) - 1)];
          this.$store.dispatch('editor/setBlockIdActive', newBlockId);
        }
        return;
      }

      if (keyCode === 'ArrowDown' || keyCode === 'ArrowRight') {
        if (nestedBlocks.includes(this.blockIdActive)) {
          const newBlockId = nestedBlocks[Math.min(nestedBlocks.length - 1, nestedBlocks.indexOf(this.blockIdActive) + 1)];
          this.$store.dispatch('editor/setBlockIdActive', newBlockId);
        }
        return;
      }

      if (keyCode === 'Enter') {
        // keyHandlers.handleEnter(this, request);
        return;
      }

      if (keyCode === 'Backspace') {
        await keyHandlers.handleBackspace(this, request);
        return;
      }

      if (keyCode.length === 1) {
        // keyHandlers.handleSingleChar(this, request);
        return;
      }
    },
    async handleDidSelectTableSource(request) {
      if (request.parentId !== this.pageId) return;
      const { originId, value, view } = request;
      // originId is the Table Id
      // value is the page Id of the source
      // if it starts with _ -> it's a dataframe in memory
      // otherwise it's the pageId
      if (view == null) return;
      await this.$store.dispatch('misc/setOutputView', view);

      let code = '';
      // extract code and run it
      if (value.startsWith('_')) {
        code = value.slice(1);
      } else {
        // id does not start with _, this means it is a data page ID
        code = this.getCodeForDataIdPages(value);
      }
      await this.$store.dispatch('modernPages/updateProperties', {
        pageId: originId,
        properties: {
          code,
        },
        sync: true,
      });
      await this.runCode(code, originId);
    },
    async handleDidClickConfirmationButton(obj) {
      const { context, event, allSelectedBlocks } = obj;
      if (!['DeleteMultipleBlocks'].includes(context)) return;

      this.hideModal(1);

      if (event === 'delete') {
        await componentHandlers.deleteMultipleComponents(this, allSelectedBlocks);
      }
    },
    async handleClickOnPlus({ idInModernEditor }) {
      this.slashHelperContext = { id: idInModernEditor };
      const newPageId = await embeds.markdown(this, 'text', true);
      await helpers.sleep(200);
      this.setBlockIdActive(newPageId, 'bottom');
    },
    async addNewCodeComponentAfter(index) {
      if (index == null) return null;
      const codeSecondId = await this.createEmptyRichTextPage({ parentId: this.pageId });
      const tempBlocks = cloneDeep(this.blocks);
      const newIdx = index + 1;
      tempBlocks.splice(newIdx, 0, codeSecondId);

      this.$store.dispatch('modernPages/updateContains', { pageId: this.pageId, contains: tempBlocks });
      await nextTick();
      await helpers.sleep(50); // need a better to way to know when the component has finished rendering - so we can send a take focus event to it
      this.setBlockIdActive(codeSecondId);
      mouseHandlers.handleScroll(this, newIdx);
      return codeSecondId;
    },
    async createEmptyCodePage({ pageId, parentId, ...other }) {
      const result = await this.$store.dispatch('modernPages/createPage', { pageId, parentId, pageType: 'code', ...other });
      return result;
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
    async handleSlashCommand(request) {
      const { command, fromId, isFromIdEmpty } = request;
      await commandHandlers.dispatchCommands(this, command, fromId, isFromIdEmpty);
    },
    async handleAddFullTable(request) {
      await outputFunctions.addFullTable(this, request);
    },
    async handleUpdateTableWithNewData(request) {
      await outputFunctions.updateTableWithNewData(this, request);
    },
  },
  async created() {
    this.emitter.on('remove-block-selection', this.handleRemoveBlockSelection);
    this.emitter.on('add-data-query', this.addDataQueryEmbed);
    this.emitter.on('delete-component', this.handleDeleteComponent);
    this.emitter.on('run-cell', this.handleRunCell);
    this.emitter.on('did-select-table-source', this.handleDidSelectTableSource);
    this.emitter.on('did-click-confirmation-button', this.handleDidClickConfirmationButton);
    this.emitter.on('slash-command', this.handleSlashCommand);
    this.emitter.on('click-on-plus', this.handleClickOnPlus);
    this.emitter.on('add-full-table', this.handleAddFullTable);
    this.emitter.on('update-table-with-new-data', this.handleUpdateTableWithNewData);
    this.emitter.on('pressed-keys', this.handlePressedKeys);
    this.emitter.on('cursor-activity', this.handleCursorActivity);
  },
  async mounted() {
    // await lifeCycleFunctions.mountEditor(this);
    this.loadingContent = false;
    this.codeChanged = false;
    // this.$store.dispatch('editor/setCommentChanged', false);
    // this.$store.dispatch('notifications/openedPage', this.pageId);

    // if (this.hasRunId) return;

    // lifeCycleFunctions.postMountWork(this);
    console.log(this.pageId);
  },
  async beforeUnmount() {
    this.$store.dispatch('editor/removeFocusState', { pageId: null, userId: this.userData.userId });
    if (this.showingNotification) {
      this.hideNotification();
    }

    if (this.hasRunId) {
      this.$router.push({ path: `/apps/view/${this.pageId}` });
    }

    if (!this.hasRunId) {
      await lifeCycleFunctions.beforeUnmountEditor(this);
      this.$store.dispatch('codeEnv/setCodeEnv', []);
    }

    this.$store.dispatch('modernPages/popStickyMenu');

    this.emitter.off('remove-block-selection', this.handleRemoveBlockSelection);
    this.emitter.off('add-data-query', this.addDataQueryEmbed);
    this.emitter.off('delete-component', this.handleDeleteComponent);
    this.emitter.off('run-cell', this.handleRunCell);
    this.emitter.off('did-select-table-source', this.handleDidSelectTableSource);
    this.emitter.off('did-click-confirmation-button', this.handleDidClickConfirmationButton);
    this.emitter.off('slash-command', this.handleSlashCommand);
    this.emitter.off('click-on-plus', this.handleClickOnPlus);
    this.emitter.off('add-full-table', this.handleAddFullTable);
    this.emitter.off('update-table-with-new-data', this.handleUpdateTableWithNewData);
    this.emitter.off('pressed-keys', this.handlePressedKeys);
    this.emitter.off('cursor-activity', this.handleCursorActivity);
  },
  unmounted() {
  },
};
</script>

<style lang="scss" scoped>
</style>
