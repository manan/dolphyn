<template>
  <div
    :style="containerStyle"
    ref="richText"
    @keyup.esc.stop=""
    v-click-outside="handleClickOutside"
    @click="handleClick($event)"
  >
    <BubbleMenu :editor="editor" v-if="editor" :shouldShow="shouldShowFunction" ref="bubble">
      <div :style="bubbleMenuStyle">
        <Button
          @click="editor.chain().focus().toggleBold().run()"
          :isSelected="editor.isActive('bold')"
          :customStyle="{ borderTopLeftRadius: '6px', borderBottomLeftRadius: '6px' }"
          :leftIcon="{
            icon: boldIcon
          }"
        />
        <Button
          @click="editor.chain().focus().toggleItalic().run()"
          :isSelected="editor.isActive('italic')"
          :iconPath="italicIcon"
          :leftIcon="{
            icon: italicIcon,
          }"
        />
        <Button
          @click="editor.chain().focus().toggleUnderline().run()"
          :isSelected="editor.isActive('underline')"
          :iconPath="underlineIcon"
          :leftIcon="{
            icon: underlineIcon,
          }"
        />
        <Button
          @click="editor.chain().focus().toggleStrike().run()"
          :isSelected="editor.isActive('strike')"
          :style="rowButtonStyle"
          :leftIcon="{
            icon: strikethroughIcon,
          }"
        />
        <Button
          @click="clickedOnSelectionButton($event, 'link')"
          :isSelected="editor.isActive('link')"
          :iconPath="hyperlinkIcon"
          :style="rowButtonStyle"
          title="Link"
          :leftIcon="{
            icon: hyperlinkIcon,
          }"
        />
        <Button
          @click="addComment()"
          :isSelected="editor.isActive('addComment')"
          :style="{ borderTopRightRadius: '6px', borderBottomRightRadius: '6px' }"
          :iconPath="commentIcon"
          :leftIcon="{
            icon: commentIcon,
          }"
          title="Add comment"
        />
      </div>
    </BubbleMenu>
    <editor-content :editor="editor" ref="editor" :spellcheck="false"/>
  </div>
</template>

<script>
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/* eslint-disable vue/no-unused-components */
/* eslint-disable object-curly-newline */
/* eslint-disable no-param-reassign */
/* eslint-disable arrow-body-style */

import { mapGetters } from 'vuex';
import { nextTick } from 'vue';
import { isEqual } from 'lodash';

import tippy from 'tippy.js';
import {
  Editor,
  EditorContent,
  VueRenderer,
  BubbleMenu,
} from '@tiptap/vue-3';
import { isTextSelection, isNodeSelection, posToDOMRect, Extension } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Highlight from '@tiptap/extension-highlight';
import Typography from '@tiptap/extension-typography';
import Mention from '@tiptap/extension-mention';
// import Placeholder from '@tiptap/extension-placeholder';

import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import BulletList from '@tiptap/extension-bullet-list';
import ListItem from '@tiptap/extension-list-item';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import Emoji, { gitHubEmojis } from '@tiptap-pro/extension-emoji';
import TextStyle from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import Underline from '@tiptap/extension-underline';
// import Details from '@tiptap-pro/extension-details';
// import DetailsSummary from '@tiptap-pro/extension-details-summary';
// import DetailsContent from '@tiptap-pro/extension-details-content';

import { Selection } from 'prosemirror-state';
import lowlight from 'lowlight';

import Button from '@/components/Common/Button/Button.vue';
import GetInput from '@/components/Common/GetInput.vue';

import * as helpers from '@/helpers/commonFunctions';
import * as commandWindow from '@/utilities/commandWindow';
import * as directives from '@/helpers/directives';

import boldIcon from '@/assets/icons/icon-format-bold.svg';
import italicIcon from '@/assets/icons/icon-format-italic.svg';
import underlineIcon from '@/assets/icons/icon-format-underline.svg';
import strikethroughIcon from '@/assets/icons/icon-format-strike.svg';
import hyperlinkIcon from '@/assets/icons/icon-link.svg';
import commentIcon from '@/assets/icons/icon-comment.svg';
import numberIcon from '@/assets/icons/icon-type-number.svg';
import stringIcon from '@/assets/icons/icon-type-string.svg';
import databaseIcon from '@/assets/icons/icon-table.svg';
import dateIcon from '@/assets/icons/icon-type-date.svg';

