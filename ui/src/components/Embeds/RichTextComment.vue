<template>
  <div
    :style="containerStyle"
    ref="richText"
  >
    <editor-content :editor="editor" ref="editor" />
  </div>
</template>

<script>
/* eslint-disable max-len */

import { mapGetters } from 'vuex';
import tippy from 'tippy.js';
import { Editor, EditorContent, VueRenderer } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Mention from '@tiptap/extension-mention';
import Placeholder from '@tiptap/extension-placeholder';

import MentionList from './RichText/MentionList.vue';

export default {
  name: 'RichTextComment',
  components: {
    EditorContent,
  },
  emits: ['pressed-enter', 'focus', 'blur'],
  props: {
    md: {
      type: [Object, String],
    },
    id: String,
    isEditable: {
      type: Boolean,
      default: true,
    },
    autofocus: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      editor: null,
      component: null,
      popup: null,
      metionNameEntered: false,
      mentionNameFlag: false,
      defaultContainerStyle: {
        flexGrow: '1',
        flexShrink: '1',
        textAlign: 'left',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-all',
        fontFamily: 'Inter, -apple-system, Verdana',
      },
    };
  },
  watch: {
    showingMentionList(val) {
      if (!val && this.component != null) {
        this.popup[0].destroy();
        this.component.destroy();
        this.component = null;
        this.popup = null;
      }
    },
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        color: this.appTheme.palette.neutral[900],
        '--mention-color': this.appTheme.subtitleText,
      };
    },
    mentionNameList() {
      return this.allUsers;
    },
    mentionList() {
      return [
        {
          title: 'Users',
          items: this.allUsers,
        },
      ];
    },
    mentionColor() {
      return this.appTheme.palette.primary[500];
    },
    ...mapGetters('modernPages', ['currPage']),
    ...mapGetters('user', ['allUsers']),
    ...mapGetters('misc', ['showingMentionList']),
  },
  methods: {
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
    fullName(user) {
      if (user.fname && user.lname) {
        return `${user.fname} ${user.lname}`;
      }

      return user.email;
    },
    getMentions(value) {
      const { content } = value;
      const contentList = content[0].content;
      const mentions = [];
      if (contentList == null) return mentions;

      contentList.forEach((x) => {
        if (x.type === 'mention') {
          mentions.push(x.attrs.id);
        }
      });
      return mentions;
    },
    didPressEnter() {
      let value = this.editor.getHTML();

      // The comment may be padded with an empty paragraph tag, strip it
      if (value.endsWith('<p></p>')) {
        // console.log('stripping end para tags');
        value = value.slice(0, -7);
      }

      let mentions = [];
      if (this.mentionNameFlag) {
        mentions = this.getMentions(this.editor?.getJSON());
        this.mentionNameFlag = false;
      }

      this.$emit('pressed-enter', { id: this.id, value, mentions });
      this.editor.commands.clearContent();
    },
    sendAtKey() {
      this.$refs.editor.$el.dispatchEvent(new KeyboardEvent('keydown', { key: 'enter' }));
    },
    handleDidClickSend(result) {
      if (result.id !== this.id) return;
      this.didPressEnter();
    },
  },
  mounted() {
    // list of extensions in defaultExtensions
    // doc paragraph text bold italic code strike hardBreak heading blockquote bulletList orderedList listItem horizontalRule codeBlock history dropCursor gapCursor
    const allowedExt = ['doc', 'paragraph', 'text', 'bold', 'italic', 'code'];
    // const customExt = [...defaultExtensions()].filter((e) => allowedExt.includes(e.config.name));
    const customExt = [StarterKit].filter((e) => allowedExt.includes(e.config.name));
    this.editor = new Editor({
      content: this.md,
      editable: this.isEditable,
      autofocus: this.autofocus ? 'end' : false,
      editorProps: {
        attributes: {
          class: 'tiptap-comment',
        },
      },
      extensions: [
        Document,
        Text,
        Paragraph,
        ...customExt,
        Placeholder.configure({
          placeholder: 'Add a comment...',
        }),
        Mention.configure({
          HTMLAttributes: {
            class: 'mention',
          },
          suggestion: {
            // items: ({ query }) => (this.mentionNameList.filter((item) => this.fullName(item).toLowerCase().startsWith(query.toLowerCase())).slice(0, 10)),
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
                onKeyDown: (props) => {
                  if (props.event.key === 'Enter') {
                    this.metionNameEntered = true;
                  }
                  return component.ref?.onKeyDown(props);
                },
                onExit: () => {
                  if (this.component != null) {
                    popup[0].destroy();
                    component.destroy();
                    this.component = null;
                    this.popup = null;
                  }
                  this.$store.dispatch('misc/setShowingMentionList', false);
                },
              };
            },
          },
        }),
      ],
    });
    this.editor.on('focus', () => {
      this.$emit('focus');
    });
    this.editor.on('blur', () => {
      this.$emit('blur', this.editor.getHTML());
    });
    this.$refs.richText.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        e.stopPropagation();
        this.editor.commands.insertText('    ');
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        if (this.metionNameEntered) {
          this.metionNameEntered = false;
          this.mentionNameFlag = true;
          return;
        }

        this.didPressEnter();
      }
    });

    // Sub events from parent
    this.emitter.on('did-click-at-mention', this.sendAtKey);
    this.emitter.on('did-click-send', this.handleDidClickSend);
  },
  beforeUnmount() {
    this.editor.destroy();

    // Unsub events from parent
    this.emitter.off('did-click-at-mention', this.sendAtKey);
    this.emitter.off('did-click-send', this.handleDidClickSend);
  },
};
</script>

<style>
  .ProseMirror.tiptap-comment p {
    margin: 0;
    font-size: 14px;
    line-height: 1.2;
  }

  .ProseMirror.tiptap-comment .mention {
    color: v-bind(mentionColor) !important;
    border-radius: 2px;
    padding: 2px 4px;
  }

  .ProseMirror.tiptap-comment p.is-editor-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: var(--placeholder-color);
    pointer-events: none;
    height: 0;
  }

</style>
