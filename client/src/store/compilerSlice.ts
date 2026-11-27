import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  Project,
  EditorLanguage,
  DeviceMode,
  ViewMode,
  EditorTheme,
  AppSection,
  ConsoleMessage,
} from '../types';

const STORAGE_KEY = 'wd_classroom_project';
const PREFS_KEY = 'wd_classroom_prefs';

export const DEFAULT_PROJECT: Project = {
  _id: 'default-1',
  title: 'Classroom Starter',
  html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Classroom Starter</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="card">
    <span class="badge">HTML + CSS + JS</span>
    <h1>Hello, Classroom!</h1>
    <p>Edit the HTML, CSS, or JavaScript tabs to see live updates in the preview.</p>
    <button id="action-btn">Click Me</button>
  </main>

  <script src="script.js"></script>
</body>
</html>`,
  css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f8fafc;
  color: #0f172a;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 32px;
  max-width: 440px;
  width: 100%;
  text-align: center;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
}

.badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  color: #2563eb;
  background: #eff6ff;
  padding: 4px 10px;
  border-radius: 9999px;
  margin-bottom: 16px;
}

h1 {
  font-size: 28px;
  margin-bottom: 12px;
}

p {
  font-size: 15px;
  line-height: 1.6;
  color: #475569;
  margin-bottom: 24px;
}

button {
  background: #2563eb;
  color: #ffffff;
  border: none;
  padding: 10px 22px;
  font-weight: 600;
  font-size: 14px;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}`,
  js: `const btn = document.getElementById('action-btn');
let count = 0;

btn?.addEventListener('click', () => {
  count += 1;
  btn.textContent = \`Clicked \${count} time\${count === 1 ? '' : 's'}\`;
  console.log('Button clicked:', count);
});

console.log('Playground ready.');`,
};

function loadSavedProject(): Project {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.html === 'string' && typeof parsed.css === 'string' && typeof parsed.js === 'string') {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_PROJECT;
}

const VALID_THEMES: EditorTheme[] = [
  'light-classic',
  'dark-slate',
  'high-contrast',
  'sepia-paper',
  'midnight-blue',
];

function loadPrefs(): { editorFontSize: number; editorTheme: EditorTheme } {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        editorFontSize: typeof parsed.editorFontSize === 'number' ? parsed.editorFontSize : 14,
        editorTheme: VALID_THEMES.includes(parsed.editorTheme)
          ? parsed.editorTheme
          : 'light-classic',
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { editorFontSize: 14, editorTheme: 'light-classic' };
}

function persistProject(project: Project) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
  } catch {
    // Ignore storage errors
  }
}

function persistPrefs(editorFontSize: number, editorTheme: EditorTheme) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ editorFontSize, editorTheme }));
  } catch {
    // Ignore storage errors
  }
}

interface CompilerState {
  currentProject: Project;
  activeLanguage: EditorLanguage;
  deviceMode: DeviceMode;
  viewMode: ViewMode;
  activeSection: AppSection;
  isFullscreen: boolean;
  editorFontSize: number;
  editorTheme: EditorTheme;
  autoRun: boolean;
  isCompiling: boolean;
  saveStatus: 'saved' | 'saving' | 'unsaved';
  consoleOpen: boolean;
  consoleMessages: ConsoleMessage[];
  splitPercent: number;
}

const prefs = loadPrefs();

const initialState: CompilerState = {
  currentProject: loadSavedProject(),
  activeLanguage: 'html',
  deviceMode: 'fit',
  viewMode: 'both',
  activeSection: 'playground',
  isFullscreen: false,
  editorFontSize: prefs.editorFontSize,
  editorTheme: prefs.editorTheme,
  autoRun: true,
  isCompiling: false,
  saveStatus: 'saved',
  consoleOpen: false,
  consoleMessages: [],
  splitPercent: 50,
};

export const compilerSlice = createSlice({
  name: 'compiler',
  initialState,
  reducers: {
    setCurrentProject: (state, action: PayloadAction<Project>) => {
      state.currentProject = action.payload;
      state.saveStatus = 'saved';
      persistProject(state.currentProject);
    },
    updateProjectTitle: (state, action: PayloadAction<string>) => {
      state.currentProject.title = action.payload;
      state.saveStatus = 'unsaved';
      persistProject(state.currentProject);
    },
    updateCode: (state, action: PayloadAction<{ lang: EditorLanguage; code: string }>) => {
      state.currentProject[action.payload.lang] = action.payload.code;
      state.saveStatus = 'unsaved';
      persistProject(state.currentProject);
    },
    resetProject: (state) => {
      state.currentProject = { ...DEFAULT_PROJECT, _id: 'default-' + Date.now() };
      state.saveStatus = 'saved';
      state.consoleMessages = [];
      persistProject(state.currentProject);
    },
    setActiveLanguage: (state, action: PayloadAction<EditorLanguage>) => {
      state.activeLanguage = action.payload;
    },
    setDeviceMode: (state, action: PayloadAction<DeviceMode>) => {
      state.deviceMode = action.payload;
    },
    setViewMode: (state, action: PayloadAction<ViewMode>) => {
      state.viewMode = action.payload;
    },
    setActiveSection: (state, action: PayloadAction<AppSection>) => {
      state.activeSection = action.payload;
    },
    toggleFullscreen: (state) => {
      state.isFullscreen = !state.isFullscreen;
    },
    setEditorFontSize: (state, action: PayloadAction<number>) => {
      state.editorFontSize = Math.min(24, Math.max(12, action.payload));
      persistPrefs(state.editorFontSize, state.editorTheme);
    },
    setEditorTheme: (state, action: PayloadAction<EditorTheme>) => {
      state.editorTheme = action.payload;
      persistPrefs(state.editorFontSize, state.editorTheme);
    },
    toggleAutoRun: (state) => {
      state.autoRun = !state.autoRun;
    },
    setIsCompiling: (state, action: PayloadAction<boolean>) => {
      state.isCompiling = action.payload;
    },
    setSaveStatus: (state, action: PayloadAction<'saved' | 'saving' | 'unsaved'>) => {
      state.saveStatus = action.payload;
    },
    setConsoleOpen: (state, action: PayloadAction<boolean>) => {
      state.consoleOpen = action.payload;
    },
    addConsoleMessage: (state, action: PayloadAction<ConsoleMessage>) => {
      state.consoleMessages.push(action.payload);
      if (state.consoleMessages.length > 100) {
        state.consoleMessages.shift();
      }
    },
    clearConsole: (state) => {
      state.consoleMessages = [];
    },
    setSplitPercent: (state, action: PayloadAction<number>) => {
      state.splitPercent = Math.min(80, Math.max(20, action.payload));
    },
  },
});

export const {
  setCurrentProject,
  updateProjectTitle,
  updateCode,
  resetProject,
  setActiveLanguage,
  setDeviceMode,
  setViewMode,
  setActiveSection,
  toggleFullscreen,
  setEditorFontSize,
  setEditorTheme,
  toggleAutoRun,
  setIsCompiling,
  setSaveStatus,
  setConsoleOpen,
  addConsoleMessage,
  clearConsole,
  setSplitPercent,
} = compilerSlice.actions;

export default compilerSlice.reducer;
