import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  User, 
  Cpu, 
  Briefcase, 
  Wrench, 
  Mail, 
  Sparkles, 
  ExternalLink,
  Star,
  MapPin,
  GraduationCap
} from 'lucide-react';
import { motion } from 'framer-motion';
import Hero from '../sections/Hero';
import SkillIcon from '../components/SkillIcon';
import ProjectModal from '../components/ProjectModal';
import { PROFILE_CONFIG } from '../config/profile';
import { GithubIcon } from '../components/SocialIcons';
import { sanitizeUrl } from '../utils/security';

export default function HomePage({ 
  aboutData, 
  skillsData, 
  projectsData, 
  servicesData 
}) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const profile = aboutData || PROFILE_CONFIG;
  const skills = (skillsData && skillsData.length > 0) ? skillsData : PROFILE_CONFIG.skills;
  const projects = (projectsData && projectsData.length > 0) ? projectsData : PROFILE_CONFIG.projects;
  const services = (servicesData && servicesData.length > 0) ? servicesData : PROFILE_CONFIG.services;

  // Filter top 3 featured projects for Home preview
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);

  // Top 6 skills for preview
  const topSkills = skills.slice(0, 6);

  // Top 3 services for preview
  const topServices = services.slice(0, 3);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. Impactful Hero Section */}
      <Hero profileData={profile} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* 2. About & Academic Snapshot Banner */}
        <section className="relative">
          <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-blue-500/20 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <User className="w-5 h-5" />
                  </div>
                  <span className="text-xs uppercase font-bold tracking-widest text-blue-400">
                    About Shayan Ali
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Passionate Computer Science Student & Full-Stack Builder
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                  {profile.biography || profile.introduction || PROFILE_CONFIG.about.bio}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 pt-2">
                  <div className="flex items-center gap-2 bg-slate-900/70 px-3 py-1.5 rounded-xl border border-slate-800">
                    <GraduationCap className="w-4 h-4 text-purple-400" />
                    <span>{profile.education || PROFILE_CONFIG.about.education}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-900/70 px-3 py-1.5 rounded-xl border border-slate-800">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>{profile.location || PROFILE_CONFIG.about.location}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-center items-start lg:items-end">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all active:scale-95 group"
                >
                  <span>Read Full Bio & Academic Timeline</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* 3. Core Skills Preview */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span className="text-xs uppercase font-bold tracking-widest text-cyan-400">
                  Tech Stack
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Core Technologies
              </h2>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-cyan-300 transition-colors group"
            >
              <span>Explore All {skills.length} Skills</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
            {topSkills.map((skill, index) => (
              <Link
                key={skill.id || index}
                to="/skills"
                className="glass-card rounded-2xl p-4 border border-slate-800/80 hover:border-blue-500/50 transition-all flex flex-col items-center text-center group active:scale-95"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center text-white mb-2.5 shadow-inner group-hover:scale-110 transition-transform">
                  <SkillIcon icon={skill.icon} className="w-6 h-6" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                  {skill.name}
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5">
                  {skill.category || 'Core Skill'}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Featured Projects Preview */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="w-4 h-4 text-indigo-400" />
                <span className="text-xs uppercase font-bold tracking-widest text-indigo-400">
                  Portfolio Highlights
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Featured Work & Applications
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-cyan-300 transition-colors group"
            >
              <span>Browse All Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayProjects.map((project, index) => {
              const techList = Array.isArray(project.tech_list)
                ? project.tech_list
                : (typeof project.technologies === 'string'
                    ? project.technologies.split(',').map(t => t.trim())
                    : []);

              return (
                <div
                  key={project.id || index}
                  onClick={() => handleOpenProject(project)}
                  className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-blue-500/50 transition-all flex flex-col justify-between cursor-pointer group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          <Star className="w-2.5 h-2.5 fill-amber-300" />
                          Featured
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {techList.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {techList.length > 3 && (
                        <span className="text-[11px] px-1.5 py-0.5 rounded-lg bg-slate-900 text-slate-500">
                          +{techList.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-blue-400 font-medium">
                    <span>View Details & Preview</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Services Snapshot */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Wrench className="w-4 h-4 text-emerald-400" />
                <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
                  Capabilities
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Developer Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-cyan-300 transition-colors group"
            >
              <span>View All 6 Services</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topServices.map((service, index) => (
              <div
                key={service.id || index}
                className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-emerald-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Call To Action / Get In Touch Banner */}
        <section className="relative">
          <div className="rounded-3xl bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-cyan-950/40 p-8 sm:p-12 border border-blue-500/20 text-center relative overflow-hidden shadow-2xl">
            <div className="max-w-2xl mx-auto space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Let's Build Something Impactful
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Have a project or opportunity in mind?
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you need full-stack web applications, React frontends, robust Django backends, or AI integrations, I am open for new opportunities.
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all active:scale-95"
                >
                  <Mail className="w-4 h-4" />
                  <span>Get In Touch</span>
                </Link>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700/80 transition-all active:scale-95"
                >
                  <span>Explore Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Interactive Project Preview Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}

