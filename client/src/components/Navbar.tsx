import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setActiveSection,
  setPresentationMode,
  resetProject,
  toggleAutoRun,
} from '../store/compilerSlice';
import { AppSection } from '../types';
import {
  Play,
  RotateCcw,
  Share2,
  BookOpen,
  Code2,
  Save,
  Home,
  FolderKanban,
  Target,
  Presentation,
} from 'lucide-react';

interface NavbarProps {
  onRun: () => void;
  onSave: () => void;
  onOpenShare: () => void;
  onRequestPresentation: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'playground', label: 'Playground', icon: Code2 },
  { id: 'practice', label: 'Practice', icon: Target },
  { id: 'projects', label: 'My Projects', icon: FolderKanban },
];

export const Navbar: React.FC<NavbarProps> = ({
  onRun,
  onSave,
  onOpenShare,
  onRequestPresentation,
}) => {
  const dispatch = useAppDispatch();
  const { activeSection, autoRun, saveStatus, currentProject } =
    useAppSelector((state) => state.compiler);

  return (
    <header className="border-b border-slate-200 bg-white shrink-0 z-20">
      <div className="h-14 px-3 sm:px-4 flex items-center justify-between gap-2">
        {/* Left: Brand & Navigation */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <button
            type="button"
            onClick={() => dispatch(setActiveSection('home'))}
            className="flex items-center gap-2 shrink-0 text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
              WD
            </div>
            <span className="font-semibold text-slate-900 hidden sm:inline text-sm md:text-base">
              WD Compiler
            </span>
          </button>

          <nav
            aria-label="Primary"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => dispatch(setActiveSection(item.id))}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors min-h-[34px] shrink-0 ${
                    active
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Playground Actions */}
        {activeSection === 'playground' && (
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className="hidden xl:inline-block text-xs text-slate-500 max-w-[140px] truncate mr-1"
              title={currentProject.title}
            >
              {currentProject.title}
            </span>

            <button
              type="button"
              onClick={() => dispatch(toggleAutoRun())}
              title="Toggle Auto-Run"
              className={`hidden lg:inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors min-h-[34px] ${
                autoRun
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              Auto: {autoRun ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={onRun}
              title="Run Code (Ctrl+Enter)"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium transition-colors min-h-[34px]"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Run</span>
            </button>

            <button
              type="button"
              onClick={onSave}
              title="Save Project (Ctrl+S)"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-medium transition-colors min-h-[34px]"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {saveStatus === 'saved' ? 'Saved' : 'Save'}
              </span>
            </button>

            <button
              type="button"
              onClick={onRequestPresentation}
              title="Classroom Presentation Mode"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium transition-colors min-h-[34px]"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Present</span>
            </button>

            <button
              type="button"
              onClick={onOpenShare}
              title="Share or Export HTML"
              className="hidden sm:flex items-center justify-center p-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 min-h-[34px] min-w-[34px]"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (confirm('Reset editor to starter code?')) {
                  dispatch(resetProject());
                }
              }}
              title="Reset to Starter Code"
              className="hidden md:flex items-center justify-center p-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 min-h-[34px] min-w-[34px]"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
