import React from 'react';
import { 
  Layout, 
  Code2, 
  Server, 
  Database, 
  Bot, 
  Globe, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_CONFIG } from '../config/profile';

export default function ServicesSection({ servicesData }) {
  const services = servicesData && servicesData.length > 0 ? servicesData : PROFILE_CONFIG.services;

  const getServiceIcon = (iconStr, title) => {
    const term = (iconStr || title || '').toLowerCase();
    if (term.includes('react')) return <Code2 className="w-6 h-6 text-cyan-400" />;
    if (term.includes('django')) return <Server className="w-6 h-6 text-emerald-400" />;
    if (term.includes('backend') || term.includes('database')) return <Database className="w-6 h-6 text-indigo-400" />;
    if (term.includes('ai') || term.includes('bot')) return <Bot className="w-6 h-6 text-purple-400" />;
    if (term.includes('globe') || term.includes('web')) return <Globe className="w-6 h-6 text-sky-400" />;
    return <Layout className="w-6 h-6 text-blue-400" />;
  };

  return (
    <section id="services" className="py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            What I Offer
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Services & Expertise
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Providing modern full-stack development, interactive frontend interfaces, robust backends, and smart AI solutions.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-2xl glass-card p-6 border border-blue-500/15 hover:border-blue-500/35 transition-all duration-300 shadow-xl shadow-blue-950/30 flex flex-col justify-between"
            >
              <div>
                {/* Icon Badge */}
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 group-hover:border-blue-500/40 flex items-center justify-center mb-5 shadow-sm group-hover:scale-105 transition-all duration-300">
                  {getServiceIcon(service.icon, service.title)}
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              {/* Status badge */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5 text-blue-400/80">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Available for Projects
                </span>
                <span className="text-slate-600">0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
