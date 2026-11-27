import React from 'react';
import { useAppDispatch } from '../store/hooks';
import { setActiveSection, setPresentationMode } from '../store/compilerSlice';
import {
  Code2,
  BookOpen,
  Target,
  FolderKanban,
  Presentation,
  ArrowRight,
} from 'lucide-react';

interface HomeViewProps {
  onRequestPresentation: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onRequestPresentation }) => {
  const dispatch = useAppDispatch();

  const cards = [
    {
      title: 'Playground',
      description:
        'Write HTML, CSS, and JavaScript with live preview and an integrated console.',
      action: 'Open Playground',
      icon: Code2,
      onClick: () => dispatch(setActiveSection('playground')),
      primary: true,
    },
    {
      title: 'Learn',
      description:
        'Step-by-step HTML, CSS, and JavaScript lessons with working examples.',
      action: 'Browse Lessons',
      icon: BookOpen,
      onClick: () => dispatch(setActiveSection('learn')),
    },
    {
      title: 'Practice',
      description:
        'Hands-on coding exercises you can open and solve directly in the playground.',
      action: 'Start Practicing',
      icon: Target,
      onClick: () => dispatch(setActiveSection('practice')),
    },
    {
      title: 'My Projects',
      description:
        'Create, rename, duplicate, and export your saved web projects.',
      action: 'View Projects',
      icon: FolderKanban,
      onClick: () => dispatch(setActiveSection('projects')),
    },
  ];

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Hero */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md">
              HTML &bull; CSS &bull; JavaScript
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Learn and teach web development in one place.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              WD Compiler is a lightweight coding environment built for
              classroom demonstrations and independent practice on phones,
              tablets, and computers.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => dispatch(setActiveSection('playground'))}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>Start Coding</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onRequestPresentation}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-sm font-medium transition-colors"
              >
                <Presentation className="w-4 h-4" />
                <span>Teacher Presentation Mode</span>
              </button>
            </div>
          </div>
        </section>

        {/* Navigation Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.onClick}
                className="text-left bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-5 transition-colors flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-700 flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-base font-semibold text-slate-900">
                    {card.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  <span>{card.action}</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            );
          })}
        </section>
      </div>
    </main>
  );
};
