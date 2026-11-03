import React from 'react';
import { User, Zap, MapPin, GraduationCap, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import SkillIcon from '../components/SkillIcon';
import { PROFILE_CONFIG } from '../config/profile';

export default function AboutSkillsSection({ aboutData, skillsData }) {
  const about = aboutData || PROFILE_CONFIG.about;
  // Ensure skills follow the exact specified order
  const skillsList = skillsData && skillsData.length > 0 
    ? [...skillsData].sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
    : PROFILE_CONFIG.skills;

  return (
    <section id="about" className="py-12 relative z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Glass Container matching reference image */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 border border-blue-500/15 shadow-2xl shadow-blue-950/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            
            {/* Left Column: About Me */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-sm shadow-blue-500/20">
                    <User className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    About Me
                  </h3>
                </div>

                {/* Bio text */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                  {about.biography || about.bio || PROFILE_CONFIG.about.bio}
                </p>
              </div>

              {/* Quick Details List */}
              <div className="space-y-4 pt-2">
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-400">Location</span>
                    <span className="text-sm font-semibold text-slate-200">
                      {about.location || PROFILE_CONFIG.about.location}
                    </span>
                  </div>
                </div>

                {/* Education */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-400">Education</span>
                    <span className="text-sm font-semibold text-slate-200">
                      {about.education || PROFILE_CONFIG.about.education}
                    </span>
                  </div>
                </div>

                {/* Current Semester / Focus */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-400">Currently</span>
                    <span className="text-sm font-semibold text-slate-200">
                      {about.semester || PROFILE_CONFIG.about.currentStatus}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: My Skills */}
            <motion.div
              id="skills"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-sm shadow-blue-500/20">
                    <Zap className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    My Skills
                  </h3>
                </div>

                {/* Skills Grid - Displayed in EXACT order */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
                  {skillsList.map((skill, index) => (
                    <motion.div
                      key={skill.name || index}
                      whileHover={{ scale: 1.03, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="group flex items-center gap-3 p-3.5 rounded-2xl glass-pill transition-all duration-300 cursor-default"
                    >
                      {/* Skill Icon */}
                      <SkillIcon iconName={skill.icon} name={skill.name} />

                      {/* Skill Name */}
                      <div className="overflow-hidden">
                        <span className="block text-sm font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                          {skill.name}
                        </span>
                        <span className="block text-[11px] text-slate-400 truncate">
                          Skill #{index + 1}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Technology Interests Banner */}
              <div className="mt-8 pt-5 border-t border-slate-800/80">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  Technology Interests
                </span>
                <div className="flex flex-wrap gap-2">
                  {PROFILE_CONFIG.technologyInterests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-slate-900/80 text-slate-300 border border-slate-700/60 hover:border-blue-500/40 hover:text-blue-300 transition-colors"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
