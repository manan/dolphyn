<template>
  <div
    :style="containerStyle"
    ref="richText"
  >
    <editor-content :editor="editor" ref="editor" :spellcheck="false" />
  </div>
</template>

<script>
/* eslint-disable max-len */

import { mapGetters } from 'vuex';
import { Editor, EditorContent, Extension } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Placeholder from '@tiptap/extension-placeholder';

import stringIcon from '@/assets/icons/icon-type-string.svg';

import VueComponent from '@/logic/richTextHelpers/inlineButton';

export default {
  name: 'RichTextHybrid',
  components: {
    EditorContent,
  },
  emits: ['pressed-enter', 'focus', 'blur', 'change'],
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
    blockActive: {
      type: Boolean,
      default: false,
    },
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
  },
  data() {
    return {
      spellCheck: false,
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
      stringIcon,
    };
  },
  watch: {
    blockActive() {
      if (this.blockActive) {
        this.editor.commands.focus();
      }
    },
  },
  computed: {
    containerStyle() {
      return {
        ...this.defaultContainerStyle,
        // color: this.appTheme.palette.neutral[900],
      };
    },
    mentionNameList() {
      return this.allUsers;
    },
    ...mapGetters('modernPages', ['currPage']),
    ...mapGetters('user', ['allUsers']),
  },
  methods: {
    didPressEnter() {
      this.$emit('pressed-enter', { id: this.id, value: this.editor.getText() });
    },
    getCurrentRange() {
      const rangeCurrent = {
        from: this.editor.state.selection.anchor,
        to: this.editor.state.selection.head,
      };
      return rangeCurrent;
    },
    getEndRange() {
      const num = this.editor.state.doc.content.size;
      return {
        from: num - 1,
        to: num,
      };
    },
    addComponent(range, propsForSchema = {}) {
      this.editor.chain().focus().insertContentAt(range, [
        // {
        //   type: 'text',
        //   text: ' ',
        // },
        {
          type: 'vueComponent',
          attrs: {
            propsForSchema: {
              ...propsForSchema,
              minimal: true,
              isSmall: true,
            },
          },
        },
        {
          type: 'text',
          text: ' ',
        },
      ]).run();
      this.editor.commands.focus('end');
    },
    addFocus() {
      this.editor.commands.focus('end');
    },
    handleAddCustomComponent(request) {
      if (request.id !== this.id) return;
      this.addComponent(this.getEndRange(), request);
    },
  },
  created() {
    this.emitter.on('add-custom-component', this.handleAddCustomComponent);
  },
  mounted() {
    // list of extensions in defaultExtensions
    // doc paragraph text bold italic code strike hardBreak heading blockquote bulletList orderedList listItem horizontalRule codeBlock history dropCursor gapCursor
    const allowedExt = ['doc', 'paragraph', 'text'];
    const customExt = [StarterKit].filter((e) => allowedExt.includes(e.config.name));

    const Keymap = Extension.create({
      name: 'keymapCustom',
      addKeyboardShortcuts() {
        return {
          Enter: () => true,
        };
      },
    });

    let content = this.md;
    if (this.contentArraySaved.length > 0) {
      content = {
        type: 'doc',
        content: this.contentArraySaved,
      };
    }

    this.editor = new Editor({
      content,
      editable: this.isEditable,
      autofocus: this.autofocus ? 'end' : false,
      // autofocus: false,
      editorProps: {
        attributes: {
          class: 'tiptap-hybrid',
        },
      },
      extensions: [
        Document,
        Text,
        Paragraph,
        ...customExt,
        Keymap,
        Placeholder.configure({
          placeholder: this.placeholder,
        }),
        VueComponent,
      ],
    });
    this.editor.on('focus', () => {
      this.$emit('focus');
    });
    this.editor.on('blur', () => {
      // this.$emit('blur', this.editor.state.doc.textContent);
      this.$emit('blur', this.editor.getText());
    });
    this.$refs.richText.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        // e.preventDefault();
        // e.stopPropagation();
        // this.editor.commands.insertContent('    ');
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        // e.stopPropagation();

        // this.didPressEnter();
        // return;
      }
    });
    this.editor.on('update', () => {
      this.$emit('change', this.editor?.getJSON());
    });
  },
  beforeUnmount() {
    this.editor.destroy();
  },
  unmounted() {
    this.emitter.off('add-custom-component', this.handleAddCustomComponent);
  },
};
</script>

<style>
  .ProseMirror.tiptap-hybrid {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }

  .ProseMirror.tiptap-hybrid > p {
    margin: 0;
    font-size: 0.875rem;
    line-height: 2.8;
    flex: 1 1 150px;
    max-width: 350px;
    overflow-wrap: break-word;
    hyphens: auto;
    transform: translateY(1px);
  }

  .ProseMirror.tiptap-hybrid > p > span {
    transform: translateY(-5px); /* -5px and 2.8 line height or -3px and 2 line height */
    display: inline;
    padding: none !important;
  }

  .ProseMirror.tiptap-hybrid > p > span p {
    display: inline;
    padding: none !important;
  }

  .ProseMirror.tiptap-hybrid .is-empty {
    color: grey;
  }

  .ProseMirror.tiptap-hybrid p.is-editor-empty {
    display: block;
  }

  .ProseMirror.tiptap-hybrid p.is-editor-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: var(--placeholder-color);
    pointer-events: none;
    height: 0;
  }

</style>
