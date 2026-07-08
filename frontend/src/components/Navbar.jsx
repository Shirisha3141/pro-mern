import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, LogIn, UserPlus, LogOut, Layout } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { theme, toggleTheme, user, logout } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dashboardRoute = () => {
    if (!user) return '/login';
    return `/dashboard/${user.role}`;
  };

  const navMenuItems = [
    { label: 'Home', action: (e) => { e.preventDefault(); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
    { label: 'About', id: 'about' },
    { label: 'Clubs', id: 'clubs' },
    { label: 'Events', id: 'events' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-3 bg-white/80 dark:bg-slate-950/80 shadow-md backdrop-blur-lg border-b border-slate-200/10' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            {/* Mock custom premium logo icon */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-orange flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-orange/20 group-hover:scale-105 transition-transform duration-300">
              S
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-brand-blue via-brand-blue-light to-brand-orange bg-clip-text text-transparent dark:from-white dark:to-orange-400">
              SNIST <span className="font-light text-slate-500 dark:text-slate-300">EventHub</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navMenuItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.id ? `#${item.id}` : '/'}
                  onClick={item.action ? item.action : (e) => handleNavClick(e, item.id)}
                  className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-orange dark:hover:text-brand-orange transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-orange after:transition-all hover:after:w-full"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 pl-4 border-l border-slate-200 dark:border-slate-800">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Login / Auth */}
              {user ? (
                <div className="flex items-center gap-3">
                  <Link
                    to={dashboardRoute()}
                    className="flex items-center gap-1.5 px-4 h-10 text-sm font-medium bg-brand-blue dark:bg-brand-blue-light text-white rounded-xl shadow-md hover:shadow-lg hover:scale-103 transition-all cursor-pointer"
                  >
                    <Layout size={16} />
                    Dashboard
                  </Link>

                  <button
                    onClick={logout}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-xl hover:bg-red-500/10 dark:hover:bg-red-500/20 transition-all cursor-pointer"
                    title="Log Out"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="flex items-center gap-1.5 px-4 h-10 text-sm font-medium border border-slate-350 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-920 rounded-xl transition-all cursor-pointer"
                  >
                    <LogIn size={16} />
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="flex items-center gap-1.5 px-4 h-10 text-sm font-medium bg-brand-orange text-white hover:bg-brand-orange-hover rounded-xl shadow-md hover:shadow-brand-orange/20 shadow-orange-500/25 transition-all cursor-weight cursor-pointer"
                  >
                    <UserPlus size={16} />
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Right Controls (Hamburger & Theme) */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-t border-slate-100 dark:border-slate-800/10 absolute top-full left-0 w-full py-4 px-6 flex flex-col gap-4 shadow-xl animate-fade-in-down animate-duration-150">
          <div className="flex flex-col gap-3">
            {navMenuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.id ? `#${item.id}` : '/'}
                onClick={item.action ? item.action : (e) => handleNavClick(e, item.id)}
                className="py-2 text-base font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-900 hover:text-brand-orange dark:hover:text-brand-orange"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            {user ? (
              <>
                <Link
                  to={dashboardRoute()}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 text-center text-sm font-semibold bg-brand-blue text-white rounded-xl"
                >
                  <Layout size={16} />
                  Go to Dashboard
                </Link>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    logout();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 text-center text-sm font-semibold border border-red-500/30 text-red-500 rounded-xl hover:bg-red-500/10"
                >
                  <LogOut size={16} />
                  Log Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-3 text-sm font-semibold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl"
                >
                  <LogIn size={16} />
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-3 text-sm font-semibold bg-brand-orange text-white rounded-xl"
                >
                  <UserPlus size={16} />
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
