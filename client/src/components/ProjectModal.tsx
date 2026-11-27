import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Search, 
  Trash2, 
  Copy, 
  FileCode, 
  Calendar, 
  Check, 
  Download
} from 'lucide-react';
import { Project } from '../types';
import {
  getSavedProjects,
  createProjectLocally,
  deleteProjectLocally,
  duplicateProjectLocally,
} from '../utils/projectStorage';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (proj: Project) => void;
  currentProjectId: string;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  currentProjectId
}) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const fetchProjects = () => {
    setLoading(true);
    setProjects(getSavedProjects());
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      fetchProjects();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const created = createProjectLocally(newTitle);
    setNewTitle('');
    setIsCreating(false);
    fetchProjects();
    onSelectProject(created);
    onClose();
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this project?')) return;
    setProjects(deleteProjectLocally(id));
  };

  const handleDuplicate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setProjects(duplicateProjectLocally(id));
  };

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-[#111322] border border-[#24273d] rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-[#24273d] flex items-center justify-between bg-[#15182b]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <FileCode className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Project Dashboard</h2>
              <p className="text-xs text-slate-400">Manage and explore your saved web playgrounds</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#202338] transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar: Search & New Button */}
        <div className="p-4 border-b border-[#24273d] flex flex-col sm:flex-row gap-3 bg-[#0d0f1b]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#171929] border border-[#24273d] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 outline-none focus:border-purple-500 placeholder:text-slate-500"
            />
          </div>
          <button
            onClick={() => setIsCreating(!isCreating)}
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>

        {/* New Project Inline Form */}
        {isCreating && (
          <form onSubmit={handleCreate} className="p-4 bg-[#171929] border-b border-[#24273d] flex gap-2">
            <input
              type="text"
              placeholder="Project title (e.g. Portfolio Card)..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              autoFocus
              className="flex-1 bg-[#101220] border border-[#24273d] rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium transition-all"
            >
              Create
            </button>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-xs font-medium hover:bg-slate-700 transition-all"
            >
              Cancel
            </button>
          </form>
        )}

        {/* Projects List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {loading ? (
            <div className="py-12 text-center text-sm text-slate-400 font-mono">
              Loading projects from cloud database...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <FileCode className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm">No projects found</p>
              <p className="text-xs text-slate-500 mt-1">Create a new project or select from templates.</p>
            </div>
          ) : (
            filtered.map((proj) => {
              const isCurrent = proj._id === currentProjectId;
              return (
                <div
                  key={proj._id}
                  onClick={() => {
                    onSelectProject(proj);
                    onClose();
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                    isCurrent
                      ? 'bg-purple-950/30 border-purple-500/50 shadow-md'
                      : 'bg-[#151829] border-[#24273d] hover:border-purple-500/40 hover:bg-[#1a1d32]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-white truncate">
                        {proj.title}
                      </span>
                      {isCurrent && (
                        <span className="text-[10px] bg-purple-600/30 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-medium">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                      <span className="flex items-center gap-1 font-mono">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {proj.updatedAt ? new Date(proj.updatedAt).toLocaleDateString() : 'Just now'}
                      </span>
                      <span>&bull;</span>
                      <span className="text-slate-400">HTML &bull; CSS &bull; JS</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => handleDuplicate(proj._id, e)}
                      title="Duplicate project"
                      className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#252844] transition-all"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(proj._id, e)}
                      title="Delete project"
                      className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
