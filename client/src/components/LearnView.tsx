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
  const [selectedCategory, setSelectedCategory] = useState<LessonCategory>('HTML');
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(LESSONS[0]);

  const filteredLessons = LESSONS.filter((l) => l.category === selectedCategory);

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
    <div className="flex-1 flex flex-col md:flex-row min-h-0 bg-slate-50 text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-64 lg:w-72 border-b md:border-b-0 md:border-r border-slate-200 bg-white flex flex-col shrink-0 max-h-52 md:max-h-none">
        {/* Category Tabs */}
        <div className="p-2 border-b border-slate-200 flex gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors min-h-[34px] ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lesson List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {filteredLessons.map((lesson) => {
            const active = selectedLesson.id === lesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedLesson(lesson)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-700 font-medium border border-blue-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lesson.title}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Lesson Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-50">
        <div className="max-w-3xl mx-auto space-y-6">

          {/* Title row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="space-y-1 min-w-0">
              <span className="inline-block text-xs font-semibold text-blue-700 uppercase tracking-wider">
                {selectedLesson.category}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                {selectedLesson.title}
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {selectedLesson.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleTryInPlayground(selectedLesson)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shrink-0 self-start"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Try in Playground</span>
            </button>
          </div>

          {/* Explanation */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Explanation
            </h2>
            <ul className="space-y-2 text-slate-700 text-sm sm:text-base leading-relaxed list-disc pl-5">
              {selectedLesson.explanation.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </section>

          {/* Syntax Example */}
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide flex items-center gap-2">
              <Code2 className="w-4 h-4 text-blue-600" />
              Syntax Example
            </h2>
            <pre className="bg-slate-900 text-slate-100 border border-slate-800 rounded-lg p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
              <code>{selectedLesson.syntaxExample.code}</code>
            </pre>
          </section>

          {/* Two-column info cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="bg-white border border-slate-200 rounded-lg p-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                Expected Output
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedLesson.expectedOutput}
              </p>
            </section>

            <section className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-blue-700 uppercase tracking-wide flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Classroom Exercise
              </h3>
              <p className="text-sm text-blue-900 leading-relaxed">
                {selectedLesson.exercise}
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};
