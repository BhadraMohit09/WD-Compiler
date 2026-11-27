import React, { useEffect, useRef } from 'react';
import { EditorState, Compartment } from '@codemirror/state';
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
} from '@codemirror/view';
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from '@codemirror/commands';
import {
  bracketMatching,
  HighlightStyle,
  syntaxHighlighting,
} from '@codemirror/language';
import { tags } from '@lezer/highlight';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorLanguage, EditorTheme } from '../types';

interface CodeMirrorEditorProps {
  value: string;
  language: EditorLanguage;
  fontSize: number;
  theme: EditorTheme;
  onChange: (value: string) => void;
  onRun?: () => void;
  onSave?: () => void;
}

// ── Language helpers ────────────────────────────────────────────────────────

function getLanguageExtension(lang: EditorLanguage) {
  switch (lang) {
    case 'html': return html();
    case 'css':  return css();
    case 'js':   return javascript();
  }
}

// ── Highlight styles ────────────────────────────────────────────────────────

/** Classic syntax colours for light backgrounds (similar to VS Code Light+) */
const lightHighlight = HighlightStyle.define([
  { tag: tags.keyword,              color: '#0000ff' },
  { tag: tags.controlKeyword,       color: '#0000ff' },
  { tag: tags.operatorKeyword,      color: '#0000ff' },
  { tag: tags.definitionKeyword,    color: '#0000ff' },
  { tag: tags.moduleKeyword,        color: '#0000ff' },
  { tag: tags.comment,              color: '#008000', fontStyle: 'italic' },
  { tag: tags.lineComment,          color: '#008000', fontStyle: 'italic' },
  { tag: tags.blockComment,         color: '#008000', fontStyle: 'italic' },
  { tag: tags.string,               color: '#a31515' },
  { tag: tags.special(tags.string), color: '#a31515' },
  { tag: tags.number,               color: '#098658' },
  { tag: tags.bool,                 color: '#0000ff' },
  { tag: tags.null,                 color: '#0000ff' },
  { tag: tags.className,            color: '#267f99' },
  { tag: tags.typeName,             color: '#267f99' },
  { tag: tags.propertyName,         color: '#001080' },
  { tag: tags.variableName,         color: '#001080' },
  { tag: tags.definition(tags.variableName), color: '#001080' },
  { tag: tags.function(tags.variableName),   color: '#795e26' },
  { tag: tags.function(tags.propertyName),   color: '#795e26' },
  { tag: tags.tagName,              color: '#800000' },
  { tag: tags.attributeName,        color: '#ff0000' },
  { tag: tags.attributeValue,       color: '#0000ff' },
  { tag: tags.punctuation,          color: '#000000' },
  { tag: tags.bracket,              color: '#000000' },
  { tag: tags.angleBracket,         color: '#800000' },
  { tag: tags.operator,             color: '#000000' },
  { tag: tags.unit,                 color: '#098658' },
  { tag: tags.atom,                 color: '#001080' },
]);

/** Warm-tinted token colours for Sepia Paper background */
const sepiaHighlight = HighlightStyle.define([
  { tag: tags.keyword,           color: '#7c3f00', fontWeight: 'bold' },
  { tag: tags.controlKeyword,    color: '#7c3f00', fontWeight: 'bold' },
  { tag: tags.definitionKeyword, color: '#7c3f00', fontWeight: 'bold' },
  { tag: tags.moduleKeyword,     color: '#7c3f00', fontWeight: 'bold' },
  { tag: tags.comment,           color: '#8b7355', fontStyle: 'italic' },
  { tag: tags.string,            color: '#5a2d0c' },
  { tag: tags.number,            color: '#3d6b00' },
  { tag: tags.bool,              color: '#7c3f00', fontWeight: 'bold' },
  { tag: tags.null,              color: '#7c3f00' },
  { tag: tags.className,         color: '#4b5700' },
  { tag: tags.typeName,          color: '#4b5700' },
  { tag: tags.propertyName,      color: '#3d2b00' },
  { tag: tags.variableName,      color: '#3d2b00' },
  { tag: tags.function(tags.variableName),  color: '#5c3a00' },
  { tag: tags.function(tags.propertyName),  color: '#5c3a00' },
  { tag: tags.tagName,           color: '#7c0000' },
  { tag: tags.attributeName,     color: '#c03000' },
  { tag: tags.attributeValue,    color: '#5a2d0c' },
  { tag: tags.punctuation,       color: '#3d2b00' },
  { tag: tags.bracket,           color: '#3d2b00' },
  { tag: tags.angleBracket,      color: '#7c0000' },
  { tag: tags.operator,          color: '#3d2b00' },
  { tag: tags.unit,              color: '#3d6b00' },
]);

// ── Font + layout base ───────────────────────────────────────────────────────

function baseFontTheme(fontSize: number) {
  return EditorView.theme({
    '&': {
      fontSize: `${fontSize}px`,
      height: '100%',
    },
    '.cm-content': {
      padding: '12px 0',
      lineHeight: '1.65',
      caretColor: 'currentColor',
    },
    '.cm-gutters': {
      minWidth: '44px',
      borderRight: '1px solid rgba(148, 163, 184, 0.3)',
    },
    '.cm-lineNumbers .cm-gutterElement': {
      paddingRight: '10px',
      paddingLeft: '6px',
    },
    '.cm-scroller': {
      overflowX: 'auto',
    },
  });
}

// ── Theme extension builder ──────────────────────────────────────────────────

