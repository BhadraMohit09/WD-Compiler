import React from 'react';
import { useAppSelector } from '../store/hooks';
import { ShieldCheck, HardDrive } from 'lucide-react';

export const StatusBar: React.FC = () => {
  const { currentProject, saveStatus } = useAppSelector((state) => state.compiler);
  const total =
    (currentProject.html?.length || 0) +
    (currentProject.css?.length || 0) +
    (currentProject.js?.length || 0);
  const kb = (total / 1024).toFixed(1);

  const statusText =
    saveStatus === 'saved'
      ? 'Saved locally'
      : saveStatus === 'saving'
      ? 'Saving...'
      : saveStatus === 'error'
      ? 'Storage full — export HTML to back up'
      : 'Unsaved changes';

  const statusDotClass =
    saveStatus === 'saved'
      ? 'bg-emerald-500'
      : saveStatus === 'saving'
      ? 'bg-amber-500'
      : saveStatus === 'error'
      ? 'bg-red-500'
      : 'bg-slate-400';

  return (
    <footer className="h-7 border-t border-slate-200 bg-white px-3 flex items-center justify-between text-[11px] text-slate-500 select-none shrink-0 z-10">
      {/* Left — save status + storage type */}
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex items-center gap-1.5 font-medium text-slate-700 shrink-0">
          <span className={`w-2 h-2 rounded-full ${statusDotClass}`} />
          <span>{statusText}</span>
        </span>
        <span className="hidden sm:inline text-slate-300">&bull;</span>
        <span className="hidden sm:inline-flex items-center gap-1 text-slate-500 truncate">
          <HardDrive className="w-3 h-3" />
          Browser Storage
        </span>
      </div>

      {/* Right — size, sandbox badge, attribution */}
      <div className="flex items-center gap-3 shrink-0">
        <span className="hidden md:inline text-slate-500">
          3 files, {kb}&nbsp;KB
        </span>
        <span className="hidden sm:inline text-slate-300">&bull;</span>
        <span className="flex items-center gap-1 text-slate-600">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span className="hidden min-[400px]:inline">Sandboxed Preview</span>
        </span>
        <span className="text-slate-300">&bull;</span>
        <a
          href="https://bhadramohit.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 hover:text-blue-600 transition-colors"
        >
          Built by{' '}
          <span className="font-semibold text-slate-700 hover:text-blue-600">
            Bhadra Mohit
          </span>
        </a>
      </div>
    </footer>
  );
};
