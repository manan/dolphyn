<template>
  <div
    :style="containerStyle"
    class="input-container-hybrid"
    v-click-outside="clickedOutside"
    @click="showSchema = true"
    @keydown.esc="showSchema = false"
  >
    <RichTextHybrid
      :style="titleStyle"
      ref="hybrid"
      :md="inputValue"
      tabindex="-1"
      :id="id"
      @drop="handleDrop($event)"
      @dragover="mouseOnText = true"
      @dragleave="mouseOnText = false"
      @mouseleave="mouseOnText = false"
      @change="handleChangeFromRichText($event)"
      :placeholder="placeholder"
      :autofocus="false"
      :isEditable="true"
      :blockActive="showSchema"
      :contentArraySaved="contentArraySaved"
    />
    <div :style="schemaContainerStyle" v-if="showSchema && sourceList.length > 0">
      <HeadingComponent
        :text="headingComponentText"
        :icon="headingComponentIcon"
        :target="headingComponentInfo.target?.name"
        v-if="sourceList.length > 0 && headingComponentInfo.target?.name != null"
      >
        <template v-slot:sourceSwitcher>
          <SourceButton
            :name="headingComponentInfo.target?.name"
            :icon="tableIcon"
            @click="toggleSource($event)"
            style="margin-left: 2px;"
          />
        </template>
        <template v-slot:extra>
          <Button
            :leftIcon="{
              icon: closeIcon,
              isSecondary: true,
            }"
            @click.stop="showSchema = false"
          />
        </template>
      </HeadingComponent>
      <InsertSchemaMenu
        :vProps="vPropsForSchemaMenu"
        @dblclick-on-schema-button="doubleClickOnSchemaButton($event)"
      />
    </div>
  </div>
</template>

<script>
/* eslint-disable no-await-in-loop */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-spread */

import { mapGetters } from 'vuex';

import HeadingComponent from '@/components/Common/HeadingComponent.vue';
import RichTextHybrid from '@/components/Embeds/RichTextHybrid.vue';
import Button from '@/components/Common/Button/Button.vue';
import SourceButton from '@/components/Common/Button/SourceButton.vue';

import * as directives from '@/helpers/directives';
import * as helpers from '@/helpers/commonFunctions';

import closeIcon from '@/assets/icons/icon-close.svg';
import stringIcon from '@/assets/icons/icon-type-string.svg';
import tableIcon from '@/assets/icons/icon-table.svg';

import InsertSchemaMenu from '@/components/Pane/InsertSchemaMenu.vue';

