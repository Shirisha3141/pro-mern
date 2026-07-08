import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Layout, Users, Calendar, Award, ShieldAlert, Plus, Trash2, Edit2, 
  ExternalLink, Moon, Sun, Home, ChevronRight, X, BarChart, Check, Ban, LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AdminDashboard() {
  const { user, logout, events, registrations, theme, toggleTheme, showToast } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Auth Guard
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddDemoStudent = () => {
    showToast("Student integration simulator triggered (Frontend Only).", "info");
  };

  const handleEditItem = (name) => {
    showToast(`Edit menu loaded for "${name}" (Frontend Only).`, "info");
  };

  const handleDeleteItem = (title) => {
    if (window.confirm(`Are you sure you want to delete/suspend "${title}"?`)) {
      showToast(`Item "${title}" successfully removed.`, "success");
    }
  };

  // Mock list of clubs for list displays
  const clubsList = [
    { name: "SDC Club", coordinator: "Dr. Sandeep Kumar", lead: "Nikhil Gupta", members: 450 },
    { name: "ECA Club", coordinator: "Mrs. G. Sreelatha", lead: "Meghana Rao", members: 600 },
    { name: "Robotics Club", coordinator: "Dr. M. Nagesh", lead: "Siddharth Jain", members: 280 },
    { name: "Placement Committee", coordinator: "Mr. V. Prasanna", lead: "Pranati Reddy", members: 350 },
    { name: "CDC Club", coordinator: "Dr. K. Raghavendra", lead: "Ria Mehrotra", members: 320 }
  ];

  // Mock lists of students
  const studentsList = [
    { roll: "22311A0501", name: "Abhinay Reddy", dept: "Computer Science", year: "3rd", status: "Active" },
    { roll: "23311A1208", name: "Shreya Sharma", dept: "Information Technology", year: "2nd", status: "Active" },
    { roll: "21311A0415", name: "Vikram Sen", dept: "Electronics & Comm", year: "4th", status: "Active" },
    { roll: "22311A0542", name: "Rohan Verma", dept: "Computer Science", year: "3rd", status: "Active" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row transition-colors duration-300">
      
      {/* Sidebar Panel */}
      <aside className={`w-full md:w-64 bg-slate-900 dark:bg-slate-950 text-slate-350 flex flex-col justify-between shrink-0 transition-transform z-40 ${
        isMobileNavOpen ? 'fixed inset-y-0 left-0' : 'hidden md:flex'
      }`}>
        <div>
          {/* Logo Brand */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center text-white font-extrabold text-lg">S</div>
              <span className="font-bold text-white tracking-wide text-sm">Central Admin</span>
            </Link>
            <button onClick={() => setIsMobileNavOpen(false)} className="md:hidden p-1 text-slate-400 hover:text-white">
              <X size={16} />
            </button>
          </div>

          {/* Supervisor Card details */}
          <div className="p-6 flex items-center gap-3 bg-white/2 border-b border-white/5">
            <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full bg-brand-blue/30 border border-brand-orange/30 shrink-0" />
            <div className="truncate">
              <h4 className="text-xs font-bold text-white leading-snug">{user.name}</h4>
              <span className="text-[9px] text-[#ff6b35] uppercase font-bold tracking-wider">{user.role} console</span>
            </div>
          </div>

          {/* Navigation Links list */}
          <nav className="p-4 space-y-1">
            {[
              { id: 'dashboard', label: 'Console Dashboard', icon: <Layout size={16} /> },
              { id: 'students', label: 'Manage Students', icon: <Users size={16} /> },
              { id: 'events', label: 'Manage Events', icon: <Calendar size={16} /> },
              { id: 'clubs', label: 'Manage Clubs', icon: <Award size={16} /> },
              { id: 'registrations', label: 'View Registrations', icon: <ShieldAlert size={16} /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setIsMobileNavOpen(false); }}
                className={`w-full py-3 px-4 rounded-xl text-left text-xs font-bold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-brand-orange text-white shadow-xl shadow-brand-orange/15 font-extrabold' 
                    : 'hover:bg-white/5 text-slate-400 hover:text-white'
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
              <span>Admin Management</span>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="font-semibold text-slate-500 dark:text-slate-400">{activeTab}</span>
            </h2>
          </div>

          <span className="text-[10px] font-bold px-3 py-1 bg-brand-orange/15 text-brand-orange rounded-full">
            SYSTEM ROOT COMPONENT
          </span>
        </header>

        {/* Tab content wrappers */}
        <main className="p-6 sm:p-8 flex-grow">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Metrics cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Total Students", val: "5,000+", sub: "Enrolled in active clubs", color: "text-blue-500 bg-blue-500/10", icon: <Users size={18} /> },
                  { label: "Managed Events", val: events.length, sub: "Concluded & Upcoming", color: "text-brand-orange bg-brand-orange/10", icon: <Calendar size={18} /> },
                  { label: "Sponsor Clubs", val: clubsList.length, sub: "Active campuses organizations", color: "text-emerald-500 bg-emerald-500/10", icon: <Award size={18} /> },
                  { label: "Registrations Logged", val: registrations.length, sub: "Student events tickets", color: "text-purple-500 bg-purple-500/10", icon: <ShieldAlert size={18} /> },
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

              {/* Responsive SVG charts area */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Chart 1: Participation departments */}
                <div className="glass p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-405">Participation Rate by Department</h3>
                    <BarChart className="text-brand-orange" size={16} />
                  </div>
                  {/* Custom SVG Bar Graph */}
                  <div className="w-full flex flex-col justify-end aspect-[16/8] pt-2">
                    <div className="flex justify-between items-end h-[85%] border-b border-slate-200 dark:border-slate-800 pb-2 px-2 gap-3.5">
                      {[
                        { name: "CSE", pct: 95, color: "bg-brand-orange" },
                        { name: "IT", pct: 88, color: "bg-brand-blue dark:bg-slate-400" },
                        { name: "ECE", pct: 75, color: "bg-brand-orange" },
                        { name: "EEE", pct: 60, color: "bg-brand-blue dark:bg-slate-400" },
                        { name: "ME", pct: 45, color: "bg-brand-orange" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center flex-grow group">
                          {/* Column bar */}
                          <div 
                            className={`w-full rounded-t-md transition-all duration-500 hover:opacity-85 relative ${item.color}`}
                            style={{ height: `${item.pct}%` }}
                          >
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] bg-slate-950 text-white rounded px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {item.pct}%
                            </span>
                          </div>
                          {/* Label */}
                          <span className="text-[10px] text-slate-455 mt-2 font-bold uppercase">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Chart 2: Event sign-ups timeline */}
                <div className="glass p-6 rounded-2xl border border-slate-205 dark:border-slate-800/80">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-405 font-display flex items-center gap-1.5">
                      <span>Event Logins Signups Timeline</span>
                    </h3>
                  </div>
                  <div className="w-full flex items-end justify-between aspect-[16/8] gap-4 px-2 pb-2 h-[80%] border-b border-slate-200 dark:border-slate-800">
                    {/* SVG Line path simplified in code */}
                    <div className="w-full h-full relative">
                      {/* Responsive Grid indicator lines */}
                      <div className="absolute inset-x-0 top-0 border-t border-slate-100 dark:border-slate-900/60" />
                      <div className="absolute inset-x-0 top-1/3 border-t border-slate-100 dark:border-slate-900/60" />
                      <div className="absolute inset-x-0 top-2/3 border-t border-slate-105 dark:border-slate-900/60" />
                      
                      {/* SVG Line drawing */}
                      <svg viewBox="0 0 400 150" className="w-full h-full overflow-visible z-10 relative">
                        <path 
                          d="M 10 130 Q 100 80, 200 60 T 390 20" 
                          fill="none" 
                          stroke="#ff6b35" 
                          strokeWidth="4" 
                          strokeLinecap="round"
                        />
                        <path 
                          d="M 10 130 Q 100 80, 200 60 T 390 20 L 400 150 L 0 150 Z" 
                          fill="url(#gradient-line)" 
                          opacity="0.1"
                        />
                        <defs>
                          <linearGradient id="gradient-line" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#ff6b35" />
                            <stop offset="100%" stopColor="#ff6b35" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Dot pins */}
                        <circle cx="10" cy="130" r="5" fill="#0b2545" stroke="#ff6b35" strokeWidth="2" />
                        <circle cx="150" cy="73" r="5" fill="#0b2545" stroke="#ff6b35" strokeWidth="2" />
                        <circle cx="270" cy="46" r="5" fill="#0b2545" stroke="#ff6b35" strokeWidth="2" />
                        <circle cx="390" cy="20" r="5" fill="#0b2545" stroke="#ff6b35" strokeWidth="2" />
                      </svg>
                      {/* X Labels */}
                      <div className="absolute bottom-[-24px] inset-x-0 flex justify-between text-[10px] text-slate-400 font-bold">
                        <span>April</span>
                        <span>May</span>
                        <span>June</span>
                        <span>July</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-extrabold text-brand-blue dark:text-white">Active Student Registry</h3>
                <button 
                  onClick={handleAddDemoStudent}
                  className="px-4 py-2 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} /> Add Student
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 font-bold text-slate-455 uppercase tracking-wider text-[10px]">
                      <th className="pb-3 pr-4">Student Details</th>
                      <th className="pb-3 pr-4">Department</th>
                      <th className="pb-3 pr-4">Year</th>
                      <th className="pb-3 pr-4">Account Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {studentsList.map(st => (
                      <tr key={st.roll} className="group">
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-brand-blue dark:text-white">{st.name}</div>
                          <div className="text-[10px] text-slate-450 mt-0.5">{st.roll}</div>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-550 dark:text-slate-350">{st.dept}</td>
                        <td className="py-3.5 pr-4 text-slate-500">{st.year} Year</td>
                        <td className="py-3.5 pr-4">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">
                            {st.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right flex justify-end gap-2">
                          <button onClick={() => handleEditItem(st.name)} className="p-2 text-slate-400 hover:text-brand-orange hover:bg-slate-50 dark:hover:bg-slate-950 rounded-lg cursor-pointer">
                            <Edit2 size={13} />
                          </button>
                          <button onClick={() => handleDeleteItem(st.name)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-lg cursor-pointer">
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Manage Scheduled Events</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 font-bold text-slate-455 uppercase tracking-wider text-[10px]">
                      <th className="pb-3 pr-4">Event Topic</th>
                      <th className="pb-3 pr-4">Coordinator Club</th>
                      <th className="pb-3 pr-4">Date</th>
                      <th className="pb-3 pr-4">Venue</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {events.map(e => (
                      <tr key={e.id} className="group">
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-brand-blue dark:text-white">{e.title}</div>
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                            e.completed ? 'bg-slate-100 dark:bg-slate-950 text-slate-405' : 'bg-brand-orange/10 text-brand-orange'
                          }`}>
                            {e.completed ? 'Concluded' : 'Upcoming'}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-450">{e.club}</td>
                        <td className="py-3.5 pr-4 text-slate-500">{new Date(e.date).toLocaleDateString()}</td>
                        <td className="py-3.5 pr-4 text-slate-500">{e.venue}</td>
                        <td className="py-3.5 text-right flex justify-end gap-2">
                          <button onClick={() => handleEditItem(e.title)} className="p-2 text-slate-400 hover:text-brand-orange hover:bg-slate-50 dark:hover:bg-slate-950 rounded-lg cursor-pointer">
                            <Edit2 size={13} />
                          </button>
                          <button onClick={() => handleDeleteItem(e.title)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-lg cursor-pointer">
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'clubs' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Manage Student Forums</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 font-bold text-slate-455 uppercase tracking-wider text-[10px]">
                      <th className="pb-3 pr-4">Club name</th>
                      <th className="pb-3 pr-4">Faculty Advisor</th>
                      <th className="pb-3 pr-4">Student President</th>
                      <th className="pb-3 pr-4">Members count</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {clubsList.map(club => (
                      <tr key={club.name} className="group">
                        <td className="py-3.5 pr-4 font-semibold text-brand-blue dark:text-white">{club.name}</td>
                        <td className="py-3.5 pr-4 text-slate-500">{club.coordinator}</td>
                        <td className="py-3.5 pr-4 text-slate-550 dark:text-slate-350">{club.lead}</td>
                        <td className="py-3.5 pr-4 font-bold text-slate-650 dark:text-slate-300">{club.members} Members</td>
                        <td className="py-3.5 text-right flex justify-end gap-2">
                          <button onClick={() => handleEditItem(club.name)} className="p-2 text-slate-400 hover:text-brand-orange hover:bg-slate-50 dark:hover:bg-slate-955 rounded-lg cursor-pointer">
                            <Edit2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'registrations' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-205 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Student Registration Audits</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-805 font-bold text-slate-455 uppercase tracking-wider text-[10px]">
                      <th className="pb-3 pr-4">Student Details</th>
                      <th className="pb-3 pr-4">Eligible Event Registered</th>
                      <th className="pb-3 pr-4">Log Date</th>
                      <th className="pb-3 text-right">Authorize Ticket</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {registrations.map(r => (
                      <tr key={r.id} className="group">
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-brand-blue dark:text-white">{r.name}</div>
                          <div className="text-[10px] text-slate-450">{r.rollNumber} • {r.department}</div>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-550 dark:text-slate-305 font-medium">{r.eventTitle}</td>
                        <td className="py-3.5 pr-4 text-slate-400">{new Date(r.registeredAt).toLocaleDateString()}</td>
                        <td className="py-3.5 text-right flex justify-end gap-1.5">
                          <button onClick={() => showToast("Registration authorized for event.", "success")} className="p-2 text-emerald-555 hover:bg-emerald-500/10 rounded-lg cursor-pointer transition-colors">
                            <Check size={14} />
                          </button>
                          <button onClick={() => showToast("Registration flagged/denied.", "error")} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer transition-colors">
                            <Ban size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

    </div>
  );
}
