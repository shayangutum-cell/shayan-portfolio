import React from 'react';
import { 
  Mail, 
  MapPin, 
  Send, 
  Clock, 
  MessageSquare, 
  Sparkles,
  CheckCircle,
  ShieldCheck
} from 'lucide-react';
import ContactSection from '../sections/ContactSection';
import { PROFILE_CONFIG } from '../config/profile';
import { LinkedinIcon, YoutubeIcon, GithubIcon } from '../components/SocialIcons';
import { sanitizeUrl } from '../utils/security';

export default function ContactPage({ aboutData }) {
  const profile = aboutData || PROFILE_CONFIG;

  return (
    <div className="pt-28 pb-20 relative z-10 animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Connect & Collaborate</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get In <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Have a project opportunity, questions about my technical background, or want to explore collaboration? Send a message below and I will get back to you promptly.
          </p>
        </div>

        {/* Quick Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Email */}
          <a
            href={`mailto:${profile.email || PROFILE_CONFIG.contact.email}`}
            className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-blue-500/40 transition-all flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Email</span>
              <p className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-blue-300 transition-colors">
                {profile.email || PROFILE_CONFIG.contact.email}
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Location</span>
              <p className="text-xs sm:text-sm font-bold text-white truncate">
                {profile.location || PROFILE_CONFIG.about.location}
              </p>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={sanitizeUrl(profile.linkedin_url || PROFILE_CONFIG.contact.linkedin)}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-blue-500/40 transition-all flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600/15 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <LinkedinIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">LinkedIn</span>
              <p className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-blue-300 transition-colors">
                {PROFILE_CONFIG.contact.linkedinHandle}
              </p>
            </div>
          </a>

          {/* Response Time Guarantee */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Response Time</span>
              <p className="text-xs sm:text-sm font-bold text-white truncate">
                Within 24 Hours
              </p>
            </div>
          </div>

        </div>

        {/* Contact Form Section */}
        <ContactSection contactData={profile} />

      </div>
    </div>
  );
}

