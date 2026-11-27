import { Project } from '../types';

const PROJECTS_KEY = 'wd_classroom_projects';

export function getSavedProjects(): Project[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeProjects(projects: Project[]) {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota errors
  }
}

export function saveProjectLocally(project: Project): Project {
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

  writeProjects(projects);
  return saved;
}

export function createProjectLocally(title: string): Project {
  const now = new Date().toISOString();
  const created: Project = {
    _id: `proj-${Date.now()}`,
    title: title.trim(),
    html: '<h1>Hello, World!</h1>\n<p>Start coding in WD Classroom.</p>',
    css: 'body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n  color: #0f172a;\n}',
    js: "console.log('New project ready!');",
    createdAt: now,
    updatedAt: now,
  };
  const projects = getSavedProjects();
  projects.unshift(created);
  writeProjects(projects);
  return created;
}

export function deleteProjectLocally(id: string): Project[] {
  const projects = getSavedProjects().filter((p) => p._id !== id);
  writeProjects(projects);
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
  writeProjects(projects);
  return projects;
}
