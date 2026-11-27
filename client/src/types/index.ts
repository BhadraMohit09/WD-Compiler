export interface Project {
  _id: string;
  title: string;
  html: string;
  css: string;
  js: string;
  tags?: string[];
  isPublic?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type EditorLanguage = 'html' | 'css' | 'js';

export type DeviceMode = 'fit' | 'tablet' | 'mobile';

export type ViewMode = 'both' | 'editor' | 'preview';

export type EditorTheme =
  | 'light-classic'
  | 'dark-slate'
  | 'high-contrast'
  | 'sepia-paper'
  | 'midnight-blue';

export type AppSection = 'home' | 'learn' | 'playground' | 'practice' | 'projects';

export type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'error';

export interface ConsoleMessage {
  id: string;
  type: 'log' | 'info' | 'warn' | 'error';
  text: string;
  timestamp: string;
}

export type LessonCategory = 'HTML' | 'CSS' | 'JavaScript';

export interface Lesson {
  id: string;
  category: LessonCategory;
  title: string;
  summary: string;
  explanation: string[];
  syntaxExample: {
    language: EditorLanguage;
    code: string;
  };
  demo: {
    html: string;
    css: string;
    js: string;
  };
  expectedOutput: string;
  exercise: string;
}
