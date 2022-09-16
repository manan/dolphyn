<template>
  <div :style="containerStyle">
    <div :style="xerStyle">
      <div :style="headerContainerStyle">
        <div :style="inputContainerStyle">
          <div
            :style="inputStyle"
            contenteditable="true"
            ref="input"
            spellcheck="false"
            autocorrect="off"
            autocapitalize="off"
            @keydown="codeChangedHandler()"
            @input="inputChangeCallback"
            @keydown.enter="handleEnterKey($event)"
          ></div>
          <div class="dolphyn-code-block" :style="inputHljsStyle" v-html="transformValue"></div>
        </div>
        <Button title="Done"
          :purpose="'primary'" :style="doneButtonStyle" @mouseup="createTransform" />
      </div>
    </div>
    <div :style="innerContainerStyle">
      <div :style="leftScrollerStyle">
        <div
          v-for="(section, index) in transforms"
          :key="section"
          :style="sectionStyleForIndex(index)"
        >
          <div :style="sectionTitleContainerStyle">
            <div :style="sectionTitleStyle">{{ section.title }}</div>
          </div>
          <TransformButton
            v-for="transform in section.transforms"
            :key="transform"
            :title="transform.title"
            :iconPath="transform.icon"
            @mouseover="setDocs(transform, section.title)"
            @mouseup="addTransform(transform)"
          />
        </div>
      </div>
      <div :style="rightScrollerStyle">
        <h1 :style="titleStyle">{{ transformName }}</h1>
        <p :style="pStyle">{{ transformDescription }}</p>
        <p :style="pStyle"><b>Syntax</b></p>
        <pre class="dolphyn-code-block" v-highlightjs :style="preStyle">
          <code :style="codeStyle" class="python">{{ transformSyntax }}</code>
        </pre>
        <p :style="pStyle"><b>Examples</b></p>
        <pre class="dolphyn-code-block" v-highlightjs :style="preStyle">
          <code :style="codeStyle" class="python">{{ transformExampleString }}</code>
        </pre>
      </div>
    </div>
    <footer :style="xerStyle">
      <div :style="footerContainerStyle">
        <span v-if="errorFlag" :style="errorStyle">{{ errorMessage }}</span>
        <span v-else>
          <span style="font-weight: 600;">Shift + Enter</span>
          to accept.
        </span>
        <div style="margin-left: auto;">
          <HelpTextButton
            text="Learn more about transforms"
            :href="docs.table.transforms"
          />
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
// import 'highlight.js/styles/atom-one-light.css';
import hljs from 'highlight.js';
import { mapGetters } from 'vuex';

import * as helpers from '@/helpers/commonFunctions';

import Button from '@/components/Common/Button/Button.vue';
import HelpTextButton from '@/components/Help/HelpTextButton.vue';
import TransformButton from './TransformButton.vue';

import * as transformOperations from './transforms';

