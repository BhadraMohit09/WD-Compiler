import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setDeviceMode,
  setViewMode,
  setConsoleOpen,
  clearConsole,
} from '../store/compilerSlice';
import {
  Monitor,
  Tablet,
  Smartphone,
  Terminal,
  Trash2,
  Maximize2,
  Minimize2,
  AlertCircle,
} from 'lucide-react';

interface PreviewPaneProps {
  bundledSrc: string;
}

export const PreviewPane: React.FC<PreviewPaneProps> = ({ bundledSrc }) => {
  const dispatch = useAppDispatch();
  const { deviceMode, viewMode, consoleOpen, consoleMessages, isCompiling } =
    useAppSelector((state) => state.compiler);

  const errorCount = consoleMessages.filter((m) => m.type === 'error').length;

  const iframeWidthClass =
    deviceMode === 'mobile'
      ? 'w-[375px] max-w-full border-x border-slate-300 shadow-lg'
      : deviceMode === 'tablet'
      ? 'w-[768px] max-w-full border-x border-slate-300 shadow-lg'
      : 'w-full';

  return (
    <section className="flex flex-col h-full w-full bg-slate-100">
      {/* Preview Toolbar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-3 py-1.5 gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-300">Preview</span>
          {isCompiling && (
            <span className="text-[11px] text-blue-400">Updating...</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Device Width Switcher (Desktop) */}
          <div className="hidden lg:flex items-center bg-slate-900 border border-slate-800 rounded-md p-0.5">
            <button
              type="button"
              onClick={() => dispatch(setDeviceMode('fit'))}
              title="Full Width"
              className={`p-1.5 rounded text-xs ${
                deviceMode === 'fit'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => dispatch(setDeviceMode('tablet'))}
              title="Tablet Width (768px)"
              className={`p-1.5 rounded text-xs ${
                deviceMode === 'tablet'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => dispatch(setDeviceMode('mobile'))}
              title="Mobile Width (375px)"
              className={`p-1.5 rounded text-xs ${
                deviceMode === 'mobile'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Console Toggle */}
          <button
            type="button"
            onClick={() => dispatch(setConsoleOpen(!consoleOpen))}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium min-h-[32px] ${
              consoleOpen
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Console</span>
            {errorCount > 0 && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold">
                <AlertCircle className="w-2.5 h-2.5" />
                {errorCount}
              </span>
            )}
          </button>

          {/* Expand Preview (Desktop) */}
          <button
            type="button"
            onClick={() =>
              dispatch(setViewMode(viewMode === 'preview' ? 'both' : 'preview'))
            }
            title={viewMode === 'preview' ? 'Show Split View' : 'Expand Preview'}
            className="hidden md:flex p-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 min-h-[32px] min-w-[32px] items-center justify-center"
          >
            {viewMode === 'preview' ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Sandboxed Iframe Container */}
      <div className="flex-1 min-h-0 flex justify-center bg-slate-200 overflow-auto">
        <iframe
          title="Student Code Preview"
          srcDoc={bundledSrc}
          sandbox="allow-scripts allow-modals"
          className={`h-full bg-white transition-all ${iframeWidthClass}`}
        />
      </div>

      {/* Collapsible Console Panel */}
      {consoleOpen && (
        <div className="h-44 border-t border-slate-800 bg-slate-950 text-slate-200 flex flex-col shrink-0">
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-800 text-xs">
            <span className="font-medium text-slate-300">
              JavaScript Console ({consoleMessages.length})
            </span>
            <button
              type="button"
              onClick={() => dispatch(clearConsole())}
              className="flex items-center gap-1 text-slate-400 hover:text-white"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 font-mono text-xs space-y-1">
            {consoleMessages.length === 0 ? (
              <div className="text-slate-500 italic px-1 py-2">
                No console output yet. Use console.log() or trigger an error to
                see output here.
              </div>
            ) : (
              consoleMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`px-2 py-1 rounded flex items-start gap-2 ${
                    msg.type === 'error'
                      ? 'bg-red-950/60 text-red-300 border border-red-900/50'
                      : msg.type === 'warn'
                      ? 'bg-amber-950/50 text-amber-300'
                      : 'text-slate-200'
                  }`}
                >
                  <span className="text-slate-500 shrink-0">
                    [{msg.timestamp}]
                  </span>
                  <span className="whitespace-pre-wrap break-all">
                    {msg.text}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
};
