import React, { useState } from 'react';
import { X, Copy, Check, Download, Link2, Share2 } from 'lucide-react';
import { Project } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  bundledSrc: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  project,
  bundledSrc
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Encode project state into a client-safe URL Hash
  const generateShareUrl = () => {
    try {
      const payload = {
        title: project.title,
        html: project.html,
        css: project.css,
        js: project.js
      };
      const json = JSON.stringify(payload);
      const encoded = btoa(encodeURIComponent(json));
      return `${window.location.origin}/#code=${encoded}`;
    } catch {
      return window.location.href;
    }
  };

  const shareUrl = generateShareUrl();

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([bundledSrc], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'project'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-[#111322] border border-[#24273d] rounded-2xl w-full max-w-md flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-[#24273d] flex items-center justify-between bg-[#15182b]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Share Project</h2>
              <p className="text-xs text-slate-400">Anyone with this link can view your code</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#202338] transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 bg-[#0d0f1b]">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-purple-400" />
              Direct Shareable Link
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 bg-[#171929] border border-[#24273d] rounded-lg px-3 py-2 text-xs text-slate-300 outline-none truncate font-mono"
              />
              <button
                onClick={handleCopy}
                className="px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-[#24273d]/60">
            <p className="text-xs text-slate-400 mb-3">
              Or export a single self-contained <span className="font-mono text-purple-300">.html</span> file that runs offline on any browser:
            </p>
            <button
              onClick={handleDownloadHtml}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-[#171929] hover:bg-[#202338] border border-[#24273d] text-slate-200 text-xs font-semibold transition-all"
            >
              <Download className="w-4 h-4 text-purple-400" />
              Download Ready .html File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