function getThemeExtension(theme: EditorTheme, fontSize: number) {
  const base = baseFontTheme(fontSize);

  switch (theme) {
    case 'dark-slate':
      return [oneDark, base];

    case 'midnight-blue':
      return [
        oneDark,
        EditorView.theme(
          {
            '&':              { backgroundColor: '#0a192f', color: '#ccd6f6' },
            '.cm-gutters':    { backgroundColor: '#071628', color: '#4a6080', borderRight: '1px solid #1e3a5f' },
            '.cm-activeLine': { backgroundColor: 'rgba(100, 155, 255, 0.07)' },
            '.cm-activeLineGutter': { backgroundColor: '#0d2240', color: '#8bacd4' },
            '.cm-cursor':     { borderLeftColor: '#64b5f6' },
            '.cm-selectionBackground': { backgroundColor: '#1e3a5f !important' },
          },
          { dark: true }
        ),
        base,
      ];

    case 'high-contrast':
      return [
        oneDark,
        EditorView.theme(
          {
            '&':              { backgroundColor: '#000000', color: '#ffffff' },
            '.cm-gutters':    { backgroundColor: '#000000', color: '#fbbf24', borderRight: '1px solid #333' },
            '.cm-activeLine': { backgroundColor: 'rgba(255,255,255,0.1)' },
            '.cm-activeLineGutter': { backgroundColor: '#111', color: '#facc15' },
            '.cm-cursor':     { borderLeftColor: '#ffffff', borderLeftWidth: '2px' },
            '.cm-selectionBackground': { backgroundColor: '#333333 !important' },
          },
          { dark: true }
        ),
        base,
      ];

    case 'sepia-paper':
      return [
        syntaxHighlighting(sepiaHighlight, { fallback: true }),
        EditorView.theme({
          '&':              { backgroundColor: '#fdf6e3', color: '#3d2b1f' },
          '.cm-gutters':    { backgroundColor: '#f5ebd1', color: '#9c8b6e', borderRight: '1px solid #e6d8b5' },
          '.cm-activeLine': { backgroundColor: 'rgba(160, 130, 80, 0.12)' },
          '.cm-activeLineGutter': { backgroundColor: '#ede0c0', color: '#7c5a30' },
          '.cm-cursor':     { borderLeftColor: '#7c5a30' },
          '.cm-selectionBackground': { backgroundColor: '#d4c4a0 !important' },
          '&.cm-focused .cm-selectionBackground': { backgroundColor: '#c8b080 !important' },
        }),
        base,
      ];

    // light-classic (default)
    default:
      return [
        syntaxHighlighting(lightHighlight, { fallback: true }),
        EditorView.theme({
          '&':              { backgroundColor: '#ffffff', color: '#1e1e1e' },
          '.cm-gutters':    { backgroundColor: '#f8fafc', color: '#a0aec0', borderRight: '1px solid #e2e8f0' },
          '.cm-activeLine': { backgroundColor: 'rgba(37, 99, 235, 0.04)' },
          '.cm-activeLineGutter': { backgroundColor: '#eff6ff', color: '#3b82f6' },
          '.cm-cursor':     { borderLeftColor: '#1e1e1e' },
          '.cm-selectionBackground': { backgroundColor: '#add6ff !important' },
          '&.cm-focused .cm-selectionBackground': { backgroundColor: '#add6ff !important' },
          '.cm-matchingBracket': { backgroundColor: '#d4e9ff', outline: '1px solid #93c5fd' },
        }),
        base,
      ];
  }
}

// ── Component ────────────────────────────────────────────────────────────────

export const CodeMirrorEditor: React.FC<CodeMirrorEditorProps> = ({
  value,
  language,
  fontSize,
  theme,
  onChange,
  onRun,
  onSave,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef      = useRef<EditorView | null>(null);
  const langCompartment  = useRef(new Compartment());
  const themeCompartment = useRef(new Compartment());

  // Keep callbacks stable via refs so effects never re-run just because they changed
  const onChangeRef = useRef(onChange);
  const onRunRef    = useRef(onRun);
  const onSaveRef   = useRef(onSave);
  onChangeRef.current = onChange;
  onRunRef.current    = onRun;
  onSaveRef.current   = onSave;

  // Mount editor once
  useEffect(() => {
    if (!containerRef.current) return;

    const customKeys = keymap.of([
      { key: 'Mod-Enter', run: () => { onRunRef.current?.(); return true; } },
      { key: 'Mod-s',     run: () => { onSaveRef.current?.(); return true; } },
    ]);

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        history(),
        bracketMatching(),
        keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
        customKeys,
        langCompartment.current.of(getLanguageExtension(language)),
        themeCompartment.current.of(getThemeExtension(theme, fontSize)),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({ state, parent: containerRef.current });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync external content changes (project switch, reset, lesson load)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({ changes: { from: 0, to: current.length, insert: value } });
    }
  }, [value]);

  // Swap language extension
  useEffect(() => {
    viewRef.current?.dispatch({
      effects: langCompartment.current.reconfigure(getLanguageExtension(language)),
    });
  }, [language]);

  // Swap theme + font size (single compartment keeps transitions clean)
  useEffect(() => {
    viewRef.current?.dispatch({
      effects: themeCompartment.current.reconfigure(getThemeExtension(theme, fontSize)),
    });
  }, [theme, fontSize]);

  return <div ref={containerRef} className="h-full w-full min-w-0 overflow-hidden" />;
};

export default CodeMirrorEditor;
