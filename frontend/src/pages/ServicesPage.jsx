import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, 
  Layout, 
  Code2, 
  Server, 
  Bot, 
  Globe, 
  CheckCircle, 
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Layers
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_CONFIG } from '../config/profile';

const SERVICE_ICONS = {
  layout: Layout,
  react: Code2,
  server: Server,
  django: Server,
  bot: Bot,
  globe: Globe,
};

const SERVICE_DELIVERABLES = {
  "Frontend Development": [
    "Pixel-perfect responsive interfaces (Desktop, Tablet, Mobile)",
    "Modern Tailwind CSS & Framer Motion animations",
    "Accessibility & SEO best practices",
  ],
  "React.js Development": [
    "Component-driven single-page architecture (SPA)",
    "Clean state management & reusable custom hooks",
    "Fast page transitions & micro-interactions",
  ],
  "Backend Development": [
    "Modular RESTful API design & documentation",
    "Secure JWT & Session authentication mechanisms",
    "Optimized database indexing & query performance",
  ],
  "Django Development": [
    "Production-grade Django & Django REST Framework architecture",
    "Clean Object-Relational Mapping (ORM) models & migrations",
    "Administrative tooling & internal dashboards",
  ],
  "AI Integration": [
    "Gemini & OpenAI LLM conversational assistants",
    "Smart workflow automation & prompt engineering",
    "Streaming chat responses & structured JSON parsing",
  ],
  "Website Development": [
    "End-to-end full stack development from design to launch",
    "Cross-browser testing & mobile performance optimization",
    "Secure deployment on modern hosting (Vercel, Railway, Docker)",
  ],
};

export default function ServicesPage({ servicesData }) {
  const services = (servicesData && servicesData.length > 0) ? servicesData : PROFILE_CONFIG.services;

  return (
    <div className="pt-28 pb-20 relative z-10 animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Developer Services</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Services & <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Solutions</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            High-standard engineering offerings tailored to bring modern web products from concept to high-performance production.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Layers;
            const deliverables = SERVICE_DELIVERABLES[service.title] || [
              "Production-grade clean code",
              "Comprehensive testing & validation",
              "Modern software best practices",
            ];

            return (
              <motion.div
                key={service.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-800/80 hover:border-emerald-500/40 transition-all flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-emerald-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <div className="space-y-2 pt-4 border-t border-slate-800/80 mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Deliverables:
                    </span>
                    {deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action */}
                <div>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-emerald-600/20 text-slate-200 hover:text-emerald-300 border border-slate-700/80 hover:border-emerald-500/40 text-xs font-semibold transition-all"
                  >
                    <span>Request This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Development Methodology / Workflow */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-blue-500/20 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              My Engineering Process
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              How I turn your ideas into secure, scalable, and intuitive software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="text-xl font-extrabold text-blue-400 font-mono">01</span>
              <h3 className="text-base font-bold text-white">Discovery & Architecture</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Clarifying requirements, selecting optimal frontend and backend stacks, and designing secure database schemas.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="text-xl font-extrabold text-indigo-400 font-mono">02</span>
              <h3 className="text-base font-bold text-white">Iterative Development</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Writing clean, component-driven React code, building Django REST APIs, and performing continuous integration checks.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="text-xl font-extrabold text-emerald-400 font-mono">03</span>
              <h3 className="text-base font-bold text-white">Security & Deployment</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Enforcing strict CSP, rate limits, parameterized queries, and deploying seamlessly to production on Vercel.
              </p>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all active:scale-95"
            >
              <span>Discuss Your Project With Shayan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

