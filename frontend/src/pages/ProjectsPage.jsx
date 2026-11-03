import React, { useState } from 'react';
import { 
  Briefcase, 
  Search, 
  ExternalLink, 
  Star, 
  Filter, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_CONFIG } from '../config/profile';
import { GithubIcon } from '../components/SocialIcons';
import ProjectModal from '../components/ProjectModal';
import { sanitizeUrl } from '../utils/security';

export default function ProjectsPage({ projectsData, isBackendLoaded }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = (projectsData && projectsData.length > 0) ? projectsData : PROFILE_CONFIG.projects;

  const filters = ['All', 'Featured', 'React', 'Django', 'AI'];

  const filteredProjects = projects.filter(project => {
    // Check search term
    const term = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm || 
      project.title.toLowerCase().includes(term) ||
      project.description.toLowerCase().includes(term) ||
      (typeof project.technologies === 'string' && project.technologies.toLowerCase().includes(term)) ||
      (Array.isArray(project.tech_list) && project.tech_list.some(t => t.toLowerCase().includes(term)));

    // Check category filter
    if (selectedFilter === 'All') return matchesSearch;
    if (selectedFilter === 'Featured') return matchesSearch && project.featured;

    const techString = (typeof project.technologies === 'string' 
      ? project.technologies 
      : (Array.isArray(project.tech_list) ? project.tech_list.join(' ') : '')
    ).toLowerCase();

    const matchesFilter = techString.includes(selectedFilter.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-28 pb-20 relative z-10 animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Portfolio Showcase</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Real-world full-stack web applications, AI conversational tools, and database systems built with clean code and modern design principles.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-slate-800">
          
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((fil) => (
              <button
                key={fil}
                onClick={() => setSelectedFilter(fil)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedFilter === fil
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {fil}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-blue-500 focus:outline-none text-white text-xs sm:text-sm"
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const techList = Array.isArray(project.tech_list)
              ? project.tech_list
              : (typeof project.technologies === 'string'
                  ? project.technologies.split(',').map(t => t.trim())
                  : []);

            return (
              <motion.div
                key={project.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-blue-500/50 transition-all flex flex-col justify-between group hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>

                    {project.featured && (
                      <span className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                        <Star className="w-3 h-3 fill-amber-300" />
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {techList.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => handleOpenProject(project)}
                    className="text-xs font-semibold text-blue-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.github_url && (
                      <a
                        href={sanitizeUrl(project.github_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.live_demo_url && (
                      <a
                        href={sanitizeUrl(project.live_demo_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 hover:text-white transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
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
    </div>
  );
}

