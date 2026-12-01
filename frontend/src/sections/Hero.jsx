import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, YoutubeIcon } from '../components/SocialIcons';
import { PROFILE_CONFIG } from '../config/profile';
import { sanitizeUrl } from '../utils/security';
import { resolveMediaUrl } from '../services/api';

export default function Hero({ profileData }) {
  const profile = profileData || PROFILE_CONFIG;
  const nameParts = (profile.name || "Shayan Ali").split(' ');
  const firstName = nameParts[0] || "Shayan";
  const lastName = nameParts.slice(1).join(' ') || "Ali";

  const avatarUrl = resolveMediaUrl(profile.avatar);
  const [failedUrl, setFailedUrl] = useState(null);
  const showAvatar = Boolean(avatarUrl) && failedUrl !== avatarUrl;

  return (
    <section id="home" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background Glowing Ambient Orbs */}
      <div className="hero-orb w-[420px] h-[420px] -top-24 -left-20 bg-blue-600/30 blur-[120px]" />
      <div className="hero-orb w-[460px] h-[460px] top-10 -right-20 bg-indigo-600/25 blur-[140px]" />
      <div className="hero-orb w-[300px] h-[300px] bottom-0 left-1/3 bg-cyan-500/15 blur-[100px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Greeting */}
            <span className="text-slate-400 font-medium text-lg sm:text-xl mb-2 flex items-center gap-2">
              Hello, I'm
            </span>

            {/* Name with electric blue accent */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4">
              {firstName}{' '}
              <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                {lastName}
              </span>
            </h1>

            {/* Professional Title */}
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 mb-5 tracking-tight">
              {profile.professional_title || profile.title || "Full-Stack Developer & AI Developer"}
            </h2>

            {/* Short Introduction Paragraph */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              {profile.introduction || PROFILE_CONFIG.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              {/* View My Projects Button */}
              <Link
                to="/projects"
                className="group flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm sm:text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all duration-300 active:scale-95"
              >
                <span>View My Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              {/* Contact Me Button */}
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#0B1528]/80 hover:bg-[#11203b] text-slate-200 hover:text-white font-semibold text-sm sm:text-base border border-slate-700/80 hover:border-blue-500/50 backdrop-blur-md shadow-lg transition-all duration-300 active:scale-95"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Contact Me</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Floating Profile Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Surrounding background glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[32px] blur-2xl opacity-40 animate-pulse-slow pointer-events-none" />

              {/* Glass Card Container */}
              <div className="relative rounded-[28px] glass-profile p-8 flex flex-col items-center text-center shadow-2xl border border-white/20">
                
                {/* 3D Sphere Avatar Badge */}
                <div className="relative mb-6">
                  <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-blue-600 to-indigo-600 shadow-xl shadow-blue-500/30 flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-[#081020] flex items-center justify-center relative overflow-hidden group">
                      {/* Internal reflection */}
                      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none z-20" />
                      
                      {showAvatar ? (
                        <img
                          src={avatarUrl}
                          alt={profile.name || "Shayan Ali"}
                          onError={() => setFailedUrl(avatarUrl)}
                          className="w-full h-full object-cover rounded-full relative z-10 transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        /* Stylized Logo S inside sphere */
                        <svg className="w-16 h-16 relative z-10" viewBox="0 0 100 100" fill="none">
                          <defs>
                            <linearGradient id="avatarLogoS" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#38bdf8" />
                              <stop offset="50%" stopColor="#3b82f6" />
                              <stop offset="100%" stopColor="#a855f7" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M72 32 C72 23 60 20 50 20 C36 20 28 27 28 36 C28 48 42 50 56 54 C68 58 72 64 72 72 C72 82 60 86 48 86 C34 86 26 78 26 68"
                            stroke="url(#avatarLogoS)"
                            strokeWidth="14"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                {/* Profile Name & Identity */}
                <h3 className="text-2xl font-bold text-white tracking-tight mb-1">
                  {profile.name || "Shayan Ali"}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm font-medium tracking-wide mb-6">
                  Developer &bull; Learner &bull; Builder
                </p>

                {/* Social Media Link Buttons */}
                <div className="flex items-center gap-3">
                  <a
                    href={sanitizeUrl(profile.github_url || PROFILE_CONFIG.contact.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-blue-400/50 shadow-md transition-all duration-200 active:scale-95"
                    aria-label="GitHub profile"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>

                  <a
                    href={sanitizeUrl(profile.linkedin_url || PROFILE_CONFIG.contact.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-blue-400/50 shadow-md transition-all duration-200 active:scale-95"
                    aria-label="LinkedIn profile"
                  >
                    <LinkedinIcon className="w-5 h-5 text-blue-400" />
                  </a>

                  <a
                    href={sanitizeUrl(profile.youtube_url || PROFILE_CONFIG.contact.youtube)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-blue-400/50 shadow-md transition-all duration-200 active:scale-95"
                    aria-label="YouTube channel"
                  >
                    <YoutubeIcon className="w-5 h-5 text-red-400" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
