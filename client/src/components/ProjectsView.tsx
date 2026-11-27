import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import {
  getSavedProjects,
  createProjectLocally,
  renameProjectLocally,
  duplicateProjectLocally,
  deleteProjectLocally,
  setActiveProjectId,
} from '../utils/projectStorage';
import { bundleProjectHtml } from '../compiler/bundler';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setCurrentProject, setActiveSection } from '../store/compilerSlice';
import {
  Plus,
  Search,
  Trash2,
  Copy,
  Download,
  Pencil,
  Check,
  X,
  FolderOpen,
  Code2,
} from 'lucide-react';

export const ProjectsView: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentProjectId = useAppSelector(
    (state) => state.compiler.currentProject._id
  );

  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  useEffect(() => {
    setProjects(getSavedProjects());
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const created = createProjectLocally(newTitle);
    setNewTitle('');
    setProjects(getSavedProjects());
    dispatch(setCurrentProject(created));
    dispatch(setActiveSection('playground'));
  };

  const handleOpen = (proj: Project) => {
    setActiveProjectId(proj._id);
    dispatch(setCurrentProject(proj));
    dispatch(setActiveSection('playground'));
  };

  const handleStartRename = (proj: Project) => {
    setEditingId(proj._id);
    setEditingTitle(proj.title);
  };

  const handleSaveRename = (id: string) => {
    if (editingTitle.trim()) {
      setProjects(renameProjectLocally(id, editingTitle));
    }
    setEditingId(null);
  };

  const handleDuplicate = (id: string) => {
    setProjects(duplicateProjectLocally(id));
  };

  const handleDelete = (id: string) => {
    if (!confirm('Delete this project? This cannot be undone.')) return;
    setProjects(deleteProjectLocally(id));
  };

  const handleExportHtml = (proj: Project) => {
    const html = bundleProjectHtml(proj.html, proj.css, proj.js);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${proj.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'project'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              My Projects
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Projects are saved locally in your browser. Export HTML anytime to
              back up or submit work.
            </p>
          </div>
        </div>

        {/* Create + Search */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <form onSubmit={handleCreate} className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="New project title..."
              className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>
          </form>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search saved projects..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Project List */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
            <FolderOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-medium text-slate-700">
              {projects.length === 0
                ? 'No saved projects yet.'
                : 'No projects match your search.'}
            </p>
            <p className="text-xs text-slate-500">
              Create a new project above or click Save in the Playground.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((proj) => {
              const isActive = proj._id === currentProjectId;
              const isEditing = editingId === proj._id;
              return (
                <div
                  key={proj._id}
                  className={`bg-white border rounded-xl p-4 flex flex-col justify-between gap-4 ${
                    isActive ? 'border-blue-400 ring-1 ring-blue-100' : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-2">
                    {isEditing ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveRename(proj._id);
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          autoFocus
                          className="flex-1 min-w-0 px-2 py-1 text-sm border border-blue-400 rounded bg-white text-slate-900 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveRename(proj._id)}
                          className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                          title="Save name"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="p-1 text-slate-500 hover:bg-slate-100 rounded"
                          title="Cancel"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-sm font-semibold text-slate-900 truncate">
                          {proj.title}
                        </h2>
                        {isActive && (
                          <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                            Active
                          </span>
                        )}
                      </div>
                    )}
                    <p className="text-xs text-slate-500">
                      Updated{' '}
                      {proj.updatedAt
                        ? new Date(proj.updatedAt).toLocaleDateString()
                        : 'recently'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpen(proj)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Open</span>
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleStartRename(proj)}
                        title="Rename"
                        className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(proj._id)}
                        title="Duplicate"
                        className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportHtml(proj)}
                        title="Export HTML"
                        className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(proj._id)}
                        title="Delete"
                        className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};
