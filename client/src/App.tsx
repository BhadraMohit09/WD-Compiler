import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import {
  setCurrentProject,
  setIsCompiling,
  setSaveStatus,
  addConsoleMessage,
  toggleFullscreen,
} from './store/compilerSlice';
import { Navbar } from './components/Navbar';
import { EditorPane } from './components/EditorPane';
import { PreviewPane } from './components/PreviewPane';
import { LearnView } from './components/LearnView';
import { ProjectModal } from './components/ProjectModal';
import { ShareModal } from './components/ShareModal';
import { bundleProjectHtml } from './compiler/bundler';
import { saveProjectLocally } from './utils/projectStorage';
import { Code2, Monitor, Minimize2 } from 'lucide-react';

export const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    currentProject,
    autoRun,
    viewMode,
    activeSection,
    isFullscreen,
    splitPercent,
  } = useAppSelector((state) => state.compiler);

  const [bundledSrc, setBundledSrc] = useState('');
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');

  const compileDebounceTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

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
        }
      } catch (e) {
        console.warn('Failed to parse shared code hash:', e);
      }
    }
    compileProject();
  }, []);

  // Re-compile when project changes (e.g., from LearnView or Reset)
  useEffect(() => {
    compileProject();
  }, [currentProject._id]);

  // Listen to messages from preview iframe runtime bridge
  useEffect(() => {
    const handleRuntimeMessage = (event: MessageEvent) => {
      if (event.data && event.data.source === 'wd-compiler-runtime') {
        const { type, text } = event.data;
        dispatch(
          addConsoleMessage({
            id: 'log-' + Math.random().toString(36).substring(2, 9),
            type,
            text,
            timestamp: new Date().toLocaleTimeString(),
          })
        );
      }
    };
    window.addEventListener('message', handleRuntimeMessage);
    return () => window.removeEventListener('message', handleRuntimeMessage);
  }, [dispatch]);

  const handleType = () => {
    if (autoRun) {
      if (compileDebounceTimer.current) {
        clearTimeout(compileDebounceTimer.current);
      }
      compileDebounceTimer.current = setTimeout(() => {
        compileProject();
      }, 350);
    }
  };

  const handleSave = () => {
    dispatch(setSaveStatus('saving'));
    const saved = saveProjectLocally(currentProject);
    dispatch(setCurrentProject(saved));
    dispatch(setSaveStatus('saved'));
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      {!isFullscreen && (
        <Navbar
          onRun={compileProject}
          onSave={handleSave}
          onOpenProjects={() => setIsProjectsOpen(true)}
          onOpenShare={() => setIsShareOpen(true)}
        />
      )}

      {isFullscreen && (
        <button
          type="button"
          onClick={() => dispatch(toggleFullscreen())}
          className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-100 border border-slate-700 text-xs font-medium shadow-lg"
        >
          <Minimize2 className="w-4 h-4" />
          <span>Exit Fullscreen</span>
        </button>
      )}

      {activeSection === 'learn' ? (
        <LearnView onOpenInPlayground={() => setMobileTab('editor')} />
      ) : (
        <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Mobile View Switcher */}
          <div className="flex md:hidden border-b border-slate-800 bg-slate-950 p-1.5 gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileTab('editor')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium min-h-[40px] ${
                mobileTab === 'editor'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 text-slate-300'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Code</span>
            </button>
            <button
              type="button"
              onClick={() => {
                compileProject();
                setMobileTab('preview');
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium min-h-[40px] ${
                mobileTab === 'preview'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 text-slate-300'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>

          {/* Mobile Content */}
          <div className="flex-1 flex md:hidden min-h-0 overflow-hidden">
            {mobileTab === 'editor' ? (
              <EditorPane onType={handleType} />
            ) : (
              <PreviewPane bundledSrc={bundledSrc} />
            )}
          </div>

          {/* Desktop Split View */}
          <div className="hidden md:flex flex-1 min-h-0 overflow-hidden">
            {(viewMode === 'both' || viewMode === 'editor') && (
              <div
                style={{
                  width: viewMode === 'both' ? `${splitPercent}%` : '100%',
                }}
                className="h-full min-w-0 border-r border-slate-800"
              >
                <EditorPane onType={handleType} />
              </div>
            )}
            {(viewMode === 'both' || viewMode === 'preview') && (
              <div
                style={{
                  width:
                    viewMode === 'both' ? `${100 - splitPercent}%` : '100%',
                }}
                className="h-full min-w-0"
              >
                <PreviewPane bundledSrc={bundledSrc} />
              </div>
            )}
          </div>
        </main>
      )}

      <ProjectModal
        isOpen={isProjectsOpen}
        onClose={() => setIsProjectsOpen(false)}
        onSelectProject={(project) => dispatch(setCurrentProject(project))}
        currentProjectId={currentProject._id}
      />
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        project={currentProject}
        bundledSrc={bundledSrc}
      />
    </div>
  );
};

export default App;
