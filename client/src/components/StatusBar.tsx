import React from 'react';
import { useAppSelector } from '../store/hooks';
import { ShieldCheck } from 'lucide-react';

export const StatusBar: React.FC = () => {
  const { currentProject, saveStatus } = useAppSelector((state) => state.compiler);
  const total = (currentProject.html?.length || 0) + (currentProject.css?.length || 0) + (currentProject.js?.length || 0);
  const kb = (total / 1024).toFixed(1);

return (
  <footer className="h-7 border-t border-[#24273d] bg-[#0c0d17] px-3 flex items-center justify-between text-[11px] font-mono text-slate-400 select-none shrink-0 z-10">
    <div className="flex items-center gap-3">
      <span className="flex items-center gap-1.5 text-slate-300">
        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
        HTML, CSS & JS (Browser)
      </span>
      <span className="hidden sm:inline">&bull;</span>
      <span className="hidden sm:inline">
        {saveStatus === 'saved' ? 'Draft kept in memory & cloud' : 'Unsaved changes'}
      </span>
    </div>
    <div className="flex items-center gap-3">
      <span className="hidden md:inline">
        3 files, {kb} KB
      </span>
      <span className="hidden sm:inline">&bull;</span>
      <span className="flex items-center gap-1 text-purple-400">
        <ShieldCheck className="w-3 h-3" />
        <span className="hidden min-[400px]:inline">Sandboxed Execution</span>
      </span>
    </div>
  </footer>);
};
