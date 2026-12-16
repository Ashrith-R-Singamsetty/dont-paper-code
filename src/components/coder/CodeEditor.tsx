import React, { useEffect, useRef } from 'react';
import { Compartment, EditorState } from '@codemirror/state';
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  highlightSpecialChars,
  keymap,
  lineNumbers,
} from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching, HighlightStyle, indentOnInput, syntaxHighlighting } from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { cpp } from '@codemirror/lang-cpp';
import { java } from '@codemirror/lang-java';
import { python } from '@codemirror/lang-python';
import { tags } from '@lezer/highlight';
import { CodeLanguage } from '../../services/codeExecution/types';

interface CodeEditorProps {
  value: string;
  language: CodeLanguage;
  theme: 'light' | 'dark';
  fontSize?: number;
  onChange: (nextValue: string) => void;
  onRunShortcut?: () => void;
}

function getLangExtension(language: CodeLanguage) {
  switch (language) {
    case 'cpp':
      return cpp();
    case 'java':
      return java();
    case 'python':
      return python();
  }
}

const algoCodeHighlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.operatorKeyword], color: '#f08a6d', fontWeight: '700' },
  { tag: [tags.typeName, tags.className, tags.namespace], color: '#93cfc6', fontWeight: '600' },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: '#93cfc6', fontWeight: '600' },
  { tag: [tags.string, tags.special(tags.string)], color: '#e6c477' },
  { tag: [tags.number, tags.bool, tags.null], color: '#f3bcae' },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: '#9da1b0', fontStyle: 'italic' },
  { tag: [tags.operator, tags.punctuation], color: '#c8c5bf' },
]);

function buildThemeExtension(theme: 'light' | 'dark', fontSize: number) {
  const isDark = theme === 'dark';
  return [
    EditorView.theme(
      {
        '&': {
          height: '100%',
          backgroundColor: isDark ? '#101114' : '#2d2e32',
          color: '#e9e6e0',
          fontSize: `${fontSize}px`,
          fontFamily: 'var(--font-mono)',
        },
        '.cm-scroller': {
          fontFamily: 'var(--font-mono)',
          lineHeight: '1.62',
          overflow: 'auto',
        },
        '.cm-content': {
          padding: '0.75rem 0',
          caretColor: '#e8694e',
        },
        '.cm-gutters': {
          backgroundColor: isDark ? '#0d0e11' : '#26272b',
          color: isDark ? '#6c6e77' : '#7c7e87',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          minWidth: '42px',
        },
        '.cm-activeLine': {
          backgroundColor: 'rgba(232, 105, 78, 0.12)',
        },
        '.cm-activeLineGutter': {
          backgroundColor: 'rgba(232, 105, 78, 0.18)',
          color: '#f2f0eb',
          fontWeight: '700',
        },
        '.cm-cursor': {
          borderLeftColor: '#e8694e',
          borderLeftWidth: '2px',
        },
        '&.cm-focused .cm-selectionBackground, ::selection': {
          backgroundColor: 'rgba(232, 105, 78, 0.3)',
        },
        '&.cm-focused': {
          outline: 'none',
        },
      },
      { dark: true }
    ),
    syntaxHighlighting(algoCodeHighlight),
  ];
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  language,
  theme,
  fontSize = 13.5,
  onChange,
  onRunShortcut,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const langComp = useRef(new Compartment());
  const themeComp = useRef(new Compartment());
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRunShortcut);
  const internalUpdateRef = useRef(false);

  onChangeRef.current = onChange;
  onRunRef.current = onRunShortcut;

  useEffect(() => {
    if (!hostRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightSpecialChars(),
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        langComp.current.of(getLangExtension(language)),
        themeComp.current.of(buildThemeExtension(theme, fontSize)),
        keymap.of([
          {
            key: 'Mod-Enter',
            run: () => {
              onRunRef.current?.();
              return true;
            },
          },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            internalUpdateRef.current = true;
            onChangeRef.current(update.state.doc.toString());
            internalUpdateRef.current = false;
          }
        }),
      ],
    });

    const view = new EditorView({ state, parent: hostRef.current });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  // Reconfigure language
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: langComp.current.reconfigure(getLangExtension(language)),
    });
  }, [language]);

  // Reconfigure theme & font size
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: themeComp.current.reconfigure(buildThemeExtension(theme, fontSize)),
    });
  }, [theme, fontSize]);

  // Sync external document changes (switching problem / language / reset starter)
  useEffect(() => {
    const view = viewRef.current;
    if (!view || internalUpdateRef.current) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  return (
    <div
      ref={hostRef}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '240px',
        overflow: 'hidden',
      }}
    />
  );
};
