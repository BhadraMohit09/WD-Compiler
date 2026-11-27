import React, { useState } from 'react';
import { LESSONS } from '../data/lessons';
import { Lesson, LessonCategory } from '../types';
import { useAppDispatch } from '../store/hooks';
import {
  setCurrentProject,
  setActiveSection,
  setActiveLanguage,
} from '../store/compilerSlice';
import { Code2, Target } from 'lucide-react';

interface PracticeViewProps {
  onOpenInPlayground: () => void;
}

const CATEGORIES: ('All' | LessonCategory)[] = ['All', 'HTML', 'CSS', 'JavaScript'];

export const PracticeView: React.FC<PracticeViewProps> = ({
  onOpenInPlayground,
}) => {
  const dispatch = useAppDispatch();
  const [category, setCategory] = useState<'All' | LessonCategory>('All');

  const items =
    category === 'All'
      ? LESSONS
      : LESSONS.filter((l) => l.category === category);

  const handleStartExercise = (lesson: Lesson) => {
    dispatch(
      setCurrentProject({
        _id: 'lesson-' + lesson.id,
        title: `Practice: ${lesson.title}`,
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
    <main className="flex-1 overflow-y-auto bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Practice Exercises
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Open any exercise in the playground, modify the code, and run it to
              verify your solution.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 self-start">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  category === cat
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((lesson) => (
            <article
              key={lesson.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                    {lesson.category}
                  </span>
                  <Target className="w-4 h-4 text-slate-400" />
                </div>
                <h2 className="text-base font-semibold text-slate-900">
                  {lesson.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lesson.exercise}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleStartExercise(lesson)}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors self-start"
              >
                <Code2 className="w-4 h-4" />
                <span>Open in Playground</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};
