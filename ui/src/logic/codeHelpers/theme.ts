import { EditorView } from '@codemirror/view';
import { tags as t } from '@lezer/highlight';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import theme from '@/global/theme';

const heightOfSQL = '248';

const baseThemeObject = {
  '&': {
  },
  '&.cm-focused': {
    outline: 'none !important',
    // border: `1px solid ${theme.appTheme().activeBorder}`,
    // borderRadius: '4px',
  },
  '.cm-content': {
    fontFamily: 'SF Mono, SFMono-Regular, ui-monospace, Consolas, monospace',
  },
  '.cm-line': {
    padding: '2px 2px 2px 4px',
    minHeight: '24px',
  },
  '.cm-placeholder': {
    fontFamily: 'SF Mono, SFMono-Regular, ui-monospace, Consolas, monospace',
  },
  '.cm-tooltip-autocomplete': {
    borderRadius: '4px',
  },
  '.cm-tooltip-autocomplete > ul': {
    minWidth: '180px',
    width: '324px',
    height: '100%',
    maxHeight: '40vh !important',
    padding: '6px 0 !important',
    fontFamily: 'SF Mono, SFMono-Regular, ui-monospace, Consolas, monospace',
  },
  '.cm-tooltip-autocomplete > ul > li': {
    width: '100%',
    fontSize: '0.875rem',
    minHeight: '28px',
    display: 'flex',
    alignItems: 'center',
    padding: '0 !important',
    fontFamily: 'SF Mono, SFMono-Regular, ui-monospace, Consolas, monospace',
  },
  '.cm-completionIcon': {
    display: 'flex !important',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 'inherit !important',
    flexShrink: '0',
    height: '20px',
    width: '20px !important',
    padding: '0 !important',
    marginLeft: '14px',
    marginRight: '6px',
    borderRadius: '4px',
  },
  '.cm-completionLabel': {
    flex: '1 1 auto',
    marginRight: '14px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  '.cm-completionMatchedText': {
    textDecoration: 'none !important',
  },
};

// Base theme
export const baseTheme = EditorView.baseTheme(baseThemeObject);

// codeOnly base theme
export const codeOnlyBaseTheme = EditorView.baseTheme({
  ...baseThemeObject,
  '&.cm-editor': {
    minHeight: `${heightOfSQL}px`,
    maxHeight: `${heightOfSQL}px`,
  },
  '.cm-gutters': {
    // padding: '0px !important',
    borderTopLeftRadius: '6px !important',
    borderBottomLeftRadius: '6px !important',
    left: '1px',
    // top: '1px',
    transform: 'translateY(1px)',
    overflow: 'hidden',
    borderRight: `1px solid ${theme.appTheme().border}`,
    minHeight: `${heightOfSQL}px !important`,
  },
  '.cm-gutter': {
    background: '#F5F5F7',
  },
  '.cm-gutterElement': {
    // marginTop: '0px !important',
    // padding: '0px 2px 1px 2px !important',
    minWidth: '32px !important',
    paddingRight: '4px !important',
    fontFamily: 'SF Mono, SFMono-Regular, ui-monospace, Consolas, monospace',
  },
  '.cm-lineNumbers': {
    // marginTop: '0px !important',
  },
});

// codeOnly base theme
export const codeOnlyBaseThemeForJSON = EditorView.baseTheme({
  ...baseThemeObject,
  '&.cm-editor': {
    minHeight: '320px',
    maxHeight: '320px',
  },
  '.cm-gutters': {
    // padding: '0px !important',
    borderTopLeftRadius: '6px !important',
    borderBottomLeftRadius: '6px !important',
    left: '1px',
    // top: '1px',
    transform: 'translateY(1px)',
    overflow: 'hidden',
    borderRight: `1px solid ${theme.appTheme().border}`,
    minHeight: '320px !important',
  },
  '.cm-gutter': {
    background: '#F5F5F7',
  },
  '.cm-gutterElement': {
    // marginTop: '0px !important',
    // padding: '0px 2px 1px 2px !important',
    minWidth: '32px !important',
    paddingRight: '4px !important',
    fontFamily: 'SF Mono, SFMono-Regular, ui-monospace, Consolas, monospace',
  },
  '.cm-lineNumbers': {
    // marginTop: '0px !important',
  },
});

// Light theme
export const lightColors = EditorView.theme({
  '&': {
    color: '#A6A6A6',
  },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
    // backgroundColor: 'hsla(230, 62%, 47%, 0.3)',
  },
  '.cm-cursor': {
    borderLeftColor: '#333',
  },
  '.cm-placeholder': {
    color: '#A6A6A6',
  },
  '.cm-tooltip': {
    background: theme.appTheme().popupBackground,
    boxShadow: theme.appTheme().popupBoxShadow,
    color: `${theme.appTheme().headingText} !important`,
    overflow: 'hidden',
    maxWidth: 'calc(100vw - 24px)',
    border: '0',
  },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    background: `${theme.appTheme().hoverBackground} !important`,
    color: `${theme.appTheme().headingText} !important`,
  },
}, { dark: false });

