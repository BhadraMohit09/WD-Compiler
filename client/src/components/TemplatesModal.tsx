import React from 'react';
import { X, Sparkles, LayoutTemplate, Layers, Zap } from 'lucide-react';
import { Project } from '../types';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyTemplate: (template: Partial<Project>) => void;
}

const TEMPLATES = [
  {
    id: 'modern-landing',
    name: 'Modern Landing Page',
    description: 'Clean hero section with sleek typography, badges, and interactive CTA.',
    icon: LayoutTemplate,
    html: '<main class=hero>\n  <div class=tag>Next-Gen Playground</div>\n  <h1>Craft Beautiful Web Experiences.</h1>\n  <p>Real-time compiler sandbox designed for developers, designers, and learners.</p>\n  <button id=cta-btn>Explore Features &rarr;</button>\n</main>',
    css: '@import url(https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap);\n\n* { box-sizing: border-box; margin: 0; padding: 0; }\nbody {\n  font-family: Plus Jakarta Sans, sans-serif;\n  min-height: 100vh;\n  background: #090b14;\n  color: #f1f5f9;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n}\n.hero {\n  max-width: 600px;\n  text-align: center;\n}\n.tag {\n  display: inline-block;\n  background: rgba(139, 92, 246, 0.15);\n  color: #c4b5fd;\n  border: 1px solid rgba(139, 92, 246, 0.3);\n  font-size: 12px;\n  font-weight: 600;\n  padding: 4px 14px;\n  border-radius: 9999px;\n  margin-bottom: 24px;\n}\nh1 {\n  font-size: clamp(32px, 5vw, 50px);\n  font-weight: 800;\n  line-height: 1.15;\n  margin-bottom: 16px;\n}\np {\n  font-size: 16px;\n  color: #94a3b8;\n  line-height: 1.6;\n  margin-bottom: 28px;\n}\nbutton {\n  background: linear-gradient(135deg, #7c3aed, #4f46e5);\n  color: white;\n  font-weight: 600;\n  font-size: 14px;\n  padding: 12px 28px;\n  border: none;\n  border-radius: 10px;\n  cursor: pointer;\n  box-shadow: 0 10px 25px -5px rgba(124, 58, 237, 0.5);\n}',
    js: "document.getElementById('cta-btn')?.addEventListener('click', () => {\n  console.log('Template interactive trigger executed!');\n  alert('Template active!');\n});"
  },
  {
    id: 'counter-app',
    name: 'Interactive Counter Widget',
    description: 'Dynamic JavaScript state manipulation with animated feedback and styling.',
    icon: Zap,
    html: '<div class=card>\n  <h2>Interactive Counter</h2>\n  <div id=count-display class=count>0</div>\n  <div class=btn-group>\n    <button id=decrement>-</button>\n    <button id=reset>Reset</button>\n    <button id=increment>+</button>\n  </div>\n</div>',
    css: '* { box-sizing: border-box; margin: 0; padding: 0; }\nbody {\n  font-family: system-ui, sans-serif;\n  background: #0d1117;\n  color: #e6edf3;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}\n.card {\n  background: #161b22;\n  border: 1px solid #30363d;\n  padding: 36px 30px;\n  border-radius: 16px;\n  text-align: center;\n  width: 300px;\n}\nh2 { font-size: 18px; margin-bottom: 20px; color: #8b949e; }\n.count { font-size: 56px; font-weight: 800; color: #7c3aed; margin-bottom: 24px; }\n.btn-group { display: flex; gap: 8px; justify-content: center; }\nbutton {\n  padding: 10px 18px;\n  font-size: 16px;\n  font-weight: bold;\n  border: 1px solid #30363d;\n  background: #21262d;\n  color: white;\n  border-radius: 8px;\n  cursor: pointer;\n}\nbutton:hover { background: #30363d; }',
    js: "let count = 0;\nconst display = document.getElementById('count-display');\n\ndocument.getElementById('increment').onclick = () => {\n  count++;\n  display.textContent = String(count);\n  console.log('Count increased to:', count);\n};\n\ndocument.getElementById('decrement').onclick = () => {\n  count--;\n  display.textContent = String(count);\n  console.log('Count decreased to:', count);\n};\n\ndocument.getElementById('reset').onclick = () => {\n  count = 0;\n  display.textContent = String(count);\n  console.log('Count reset.');\n};"
  },
  {
    id: 'glass-card',
    name: 'Glassmorphism Profile Card',
    description: 'Modern frosted glass effect with vibrant gradients and neon glows.',
    icon: Layers,
    html: '<div class=glass-container>\n  <div class=avatar>WD</div>\n  <h3>Alex Morgan</h3>\n  <p>Senior Frontend Engineer</p>\n  <div class=tags>\n    <span>React</span>\n    <span>TypeScript</span>\n    <span>Tailwind</span>\n  </div>\n</div>',
    css: '* { box-sizing: border-box; margin: 0; padding: 0; }\nbody {\n  font-family: system-ui, sans-serif;\n  background: linear-gradient(135deg, #1e1035, #08071a);\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  color: white;\n}\n.glass-container {\n  background: rgba(255, 255, 255, 0.05);\n  backdrop-filter: blur(16px);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 24px;\n  padding: 40px;\n  text-align: center;\n  max-width: 320px;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);\n}\n.avatar {\n  width: 70px;\n  height: 70px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #8b5cf6, #ec4899);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-size: 22px;\n  margin: 0 auto 18px;\n}\nh3 { font-size: 20px; margin-bottom: 6px; }\np { font-size: 13px; color: #94a3b8; margin-bottom: 20px; }\n.tags { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }\n.tags span {\n  font-size: 11px;\n  background: rgba(139, 92, 246, 0.2);\n  border: 1px solid rgba(139, 92, 246, 0.4);\n  color: #c4b5fd;\n  padding: 4px 10px;\n  border-radius: 9999px;\n}',
    js: "console.log('Glassmorphism card loaded.');"
  }
];

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  isOpen,
  onClose,
  onApplyTemplate
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-[#111322] border border-[#24273d] rounded-2xl w-full max-w-xl flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-[#24273d] flex items-center justify-between bg-[#15182b]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Starter Templates</h2>
              <p className="text-xs text-slate-400">Jumpstart your playground with pre-built boilerplate</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#202338] transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Templates list */}
        <div className="p-4 space-y-3 bg-[#0d0f1b]">
          {TEMPLATES.map((tmpl) => {
            const Icon = tmpl.icon;
            return (
              <div
                key={tmpl.id}
                onClick={() => {
                  onApplyTemplate({
                    title: tmpl.name,
                    html: tmpl.html,
                    css: tmpl.css,
                    js: tmpl.js
                  });
                  onClose();
                }}
                className="p-3.5 rounded-xl border border-[#24273d] bg-[#151829] hover:border-purple-500 hover:bg-[#1a1d33] cursor-pointer transition-all flex items-start gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#202338] border border-[#24273d] flex items-center justify-center text-purple-400 shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                    {tmpl.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {tmpl.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
