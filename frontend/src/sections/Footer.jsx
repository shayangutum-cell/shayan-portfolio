import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Shield } from 'lucide-react';
import { GithubIcon, LinkedinIcon, YoutubeIcon } from '../components/SocialIcons';
import BrandLogo from '../components/BrandLogo';
import { PROFILE_CONFIG } from '../config/profile';
import { sanitizeUrl } from '../utils/security';

export default function Footer({ profileData }) {
  const profile = profileData || PROFILE_CONFIG;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-12 pb-16 border-t border-slate-800/80 mt-16 overflow-hidden">
      {/* Ambient footer glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-28 bg-blue-600/10 blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="inline-block active:scale-95 transition-transform">
              <BrandLogo size="default" />
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm mt-2 max-w-sm">
              Full-Stack Developer & AI Developer passionate about building high-performance web applications and intelligent systems.
            </p>
          </div>

          {/* Quick Page Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs sm:text-sm text-slate-400">
            {PROFILE_CONFIG.navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path || "/"}
                className="hover:text-blue-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={sanitizeUrl(profile.github_url || PROFILE_CONFIG.contact.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={sanitizeUrl(profile.linkedin_url || PROFILE_CONFIG.contact.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400" />
            </a>
            <a
              href={sanitizeUrl(profile.youtube_url || PROFILE_CONFIG.contact.youtube)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
              aria-label="YouTube"
            >
              <YoutubeIcon className="w-4 h-4 text-red-400" />
            </a>
            <a
              href={`mailto:${profile.email || PROFILE_CONFIG.contact.email}`}
              className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4 text-indigo-400" />
            </a>
          </div>

        </div>

        {/* Bottom copyright line, Admin link and back-to-top button */}
        <div className="pt-8 border-t border-slate-900 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <p>
              &copy; {new Date().getFullYear()} Shayan Ali. All rights reserved.
            </p>
            <Link
              to="/admin"
              className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors border-l border-slate-800 pl-4 py-0.5"
            >
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin Portal</span>
            </Link>
          </div>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 flex items-center justify-center shadow-lg transition-all duration-200 active:scale-95"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
