import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setActiveSection,
  toggleFullscreen,
  resetProject,
  toggleAutoRun,
} from '../store/compilerSlice';
import {
  Play,
  RotateCcw,
  Maximize2,
  Minimize2,
  FolderOpen,
  Share2,
  BookOpen,
  Code2,
  Save,
} from 'lucide-react';

interface NavbarProps {
  onRun: () => void;
  onSave: () => void;
  onOpenProjects: () => void;
  onOpenShare: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onRun,
  onSave,
  onOpenProjects,
  onOpenShare,
}) => {
  const dispatch = useAppDispatch();
  const { activeSection, isFullscreen, autoRun, saveStatus, currentProject } =
    useAppSelector((state) => state.compiler);

  return (
    <header className="h-14 border-b border-slate-800 bg-slate-950 px-3 sm:px-4 flex items-center justify-between gap-2 shrink-0">
      {/* Left: Brand & Section Switcher */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            WD
          </div>
          <span className="font-semibold text-slate-100 hidden sm:inline text-sm md:text-base truncate">
            Classroom Playground
          </span>
        </div>

        <nav className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            type="button"
            onClick={() => dispatch(setActiveSection('playground'))}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[34px] ${
              activeSection === 'playground'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Playground</span>
          </button>
          <button
            type="button"
            onClick={() => dispatch(setActiveSection('learn'))}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[34px] ${
              activeSection === 'learn'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Learn</span>
          </button>
        </nav>
      </div>

      {/* Right: Playground Actions */}
      {activeSection === 'playground' && (
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span
            className="hidden lg:inline-block text-xs text-slate-400 max-w-[160px] truncate mr-1"
            title={currentProject.title}
          >
            {currentProject.title}
          </span>

          <button
            type="button"
            onClick={() => dispatch(toggleAutoRun())}
            title="Toggle Auto-Run"
            className={`hidden md:inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors min-h-[36px] ${
              autoRun
                ? 'border-emerald-700 bg-emerald-950/60 text-emerald-300'
                : 'border-slate-700 bg-slate-900 text-slate-400'
            }`}
          >
            Auto: {autoRun ? 'ON' : 'OFF'}
          </button>

          <button
            type="button"
            onClick={onRun}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-medium transition-colors min-h-[36px]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Run</span>
          </button>

          <button
            type="button"
            onClick={() => dispatch(resetProject())}
            title="Reset Code"
            className="p-2 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onSave}
            title={saveStatus === 'saving' ? 'Saving...' : 'Save Project'}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-medium transition-colors min-h-[36px]"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {saveStatus === 'saving'
                ? 'Saving'
                : saveStatus === 'unsaved'
                ? 'Save*'
                : 'Saved'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenProjects}
            title="Saved Projects"
            className="p-2 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <FolderOpen className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            title="Share Code"
            className="p-2 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => dispatch(toggleFullscreen())}
            title={isFullscreen ? 'Exit Fullscreen' : 'Classroom Fullscreen'}
            className="hidden md:flex p-2 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors min-h-[36px] min-w-[36px] items-center justify-center"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      )}
    </header>
  );
};
