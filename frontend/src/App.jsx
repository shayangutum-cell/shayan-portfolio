import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './sections/Navbar';
import Footer from './sections/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import AdminDashboard from './admin/AdminDashboard';
import AdminLogin from './admin/AdminLogin';
import { 
  fetchAboutData, 
  fetchSkillsData, 
  fetchServicesData, 
  fetchProjectsData,
  trackVisitorPage,
  resolveMediaUrl
} from './services/api';
import { PROFILE_CONFIG, INITIAL_PROFILE } from './config/profile';

/**
 * ScrollToTop helper: scrolls window smoothly to top on every route change
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

/**
 * Main application content with route handling
 */
function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  const [aboutData, setAboutData] = useState(INITIAL_PROFILE);
  const [skillsData, setSkillsData] = useState(PROFILE_CONFIG.skills);
  const [servicesData, setServicesData] = useState(PROFILE_CONFIG.services);
  const [projectsData, setProjectsData] = useState(PROFILE_CONFIG.projects);
  const [isBackendLoaded, setIsBackendLoaded] = useState(false);

  // Admin authentication state
  const [adminUser, setAdminUser] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('shayan_admin_auth');
        if (stored) {
          const parsed = JSON.parse(stored);
          return parsed.user;
        }
      } catch (e) {
        // Fallback
      }
    }
    return null;
  });

  // Track client visit & handle hash backward-compatibility
  useEffect(() => {
    // Non-blocking visitor telemetry
    trackVisitorPage(location.pathname);

    // Support legacy hash route #admin
    if (window.location.hash === '#admin') {
      navigate('/admin', { replace: true });
    }
  }, [location.pathname, navigate]);

  // Fetch dynamic portfolio data from Django backend
  useEffect(() => {
    let isMounted = true;

    async function loadPortfolioData() {
      try {
        const [aboutRes, skillsRes, servicesRes, projectsRes] = await Promise.all([
          fetchAboutData(),
          fetchSkillsData(),
          fetchServicesData(),
          fetchProjectsData(),
        ]);

        if (isMounted) {
          if (aboutRes.data) setAboutData(aboutRes.data);
          if (skillsRes.data) setSkillsData(skillsRes.data);
          if (servicesRes.data) setServicesData(servicesRes.data);
          if (projectsRes.data) setProjectsData(projectsRes.data);
          
          if (aboutRes.isBackend || projectsRes.isBackend) {
            setIsBackendLoaded(true);
          }
        }
      } catch (err) {
        console.warn("Portfolio data initialization note:", err);
      }
    }

    loadPortfolioData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('shayan_admin_auth');
    setAdminUser(null);
    navigate('/');
  };

  // Check if currently on the admin route
  const isAdminRoute = location.pathname.startsWith('/admin');

  // If on /admin, display login or dashboard full screen without public nav/footer
  if (isAdminRoute) {
    if (!adminUser) {
      return (
        <AdminLogin 
          onLoginSuccess={(user) => setAdminUser(user)} 
          onBackToSite={() => navigate('/')} 
        />
      );
    }

    return (
      <AdminDashboard
        adminUser={adminUser}
        aboutData={aboutData}
        skillsData={skillsData}
        projectsData={projectsData}
        servicesData={servicesData}
        onProfileUpdated={(updated) => setAboutData(prev => ({ ...prev, ...updated }))}
        onSkillsUpdated={(updatedList) => setSkillsData(updatedList)}
        onProjectsUpdated={(updatedList) => setProjectsData(updatedList)}
        onServicesUpdated={(updatedList) => setServicesData(updatedList)}
        onBackToSite={() => navigate('/')}
        onLogout={handleLogout}
      />
    );
  }

  // Client-Facing Multi-Page Portfolio
  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 relative selection:bg-blue-600/30 selection:text-blue-200">
      <ScrollToTop />

      {/* Global Background Glow Layers */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="hero-orb w-[600px] h-[600px] -top-40 -left-40 bg-blue-600/15 blur-[160px]" />
        <div className="hero-orb w-[650px] h-[650px] top-1/4 -right-40 bg-indigo-600/15 blur-[180px]" />
        <div className="hero-orb w-[500px] h-[500px] top-2/3 -left-20 bg-cyan-600/10 blur-[150px]" />
        <div className="hero-orb w-[600px] h-[600px] -bottom-40 right-1/4 bg-purple-600/15 blur-[170px]" />
      </div>

      {/* Main Layout Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar cvUrl={resolveMediaUrl(aboutData?.cv_file)} />
        
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  aboutData={aboutData} 
                  skillsData={skillsData} 
                  projectsData={projectsData} 
                  servicesData={servicesData} 
                />
              } 
            />
            <Route 
              path="/about" 
              element={<AboutPage aboutData={aboutData} />} 
            />
            <Route 
              path="/skills" 
              element={<SkillsPage skillsData={skillsData} />} 
            />
            <Route 
              path="/projects" 
              element={
                <ProjectsPage 
                  projectsData={projectsData} 
                  isBackendLoaded={isBackendLoaded} 
                />
              } 
            />
            <Route 
              path="/services" 
              element={<ServicesPage servicesData={servicesData} />} 
            />
            <Route 
              path="/contact" 
              element={<ContactPage aboutData={aboutData} />} 
            />
            {/* Catch-all redirect back to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer profileData={aboutData} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