import MentionList from './RichText/MentionList.vue';
import EmojiList from './RichText/EmojiList.vue';
import CommandsList from './RichText/CommandsList.vue';

import SlashCommand from '@/logic/richTextHelpers/commands';
import * as filterCommands from '@/logic/richTextHelpers/filterCommands';
import Placeholder from '@/logic/richTextHelpers/customPlaceholder';

export default {
  name: 'RichTextEmbed',
  components: {
    EditorContent,
    BubbleMenu,
    Button,
    GetInput,
  },
  props: {
    id: String,
    isEmbed: {
      type: Boolean,
      default: false,
    },
    blockSelected: {
      type: Boolean,
      default: false,
    },
    blockActive: {
      type: Boolean,
      default: false,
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
      variablesInUse: [],
      editor: null,
      component: null,
      popup: null,
      updateId: null,
      maintainFocus: false,
      defaultContainerStyle: {
        flexGrow: '1',
        flexShrink: '1',
        textAlign: 'left',
        lineHeight: '1.5',
        padding: '8px 0px 8px 4px',
        minHeight: '27px',
        minWidth: '0px',
        tabSize: '2',
        whiteSpace: 'pre-wrap',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: '14px',
        fontWeight: '400',
        position: 'relative',
        overflow: 'visible',
        borderRadius: '3px',
      },
      boldIcon,
      italicIcon,
      underlineIcon,
      strikethroughIcon,
      hyperlinkIcon,
      commentIcon,
      commandToUse: ({ editor, range }) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .run();
      },
    };
  },
  computed: {
    // isInApp() {
    //   return this.$route.path.startsWith('/apps');
    // },
    hasRunId() {
      return this.runId != null;
    },
    page() {
      return this.pageObject(this.id, this.runId);
    },
    outputs() {
      return this.page?.properties?.outputs ?? {};
    },
    canEdit() {
      return this.permissions.embeds?.edit && !this.hasRunId;
    },
    isSelectionEmpty() {
      return this.editor?.state?.selection?.empty;
    },
    textType() {
      // text, h1, h2, h3, callout
      return this.page?.properties.outputs.textType ?? 'text';
    },
    bgColorId() {
      return this.page?.properties?.outputs?.bgColorId;
    },
    bgColor() {
      if (this.bgColorId != null) return this.rgbWithOpacity(this.appTheme.colors[this.bgColorId], this.softOpacity) ?? this.appTheme.palette.neutral[0];
      return this.appTheme.palette.neutral[0];
    },
    md() {
      return this.page?.properties.outputs.md ?? {};
    },
    blueBackground() {
      return this.appTheme.palette.primary[600];
    },
    blueColor() {
      return this.appTheme.palette.primary[500];
    },
    codeBackground() {
      return this.appTheme.palette.neutral[800];
    },
    codeInlineBackground() {
      return this.appTheme.palette.primary[100];
    },
    mentionColor() {
      return this.appTheme.palette.primary[500];
    },
    linkUnderlineColor() {
      return this.appTheme.palette.neutral[500];
    },
    placeholderColor() {
      return this.appTheme.subtitleText;
    },
    placeholderSoftColor() {
      return this.rgbWithOpacity(this.appTheme.subtitleText, 0.4);
    },
    borderColor() {
      return this.appTheme.palette.neutral[100];
    },
    containerStyle() {
      if (this.textType === 'callout') {
        return {
          ...this.defaultContainerStyle,
          color: this.appTheme.palette.neutral[900],
          // borderLeft: `1px solid ${this.appTheme.palette.neutral[100]}`,
          padding: '32px',
          background: this.bgColor,
          border: `1px solid ${this.bgColor}`,
          borderRadius: '6px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        };
      }
      return {
        ...this.defaultContainerStyle,
        color: this.appTheme.palette.neutral[900],
      };
    },
    bubbleMenuStyle() {
      const coreStyle = {
        display: 'inline-flex',
        alignItems: 'stretch',
        height: '32px',
        // overflow: 'hidden',
        overflow: 'visible',
        fontSize: '0.875rem',
        lineHeight: '1.2',
        borderRadius: '4px',
        background: this.appTheme.palette.neutral[0],
        boxShadow: 'var(--shadow-elevation-medium)',
        width: '100%',
        // width: '378px',
        maxWidth: '1000px', // a bit hacky
      };
      return {
        ...coreStyle,
      };
    },
    rowButtonStyle() {
      return {
        boxShadow: 'var(--shadow-elevation-medium)',
        marginRight: '1px',
      };
    },
    bubbleButtonStyle() {
      return {
        border: 'none',
        borderRadius: '2px',
      };
    },
    mentionList() {
      return [
        {
          title: 'Users',
          items: this.allUsers,
        },
        {
          title: 'Variables',
          items: this.variables,
        },
      ];
    },
    commandsList() {
      return [
        commandWindow.basics,
        commandWindow.textBlocks,
        commandWindow.inputBlocks,
      ];
    },
    commandsListFormatted() {
      const newCommands = [];
      this.commandsList.forEach((x) => {
        x.subcommands.forEach((y) => {
          y.sectionTitle = x.title;
          newCommands.push(y);
        });
      });
      return newCommands;
    },
    editable() {
      return this.canEdit;
    },
    variables() {
      if (this.hasRunId) return [];
      const fullVariableList = [...this.varList, ...this.variablesForTables].filter((v) => this.isValidVariableType(v.type));
      return fullVariableList.map((x) => ({
        ...x,
        icon: this.getIconForType(x.type),
      }));
    },
    ...mapGetters('codeEnv', ['varList', 'variablesForTables']),
    ...mapGetters('modernPages', ['currPage']),
    ...mapGetters('user', ['allUsers']),
    ...mapGetters('misc', ['showingMentionList']),
    ...mapGetters('modernPages', ['pageObject']),
    ...mapGetters('editor', ['focusDirection']),
  },
  watch: {
    editable() {
      this.editor.setEditable(this.editable);
    },
    showingMentionList(val) {
      if (!val && this.component != null) {
        this.popup[0]?.destroy();
        this.component?.destroy();
        this.component = null;
        this.popup = null;
      }
    },
    async variables(newVal, oldVal) {
      if (isEqual(newVal, oldVal)) return;
      if (this.hasRunId) return;

      this.getAllDataIdAttrsUsingTipTap();
      if (this.variablesInUse.length === 0) return;

      let needToUpdate = false;
      this.variables.forEach((v) => {
        if (this.variablesInUse.includes(v.name)) {
          this.updateValueInSpan(v.name, v.info);
          this.updateValueInSpanUsingTipTap(v.name, v.info);
          needToUpdate = true;
        }
      });
      // update in vuex if anything has changed
      if (needToUpdate) {
        await nextTick();
        this.saveContentInVuex();
      }
    },
    md: {
      deep: true,
      handler(newVal, oldVal) {
        if (isEqual(this.md, this.editor?.getJSON())) return;
        if (isEqual(newVal, oldVal)) return;
        // this.setupEditor();
        this.editor.commands.setContent(this.md);
      },
    },
    blockActive(newVal) {
      if (newVal) {
        if (this.focusDirection === 'direct') {
          this.editor.commands.focus();
        } else if (this.focusDirection === 'top') {
          this.editor.commands.focus('start');
        } else {
          this.editor.commands.focus('end');
        }
      }
    },
  },
  methods: {
    isValidVariableType(type) {
      return ['int', 'float', 'str', 'date'].includes(type);
    },
    getIconForType(type) {
      if (type === 'int' || type === 'float') return numberIcon;
      if (type === 'str') return stringIcon;
      if (type === 'DataFrame') return databaseIcon;
      if (type === 'date') return dateIcon;
      return stringIcon;
    },
    // https://css-tricks.com/almanac/selectors/a/attribute/
    getAllDataIdAttrs() {
      const tempVars = [];
      const spans = document.querySelectorAll('span[data-id]');
      [...spans].forEach((sp) => {
        if (sp.getAttribute('data-id').startsWith('variable-')) {
          tempVars.push(sp.getAttribute('data-id').split('variable-')[1]);
        }
      });
      this.variablesInUse = [...tempVars];
    },
    getAllDataIdAttrsUsingTipTap() {
      const content = this.editor?.getJSON()?.content ?? [];
      content.forEach((row) => {
        this.extractVariableFromRowIfAvailable(row);
      });
    },
    extractVariableFromRowIfAvailable(row) {
      if (row.type === 'mention') {
        if (row.attrs?.id.startsWith('variable-')) {
          const varValue = row.attrs?.id.split('variable-')[1];
          if (!this.variablesInUse.includes(varValue)) {
            this.variablesInUse.push(varValue);
          }
        }
      }
      if (row.content != null) {
        row.content.forEach((subRow) => {
          this.extractVariableFromRowIfAvailable(subRow);
        });
      }
    },
    updateValueInSpan(dataId, newValue) {
      const spans = document.querySelectorAll('span[data-id]');
      [...spans].forEach((sp) => {
        if (sp.getAttribute('data-id').startsWith('variable-')) {
          const v = sp.getAttribute('data-id').split('variable-')[1];
          if (v === dataId) {
            sp.textContent = newValue;
          }
        }
      });
    },
    updateValueInSpanUsingTipTap(dataId, newValue) {
      const content = this.editor?.getJSON()?.content ?? [];
      content.forEach((row, idx) => {
        this.constructNewRowForDataId(row, dataId, newValue);
      });
      // this.editor.commands.setContent({
      //   type: 'doc',
      //   content,
      // });
    },
    constructNewRowForDataId(row, dataId, newValue) {
      if (row.type === 'mention') {
        if (row.attrs?.id.startsWith('variable-')) {
          const varValue = row.attrs?.id.split('variable-')[1];
          if (varValue === dataId) {
            row.attrs.label = newValue;
          }
        }
      }
      if (row.content != null) {
        row.content.forEach((subRow) => {
          this.constructNewRowForDataId(subRow, dataId, newValue);
        });
      }
    },
    getClientRectForSelection(view) {
      // console.log(view);
      const { state, composing } = view;
      const { doc, selection } = state;
      const { ranges } = selection;
      const from = Math.min(...ranges.map((range) => range.$from.pos));
      const to = Math.max(...ranges.map((range) => range.$to.pos));
      if (isNodeSelection(state.selection)) {
        const node = view.nodeDOM(from);
        if (node) {
          return node.getBoundingClientRect();
        }
      }
      return posToDOMRect(view, from, to);
    },
    shouldShowFunction({ editor, view, state, oldState, from, to }) {
      if (!this.canEdit) return false;
      const { doc, selection } = state;
      const { empty } = selection;
      // Sometime check for `empty` is not enough.
      // Doubleclick an empty paragraph returns a node size of 2.
      // So we check also for an empty text size.
      const isEmptyTextBlock = !doc.textBetween(from, to).length && isTextSelection(state.selection);
      if (empty || isEmptyTextBlock) return false;
      if (selection.node?.type?.name === 'horizontalRule') return false;
      if (editor.isActive('horizontalRule')) return false;
      return true;
    },
    transitionToPopup(anchor, width, name, props) {
      const component = {
        name,
        props,
      };
      this.showPopup(component, anchor, width);
    },
    launchGetInput(event) {
      // const anchor = event.currentTarget.getBoundingClientRect();
      const anchor = this.getClientRectForSelection(this.editor.view);
      const componentData = {
        wantsFocus: true,
        id: this.id,
        inPopup: true,
        placeholder: 'Paste link',
      };

      this.transitionToPopup(anchor, 320, 'GetInput', componentData);
      this.maintainFocus = true;
      // this.editor.chain().focus().run();
    },
    clickedOnSelectionButton(event, name) {
      if (name === 'red') {
        const isSelected = this.editor.isActive('textStyle', { color: '#FF0000' });
        if (isSelected) {
          this.editor.chain().focus().unsetColor().run();
          return;
        }
        this.editor.chain().focus().setColor(this.appTheme.colors.red).run();
        return;
      }
      if (name === 'link') {
        if (this.editor.isActive('link')) {
          this.removeLink();
          return;
        }
        this.launchGetInput(event);
      }
    },
    addLink(href) {
      this.editor.chain().focus().setLink({ href, target: '_blank' }).run();
    },
    removeLink() {
      this.editor.chain().focus().unsetLink().run();
    },
    handleClick(event) {
      // if clicked on a tag, open link
      if (event.target.tagName.toLowerCase() === 'a') {
        window.open(event.target.href, '_blank').focus();
      }
    },
    handleClickOutside() {
      if (this.blockActive) {
        this.editor.commands.focus();
      }
    },
    fullName(user) {
      if (user.fname && user.lname) {
        return `${user.fname} ${user.lname}`;
      }

      return user.email;
    },
    getFilteredMentionsForSection(section, query) {
      if (section.title === 'Users') {
        const filteredItems = section.items.filter((item) => this.fullName(item).toLowerCase().startsWith(query.toLowerCase())).slice(0, 10);
        return {
          ...section,
          items: filteredItems,
        };
      }
      if (section.title === 'Variables') {
        const filteredItems = section.items.filter((item) => item.name.toLowerCase().startsWith(query.toLowerCase())).slice(0, 10);
        return {
          ...section,
          items: filteredItems,
        };
      }
      return section;
    },
    getFilteredMentions(query) {
      const newMentionList = this.mentionList.map((section) => this.getFilteredMentionsForSection(section, query));
      return newMentionList.filter((section) => section.items.length > 0);
    },
    getFilteredCommandsForSection(section, query) {
      const filteredItems = section.subcommands.filter((item) => item.title.toLowerCase().startsWith(query.toLowerCase())).map((item) => ({ ...item, command: this.commandToUse, fromId: this.id, editor: this.editor }));
      return {
        ...section,
        items: filteredItems,
      };
    },
    getCommandsForSection(section) {
      const filteredItems = section.subcommands.map((item) => ({ ...item, command: this.commandToUse, fromId: this.id, editor: this.editor }));
      return {
        ...section,
        items: filteredItems,
      };
    },
    getFilteredCommands(query) {
      if (query === '') {
        const newCommandsList = this.commandsList.map((section) => this.getFilteredCommandsForSection(section, query));
        return newCommandsList.filter((section) => section.items.length > 0);
      }

      const result = filterCommands.filterCommands(this.commandsListFormatted, query);
      const newResult = filterCommands.reconstructResults(result);
      const newCommandsList = newResult.map((section) => this.getCommandsForSection(section));
      return newCommandsList.filter((section) => section.items.length > 0);
    },
    setupEditor() {
      this.editor = new Editor({
        content: this.md,
        editable: this.editable,
        autofocus: false,
        editorProps: {
          attributes: {
            class: 'tiptap-embed',
          },
        },
        extensions: [
          // StarterKit,
          StarterKit.configure({
            codeBlock: false,
          }),
          Highlight,
          Typography,
          Link.configure({
            openOnClick: true,
            autolink: true,
            linkOnPaste: true,
          }),
          Image,
          // Details.configure({
          //   persist: true,
          //   HTMLAttributes: {
          //     class: 'details',
          //   },
          // }),
          // DetailsSummary,
          // DetailsContent,
          Placeholder.configure({
            placeholder: ({ editor, node }) => {
              // if more than one lines present - return '';
              if ((editor?.getJSON()?.content ?? []).length > 1) return '';
              if (node.type.name === 'heading') {
                if (node.attrs.level === 1) return 'Heading 1';
                if (node.attrs.level === 2) return 'Heading 2';
                if (node.attrs.level === 3) return 'Heading 3';
                return 'Add header';
              }
              return 'Add text';
            },
          }),
          CodeBlockLowlight.configure({
            lowlight,
            defaultLanguage: 'python',
          }),
          TextStyle,
          Color,
          Underline,
          SlashCommand.configure({
            suggestion: {
              items: ({ query }) => (this.getFilteredCommands(query)),
              render: () => {
                let component;
                let popup;
                let store;

                return {
                  onStart: (props) => {
                    component = new VueRenderer(CommandsList, {
                      props,
                      editor: this.editor,
                    });

                    if (!props.clientRect) {
                      return;
                    }

                    popup = tippy('body', {
                      getReferenceClientRect: props.clientRect,
                      appendTo: () => document.body,
                      content: component.element,
                      showOnCreate: true,
                      interactive: true,
                      trigger: 'manual',
                      placement: 'bottom-start',
                    });
                    // this.component = component;
                    // this.popup = popup;
                    this.$store.dispatch('misc/setShowingMentionList', true);
                    store = this.$store;
                  },
                  onUpdate(props) {
                    component.updateProps(props);
                    if (!props.clientRect) {
                      return;
                    }
                    popup[0].setProps({
                      getReferenceClientRect: props.clientRect,
                    });
                  },
                  onKeyDown(props) {
                    if (props.event.key === 'Escape') {
                      popup[0].hide();
                      return true;
                    }

                    return component.ref?.onKeyDown(props);
                  },
                  onExit() {
                    popup[0]?.destroy();
                    component?.destroy();
                    this.component = null;
                    this.popup = null;
                    // this.$store.dispatch('misc/setShowingMentionList', false);
                    store.dispatch('misc/setShowingMentionList', false);
                  },
                };
              },
            },
          }),
          Emoji.configure({
            emojis: gitHubEmojis,
            enableEmoticons: true,
            // suggestion,
            suggestion: {
              items: ({ editor, query }) => (editor.storage.emoji.emojis.filter(({ shortcodes, tags }) => shortcodes.find((shortcode) => shortcode.startsWith(query.toLowerCase())) || tags.find((tag) => tag.startsWith(query.toLowerCase()))).slice(0, 10)),
              render: () => {
                let component;
                let popup;

                return {
                  onStart: (props) => {
                    component = new VueRenderer(EmojiList, {
                      editor: this.editor,
                      props,
                    });

                    popup = tippy('body', {
                      getReferenceClientRect: props.clientRect,
                      appendTo: () => document.body,
                      content: component.element,
                      showOnCreate: true,
                      interactive: true,
                      trigger: 'manual',
                      placement: 'bottom-start',
                    });
                    this.component = component;
                    this.popup = popup;
                    this.$store.dispatch('misc/setShowingMentionList', true);
                  },
                  onUpdate(props) {
                    component.updateProps(props);

                    popup[0].setProps({
                      getReferenceClientRect: props.clientRect,
                    });
                  },
                  onKeyDown(props) {
                    if (props.event.key === 'Escape') {
                      popup[0].hide();
                      return true;
                    }
                    return component.ref?.onKeyDown(props);
                  },
                  onExit: () => {
                    popup[0]?.destroy();
                    component?.destroy();
                    this.component = null;
                    this.popup = null;
                    this.$store.dispatch('misc/setShowingMentionList', false);
                  },
                };
              },
            },
          }),
          Mention.configure({
            HTMLAttributes: {
              class: 'mention',
            },
            renderLabel({ options, node }) {
              if (node.attrs.id.startsWith('variable-')) return `${node.attrs.label}`;
              return `${options.suggestion.char}${node.attrs.label ?? node.attrs.id}`;
            },
            suggestion: {
              items: ({ query }) => (this.getFilteredMentions(query)),
              render: () => {
                let component;
                let popup;

                return {
                  onStart: (props) => {
                    component = new VueRenderer(MentionList, {
                      editor: this.editor,
                      props,
                    });

                    popup = tippy('body', {
                      getReferenceClientRect: props.clientRect,
                      appendTo: () => document.body,
                      content: component.element,
                      showOnCreate: true,
                      interactive: true,
                      trigger: 'manual',
                      placement: 'bottom-start',
                    });
                    this.component = component;
                    this.popup = popup;
                    this.$store.dispatch('misc/setShowingMentionList', true);
                  },
                  onUpdate(props) {
                    component.updateProps(props);

                    popup[0].setProps({
                      getReferenceClientRect: props.clientRect,
                    });
                  },
                  onKeyDown(props) {
                    if (props.event.key === 'Escape') {
                      popup[0].hide();
                      return true;
                    }
                    return component.ref?.onKeyDown(props);
                  },
                  onExit: () => {
                    popup[0]?.destroy();
                    component?.destroy();
                    this.component = null;
                    this.popup = null;
                    this.$store.dispatch('misc/setShowingMentionList', false);
                  },
                };
              },
            },
          }),
        ],
      });
    },
    considerPassingOffCursor(event) {
      if (this.showingMentionList) return;
      const start = Selection.atStart(this.editor.state.doc);
      const end = Selection.atEnd(this.editor.state.doc);
      const { selection } = this.editor.state;
      if ((event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      && start.$anchor.pos === selection.$anchor.pos) {
        event.preventDefault();
        this.emitter.emit('pressed-keys', {
          id: this.id,
          context: {
            atBoundary: true,
          },
          keyCode: event.key,
        });
      } if ((event.key === 'ArrowDown' || event.key === 'ArrowRight')
      && end.$anchor.pos === selection.$anchor.pos) {
        event.preventDefault();
        this.emitter.emit('pressed-keys', {
          id: this.id,
          context: {
            atBoundary: true,
          },
          keyCode: event.key,
        });
      }
    },
    handleBackspaceKey(event) {
      if (this.showingMentionList) return;
      const hasSelection = !this.editor.state.selection.empty;
      if (hasSelection) return;
      const atBoundary = this.editor.isEmpty;
      const canEmitEvent = atBoundary || this.blockSelected;
      // TODO - when rich text is empty - blockSelected does not get set
      if (canEmitEvent) {
        event.preventDefault();
        this.emitter.emit('pressed-keys', {
          id: this.id,
          componentId: this.id,
          coords: null,
          context: {
            code: this.editor.getText(),
            codeFull: this.editor.getText(),
            atBoundary,
          },
          keyCode: 'Backspace',
        });
      }
    },
    handleDidEnterInput(request) {
      if (request.id !== this.id) return;
      if (request.name == null || request.name === '') return;
      let { name } = request;
      if (name.includes('.') && !(name.startsWith('http://') || name.startsWith('https://'))) {
        name = `https://${name}`;
      }
      this.addLink(name);
      this.maintainFocus = false;
    },
    saveContentInVuex() {
      if (this.hasRunId) return;
      // console.log('saving content in vuex');
      // console.log(this.editor.getJSON());
      this.$store.dispatch('modernPages/updateOutputs', {
        pageId: this.id,
        outputs: {
          ...this.outputs,
          md: this.editor?.getJSON(),
        },
        isInApp: this.isInApp,
      });
    },
    addComment() {
      this.emitter.emit('did-select-contextmenu-action', {
        originId: this.pageObject(this.id).parentId,
        action: 'addComment',
        cellIdList: [this.id],
        contextMenuBlockId: this.id,
      });
      this.hidePopup();
    },
  },
  created() {
    this.emitter.on('did-enter-input', this.handleDidEnterInput);
  },
  mounted() {
    this.setupEditor();
    this.editor.on('update', () => {
      // this.saveContentInVuex();
      if (this.updateId != null) {
        clearTimeout(this.updateId);
        this.updateId = null;
      }
      this.updateId = setTimeout(() => {
        this.saveContentInVuex();
        this.updateId = null;
      }, 1000);
    });
    this.editor.on('selectionUpdate', ({ editor }) => {
      // The selection has changed.
      if (editor.state.selection.empty) {
        //
      }
    });

    this.$refs.richText.addEventListener('keydown', (e) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) return; // if Command K pressed, allow it to propagate
      if (e.key === 's' && (e.ctrlKey || e.metaKey)) return; // if Command S pressed, allow it to propagate
      // if Command Shift I pressed, allow it to propagate
      if (e.key === 'i' && e.shiftKey && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        return;
      }
      if (e.key === 'l' && e.shiftKey && (e.ctrlKey || e.metaKey)) return; // if Command Shift L pressed, allow it to propagate
      if (e.key === 'f' && e.shiftKey && (e.ctrlKey || e.metaKey)) return; // if Command Shift F pressed, allow it to propagate
      e.stopPropagation();

      // command b pressed - show detials
      if (e.key === 'b' && (e.ctrlKey || e.metaKey)) {
        this.editor.chain().focus().setDetails().run();
        return;
      }

      // command e pressed - hide detials
      if (e.key === 'e' && (e.ctrlKey || e.metaKey)) {
        this.editor.chain().focus().unsetDetails().run();
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        this.editor.commands.insertContent('    ');
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        this.considerPassingOffCursor(e);
        return;
      }

      if (e.key === 'Backspace') {
        this.handleBackspaceKey(e);
      }
    });
  },
  beforeUnmount() {
    this.saveContentInVuex();
    this.editor?.destroy();
  },
  unmounted() {
    this.emitter.off('did-enter-input', this.handleDidEnterInput);
  },
};
</script>

