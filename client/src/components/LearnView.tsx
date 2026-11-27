import React, { useState } from 'react';
import { LESSONS } from '../data/lessons';
import { Lesson, LessonCategory } from '../types';
import { useAppDispatch } from '../store/hooks';
import {
  setCurrentProject,
  setActiveSection,
  setActiveLanguage,
} from '../store/compilerSlice';
import { Play, BookOpen, CheckCircle2, Code2 } from 'lucide-react';

interface LearnViewProps {
  onOpenInPlayground: () => void;
}

const CATEGORIES: LessonCategory[] = ['HTML', 'CSS', 'JavaScript'];

export const LearnView: React.FC<LearnViewProps> = ({ onOpenInPlayground }) => {
  const dispatch = useAppDispatch();
  const [selectedCategory, setSelectedCategory] =
    useState<LessonCategory>('HTML');
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(LESSONS[0]);

  const filteredLessons = LESSONS.filter(
    (l) => l.category === selectedCategory
  );

  const handleCategoryChange = (cat: LessonCategory) => {
    setSelectedCategory(cat);
    const first = LESSONS.find((l) => l.category === cat);
    if (first) setSelectedLesson(first);
  };

  const handleTryInPlayground = (lesson: Lesson) => {
    dispatch(
      setCurrentProject({
        _id: 'lesson-' + lesson.id,
        title: lesson.title,
        html: lesson.demo.html,
        css: lesson.demo.css,
        js: lesson.demo.js,
      })
    );
    dispatch(setActiveLanguage(lesson.syntaxExample.language));
    dispatch(setActiveSection('playground'));
    onOpenInPlayground();
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-0 bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar / Topic Selector */}
      <aside className="w-full md:w-72 lg:w-80 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/50 flex flex-col shrink-0 max-h-60 md:max-h-none">
        <div className="p-3 border-b border-slate-800 flex gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors min-h-[34px] ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredLessons.map((lesson) => {
            const active = selectedLesson.id === lesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedLesson(lesson)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-slate-800 text-white font-medium border border-slate-700'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                {lesson.title}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Lesson Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <span className="inline-block text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">
                {selectedLesson.category}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {selectedLesson.title}
              </h1>
              <p className="text-slate-400 mt-1 text-sm sm:text-base">
                {selectedLesson.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleTryInPlayground(selectedLesson)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors shrink-0 min-h-[42px]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Open in Playground</span>
            </button>
          </div>

          {/* Explanation */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-400" />
              <span>Concept</span>
            </h2>
            <ul className="space-y-2 text-slate-300 text-sm sm:text-base leading-relaxed list-disc pl-5">
              {selectedLesson.explanation.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </section>

          {/* Syntax Example */}
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-blue-400" />
              <span>Syntax Example</span>
            </h2>
            <pre className="bg-slate-900 border border-slate-800 rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-100">
              <code>{selectedLesson.syntaxExample.code}</code>
            </pre>
          </section>

          {/* Expected Output */}
          <section className="bg-slate-900/70 border border-slate-800 rounded-lg p-4 space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-200">
              Expected Output
            </h3>
            <p className="text-sm text-slate-300">
              {selectedLesson.expectedOutput}
            </p>
          </section>

          {/* Practical Exercise */}
          <section className="bg-blue-950/30 border border-blue-900/50 rounded-lg p-4 space-y-1.5">
            <h3 className="text-sm font-semibold text-blue-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Classroom Exercise</span>
            </h3>
            <p className="text-sm text-slate-200">{selectedLesson.exercise}</p>
          </section>
        </div>
      </main>
    </div>
  );
};