export const lightHightlightStyle = HighlightStyle.define([
  {
    tag: t.keyword,
    color: '#1289A7',
  },
  {
    tag: [t.name, t.deleted, t.character, t.propertyName, t.macroName],
    color: '#333',
  },
  {
    tag: [t.function(t.variableName), t.labelName],
    color: '#333',
  },
  {
    tag: [t.definition(t.name), t.separator],
    color: '#ED4C67',
  },
  {
    tag: [
      t.typeName, t.className, t.number, t.changed, t.annotation, t.modifier, t.self, t.namespace,
    ],
    color: '#833471',
  },
  {
    tag: [t.operator, t.operatorKeyword, t.url, t.escape, t.regexp, t.link, t.special(t.string)],
    color: '#F79F1F',
  },
  {
    tag: [t.meta, t.comment],
    color: '#A6A6A6',
  },
  {
    tag: t.strong,
    fontWeight: '400',
  },
  {
    tag: t.emphasis,
    fontStyle: 'italic',
  },
  {
    tag: t.strikethrough,
    textDecoration: 'line-through',
  },
  {
    tag: t.link,
    cursor: 'pointer',
    color: 'rgba(55, 53, 47, 0.16)',
    backgroundImage: 'linear-gradient(to right, rgba(55, 53, 47, 0.16) 0%, rgba(55, 53, 47, 0.16) 100%)',
    backgroundRepeat: 'repeat-x',
    backgroundPosition: '0px 100%',
    backgroundSize: '100% 1px',
    transition: 'background 100ms ease-in-out, color 100ms ease-in-out',
  },
  {
    tag: t.heading,
    fontWeight: 'bold',
    color: '#333',
  },
  {
    tag: [t.atom, t.bool, t.special(t.variableName)],
    color: '#333',
  },
  {
    tag: [t.processingInstruction, t.string, t.inserted],
    color: '#009432',
  },
  {
    tag: t.invalid,
    color: '#EA2027',
  },
]);

/// Extension to enable the light theme (theme + highlight style)
export const lightTheme = [lightColors, syntaxHighlighting(lightHightlightStyle)];

// Dark theme
export const darkColors = EditorView.theme({
  '&': {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
    backgroundColor: 'rgba(10, 189, 227, 0.3)', // teal
  },
  '.cm-cursor': {
    borderLeftColor: 'rgba(255, 255, 255, 0.9)',
  },
  '.cm-placeholder': {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  '.cm-tooltip': {
    background: 'rgb(63, 68, 71)',
    boxShadow: theme.appTheme().popupBoxShadow,
    color: 'rgba(255, 255, 255, 0.9) !important',
    overflow: 'hidden',
    maxWidth: 'calc(100vw - 24px)',
    border: '0',
  },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    background: 'rgb(71, 76, 80) !important',
    color: 'rgba(255, 255, 255, 0.9) !important',
  },
}, { dark: true });

export const darkHightlightStyle = HighlightStyle.define([
  {
    tag: t.keyword,
    color: '#FDA7DF',
  },
  {
    tag: [t.name, t.deleted, t.character, t.propertyName, t.macroName],
    color: 'rgba(255, 255, 255, 0.9)',
  },
  {
    tag: [t.function(t.variableName), t.labelName],
    color: 'rgba(255, 255, 255, 0.9)',
  },
  {
    tag: [t.definition(t.name), t.separator],
    color: '#ED4C67',
  },
  {
    tag: [
      t.typeName, t.className, t.number, t.changed, t.annotation, t.modifier, t.self, t.namespace,
    ],
    color: '#FDA7DF',
  },
  {
    tag: [t.operator, t.operatorKeyword, t.url, t.escape, t.regexp, t.link, t.special(t.string)],
    color: '#FFC312',
  },
  {
    tag: [t.meta, t.comment],
    color: 'rgba(255, 255, 255, 0.6)',
  },
  {
    tag: t.strong,
    fontWeight: '400',
  },
  {
    tag: t.emphasis,
    fontStyle: 'italic',
  },
  {
    tag: t.strikethrough,
    textDecoration: 'line-through',
  },
  {
    tag: t.link,
    cursor: 'pointer',
    color: 'rgba(55, 53, 47, 0.16)',
    backgroundImage: 'linear-gradient(to right, rgba(55, 53, 47, 0.16) 0%, rgba(55, 53, 47, 0.16) 100%)',
    backgroundRepeat: 'repeat-x',
    backgroundPosition: '0px 100%',
    backgroundSize: '100% 1px',
    transition: 'background 100ms ease-in-out, color 100ms ease-in-out',
  },
  {
    tag: t.heading,
    fontWeight: 'bold',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  {
    tag: [t.atom, t.bool, t.special(t.variableName)],
    color: 'rgba(255, 255, 255, 0.9)',
  },
  {
    tag: [t.processingInstruction, t.string, t.inserted],
    color: '#C4E538',
  },
  {
    tag: t.invalid,
    color: '#EA2027',
  },
]);

export const darkTheme = [darkColors, syntaxHighlighting(darkHightlightStyle)];
