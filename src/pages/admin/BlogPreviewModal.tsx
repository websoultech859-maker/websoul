import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { BlogFormData } from '../../types/blog';
import { BlogArticle } from '../../components/blog/BlogArticle';

/** Renders children inside an iframe that carries the site's stylesheets and theme. */
const PreviewFrame: React.FC<{ width?: number; children: React.ReactNode }> = ({ width, children }) => {
  const [body, setBody] = useState<HTMLElement | null>(null);
  const mount = (e: React.SyntheticEvent<HTMLIFrameElement>) => {
    const doc = e.currentTarget.contentDocument;
    if (!doc) return;
    document.head.querySelectorAll('style, link[rel="stylesheet"]').forEach((n) => doc.head.appendChild(n.cloneNode(true)));
    doc.documentElement.className = document.documentElement.className;
    setBody(doc.body);
  };
  return (
    <iframe
      title="Article preview"
      srcDoc="<!doctype html><html><head></head><body></body></html>"
      onLoad={mount}
      className="h-full border-0 bg-white dark:bg-[#0F172A]"
      style={{ width: width ?? '100%', maxWidth: '100%' }}
    >
      {body && createPortal(children, body)}
    </iframe>
  );
};

interface BlogPreviewModalProps {
  formData: BlogFormData;
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (page: string, param?: string | number) => void;
}

export const BlogPreviewModal: React.FC<BlogPreviewModalProps> = ({ formData, isOpen, onClose }) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  if (!isOpen) return null;


  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-5xl h-[92vh] flex flex-col border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-logo-intro">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
            <div>
              <h3 className="text-sm font-bold text-[#0B192C] dark:text-white font-mono-tech">
                Article Live Preview
              </h3>
              <span className="text-[11px] text-slate-500 font-mono-tech">
                /blog/{formData.slug || 'untitled-slug'}
              </span>
            </div>
          </div>

          {/* Device Switcher */}
          <div className="flex items-center gap-2">
            <div className="bg-slate-200 dark:bg-slate-700 p-1 rounded-xl flex items-center gap-1 text-xs font-mono-tech">
              <button
                type="button"
                onClick={() => setDeviceMode('desktop')}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  deviceMode === 'desktop'
                    ? 'bg-white dark:bg-slate-800 text-[#0B192C] dark:text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                🖥️ Desktop
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode('mobile')}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  deviceMode === 'mobile'
                    ? 'bg-white dark:bg-slate-800 text-[#0B192C] dark:text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                📱 Mobile
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer font-mono-tech font-bold"
              aria-label="Close preview"
            >
              ✕
            </button>
          </div>
        </div>

        {/* The real article component in an iframe: same CSS as the live page, and Mobile is a true 375px viewport */}
        <div className="flex-1 min-h-0 bg-slate-100 dark:bg-slate-950 flex justify-center">
          <PreviewFrame width={deviceMode === 'mobile' ? 375 : undefined}>
            <BlogArticle blog={formData} onNavigate={() => {}} />
          </PreviewFrame>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0B192C] dark:bg-blue-600 text-white text-xs font-mono-tech font-bold cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
