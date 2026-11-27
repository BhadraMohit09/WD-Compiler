import React, { useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setActiveLanguage,
  updateCode,
  setEditorFontSize,
  setEditorTheme,
} from '../store/compilerSlice';
import { EditorLanguage, EditorTheme } from '../types';
import { Copy, Check, Minus, Plus } from 'lucide-react';

interface EditorPaneProps {
  onType: () => void;
}

const TABS: { id: EditorLanguage; label: string; shortLabel: string }[] = [
  { id: 'html', label: 'HTML', shortLabel: 'HTML' },
  { id: 'css', label: 'CSS', shortLabel: 'CSS' },
  { id: 'js', label: 'JavaScript', shortLabel: 'JS' },
];

const THEME_STYLES: Record<
  EditorTheme,
  {
    label: string;
    bg: string;
    text: string;
    gutterBg: string;
    gutterText: string;
    border: string;
  }
> = {
  'light-classic': {
    label: 'Classic (White / Black)',
    bg: 'bg-white',
    text: 'text-black placeholder-slate-400',
    gutterBg: 'bg-slate-50',
    gutterText: 'text-slate-400',
    border: 'border-slate-200',
  },
  'dark-slate': {
    label: 'Dark Slate',
    bg: 'bg-slate-900',
    text: 'text-slate-100 placeholder-slate-500',
    gutterBg: 'bg-slate-950/60',
    gutterText: 'text-slate-500',
    border: 'border-slate-800',
  },
  'high-contrast': {
    label: 'High Contrast (Black / White)',
    bg: 'bg-black',
    text: 'text-white placeholder-slate-500',
    gutterBg: 'bg-black',
    gutterText: 'text-amber-300',
    border: 'border-slate-700',
  },
  'sepia-paper': {
    label: 'Sepia Paper',
    bg: 'bg-[#fdf6e3]',
    text: 'text-[#1e293b] placeholder-[#94a3b8]',
    gutterBg: 'bg-[#f5ebd1]',
    gutterText: 'text-[#64748b]',
    border: 'border-[#e6d8b5]',
  },
  'midnight-blue': {
    label: 'Midnight Blue',
    bg: 'bg-[#0a192f]',
    text: 'text-[#e2e8f0] placeholder-[#64748b]',
    gutterBg: 'bg-[#061021]',
    gutterText: 'text-[#64748b]',
    border: 'border-[#1e3a5f]',
  },
};

export const EditorPane: React.FC<EditorPaneProps> = ({ onType }) => {
  const dispatch = useAppDispatch();
  const { currentProject, activeLanguage, editorFontSize, editorTheme } =
    useAppSelector((state) => state.compiler);

  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const code = currentProject[activeLanguage];
  const lineCount = Math.max(1, code.split('\n').length);
  const theme = THEME_STYLES[editorTheme] || THEME_STYLES['light-classic'];

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    dispatch(updateCode({ lang: activeLanguage, code: e.target.value }));
    onType();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextValue = code.substring(0, start) + '  ' + code.substring(end);
      dispatch(updateCode({ lang: activeLanguage, code: nextValue }));
      onType();
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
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

  return (
    <section className={`flex flex-col h-full w-full min-w-0 ${theme.bg}`}>
      {/* Editor Tabs & Classroom Controls */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-800 bg-slate-950 px-2 sm:px-3 py-1.5 gap-1.5 shrink-0">
        <div className="flex items-center gap-1">
          {TABS.map((tab) => {
            const isActive = activeLanguage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => dispatch(setActiveLanguage(tab.id))}
                className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[34px] ${
                  isActive
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Theme Selector */}
          <select
            aria-label="Editor Theme"
            value={editorTheme}
            onChange={(e) =>
              dispatch(setEditorTheme(e.target.value as EditorTheme))
            }
            className="bg-slate-900 text-slate-200 border border-slate-800 rounded-md px-2 py-1 text-xs min-h-[32px] max-w-[130px] sm:max-w-none focus:outline-none focus:border-blue-500"
          >
            {Object.entries(THEME_STYLES).map(([key, val]) => (
              <option key={key} value={key}>
                {val.label}
              </option>
            ))}
          </select>

          {/* Font size controls */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-md">
            <button
              type="button"
              onClick={() => dispatch(setEditorFontSize(editorFontSize - 2))}
              title="Decrease Font Size"
              className="p-1.5 text-slate-300 hover:text-white min-h-[32px] min-w-[26px] flex items-center justify-center"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs text-slate-300 px-1 tabular-nums">
              {editorFontSize}px
            </span>
            <button
              type="button"
              onClick={() => dispatch(setEditorFontSize(editorFontSize + 2))}
              title="Increase Font Size"
              className="p-1.5 text-slate-300 hover:text-white min-h-[32px] min-w-[26px] flex items-center justify-center"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy Code"
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-medium min-h-[32px]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Editor Area */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Line Numbers */}
        <div
          aria-hidden="true"
          style={{ fontSize: `${editorFontSize}px`, lineHeight: 1.6 }}
          className={`hidden sm:block py-4 px-3 text-right select-none font-mono border-r overflow-hidden ${theme.gutterBg} ${theme.gutterText} ${theme.border}`}
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i + 1}>{i + 1}</div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label={`${activeLanguage.toUpperCase()} code editor`}
          style={{ fontSize: `${editorFontSize}px`, lineHeight: 1.6 }}
          className={`flex-1 w-full h-full p-3 sm:p-4 font-mono resize-none focus:outline-none overflow-auto ${theme.bg} ${theme.text}`}
          placeholder={`Write your ${activeLanguage.toUpperCase()} code here...`}
        />
      </div>
    </section>
  );
};
