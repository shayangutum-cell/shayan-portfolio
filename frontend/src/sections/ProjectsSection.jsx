import React, { useState } from 'react';
import { 
  LayoutGrid, 
  ArrowRight, 
  MessageSquare, 
  CheckCircle, 
  Code, 
  GraduationCap, 
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';
import ProjectModal from '../components/ProjectModal';
import { PROFILE_CONFIG } from '../config/profile';

export default function ProjectsSection({ projectsData, isBackendLoaded }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = projectsData && projectsData.length > 0 
    ? projectsData 
    : PROFILE_CONFIG.projects;

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const getProjectIcon = (title = '', index) => {
    const term = title.toLowerCase();
    if (term.includes('chat') || term.includes('ai')) {
      return <MessageSquare className="w-5 h-5 text-blue-400" />;
    }
    if (term.includes('devtrack') || term.includes('management') || term.includes('task')) {
      return <CheckCircle className="w-5 h-5 text-cyan-400" />;
    }
    if (term.includes('portal') || term.includes('student')) {
      return <GraduationCap className="w-5 h-5 text-indigo-400" />;
    }
    return <Code className="w-5 h-5 text-sky-400" />;
  };

  return (
    <section id="projects" className="py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching reference image */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-sm shadow-blue-500/20">
              <LayoutGrid className="w-5 h-5 text-blue-400" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              My Projects
            </h2>
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Backend sync indicator */}
        <div className="flex items-center justify-between mb-6 px-1">
          <span className="text-xs text-slate-400">
            {isBackendLoaded ? (
              <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live from Django REST API (/api/projects/)
              </span>
            ) : (
              <span className="text-slate-400 font-medium">
                Example Projects (Editable via Django Admin)
              </span>
            )}
          </span>
          <span className="text-xs text-slate-500">
            Click any card to inspect architecture
          </span>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const techList = project.tech_list || 
              (typeof project.technologies === 'string'
                ? project.technologies.split(',').map(s => s.trim())
                : Array.isArray(project.technologies) ? project.technologies : []);

            return (
              <motion.div
                key={project.id || index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => handleOpenModal(project)}
                className="group relative rounded-2xl glass-card p-6 border border-blue-500/15 hover:border-blue-500/35 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-xl shadow-blue-950/30"
              >
                <div>
                  {/* Top Header inside card: Icon badge on left, arrow circle on right */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-slate-800/80 border border-slate-700/80 group-hover:border-blue-500/40 flex items-center justify-center shadow-inner transition-colors">
                      {getProjectIcon(project.title, index)}
                    </div>
                    
                    <div className="w-8 h-8 rounded-full bg-slate-800/60 border border-slate-700/60 group-hover:bg-blue-600 group-hover:border-blue-500 flex items-center justify-center text-slate-400 group-hover:text-white transition-all duration-300">
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills at bottom */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {techList.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900/90 text-slate-300 border border-slate-700/50 group-hover:border-blue-500/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {techList.length > 4 && (
                    <span className="px-2 py-1 rounded-lg text-xs font-medium bg-slate-900/90 text-slate-400">
                      +{techList.length - 4}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