export default {
  name: 'Transform',
  components: {
    Button,
    HelpTextButton,
    TransformButton,
  },
  props: {
    vProps: Object,
  },
  data() {
    return {
      createdFlag: false,
      starterCode: 'df[\'columnName\']',
      transformValue: '',
      inputObserver: null,
      codeFixed: 'df',
      errorFlag: false,
      errorMessage: 'Invalid expression.',
      privateTransformName: '',
      privateTransformDescription: '',
      privateTransformSyntax: '',
      privateTransformExamples: [],
      defaultContainerStyle: {
        display: 'flex',
        flexDirection: 'column',
        width: '580px',
        minWidth: '180px',
        maxWidth: 'calc(100vw - 24px)',
        height: '100%',
        maxHeight: '70vh',
      },
      xerStyle: {
        flexShrink: '0',
      },
      defaultInnerContainerStyle: {
        flexGrow: '1',
        minHeight: '0px',
        display: 'flex',
        overflow: 'hidden',
        height: '300px',
      },
      defaultXerContainerStyle: {
        display: 'flex',
        flex: '0 0 auto',
      },
      defaultInputContainerStyle: {
        flexGrow: '1',
        position: 'relative',
        minWidth: '0px',
      },
      doneButtonStyle: {
        alignSelf: 'flex-end',
        marginRight: '6px',
        marginBottom: '4px',
      },
      errorStyle: {
        color: 'rgba(238, 82, 83, 0.8)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        fontWeight: '400',
      },
      defaultInputStyle: {
        alignItems: 'center',
        position: 'absolute',
        minWidth: '100%',
        minHeight: '32px',
        margin: '0px',
        padding: '8px 8px 8px 10px',
        fontSize: '0.875rem',
        fontFamily: 'DejaVuSansMono, Menlo-Regular',
        overflowWrap: 'break-word',
        border: 'none',
        background: 'none',
        width: '100%',
        zIndex: '1',
      },
      defaultInputHljsStyle: {
        alignItems: 'center',
        minWidth: '100%',
        minHeight: '32px',
        margin: '0px',
        padding: '8px 8px 8px 10px',
        fontSize: '0.875rem',
        fontFamily: 'DejaVuSansMono, Menlo-Regular',
        overflowWrap: 'break-word',
        zIndex: '0',
      },
      defaultScrollerStyle: {
        overflow: 'hidden auto',
        marginRight: '0px',
        marginBottom: '0px',
      },
      sectionOneStyle: {
        padding: '6px 0',
      },
      defaultSectionTitleContainerStyle: {
        display: 'flex',
        padding: '0 14px',
        marginTop: '6px',
        marginBottom: '8px',
        fontSize: '0.75rem',
        fontWeight: '500',
        lineHeight: '1.2',
        userSelect: 'none',
      },
      sectionTitleStyle: {
        whiteSpace: 'no-wrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
      defaultTitleStyle: {
        fontSize: '1.25rem',
        margin: '4px 0px 12px',
        lineHeight: '1',
      },
      defaultPStyle: {
        margin: '8px 0',
        fontSize: '0.875rem',
        lineHeight: '1.4',
      },
      defaultPreStyle: {
        margin: '0',
        padding: '8px 10px',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '4px',
      },
      codeStyle: {
        background: 'transparent',
        border: 'none',
        padding: '0',
        // overflowX: 'scroll',
        overflow: 'hidden',
        fontSize: '13px !important',
        lineHeight: '1.5',
      },
    };
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        background: this.appTheme.popupBackground,
        ...this.appTheme.editor,
      };
    },
    headerContainerStyle() {
      return {
        ...this.defaultXerContainerStyle,
        background: this.appTheme.tableBackground,
        minHeight: '33px',
        borderTopLeftRadius: '3px',
        borderTopRightRadius: '3px',
      };
    },
    footerContainerStyle() {
      return {
        ...this.defaultXerContainerStyle,
        alignItems: 'center',
        fontSize: '0.75rem',
        padding: '0 8px',
        height: '30px',
        color: this.appTheme.subtitleText,
      };
    },
    inputContainerStyle() {
      return {
        ...this.defaultInputContainerStyle,
      };
    },
    innerContainerStyle() {
      return {
        ...this.defaultInnerContainerStyle,
        boxShadow: `${this.appTheme.border} 0px 1px 0px inset, ${this.appTheme.border} 0px -1px 0px inset`,
      };
    },
    inputStyle() {
      return {
        ...this.defaultInputStyle,
        color: 'transparent',
        caretColor: this.appTheme.headingText,
      };
    },
    inputHljsStyle() {
      return {
        ...this.defaultInputHljsStyle,
        color: this.appTheme.headingText,
      };
    },
    leftScrollerStyle() {
      return {
        ...this.defaultScrollerStyle,
        width: '180px',
        flexGrow: '0',
        flexShrink: '0',
      };
    },
    rightScrollerStyle() {
      return {
        ...this.defaultScrollerStyle,
        padding: '12px',
        boxShadow: `${this.appTheme.border} 1px 0px 0px inset`,
        flexGrow: '1',
      };
    },
    sectionNStyle() {
      return {
        ...this.sectionOneStyle,
        marginTop: '6px',
        boxShadow: `${this.appTheme.border} 0px -1px 0px`,
      };
    },
    sectionTitleContainerStyle() {
      return {
        ...this.defaultSectionTitleContainerStyle,
        color: this.appTheme.subtitleText,
      };
    },
    titleStyle() {
      return {
        ...this.defaultTitleStyle,
        color: this.appTheme.headingText,
      };
    },
    pStyle() {
      return {
        ...this.defaultPStyle,
        color: this.appTheme.headingText,
      };
    },
    preStyle() {
      return {
        ...this.defaultPreStyle,
        background: this.appTheme.preBackground,
        // ...this.appTheme.editor,
      };
    },
    transforms() {
      let columnTransforms = this.columns.map((column) => ({
        title: column.text,
        icon: column.icon,
        id: column.id,
        type: column.type,
        syntax: '',
        examples: [],
        builderFunc: (x, dfName) => `${dfName}['${column.text}']`,
      }));
      columnTransforms = columnTransforms.slice(1);

      const columnSection = {
        title: 'Columns',
        transforms: columnTransforms,
      };

      const allTransforms = [
        columnSection,
        ...transformOperations.default,
      ];

      return allTransforms;
    },
    transformName: {
      get() {
        return this.privateTransformName;
      },
      set(value) {
        this.privateTransformName = value;
      },
    },
    transformDescription: {
      get() {
        return this.privateTransformDescription;
      },
      set(value) {
        this.privateTransformDescription = value;
      },
    },
    transformSyntax: {
      get() {
        return this.privateTransformSyntax;
      },
      set(value) {
        this.privateTransformSyntax = value;
      },
    },
    transformExamples: {
      get() {
        return this.privateTransformExamples;
      },
      set(value) {
        this.privateTransformExamples = value;
      },
    },
    transformExampleString() {
      return this.transformExamples.join('\n');
    },
    ...mapGetters('modernTables', ['columnsFromTableDock']),
    columns() {
      return this.columnsFromTableDock(this.vProps.id);
    },
    id() {
      return this.vProps.id;
    },
    firstStringColumnName() {
      const temp = this.columns.filter((col) => col.type === 'String');
      if (temp.length === 0) return 'stringColumn';
      return temp[0];
    },
    firstNumericColumnName() {
      const temp = this.columns.filter((col) => col.type === 'Number');
      if (temp.length === 0) return 'numericColumn';
      return temp[0];
    },
    applyOnColumnName() {
      if (this.fromColumnId == null) return 'columnName';
      const idx = this.columns.map((x) => x.id).indexOf(this.fromColumnId);
      if (idx === -1) return 'columnName';
      return this.columns[idx].text;
    },
    dfName() {
      return this.vProps.dfName;
    },
    fromColumnId() {
      return this.vProps.fromColumnId;
    },
    defaultTransform() {
      return transformOperations.default[0].transforms[0];
    },
  },
  methods: {
    highlightString(str) {
      return hljs.highlight('python', str).value;
    },
    inputChangeCallback() {
      this.transformValue = this.highlightString(this.$refs.input.innerText);
    },
    codeChangedHandler() {
      this.errorFlag = false;
    },
    handleEnterKey(event) {
      if (event.shiftKey) {
        this.createTransform();
      }

      event.preventDefault();
    },
    sectionStyleForIndex(index) {
      if (index <= 0) return this.sectionOneStyle;
      return this.sectionNStyle;
    },
    setDocs(transform, sectionTitle) {
      if (sectionTitle === 'Columns') return;

      this.transformName = transform.title;
      this.transformDescription = transform.description;
      this.transformSyntax = transform.syntax(this.dfName);
      this.transformExamples = [...transform.examples(this.dfName)];
    },
    createTransform() {
      if (this.$refs.input.textContent === '') return;
      this.emitter.emit('did-create-transform', {
        id: this.id,
        code: this.$refs.input.textContent,
        newColumnId: this.fromColumnId,
      });
    },
    addTransform(transform) {
      const coreCode = this.getCoreCode(this.$refs.input.textContent);
      const newCode = transform.builderFunc(coreCode, this.dfName);
      this.$refs.input.textContent = newCode;
      helpers.setEndOfContenteditable(this.$refs.input);
    },
    getCoreCode(code) {
      if (!code.startsWith(this.codeFixed)) return `${this.dfName}['${this.applyOnColumnName}']`;
      return code;
    },
    handleStatusOfTableCodeExecution(result) {
      if (result.id !== this.id) return;
      // if no error, exit the Transform component if we are still on it
      if (result.error == null) {
        this.exit();
        return;
      }
      // if error - show it
      this.errorMessage = result.error;
      this.errorFlag = true;
    },
    exit() {
      this.hidePopup();
    },
  },
  created() {
    this.emitter.on('status-of-table-code-execution', this.handleStatusOfTableCodeExecution);
  },
  mounted() {
    this.codeFixed = this.dfName ?? 'df';
    this.starterCode = `${this.dfName}['${this.applyOnColumnName}']`;
    this.transformValue = this.highlightString(this.starterCode);
    this.$refs.input.textContent = this.starterCode;
    helpers.setEndOfContenteditable(this.$refs.input);
    this.setDocs(this.defaultTransform, 'Common');

    // Create an observer on the input to accurately track changes
    this.inputObserver = new MutationObserver(this.inputChangeCallback);
    this.inputObserver.observe(this.$refs.input, {
      childList: true,
      characterData: true,
    });
  },
  beforeUnmount() {
    this.emitter.emit('did-close-transform', { id: this.id });
    this.inputObserver.disconnect();
  },
  unmounted() {
    this.emitter.off('status-of-table-code-execution', this.handleStatusOfTableCodeExecution);
  },
};
</script>

<style scoped>
  [contenteditable]:empty:before {
    color: #A6A6A6;
    content: attr(placeholder);
    display: block;
  }
</style>
