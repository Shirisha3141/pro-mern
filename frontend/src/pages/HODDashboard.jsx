import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Layout, BookOpen, Users, Award, Download, Moon, Sun, Home, ChevronRight, X, 
  Percent, FileText, CheckCircle2, TrendingUp, BarChart2, LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function HODDashboard() {
  const { user, logout, registrations, theme, toggleTheme, showToast } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Auth Guard
  useEffect(() => {
    if (!user || user.role !== 'hod') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const triggerDownloadReport = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
  };

  // Simulating report download countdown
  useEffect(() => {
    if (isDownloading) {
      const interval = setInterval(() => {
        setDownloadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsDownloading(false);
              showToast("🎉 HOD Department Audit Report downloaded successfully to local storage.", "success");
            }, 600);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [isDownloading]);

  // Mock department statistics
  const deptStats = {
    totalEnrolled: 840,
    activeParticipants: 620,
    complianceRate: 94, // %
    eventsApproved: 8
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row transition-colors duration-300">
      
      {/* Sidebar Panel */}
      <aside className={`w-full md:w-64 bg-[#0a192f] dark:bg-slate-950 text-slate-300 flex flex-col justify-between shrink-0 transition-transform z-40 ${
        isMobileNavOpen ? 'fixed inset-y-0 left-0' : 'hidden md:flex'
      }`}>
        <div>
          {/* Logo Brand */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center text-white font-extrabold text-lg">S</div>
              <span className="font-bold text-white tracking-wide text-sm">HOD Console</span>
            </Link>
            <button onClick={() => setIsMobileNavOpen(false)} className="md:hidden p-1 text-slate-400 hover:text-white">
              <X size={16} />
            </button>
          </div>

          {/* Supervisor Card details */}
          <div className="p-6 flex items-center gap-3 bg-white/2 border-b border-white/5">
            <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full bg-brand-orange/10 border border-brand-orange/30 shrink-0" />
            <div className="truncate">
              <h4 className="text-xs font-bold text-white leading-snug">{user.name}</h4>
              <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">{user.department} HOD</span>
            </div>
          </div>

          {/* Navigation Links list */}
          <nav className="p-4 space-y-1">
            {[
              { id: 'dashboard', label: 'Department insights', icon: <Layout size={16} /> },
              { id: 'reports', label: 'Download Reports', icon: <FileText size={16} /> },
              { id: 'clubs', label: 'Student Performance', icon: <TrendingUp size={16} /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setIsMobileNavOpen(false); }}
                className={`w-full py-3 px-4 rounded-xl text-left text-xs font-bold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-brand-orange text-white shadow-xl shadow-brand-orange/10 font-extrabold' 
                    : 'hover:bg-white/5 text-slate-405 hover:text-white'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-4 space-y-2 border-t border-white/5">
          <Link to="/" className="w-full py-2.5 px-4 rounded-xl text-left text-xs font-bold flex items-center gap-3 text-slate-450 hover:text-white hover:bg-white/5">
            <Home size={16} />
            Back to Home
          </Link>
          <button 
            onClick={toggleTheme}
            className="w-full py-2.5 px-4 rounded-xl text-left text-xs font-bold flex items-center gap-3 text-slate-450 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            Toggle Theme
          </button>
          <button 
            onClick={handleLogout}
            className="w-full py-2.5 px-4 rounded-xl text-left text-xs font-bold flex items-center gap-3 text-red-400 hover:text-red-300 hover:bg-red-500/5 cursor-pointer"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-h-screen overflow-x-hidden">
        {/* Header Toolbar */}
        <header className="py-4 px-6 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/80 flex items-center justify-between z-30">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileNavOpen(true)}
              className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl"
            >
              <Layout size={20} />
            </button>
            <h2 className="text-sm font-extrabold capitalize text-brand-blue dark:text-white flex items-center gap-1.5 font-display">
              <span>HOD Console</span>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="font-semibold text-slate-500 dark:text-slate-400">{activeTab}</span>
            </h2>
          </div>

          <button 
            onClick={triggerDownloadReport}
            disabled={isDownloading}
            className="px-4.5 py-2 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-orange-505/20 cursor-pointer disabled:opacity-50"
          >
            <Download size={14} />
            {isDownloading ? 'Compiling...' : 'Download Reports'}
          </button>
        </header>

        {/* Tab content wrapper */}
        <main className="p-6 sm:p-8 flex-grow">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Alert downloads widget */}
              {isDownloading && (
                <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 bg-white/90">
                  <div className="flex justify-between items-center text-xs font-bold mb-2">
                    <span className="text-slate-705 dark:text-white">Generating audit logs, student rosters, and performance graphs...</span>
                    <span>{downloadProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-brand-orange h-full rounded-full transition-all duration-300" style={{ width: `${downloadProgress}%` }} />
                  </div>
                </div>
              )}

              {/* HOD Metrics Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Department enrollment", val: deptStats.totalEnrolled, sub: "CSE undergraduates", color: "text-blue-500 bg-blue-500/10", icon: <Users size={18} /> },
                  { label: "Student participation", val: deptStats.activeParticipants, sub: "Active program participants", color: "text-brand-orange bg-brand-orange/10", icon: <TrendingUp size={18} /> },
                  { label: "Attendance compliance", val: `${deptStats.complianceRate}%`, sub: "Vetted workshop records", color: "text-emerald-500 bg-emerald-500/10", icon: <Percent size={18} /> },
                  { label: "Event Approvals", val: deptStats.eventsApproved, sub: "CSE-sponsored events", color: "text-purple-500 bg-purple-500/10", icon: <CheckCircle2 size={18} /> },
                ].map((stat, idx) => (
                  <div key={idx} className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{stat.label}</h4>
                      <p className="text-2xl font-black text-brand-blue dark:text-white mt-1">{stat.val}</p>
                      <span className="text-[9px] text-slate-450 mt-1 block">{stat.sub}</span>
                    </div>
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bar and Line plots */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* SVG bar chart */}
                <div className="glass p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-405">Participation Rate by Year</h3>
                    <BarChart2 className="text-brand-orange" size={16} />
                  </div>
                  <div className="w-full flex flex-col justify-end aspect-[16/8] pt-2">
                    <div className="flex justify-between items-end h-[85%] border-b border-slate-200 dark:border-slate-800 pb-2 px-2 gap-3.5">
                      {[
                        { name: "1st Year", pct: 65, color: "bg-brand-blue dark:bg-slate-400" },
                        { name: "2nd Year", pct: 82, color: "bg-brand-orange" },
                        { name: "3rd Year", pct: 94, color: "bg-brand-blue dark:bg-slate-400" },
                        { name: "4th Year", pct: 78, color: "bg-brand-orange" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center flex-grow group">
                          <div 
                            className={`w-full rounded-t-md transition-all duration-500 hover:opacity-85 relative ${item.color}`}
                            style={{ height: `${item.pct}%` }}
                          >
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] bg-slate-950 text-white rounded px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {item.pct}%
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-455 mt-2 font-bold uppercase">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Audit details checklist */}
                <div className="glass p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-405 mb-6">Recent Event Approvals</h3>
                  <div className="space-y-4 text-xs font-normal">
                    {[
                      { title: "National Level Hackathon 2026", club: "SDC Club", date: "August 05", status: "Approved" },
                      { title: "Web Development Workshop", club: "SDC Club", date: "July 15", status: "Approved" },
                      { title: "AI & Deep Learning Bootcamp", club: "CDC Club", date: "July 20", status: "Approved" },
                    ].map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-3 border-b last:border-0 border-slate-100 dark:border-slate-800">
                        <div>
                          <h4 className="font-semibold text-slate-800 dark:text-white">{item.title}</h4>
                          <span className="text-[10px] text-slate-400 mt-1 block">{item.club} • Date: {item.date}</span>
                        </div>
                        <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-500 font-bold rounded-full text-[10px] uppercase">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Audit Reports Center</h3>
              <p className="text-xs text-slate-400 font-normal mb-8">Generate statistical charts, CSV rosters, and attendance records below.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { name: "Student Attendance Logs", desc: "Detailed Excel list of all student check-ins during fests.", ext: "XLSX" },
                  { name: "Club Revenue & Sponsoring", desc: "PDF ledger of all club funding and ticket statistics.", ext: "PDF" },
                  { name: "HOD Department Certificate Roll", desc: "Comprehensive collection of issued student keys.", ext: "ZIP" },
                  { name: "Annual Participation Review", desc: "Comparative assessment of CSE event enrollment counts.", ext: "PDF" }
                ].map((rep, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-820 flex justify-between items-center">
                    <div>
                      <h4 className="text-sm font-extrabold text-brand-blue dark:text-white">{rep.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 leading-relaxed font-normal max-w-xs">{rep.desc}</p>
                    </div>
                    <button 
                      onClick={triggerDownloadReport}
                      className="px-3.5 py-2 bg-brand-blue dark:bg-slate-900 border border-slate-700 dark:border-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-brand-orange transition-all cursor-pointer"
                    >
                      <Download size={12} />
                      {rep.ext}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'clubs' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">CSE Student Forum Ratings</h3>
              <div className="space-y-4">
                {[
                  { name: "SDC Club", enrolled: 450, rating: 95 },
                  { name: "Robotics Club", enrolled: 120, rating: 88 },
                  { name: "CDC Club", enrolled: 80, rating: 90 },
                ].map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-820">
                    <div className="flex justify-between items-center text-xs mb-3 font-bold">
                      <span className="text-brand-blue dark:text-white text-sm font-extrabold">{item.name}</span>
                      <span className="text-brand-orange">{item.rating}% Efficiency</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mb-1">
                      <div className="bg-brand-orange h-full rounded-full" style={{ width: `${item.rating}%` }} />
                    </div>
                    <span className="text-[9px] text-slate-400 font-bold block">{item.enrolled} CSE participants registered.</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

    </div>
  );
}
