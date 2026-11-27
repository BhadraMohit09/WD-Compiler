import React, { useState, useRef, useEffect, Suspense, lazy } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setActiveLanguage,
  updateCode,
  setEditorFontSize,
  setEditorTheme,
} from '../store/compilerSlice';
import { EditorLanguage, EditorTheme } from '../types';
import { Copy, Check, Minus, Plus, ChevronDown, Palette } from 'lucide-react';

const CodeMirrorEditor = lazy(() => import('./CodeMirrorEditor'));

interface EditorPaneProps {
  onType: () => void;
  onRun?: () => void;
  onSave?: () => void;
}

const TABS: { id: EditorLanguage; label: string; shortLabel: string }[] = [
  { id: 'html', label: 'HTML', shortLabel: 'HTML' },
  { id: 'css', label: 'CSS', shortLabel: 'CSS' },
  { id: 'js', label: 'JavaScript', shortLabel: 'JS' },
];

const THEME_OPTIONS: {
  value: EditorTheme;
  label: string;
  /** bg swatch colour */
  bg: string;
  /** text swatch colour */
  text: string;
  dark: boolean;
}[] = [
  { value: 'light-classic', label: 'Light Classic',   bg: '#ffffff', text: '#0f172a', dark: false },
  { value: 'sepia-paper',   label: 'Sepia Paper',     bg: '#fdf6e3', text: '#3d2b1f', dark: false },
  { value: 'dark-slate',    label: 'Dark Slate',      bg: '#282c34', text: '#abb2bf', dark: true  },
  { value: 'midnight-blue', label: 'Midnight Blue',   bg: '#0a192f', text: '#ccd6f6', dark: true  },
  { value: 'high-contrast', label: 'High Contrast',   bg: '#000000', text: '#ffffff', dark: true  },
];

export const EditorPane: React.FC<EditorPaneProps> = ({
  onType,
  onRun,
  onSave,
}) => {
  const dispatch = useAppDispatch();
  const { currentProject, activeLanguage, editorFontSize, editorTheme } =
    useAppSelector((state) => state.compiler);

  const [copied, setCopied] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const themeDropdownRef = useRef<HTMLDivElement>(null);

  const code = currentProject[activeLanguage];
  const activeTheme = THEME_OPTIONS.find((t) => t.value === editorTheme) ?? THEME_OPTIONS[0];

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleChange = (nextValue: string) => {
    dispatch(updateCode({ lang: activeLanguage, code: nextValue }));
    onType();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleSelectTheme = (value: EditorTheme) => {
    dispatch(setEditorTheme(value));
    setThemeOpen(false);
  };

  return (
    <section className="flex flex-col h-full w-full min-w-0 bg-white">
      {/* ── Editor Toolbar ── */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-2 sm:px-3 py-1.5 gap-2 shrink-0">

        {/* Language Tabs */}
        <div className="flex items-center gap-1 min-w-0">
          {TABS.map((tab) => {
            const active = activeLanguage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => dispatch(setActiveLanguage(tab.id))}
                className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-colors min-h-[32px] ${
                  active
                    ? 'bg-white text-blue-700 border border-slate-200 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5 shrink-0">

          {/* ── Theme Picker ── */}
          <div ref={themeDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setThemeOpen((v) => !v)}
              title="Change editor theme"
              className="flex items-center gap-1.5 h-[32px] px-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-xs font-medium text-slate-700"
            >
              {/* colour swatch */}
              <span
                className="w-4 h-4 rounded-sm border border-slate-300 shrink-0 flex items-center justify-center"
                style={{ backgroundColor: activeTheme.bg }}
              >
                <span
                  className="text-[6px] font-black leading-none"
                  style={{ color: activeTheme.text }}
                >
                  A
                </span>
              </span>
              <span className="hidden sm:inline max-w-[90px] truncate">{activeTheme.label}</span>
              <Palette className="sm:hidden w-3.5 h-3.5 text-slate-500" />
              <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${themeOpen ? 'rotate-180' : ''}`} />
            </button>

            {themeOpen && (
              <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-slate-200 rounded-lg shadow-lg py-1 min-w-[180px]">
                {THEME_OPTIONS.map((opt) => {
                  const selected = opt.value === editorTheme;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectTheme(opt.value)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs transition-colors ${
                        selected
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {/* swatch preview */}
                      <span
                        className="w-5 h-5 rounded border border-slate-200 shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: opt.bg }}
                      >
                        <span
                          className="text-[7px] font-black leading-none"
                          style={{ color: opt.text }}
                        >
                          A
                        </span>
                      </span>
                      <span className="font-medium">{opt.label}</span>
                      {selected && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Font Size Control */}
          <div className="flex items-center bg-white border border-slate-200 rounded-md h-[32px]">
            <button
              type="button"
              onClick={() => dispatch(setEditorFontSize(editorFontSize - 1))}
              title="Decrease font size"
              className="px-1.5 text-slate-600 hover:text-slate-900 h-full flex items-center justify-center min-w-[26px]"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-1 text-[11px] font-mono text-slate-700 select-none">
              {editorFontSize}px
            </span>
            <button
              type="button"
              onClick={() => dispatch(setEditorFontSize(editorFontSize + 1))}
              title="Increase font size"
              className="px-1.5 text-slate-600 hover:text-slate-900 h-full flex items-center justify-center min-w-[26px]"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            title="Copy current tab code"
            className="flex items-center gap-1 px-2.5 h-[32px] rounded-md bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {copied ? 'Copied' : 'Copy'}
            </span>
          </button>
        </div>
      </div>

      {/* ── CodeMirror 6 Editor ── */}
      <div className="flex-1 min-h-0 min-w-0 overflow-hidden">
        <Suspense
          fallback={
            <div className="h-full w-full flex items-center justify-center text-xs text-slate-500 bg-white">
              Loading editor…
            </div>
          }
        >
          <CodeMirrorEditor
            value={code}
            language={activeLanguage}
            fontSize={editorFontSize}
            theme={editorTheme}
            onChange={handleChange}
            onRun={onRun}
            onSave={onSave}
          />
        </Suspense>
      </div>
    </section>
  );
};
