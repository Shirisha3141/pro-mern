import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ArrowUp, X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import HODDashboard from './pages/HODDashboard';
import OrganizerDashboard from './pages/OrganizerDashboard';
// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingSupport from './components/FloatingSupport';
// Global Scroll to Top Helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}
// Layout wrapper to conditionally show main Navbar/Footer based on route
function PageLayout() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');
  const isAuth = ['/login', '/signup'].includes(location.pathname);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Hide header/footer on Dashboards */}
      {!isDashboard && <Navbar />}
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard/student" element={<StudentDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/hod" element={<HODDashboard />} />
          <Route path="/dashboard/organizer" element={<OrganizerDashboard />} />
          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isDashboard && !isAuth && <Footer />}

      {/* Floating Chat Support - Hide if in admin/dashboard panels */}
      {!isDashboard && <FloatingSupport />}

      {/* Toast Notifications */}
      <ToastNotification />

      {/* Back to Top Button */}
      {showScrollTop && !isDashboard && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 bg-brand-orange text-white rounded-full shadow-lg hover:bg-brand-orange-hover hover:scale-110 transition-all duration-300 cursor-pointer"
          aria-label="Back to Top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}

// Premium Toast Notification Component
function ToastNotification() {
  const { toast, hideToast } = useApp();

  if (!toast.show) return null;

  const iconMap = {
    success: <CheckCircle className="text-emerald-500 shrink-0" size={22} />,
    error: <AlertCircle className="text-red-500 shrink-0" size={22} />,
    info: <Info className="text-blue-500 shrink-0" size={22} />
  };

  const borderMap = {
    success: "border-emerald-500/30 dark:border-emerald-500/20 bg-white/90 dark:bg-slate-900/90",
    error: "border-red-500/30 dark:border-red-500/20 bg-white/90 dark:bg-slate-900/90",
    info: "border-blue-500/30 dark:border-blue-500/20 bg-white/90 dark:bg-slate-900/90"
  };

  return (
    <div className="fixed bottom-6 left-6 z-[9999] max-w-sm w-full animate-float md:left-6 md:right-auto right-6">
      <div className={`p-4 rounded-2xl border backdrop-blur-xl shadow-2xl flex items-center justify-between gap-3 ${borderMap[toast.type]}`}>
        <div className="flex items-center gap-3">
          {iconMap[toast.type]}
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{toast.message}</p>
        </div>
        <button 
          onClick={hideToast}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <PageLayout />
      </Router>
    </AppProvider>
  );
}
