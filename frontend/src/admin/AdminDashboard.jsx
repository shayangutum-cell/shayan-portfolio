import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Cpu, 
  Briefcase, 
  Wrench, 
  MessageSquare, 
  Shield, 
  LogOut, 
  ExternalLink, 
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Eye,
  CheckCircle,
  Menu,
  X
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import OverviewTab from './tabs/OverviewTab';
import ProfileCVTab from './tabs/ProfileCVTab';
import SkillsTab from './tabs/SkillsTab';
import ProjectsTab from './tabs/ProjectsTab';
import ServicesTab from './tabs/ServicesTab';
import InquiriesTab from './tabs/InquiriesTab';
import SecurityTab from './tabs/SecurityTab';
import { fetchAdminStats } from '../services/api';

export default function AdminDashboard({
  adminUser,
  aboutData,
  skillsData,
  projectsData,
  servicesData,
  onProfileUpdated,
  onSkillsUpdated,
  onProjectsUpdated,
  onServicesUpdated,
  onBackToSite,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const loadStats = async () => {
    setLoadingStats(true);
    const res = await fetchAdminStats();
    setLoadingStats(false);
    if (res.success && res.data) {
      setStats(res.data);
    }
  };

  useEffect(() => {
    loadStats();
    // Refresh stats every 30 seconds
    const interval = setInterval(loadStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    {
      id: 'overview',
      label: 'Overview & Monitoring',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'profile-cv',
      label: 'Profile, Photo & CV',
      icon: FileText,
      badge: aboutData?.avatar ? 'Photo Active' : (aboutData?.cv_file ? 'CV Live' : null),
      badgeColor: aboutData?.avatar || aboutData?.cv_file ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400',
    },
    {
      id: 'skills',
      label: 'Skills & Tech Stack',
      icon: Cpu,
      badge: skillsData?.length || null,
    },
    {
      id: 'projects',
      label: 'Projects Showcase',
      icon: Briefcase,
      badge: projectsData?.length || null,
    },
    {
      id: 'services',
      label: 'Services & Offerings',
      icon: Wrench,
      badge: servicesData?.length || null,
    },
    {
      id: 'inquiries',
      label: 'Client Inquiries',
      icon: MessageSquare,
      badge: stats?.overview?.unread_messages ? `${stats.overview.unread_messages} New` : null,
      badgeColor: 'bg-blue-500/20 text-cyan-300',
    },
    {
      id: 'security',
      label: 'Security & Backend',
      icon: Shield,
      badge: null,
    },
  ];

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col relative selection:bg-blue-600/30 selection:text-blue-200">
      
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="hero-orb w-[600px] h-[600px] -top-40 -left-40 bg-blue-600/10 blur-[180px]" />
        <div className="hero-orb w-[600px] h-[600px] top-1/2 -right-40 bg-cyan-600/10 blur-[180px]" />
      </div>

      {/* Top Admin Header Bar */}
      <header className="sticky top-0 z-30 bg-[#0B1528]/90 backdrop-blur-xl border-b border-blue-500/20 px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/60 border border-slate-700/60"
            aria-label="Toggle navigation"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2.5">
            <BrandLogo />
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold tracking-wide">
              ADMIN CONTROL PANEL
            </span>
          </div>
        </div>

        {/* Right header controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Website Preview Button */}
          <button
            onClick={onBackToSite}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 transition-all active:scale-95 shadow-sm"
          >
            <Eye className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">View Live Website</span>
          </button>

          {/* User & Logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <span className="hidden lg:inline text-xs text-slate-400 font-medium">
              Signed in as <span className="text-white font-semibold">{adminUser?.username || 'Admin'}</span>
            </span>
            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-2 rounded-xl text-slate-400 hover:text-red-400 bg-slate-800/60 hover:bg-red-950/40 border border-slate-700 hover:border-red-900/40 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Workspace (Sidebar + Content) */}
      <div className="flex-1 flex relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 gap-6">
        
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0 space-y-2">
          <div className="glass-panel rounded-2xl p-3 border border-slate-800 sticky top-20">
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-600/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge !== null && item.badge !== undefined && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.badgeColor || (isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400')
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Quick Help Card */}
            <div className="mt-6 pt-4 border-t border-slate-800/80 px-2 text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Backend API Connected</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Changes saved here reflect immediately on your live portfolio.
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileSidebarOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-md p-4">
            <div className="glass-panel rounded-2xl p-4 border border-blue-500/30 max-w-sm mx-auto mt-16 space-y-2">
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
                <span className="font-bold text-white text-sm">Dashboard Navigation</span>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          {activeTab === 'overview' && (
            <OverviewTab stats={stats} onNavigateTab={setActiveTab} />
          )}

          {activeTab === 'profile-cv' && (
            <ProfileCVTab 
              aboutData={aboutData} 
              onProfileUpdated={onProfileUpdated} 
            />
          )}

          {activeTab === 'skills' && (
            <SkillsTab 
              skillsList={skillsData} 
              onSkillsUpdated={onSkillsUpdated} 
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsTab 
              projectsList={projectsData} 
              onProjectsUpdated={onProjectsUpdated} 
            />
          )}

          {activeTab === 'services' && (
            <ServicesTab 
              servicesList={servicesData} 
              onServicesUpdated={onServicesUpdated} 
            />
          )}

          {activeTab === 'inquiries' && (
            <InquiriesTab />
          )}

          {activeTab === 'security' && (
            <SecurityTab adminUser={adminUser} />
          )}
        </main>

      </div>

    </div>
  );
}