<style>
  .ProseMirror.tiptap-embed p.is-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: v-bind(placeholderColor);
    pointer-events: none;
    height: 0;
  }

  .ProseMirror.tiptap-embed h1.is-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: v-bind(placeholderSoftColor);
    pointer-events: none;
    height: 0;
  }

  .ProseMirror.tiptap-embed h2.is-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: v-bind(placeholderSoftColor);
    pointer-events: none;
    height: 0;
  }

  .ProseMirror.tiptap-embed h3.is-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: v-bind(placeholderSoftColor);
    pointer-events: none;
    height: 0;
  }

  [data-id^='variable-'] {
    color: inherit !important;
  }

  .ProseMirror > :first-child {
    margin-top: 0 !important;
  }

  .ProseMirror h1 {
    margin-top: 1em;
    margin-bottom: 4px;
    font-weight: 700;
    font-size: 2rem;
    line-height: 1.5;
  }

  .ProseMirror h2 {
    margin-top: 1em;
    margin-bottom: 1px;
    font-weight: 700;
    font-size: 1.6rem;
    line-height: 1.5;
  }

  .ProseMirror h3 {
    margin-top: 1em;
    margin-bottom: 1px;
    font-weight: 700;
    font-size: 1.4rem;
    line-height: 1.5;
  }

  .ProseMirror p {
    margin-top: 1px;
    margin-bottom: 1px;
    padding: 3px 2px;
    font-size: 1rem;
    line-height: 1.5;
    white-space: pre-wrap;
  }

  .ProseMirror {
    word-break: keep-all;
  }

  .ProseMirror code {
    color: v-bind(blueColor);
    background: v-bind(codeInlineBackground);
  }

  .ProseMirror pre {
    display: block;
    background: v-bind(codeBackground);
    font-family: 'DejaVuSansMono';
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
  }

  .ProseMirror pre code {
    border: none;
    padding: 0;
    background: none;
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.9);
  }

  .ProseMirror pre .hljs-keyword, .ProseMirror pre .hljs-selector-tag {
    color: #FDA7DF;
  }

  .ProseMirror pre .hljs-string, .ProseMirror pre .hljs-symbol, .ProseMirror pre .hljs-bullet {
    color: #B9F18D;
  }

  .ProseMirror pre .hljs-number, .ProseMirror pre .hljs-meta, .ProseMirror pre .hljs-built_in,
  .ProseMirror pre .hljs-builtin-name, .ProseMirror pre .hljs-literal, .ProseMirror pre .hljs-type,
  .ProseMirror pre .hljs-params {
    color: #FDA7DF;
  }

  .ProseMirror a {
    cursor: pointer;
    color: v-bind(blueColor);
    opacity: 0.7;
    word-wrap: break-word;
    text-decoration: inherit;
    background: transparent;
    border-bottom: 0.05em solid;
    border-color: v-bind(linkUnderlineColor);
    transition: border-color 100ms ease-in, opacity 100ms ease-in;
  }

  .ProseMirror a:hover {
    border-color: currentColor;
    opacity: 1;
  }

  .ProseMirror blockquote {
    margin: 7px 3px;
    border-left: 3px solid currentcolor;
  }

  .ProseMirror blockquote p {
    font-size: 1.25rem;
    padding: 0 0.9em;
    margin: 0;
  }

  .ProseMirror ol, .ProseMirror ul {
    margin: 0;
    padding: 0;
    list-style: none;
    counter-reset: counterName;
  }

  .ProseMirror li {
    display: flex;
    align-items: flex-start;
    width: 100%;
    padding-left: 2px;
    counter-increment: counterName;
    position: relative;
  }

  .ProseMirror li::before {
    /* align-self: center; */
    align-self: flex-start;
    width: 24px;
    min-width: 24px;
    margin-right: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: calc(1.5em + 3px + 3px);
    font-size: 1.09rem;
  }

  .ProseMirror ol li::before {
    content: counter(counterName) '.';
  }

  .ProseMirror ul li::before {
    align-self: flex-start;
    content: '•';
    /* margin-top: 0.1em; */
    /* margin-top: -0.1em; */
    transform: translateY(-2px);
  }

  .ProseMirror li p {
    min-width: 1px;
    /* display: flex;
    flex-direction: column; */
    text-align: left;
  }

  .ProseMirror hr {
    border: none;
    border-top: 1px solid v-bind(borderColor);
  }

  .details {
    display: flex;
    margin: 1rem 0;
    /* border: 1px solid black;
    border-radius: 0.5rem; */
    padding: 0.5rem;
  }

  .details > button {
    display: flex;
    cursor: pointer;
    background: transparent;
    border: none;
    padding: 0;
  }

  .details > button::before {
    content: '\25B6';
    display: flex;
    justify-content: center;
    align-items: center;
    width: 1.5em;
    height: 1.5em;
    color: v-bind(placeholderColor);
    font-size: 1rem;
  }

  .details.is-open > button::before {
    content: '\25BC';
  }

  .details > div {
    flex: 1 1 auto;
    align-content: center;
    align-items: center;
  }

  .details :last-child {
    margin-bottom: 0;
  }

  .mention {
    color: v-bind(blueColor) !important;
    border-radius: 2px;
    padding: 2px 4px;
    background: v-bind(bgColor) !important;
  }
</style>
