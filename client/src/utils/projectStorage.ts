import { EditorTheme, Project } from '../types';

const PROJECTS_KEY = 'wd_classroom_projects_v2';
const ACTIVE_PROJECT_ID_KEY = 'wd_classroom_active_id';
const PREFS_KEY = 'wd_classroom_prefs';

// Legacy keys for one-time non-destructive migration
const LEGACY_SINGLE_PROJECT_KEY = 'wd_classroom_project';
const LEGACY_PROJECTS_KEY = 'wd_classroom_projects';

const VALID_THEMES: EditorTheme[] = [
  'light-classic',
  'dark-slate',
  'high-contrast',
  'sepia-paper',
  'midnight-blue',
];

function safeReadJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function safeWriteJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function isValidProject(p: unknown): p is Project {
  if (!p || typeof p !== 'object') return false;
  const candidate = p as Record<string, unknown>;
  return (
    typeof candidate._id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.html === 'string' &&
    typeof candidate.css === 'string' &&
    typeof candidate.js === 'string'
  );
}

/**
 * Migrates any legacy localStorage project data into the unified v2 store.
 * Never deletes legacy keys until v2 write succeeds, and merges without duplicates.
 */
function migrateLegacyProjects(): Project[] {
  const existingV2 = safeReadJson<Project[]>(PROJECTS_KEY);
  if (Array.isArray(existingV2)) {
    return existingV2.filter(isValidProject);
  }

  const migrated: Project[] = [];
  const seenIds = new Set<string>();

  const legacyList = safeReadJson<Project[]>(LEGACY_PROJECTS_KEY);
  if (Array.isArray(legacyList)) {
    for (const item of legacyList) {
      if (isValidProject(item) && !seenIds.has(item._id)) {
        seenIds.add(item._id);
        migrated.push(item);
      }
    }
  }

  const legacySingle = safeReadJson<Project>(LEGACY_SINGLE_PROJECT_KEY);
  if (isValidProject(legacySingle) && !seenIds.has(legacySingle._id)) {
    seenIds.add(legacySingle._id);
    migrated.unshift(legacySingle);
  }

  if (migrated.length > 0) {
    safeWriteJson(PROJECTS_KEY, migrated);
  }

  return migrated;
}

export function getSavedProjects(): Project[] {
  return migrateLegacyProjects();
}

export function getActiveProject(fallback: Project): Project {
  const projects = getSavedProjects();
  try {
    const activeId = localStorage.getItem(ACTIVE_PROJECT_ID_KEY);
    if (activeId) {
      const found = projects.find((p) => p._id === activeId);
      if (found) return found;
    }
  } catch {
    // Ignore storage access errors
  }
  if (projects.length > 0) {
    return projects[0];
  }
  return fallback;
}

export function setActiveProjectId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_PROJECT_ID_KEY, id);
  } catch {
    // Ignore storage access errors
  }
}

export function saveProjectLocally(project: Project): {
  project: Project;
  ok: boolean;
} {
  const projects = getSavedProjects();
  const now = new Date().toISOString();
  const isTempId =
    project._id.startsWith('default-') ||
    project._id.startsWith('shared-') ||
    project._id.startsWith('lesson-');

  const id = isTempId ? `proj-${Date.now()}` : project._id;
  const saved: Project = {
    ...project,
    _id: id,
    createdAt: project.createdAt || now,
    updatedAt: now,
  };

  const existingIndex = projects.findIndex((p) => p._id === id);
  if (existingIndex >= 0) {
    projects[existingIndex] = saved;
  } else {
    projects.unshift(saved);
  }

  const ok = safeWriteJson(PROJECTS_KEY, projects);
  if (ok) {
    setActiveProjectId(saved._id);
  }
  return { project: saved, ok };
}

export function createProjectLocally(title: string): Project {
  const now = new Date().toISOString();
  const created: Project = {
    _id: `proj-${Date.now()}`,
    title: title.trim() || 'Untitled Project',
    html: '<h1>Hello, World!</h1>\n<p>Start coding in WD Compiler.</p>',
    css: 'body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n  color: #0f172a;\n}',
    js: "console.log('New project ready!');",
    createdAt: now,
    updatedAt: now,
  };
  const projects = getSavedProjects();
  projects.unshift(created);
  safeWriteJson(PROJECTS_KEY, projects);
  setActiveProjectId(created._id);
  return created;
}

export function renameProjectLocally(id: string, title: string): Project[] {
  const trimmed = title.trim();
  if (!trimmed) return getSavedProjects();
  const projects = getSavedProjects().map((p) =>
    p._id === id ? { ...p, title: trimmed, updatedAt: new Date().toISOString() } : p
  );
  safeWriteJson(PROJECTS_KEY, projects);
  return projects;
}

export function deleteProjectLocally(id: string): Project[] {
  const projects = getSavedProjects().filter((p) => p._id !== id);
  safeWriteJson(PROJECTS_KEY, projects);
  return projects;
}

export function duplicateProjectLocally(id: string): Project[] {
  const projects = getSavedProjects();
  const original = projects.find((p) => p._id === id);
  if (!original) return projects;
  const now = new Date().toISOString();
  const copy: Project = {
    ...original,
    _id: `proj-${Date.now()}`,
    title: `${original.title} (Copy)`,
    createdAt: now,
    updatedAt: now,
  };
  projects.unshift(copy);
  safeWriteJson(PROJECTS_KEY, projects);
  return projects;
}

export function loadPrefs(): { editorFontSize: number; editorTheme: EditorTheme } {
  const parsed = safeReadJson<{ editorFontSize?: number; editorTheme?: EditorTheme }>(
    PREFS_KEY
  );
  if (parsed) {
    return {
      editorFontSize:
        typeof parsed.editorFontSize === 'number' ? parsed.editorFontSize : 14,
      editorTheme:
        parsed.editorTheme && VALID_THEMES.includes(parsed.editorTheme)
          ? parsed.editorTheme
          : 'light-classic',
    };
  }
  return { editorFontSize: 14, editorTheme: 'light-classic' };
}

export function savePrefs(editorFontSize: number, editorTheme: EditorTheme): void {
  safeWriteJson(PREFS_KEY, { editorFontSize, editorTheme });
}
