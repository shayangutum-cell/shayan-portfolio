import React, { useState } from 'react';
import { 
  Send, 
  Mail, 
  MapPin, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';
import { LinkedinIcon } from '../components/SocialIcons';
import { sendContactMessage } from '../services/api';
import { PROFILE_CONFIG } from '../config/profile';
import { sanitizeUrl } from '../utils/security';

export default function ContactSection({ contactData }) {
  const contact = contactData || PROFILE_CONFIG.contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website_url: '', // Spam honeypot (kept blank by humans)
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);
    setFormErrors({});

    // Client-side quick validation
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = "Please provide a valid email address.";
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errors.subject = "Subject must be at least 3 characters long.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters long.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setLoading(false);
      return;
    }

    // Call API
    const response = await sendContactMessage(formData);
    setLoading(false);

    if (response.success) {
      setStatusMessage({
        type: 'success',
        text: response.message || "Message sent successfully! Shayan will be in touch soon.",
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website_url: '',
      });
    } else {
      setStatusMessage({
        type: 'error',
        text: response.message || "Could not send message. Please check the fields and try again.",
      });
      if (response.errors) {
        setFormErrors(response.errors);
      }
    }
  };

  return (
    <section id="contact" className="py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Get In Touch Glass Container */}
        <div className="rounded-3xl glass-panel p-6 sm:p-10 border border-blue-500/20 shadow-2xl shadow-blue-950/50">
          
          {/* Top Banner Row matching reference image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80 items-center">
            
            {/* Left: Icon & Callout */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-sm shadow-blue-500/20">
                  <Send className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Get In Touch
                </h3>
              </div>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Have a project in mind, full-stack opportunity, or just want to say hello? Feel free to contact me!
              </p>
            </div>

            {/* Middle: Contact Quick Links */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2.5 text-xs sm:text-sm">
                <a
                  href={`mailto:${contact.email || PROFILE_CONFIG.contact.email}`}
                  className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{contact.email || PROFILE_CONFIG.contact.email}</span>
                </a>

                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{contact.location || PROFILE_CONFIG.contact.location}</span>
                </div>

                <a
                  href={sanitizeUrl(contact.linkedin || PROFILE_CONFIG.contact.linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{PROFILE_CONFIG.contact.linkedinHandle}</span>
                </a>
              </div>

              {/* Direct Quick Mail Button */}
              <a
                href="#message-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 transition-all duration-300 active:scale-95 shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </a>
            </div>

          </div>

          {/* Full Interactive Contact Form connected to Django Backend */}
          <div id="message-form" className="pt-10 max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider flex items-center justify-center gap-1.5 mb-2">
                <MessageSquare className="w-3.5 h-3.5" />
                Direct Message Portal
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-white">
                Send a Message to Shayan
              </h4>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Connected in real-time to the Django REST API (/api/contact/) with database storage.
              </p>
            </div>

            {/* Alert status notification */}
            {statusMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl mb-6 text-sm flex items-start gap-3 border ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                    : 'bg-red-950/40 border-red-500/30 text-red-300'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                )}
                <span>{statusMessage.text}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Spam bot honeypot field (hidden from view) */}
              <input
                type="text"
                name="website_url"
                value={formData.website_url}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex="-1"
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Full Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border ${
                      formErrors.name ? 'border-red-500' : 'border-slate-700/80 focus:border-blue-500'
                    } text-white placeholder-slate-500 text-sm focus:outline-none transition-colors`}
                  />
                  {formErrors.name && (
                    <p className="text-red-400 text-xs mt-1.5">{formErrors.name}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email Address <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border ${
                      formErrors.email ? 'border-red-500' : 'border-slate-700/80 focus:border-blue-500'
                    } text-white placeholder-slate-500 text-sm focus:outline-none transition-colors`}
                  />
                  {formErrors.email && (
                    <p className="text-red-400 text-xs mt-1.5">{formErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Subject <span className="text-blue-400">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Full-Stack Developer Role / Project Collaboration"
                  className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border ${
                    formErrors.subject ? 'border-red-500' : 'border-slate-700/80 focus:border-blue-500'
                  } text-white placeholder-slate-500 text-sm focus:outline-none transition-colors`}
                />
                {formErrors.subject && (
                  <p className="text-red-400 text-xs mt-1.5">{formErrors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Message <span className="text-blue-400">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border ${
                    formErrors.message ? 'border-red-500' : 'border-slate-700/80 focus:border-blue-500'
                  } text-white placeholder-slate-500 text-sm focus:outline-none transition-colors resize-none`}
                />
                {formErrors.message && (
                  <p className="text-red-400 text-xs mt-1.5">{formErrors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
