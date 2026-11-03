import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Download, 
  Menu, 
  X, 
  Shield, 
  Home, 
  User, 
  Briefcase, 
  Cpu, 
  Wrench, 
  Mail,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from '../components/BrandLogo';
import { PROFILE_CONFIG } from '../config/profile';
import { trackCVDownload } from '../services/api';

const NAV_ITEMS = [
  { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: User },
  { name: "Projects", path: "/projects", icon: Briefcase },
  { name: "Skills", path: "/skills", icon: Cpu },
  { name: "Services", path: "/services", icon: Wrench },
  { name: "Contact", path: "/contact", icon: Mail },
];

export default function Navbar({ cvUrl = null }) {
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Lock background scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleDownloadCV = () => {
    if (cvUrl) {
      trackCVDownload();
      window.open(cvUrl, '_blank');
    } else {
      alert("Shayan's CV is available upon request via email: " + PROFILE_CONFIG.contact.email);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4 transition-all duration-300">
        <div className="max-w-6xl mx-auto">
          <nav
            className={`w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
              scrolled
                ? 'bg-[#0B1528]/90 backdrop-blur-xl border-blue-500/25 shadow-2xl shadow-blue-950/70'
                : 'bg-[#0B1528]/70 backdrop-blur-lg border-blue-500/15 shadow-lg'
            }`}
          >
            {/* Brand Logo */}
            <Link to="/" className="flex items-center active:scale-95 transition-transform">
              <BrandLogo />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full shadow-sm shadow-blue-400/50" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Action: Download CV, Admin Link & Mobile Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Download CV button */}
              <button
                onClick={handleDownloadCV}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700/80 hover:border-blue-500/50 transition-all duration-200 shadow-sm active:scale-95"
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                <span className="hidden sm:inline">Download CV</span>
                <span className="sm:hidden">CV</span>
              </button>

              {/* Admin Portal Button */}
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-300 bg-cyan-950/30 hover:bg-cyan-900/40 border border-cyan-800/40 hover:border-cyan-500/50 transition-all duration-200 active:scale-95"
              >
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden lg:inline">Admin</span>
              </Link>

              {/* Mobile menu hamburger toggle */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/70 border border-slate-700/70 active:scale-95 transition-all"
                aria-label="Open mobile navigation sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Slide-In Sidebar (50% Screen Width) with Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop Overlay covering remaining 50% */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 md:hidden"
            />

            {/* Off-Canvas Sidebar: 50% of the screen width */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-[50vw] min-w-[250px] max-w-[340px] h-full z-50 md:hidden bg-[#070e1c]/95 backdrop-blur-2xl border-l border-blue-500/25 shadow-2xl p-5 flex flex-col justify-between overflow-y-auto"
            >
              {/* Sidebar Header */}
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Navigation
                    </span>
                  </div>

                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
                    aria-label="Close navigation sidebar"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Vertical Navigation Links */}
                <div className="space-y-1.5">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                            : 'text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                          <span>{item.name}</span>
                        </div>

                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
                        )}
                      </Link>
                    );
                  })}

                  {/* Admin link inside sidebar */}
                  <Link
                    to="/admin"
                    onClick={() => setSidebarOpen(false)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold mt-3 transition-all ${
                      location.pathname === '/admin'
                        ? 'bg-cyan-600 text-white shadow-md'
                        : 'text-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Shield className="w-4 h-4 text-cyan-400" />
                      <span>Admin Portal</span>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Sidebar Footer & Quick Actions */}
              <div className="pt-5 border-t border-slate-800/80 space-y-3">
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    handleDownloadCV();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 shadow-md active:scale-95 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-blue-400" />
                  <span>Download CV</span>
                </button>

                <p className="text-[10px] text-slate-500 text-center font-mono">
                  &copy; {new Date().getFullYear()} Shayan Ali
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
