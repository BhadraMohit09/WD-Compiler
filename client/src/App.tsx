import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import {
  setCurrentProject,
  setActiveSection,
  setIsCompiling,
  setSaveStatus,
  addConsoleMessage,
  setPresentationMode,
  setEditorFontSize,
  setSplitPercent,
} from './store/compilerSlice';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { EditorPane } from './components/EditorPane';
import { PreviewPane } from './components/PreviewPane';
import { LearnView } from './components/LearnView';
import { PracticeView } from './components/PracticeView';
import { ProjectsView } from './components/ProjectsView';
import { ShareModal } from './components/ShareModal';
import { TeacherPasscodeModal } from './components/TeacherPasscodeModal';
import { StatusBar } from './components/StatusBar';
import { bundleProjectHtml } from './compiler/bundler';
import { saveProjectLocally, savePrefs } from './utils/projectStorage';
import { Code2, Monitor, Play, Minimize2, Minus, Plus } from 'lucide-react';

export const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    currentProject,
    autoRun,
    viewMode,
    activeSection,
    isPresentationMode,
    editorFontSize,
    editorTheme,
    splitPercent,
  } = useAppSelector((state) => state.compiler);

  const [bundledSrc, setBundledSrc] = useState('');
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');
  const [presentationView, setPresentationView] = useState<'split' | 'editor' | 'preview'>('split');

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const compileDebounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveDebounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const compileProject = useCallback(() => {
    dispatch(setIsCompiling(true));
    const bundled = bundleProjectHtml(
      currentProject.html,
      currentProject.css,
      currentProject.js
    );
    setBundledSrc(bundled);
    setTimeout(() => {
      dispatch(setIsCompiling(false));
    }, 150);
  }, [currentProject.html, currentProject.css, currentProject.js, dispatch]);

  // Initial compilation & hash decode if opened from share link
  useEffect(() => {
    if (window.location.hash.startsWith('#code=')) {
      try {
        const raw = window.location.hash.replace('#code=', '');
        const json = decodeURIComponent(atob(raw));
        const parsed = JSON.parse(json);
        if (parsed.html || parsed.css || parsed.js) {
          dispatch(
            setCurrentProject({
              _id: 'shared-' + Date.now(),
              title: parsed.title || 'Shared Project',
              html: parsed.html || '',
              css: parsed.css || '',
              js: parsed.js || '',
            })
          );
          dispatch(setActiveSection('playground'));
        }
      } catch (e) {
        console.warn('Failed to parse shared code hash:', e);
      }
    }
    compileProject();
  }, []);

  // Re-compile when project changes (e.g., from LearnView, PracticeView, or Reset)
  useEffect(() => {
    compileProject();
  }, [currentProject._id]);

  // Persist editor preferences outside reducers
  useEffect(() => {
    savePrefs(editorFontSize, editorTheme);
  }, [editorFontSize, editorTheme]);

  // Listen to messages from preview iframe runtime bridge with source validation
  useEffect(() => {
    const handleRuntimeMessage = (event: MessageEvent) => {
      if (
        iframeRef.current?.contentWindow &&
        event.source !== iframeRef.current.contentWindow
      ) {
        return;
      }
      if (event.data && event.data.source === 'wd-compiler-runtime') {
        const { type, text } = event.data;
        if (
          typeof text === 'string' &&
          (type === 'log' || type === 'info' || type === 'warn' || type === 'error')
        ) {
          dispatch(
            addConsoleMessage({
              id: 'log-' + Math.random().toString(36).substring(2, 9),
              type,
              text,
              timestamp: new Date().toLocaleTimeString(),
            })
          );
        }
      }
    };
    window.addEventListener('message', handleRuntimeMessage);
    return () => window.removeEventListener('message', handleRuntimeMessage);
  }, [dispatch]);

  const handleSave = useCallback(() => {
    dispatch(setSaveStatus('saving'));
    const { project, ok } = saveProjectLocally(currentProject);
    if (ok) {
      dispatch(setCurrentProject(project));
      dispatch(setSaveStatus('saved'));
    } else {
      dispatch(setSaveStatus('error'));
    }
  }, [currentProject, dispatch]);

  const handleType = () => {
    if (autoRun) {
      if (compileDebounceTimer.current) {
        clearTimeout(compileDebounceTimer.current);
      }
      compileDebounceTimer.current = setTimeout(() => {
        compileProject();
      }, 350);
    }

    if (saveDebounceTimer.current) {
      clearTimeout(saveDebounceTimer.current);
    }
    saveDebounceTimer.current = setTimeout(() => {
      const { ok } = saveProjectLocally(currentProject);
      dispatch(setSaveStatus(ok ? 'saved' : 'error'));
    }, 1000);
  };

  const handleDividerMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      const percent = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      dispatch(setSplitPercent(percent));
    };
    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col bg-slate-50 text-slate-900 overflow-hidden">
      {!isPresentationMode && (
        <Navbar
          onRun={compileProject}
          onSave={handleSave}
          onOpenShare={() => setIsShareOpen(true)}
          onRequestPresentation={() => setIsTeacherModalOpen(true)}
        />
      )}

      {isPresentationMode && (
        <header className="h-14 border-b border-slate-200 bg-white px-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
              Presentation
            </span>
            <span className="font-semibold text-slate-900 truncate text-base">
              {currentProject.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center bg-slate-100 rounded-lg p-1 gap-1">
              {(['split', 'editor', 'preview'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPresentationView(mode)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold capitalize ${
                    presentationView === mode
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="flex items-center bg-white border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => dispatch(setEditorFontSize(editorFontSize - 2))}
                title="Decrease font size"
                className="p-2 text-slate-700 hover:bg-slate-50"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-mono font-semibold text-slate-800">
                {editorFontSize}px
              </span>
              <button
                type="button"
                onClick={() => dispatch(setEditorFontSize(editorFontSize + 2))}
                title="Increase font size"
                className="p-2 text-slate-700 hover:bg-slate-50"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={compileProject}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Run</span>
            </button>

            <button
              type="button"
              onClick={() => dispatch(setPresentationMode(false))}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              <Minimize2 className="w-4 h-4" />
              <span>Exit</span>
            </button>
          </div>
        </header>
      )}

      {activeSection === 'home' && !isPresentationMode && (
        <HomeView onRequestPresentation={() => setIsTeacherModalOpen(true)} />
      )}

      {activeSection === 'learn' && !isPresentationMode && (
        <LearnView onOpenInPlayground={() => setMobileTab('editor')} />
      )}

      {activeSection === 'practice' && !isPresentationMode && (
        <PracticeView onOpenInPlayground={() => setMobileTab('editor')} />
      )}

      {activeSection === 'projects' && !isPresentationMode && <ProjectsView />}

      {(activeSection === 'playground' || isPresentationMode) && (
        <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Mobile Code / Preview Switcher */}
          <div className="flex md:hidden border-b border-slate-200 bg-white p-1.5 gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileTab('editor')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-semibold min-h-[38px] ${
                mobileTab === 'editor'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Code</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-semibold min-h-[38px] ${
                mobileTab === 'preview'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>

          {/* Mobile Single-Pane View */}
          <div className="flex-1 flex md:hidden min-h-0 overflow-hidden">
            <div className={mobileTab === 'editor' ? 'flex-1 flex min-w-0 min-h-0' : 'hidden'}>
              <EditorPane
                onType={handleType}
                onRun={compileProject}
                onSave={handleSave}
              />
            </div>
            <div className={mobileTab === 'preview' ? 'flex-1 flex min-w-0 min-h-0' : 'hidden'}>
              <PreviewPane bundledSrc={bundledSrc} iframeRef={iframeRef} />
            </div>
          </div>

          {/* Desktop Split / Fullscreen View */}
          <div
            ref={splitContainerRef}
            className="hidden md:flex flex-1 min-h-0 overflow-hidden"
          >
            {((isPresentationMode && presentationView !== 'preview') ||
              (!isPresentationMode && viewMode !== 'preview')) && (
              <div
                style={{
                  width:
                    (isPresentationMode && presentationView === 'editor') ||
                    (!isPresentationMode && viewMode === 'editor')
                      ? '100%'
                      : `${splitPercent}%`,
                }}
                className="h-full min-w-0 flex flex-col"
              >
                <EditorPane
                  onType={handleType}
                  onRun={compileProject}
                  onSave={handleSave}
                />
              </div>
            )}

            {((isPresentationMode && presentationView === 'split') ||
              (!isPresentationMode && viewMode === 'both')) && (
              <div
                role="separator"
                aria-orientation="vertical"
                onMouseDown={handleDividerMouseDown}
                className="w-1.5 bg-slate-200 hover:bg-blue-400 cursor-col-resize shrink-0 transition-colors"
                title="Drag to resize"
              />
            )}

            {((isPresentationMode && presentationView !== 'editor') ||
              (!isPresentationMode && viewMode !== 'editor')) && (
              <div
                style={{
                  width:
                    (isPresentationMode && presentationView === 'preview') ||
                    (!isPresentationMode && viewMode === 'preview')
                      ? '100%'
                      : `${100 - splitPercent}%`,
                }}
                className="h-full min-w-0 flex flex-col"
              >
                <PreviewPane bundledSrc={bundledSrc} iframeRef={iframeRef} />
              </div>
            )}
          </div>
        </main>
      )}

      {!isPresentationMode && <StatusBar />}

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        project={currentProject}
        bundledSrc={bundledSrc}
      />

      <TeacherPasscodeModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
        onSuccess={() => {
          dispatch(setActiveSection('playground'));
          dispatch(setPresentationMode(true));
        }}
      />
    </div>
  );
};

export default App;
