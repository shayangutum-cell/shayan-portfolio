import React from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Clock, 
  Sparkles, 
  Briefcase, 
  Compass, 
  Download, 
  Mail, 
  CheckCircle,
  Code
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_CONFIG } from '../config/profile';
import { trackCVDownload, resolveMediaUrl } from '../services/api';

export default function AboutPage({ aboutData }) {
  const about = aboutData || PROFILE_CONFIG.about;

  const handleDownloadCV = () => {
    const cvUrl = resolveMediaUrl(aboutData?.cv_file);
    if (cvUrl) {
      trackCVDownload();
      window.open(cvUrl, '_blank');
    } else {
      alert("Shayan's CV is available upon request via email: " + (aboutData?.email || PROFILE_CONFIG.contact.email));
    }
  };

  const coreFocusAreas = [
    {
      title: "Full-Stack Web Engineering",
      desc: "Creating component-driven React frontends with clean state management and pairing them with high-performance Django REST APIs.",
      icon: Code,
    },
    {
      title: "Scalable Backend Architectures",
      desc: "Designing normalized database schemas, secure authentication mechanisms, and performant ORM query pipelines.",
      icon: Briefcase,
    },
    {
      title: "Artificial Intelligence Integration",
      desc: "Augmenting web applications with generative AI capabilities, LLM API integration, and intelligent automation workflows.",
      icon: Sparkles,
    },
  ];

  return (
    <div className="pt-28 pb-20 relative z-10 animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>Discover My Journey</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Shayan Ali</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Computer Science student, full-stack developer, and AI enthusiast dedicated to crafting clean, accessible, and high-performance digital applications.
          </p>
        </div>

        {/* Bio & Story Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-3xl p-6 sm:p-10 border border-blue-500/20 shadow-2xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-8 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Engineering with Passion, Curiosity & Precision
              </h2>

              <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  {about.biography || about.bio || PROFILE_CONFIG.about.bio}
                </p>
                <p>
                  My engineering journey combines rigorous theoretical foundations in Computer Science with practical, hands-on development across modern frontend and backend tech stacks. I believe in clean code, intuitive micro-interactions, robust data safety, and continuous learning.
                </p>
              </div>

              {/* Quick Key Facts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium">Location</span>
                    <p className="text-sm font-semibold text-slate-200">
                      {about.location || PROFILE_CONFIG.about.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium">University</span>
                    <p className="text-sm font-semibold text-slate-200">
                      {about.education || PROFILE_CONFIG.about.education}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={handleDownloadCV}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Curriculum Vitae (CV)</span>
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700/80 transition-all active:scale-95"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Send a Message</span>
                </Link>
              </div>
            </div>

            {/* Right Card: Quick Overview Box */}
            <div className="lg:col-span-4 rounded-2xl bg-slate-900/70 p-6 border border-slate-800/80 space-y-5">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Fast Facts</span>
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Current Role:</span>
                  <span className="font-semibold text-white">Full-Stack & AI Developer</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Academic Standing:</span>
                  <span className="font-semibold text-cyan-300">{about.semester || PROFILE_CONFIG.about.currentStatus}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Work Model:</span>
                  <span className="font-semibold text-emerald-400">Remote / Global</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-400">Primary Stacks:</span>
                  <span className="font-semibold text-white">React, Django, Python</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Academic Journey Timeline */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Academic Background & Milestones
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Formal education and coursework in Computer Science at Karakoram International University.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-blue-500/20 max-w-3xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-[1.5px] shadow-lg shadow-blue-500/30 shrink-0">
                  <div className="w-full h-full bg-[#0B1528] rounded-[14px] flex items-center justify-center text-blue-400">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    BS in Computer Science (BS CS)
                  </h3>
                  <p className="text-blue-400 font-semibold text-sm">
                    {PROFILE_CONFIG.about.university}
                  </p>
                </div>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
                <span>{about.semester || PROFILE_CONFIG.about.currentStatus}</span>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Actively pursuing a rigorous Computer Science curriculum covering Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, and Software Engineering methodologies.
            </p>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              What Drives My Work
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Core philosophies and engineering standards embedded into every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreFocusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-blue-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