export default {
  name: 'HybridInput',
  components: {
    RichTextHybrid,
    InsertSchemaMenu,
    HeadingComponent,
    Button,
    SourceButton,
  },
  props: {
    modelValue: String,
    hasHelpText: {
      type: Boolean,
      default: false,
    },
    id: String,
    placeholder: {
      type: String,
      default: '',
    },
    contentArraySaved: {
      type: Array,
      default() {
        return [];
      },
    },
    configArraySaved: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  emits: ['update:modelValue', 'update:contentArray', 'update:configArray'],
  directives: {
    'click-outside': directives.clickOutside,
  },
  data() {
    return {
      defaultContainerStyle: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.5',
        borderRadius: '6px',
        padding: '0px 6px',
        cursor: 'text',
        width: '100%',
        fontSize: '14px',
        outline: 'none',
        whiteSpace: 'pre-wrap',
        overflowWrap: 'break-word',
        tabIndex: '-1',
      },
      innerContainerStyle: {
      },
      defaultTitleStyle: {
        fontWeight: '400',
        letterSpacing: '-0.005em',
        lineHeight: '1.2',
        fontSize: '0.875rem',
        whiteSpace: 'pre-wrap',
        userSelect: 'text',
        '-moz-user-select': 'text',
        '-khtml-user-select': 'text',
        '-webkit-user-select': 'text',
        '-o-user-select': 'text',
      },
      inputValue: '',
      mouseOnText: false,
      defaultSchemaContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        position: 'absolute',
        transform: 'translateY(100%)',
        right: '0px',
        left: '0px',
        maxHeight: '40vh',
        borderRadius: '6px',
      },
      showSchema: false,
      closeIcon,
      blockActive: false,
      tableIcon,
      stringIcon,
      headingComponentInfo: {
        target: null,
      },
      configArray: [],
      contentArray: [],
    };
  },
  computed: {
    vPropsForSchemaMenu() {
      return {
        hasBackButton: false,
        hasCloseButton: true,
        backButtonId: null,
        placeholder: 'Search fields...',
        subtitle: 'Object',
        pageId: this.currPageId,
        responseObject: this.responseObjectComputed,
        keys: [],
        minimal: true,
        focused: false,
      };
    },
    responseObjectComputed() {
      if (this.headingComponentInfo.target?.pageId === '_inputs') {
        const simpleVars = this.varList.filter((x) => this.isTypeSimple(x.type)).filter((x) => this.inputsInPage.includes(x.name));
        const simpleVarsKeyValues = [];
        simpleVars.forEach((variable) => {
          simpleVarsKeyValues.push([variable.name, variable.info]);
        });
        const result = Object.fromEntries(simpleVarsKeyValues);
        return result;
      }
      let columns = this.columnsFromTableDock(this.headingComponentInfo.target?.pageId);
      if (columns == null || columns.length === 0) return {};
      columns = columns.slice(1);
      return Object.fromEntries(columns.map((col) => ([col.text, col.id])));
    },
    headingComponentText() {
      if (this.headingComponentInfo.target?.type === 'DataFrame') return 'Fields for';
      return 'List of';
    },
    headingComponentIcon() {
      if (this.headingComponentInfo.target?.type === 'DataFrame') return 'icon-view-table';
      return 'icon-variable-explorer';
    },
    containerStyle() {
      let boxShadow = this.boxShadow;
      if (this.mouseOnText) {
        boxShadow = this.blueFocus;
      }
      return {
        ...this.defaultContainerStyle,
        boxShadow,
      };
    },
    boxShadow() {
      return this.appTheme.inputBoxShadow;
    },
    blueFocus() {
      const blueShadowOne = this.rgbWithOpacity(this.appTheme.palette.primary[500], 0.7);
      const blueShadowTwo = this.rgbWithOpacity(this.appTheme.palette.primary[500], 0.4);

      return `${blueShadowOne} 0px 0px 0px 1px inset, ${blueShadowTwo} 0px 0px 0px 2px`;
    },
    titleStyle() {
      return {
        ...this.defaultTitleStyle,
        color: this.appTheme.palette.neutral[900],
        width: '100%',
      };
    },
    schemaContainerStyle() {
      let bottom = '-6px';

      if (this.hasHelpText) bottom = '-24px';

      return {
        ...this.defaultSchemaContainerStyle,
        background: this.appTheme.palette.neutral[0],
        boxShadow: this.appTheme.popupBoxShadow,
        bottom,
        zIndex: 1,
      };
    },
    sourceList() {
      const simpleVars = this.varList.filter((x) => this.isTypeSimple(x.type)).filter((x) => this.inputsInPage.includes(x.name));
      const items = [...this.tablesInPage];
      if (simpleVars.length > 0) {
        items.push({
          name: 'Inputs',
          pageId: '_inputs',
          iconPath: this.stringIcon,
          type: 'inputs',
        });
      }
      return items;
    },
    inputsInPage() {
      const blocks = this.getNestedBlocks(this.currPageId);
      const inputIds = blocks.filter((id) => this.pageObject(id)?.pageSubtype === 'inputParameter');
      const inputVariables = inputIds.map((id) => helpers.urlify(this.pageObject(id)?.properties?.title).toLowerCase());
      return inputVariables;
    },
    inputIds() {
      const blocks = this.getNestedBlocks(this.currPageId);
      const inputIds = blocks.filter((id) => this.pageObject(id)?.pageSubtype === 'inputParameter');
      return inputIds;
    },
    tablesInPage() {
      const blocks = this.pageObject(this.currPageId)?.properties?.contains ?? [];
      const tableIds = blocks.filter((id) => this.pageObject(id)?.pageSubtype === 'table');
      const tables = tableIds.map((id) => ({
        name: this.dfName(id),
        pageId: id,
        iconPath: this.tableIcon,
        type: 'DataFrame',
      })).filter((table) => table.name != null && table.name !== '');
      return tables;
    },
    ...mapGetters('modernPages', ['currPageId', 'pageObject']),
    ...mapGetters('modernTables', ['dfName', 'columnsFromTableDock']),
    ...mapGetters('codeEnv', ['varDataFrameList', 'varList']),
  },
  watch: {
    sourceList: {
      deep: true,
      handler() {
        if (this.headingComponentInfo.target == null) {
          this.headingComponentInfo.target = this.sourceList[0];
        }
      },
    },
  },
  methods: {
    getNestedBlocks(id) {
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
    isTypeDataFrame(type) {
      return type === 'DataFrame';
    },
    isTypeSimple(type) {
      return ['int', 'float', 'str', 'list', 'dict'].includes(type);
    },
    handleDrop(event) {
      const title = event.dataTransfer.getData('title');
      const subtitle = event.dataTransfer.getData('subtitle');
      const icon = event.dataTransfer.getData('icon');
      this.emitter.emit('add-custom-component', {
        title,
        subtitle,
        icon,
        id: this.id,
        source: this.headingComponentInfo.target,
      });
    },
    doubleClickOnSchemaButton(variable) {
      // console.log(variable);
      this.emitter.emit('add-custom-component', {
        ...variable,
        id: this.id,
        source: this.headingComponentInfo.target,
      });
    },
    clickedOutside() {
      this.showSchema = false;
    },
    toggleSource(event) {
      const items = this.sourceList;
      if (items.length === 0) return;
      const sectionList = [{
        title: 'Sources',
        items,
      }];

      const anchor = event.currentTarget.getBoundingClientRect();
      const componentData = {
        context: 'SourceForHybridInput',
        sectionList,
        originId: this.id,
        wantsFocus: true,
        placeholder: 'Search sources',
      };

      this.transitionToPopup(anchor, 340, 'ContextList', componentData);
    },
    transitionToPopup(anchor, width, name, props) {
      const component = {
        name,
        props,
      };

      this.showPopup(component, anchor, width);
    },
    handleSourceChange(request) {
      if (request.originId !== this.id) return;
      this.headingComponentInfo.target = request.value;
    },
    handleChangeFromRichText(data) {
      let value = '';
      const innerContents = data.content[0]?.content ?? [];
      const tempConfigArray = [];
      innerContents.forEach((cont) => {
        if (cont.type === 'vueComponent') {
          const title = cont.attrs?.propsForSchema?.title ?? '';
          const source = cont.attrs?.propsForSchema?.source; // source has name, pageId
          if (source.pageId === '_inputs') {
            const config = { id: this.getInputId(title), type: 'input', title, expression: `{{${title}}}`, value: cont.attrs?.propsForSchema?.subtitle ?? '' };
            tempConfigArray.push(config);
            value += cont.attrs?.propsForSchema?.subtitle ?? '';
          } else {
            const config = { id: source.pageId, type: 'table', title, expression: `{{${source.name}.${title}}}`, value: `{{${source.name}.${title}}}` };
            tempConfigArray.push(config);
            value += `{{${source.name}.${title}}}`;
          }
        }
        if (cont.type === 'text') {
          const config = { id: 'text', type: 'text', value: cont?.text ?? '', expression: cont?.text ?? '' };
          tempConfigArray.push(config);
          value += cont.text;
        }
      });

      this.contentArray = data.content;
      this.configArray = tempConfigArray;

      this.$emit('update:modelValue', value.trim());
      this.$emit('update:contentArray', this.contentArray);
      this.$emit('update:configArray', this.configArray);
    },
    getInputId(title) {
      const idx = this.inputsInPage.indexOf(title);
      if (idx === -1) return null;
      return this.inputIds[idx];
    },
  },
  created() {
    this.emitter.on('selected-source-for-hybrid-input', this.handleSourceChange);
    this.inputValue = this.modelValue;
    this.contentArray = this.contentArraySaved;
    this.configArray = this.configArraySaved;
    this.headingComponentInfo.target = this.sourceList[0];
  },
  mounted() {
    this.headingComponentInfo.target = this.sourceList[0];
  },
};
</script>

<style scoped>
.input-container-hybrid:focus-within {
  box-shadow: v-bind(blueFocus) !important;
}

input:focus {
  outline: 0;
}
</style>
