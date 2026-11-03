import React from 'react';
import { X, ExternalLink, Code, Layers, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GithubIcon } from './SocialIcons';
import { sanitizeUrl } from '../utils/security';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  const techList = project.tech_list || 
    (typeof project.technologies === 'string' 
      ? project.technologies.split(',').map(s => s.trim()) 
      : Array.isArray(project.technologies) ? project.technologies : []);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-[#0B1528] border border-blue-500/20 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-blue-950/60 overflow-hidden"
        >
          {/* Top ambient glow */}
          <div className="absolute top-0 right-1/4 w-72 h-36 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/80 text-slate-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title & Badge */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                Featured Project
              </span>
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/50">
                Editable Example
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {project.title}
            </h2>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-blue-400" />
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {techList.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900/90 text-blue-300 border border-blue-500/20 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Note on portfolio sample */}
          <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-500/20 mb-6 flex items-start gap-3 text-xs text-slate-400">
            <AlertCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p>
              This is a featured portfolio project showcasing modern architecture. In accordance with guidelines, no fake deployment links or external repository URLs are assumed.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.github_url ? (
              <a
                href={sanitizeUrl(project.github_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm transition-all border border-slate-700 hover:border-slate-600 shadow-md"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub Repository
              </a>
            ) : (
              <button
                disabled
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800/50 text-slate-500 text-sm font-medium cursor-not-allowed border border-slate-800"
              >
                <GithubIcon className="w-4 h-4" />
                Repository Available Upon Request
              </button>
            )}

            {project.live_demo_url ? (
              <a
                href={sanitizeUrl(project.live_demo_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-blue-500/25"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            ) : (
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 text-sm font-medium transition-colors"
              >
                Close Preview
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
