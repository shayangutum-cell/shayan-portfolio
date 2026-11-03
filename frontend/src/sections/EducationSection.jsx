import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_CONFIG } from '../config/profile';

export default function EducationSection({ educationData }) {
  return (
    <section id="education" className="py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Learning Journey
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Strong foundation in computer science principles, software engineering, and applied modern technologies.
          </p>
        </div>

        {/* Education Timeline Card */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl glass-card p-6 sm:p-8 border border-blue-500/20 shadow-2xl relative overflow-hidden"
          >
            {/* Top ambient glow */}
            <div className="absolute top-0 right-0 w-64 h-32 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-[1.5px] shadow-lg shadow-blue-500/30 shrink-0">
                  <div className="w-full h-full bg-[#0B1528] rounded-[14px] flex items-center justify-center text-blue-400">
                    <GraduationCap className="w-7 h-7 text-blue-400" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Bachelor of Science in Computer Science (BS CS)
                  </h3>
                  <p className="text-blue-400 font-semibold text-sm">
                    {PROFILE_CONFIG.about.university}
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold shrink-0">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                <span>Currently {PROFILE_CONFIG.about.currentStatus}</span>
              </div>
            </div>

            {/* Academic Highlights */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                  Core Studies
                </span>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Data Structures & Algorithms, Object-Oriented Programming (C++ & Python), Database Systems, Web Technologies.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-indigo-400" />
                  Practical Focus
                </span>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Building full-stack web applications, integrating AI/LLMs, and applying algorithmic problem-solving to real-world code.
                </p>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
