/* eslint-disable no-param-reassign */
/* eslint-disable spaced-comment */
/* eslint-disable max-len */
/* eslint-disable import/first */
/* eslint-disable object-curly-newline */
/* eslint-disable import/prefer-default-export */

import { highlightSpecialChars, drawSelection, keymap, EditorView, rectangularSelection } from '@codemirror/view';

import { EditorState } from '@codemirror/state';

import { indentOnInput, bracketMatching, defaultHighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';

const customSetup = [
  /*@__PURE__*/highlightSpecialChars(),
  /*@__PURE__*/history(),
  /*@__PURE__*/drawSelection(),
  EditorView.lineWrapping,
  /*@__PURE__*/EditorState.allowMultipleSelections.of(true),
  /*@__PURE__*/indentOnInput(),
  syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
  /*@__PURE__*/bracketMatching(),
  /*@__PURE__*/closeBrackets(),
  /*@__PURE__*/rectangularSelection(),
  /*@__PURE__*/keymap.of([
    ...closeBracketsKeymap,
    ...defaultKeymap,
    ...historyKeymap,
  ]),
];

export { customSetup };
