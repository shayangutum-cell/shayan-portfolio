import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Search, 
  Sparkles, 
  ArrowRight, 
  CheckCircle,
  Layers,
  Code
} from 'lucide-react';
import { motion } from 'framer-motion';
import SkillIcon from '../components/SkillIcon';
import { PROFILE_CONFIG } from '../config/profile';

export default function SkillsPage({ skillsData }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const skillsList = skillsData && skillsData.length > 0 
    ? [...skillsData].sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
    : PROFILE_CONFIG.skills;

  // Extract unique categories
  const categories = ['All', ...new Set(skillsList.map(s => s.category || 'Core Skills'))];

  // Filter skills
  const filteredSkills = skillsList.filter(skill => {
    const matchesCategory = selectedCategory === 'All' || (skill.category || 'Core Skills') === selectedCategory;
    const matchesSearch = !searchTerm || skill.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 relative z-10 animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Tech Stack</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            A comprehensive catalog of programming languages, frontend libraries, backend frameworks, and architectural proficiencies I work with.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-slate-800">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search skill (e.g. React, Python)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-blue-500 focus:outline-none text-white text-xs sm:text-sm"
            />
          </div>

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.id || index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card rounded-2xl p-5 border border-slate-800/80 hover:border-blue-500/50 transition-all flex items-start gap-4 group hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center text-white shadow-inner shrink-0 group-hover:scale-110 transition-transform">
                <SkillIcon icon={skill.icon} className="w-7 h-7" />
              </div>

              {/* Skill Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors truncate">
                    {skill.name}
                  </h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
                    {skill.proficiency || 'Advanced'}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-2">
                  {skill.category || 'Core Skill'}
                </p>

                {skill.description && (
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {skill.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA to Projects */}
        <div className="glass-panel rounded-3xl p-8 border border-blue-500/20 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">
            See These Skills In Action
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Discover how I combine React, Django, Python, and AI integrations to architect responsive, resilient real-world software.
          </p>
          <div className="pt-2">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all active:scale-95"
            >
              <span>Explore Projects Showcase</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

