import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Layout, Calendar, Users, Award, Moon, Sun, Home, ChevronRight, X, 
  Plus, Check, Send, CheckCircle2, TrendingUp, AlertCircle, LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrganizerDashboard() {
  const { user, logout, events, addEvent, registrations, theme, toggleTheme, showToast } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // New Event Form State
  const [formEvent, setFormEvent] = useState({
    title: '',
    description: '',
    date: '',
    venue: '',
    club: 'SDC Club',
    maxSeats: 60,
    banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'
  });

  // Attendance Checkboxes state
  const [attendance, setAttendance] = useState({});

  // Auth Guard
  useEffect(() => {
    if (!user || user.role !== 'organizer') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Filter events coordinated by their club
  const clubEvents = events.filter(e => e.club === 'SDC Club'); // mock organizer club as SDC

  // Filter registrations for SDC events
  const clubRegs = registrations.filter(r => r.eventTitle.includes("Web Development") || r.eventTitle.includes("Hackathon") || r.eventTitle.includes("AI"));

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!formEvent.title || !formEvent.date || !formEvent.venue) {
      showToast("Please fill all required event parameters.", "error");
      return;
    }
    const success = addEvent({
      ...formEvent,
      club: 'SDC Club' // hardcoded for this demo organizer
    });
    if (success) {
      setFormEvent({
        title: '',
        description: '',
        date: '',
        venue: '',
        club: 'SDC Club',
        maxSeats: 60,
        banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'
      });
      setActiveTab('events');
    }
  };

  const handleAttendanceChange = (studentRoll) => {
    setAttendance(prev => ({
      ...prev,
      [studentRoll]: !prev[studentRoll]
    }));
    showToast(`Attendance checked/updated for ${studentRoll}`, "info");
  };

  const handleGrantCertificate = (studentName) => {
    showToast(`Certificate successfully issued to ${studentName}!`, "success");
  };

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
              <span className="font-bold text-white tracking-wide text-sm">SDC Club Manager</span>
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
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">{user.club} Organizer</span>
            </div>
          </div>

          {/* Navigation Links list */}
          <nav className="p-4 space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard Control', icon: <Layout size={16} /> },
              { id: 'new', label: 'Create Event Form', icon: <Plus size={16} /> },
              { id: 'events', label: 'Manage Club Events', icon: <Calendar size={16} /> },
              { id: 'registrations', label: 'View Registrations', icon: <Users size={16} /> },
              { id: 'attendance', label: 'Attendance checklist', icon: <Check size={16} /> }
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
              <span>Club dashboard</span>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="font-semibold text-slate-500 dark:text-slate-400">{activeTab}</span>
            </h2>
          </div>

          <span className="text-[10px] font-bold px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full font-display uppercase">
            SDC Sponsor Console
          </span>
        </header>

        {/* Tab content wrapper */}
        <main className="p-6 sm:p-8 flex-grow">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Alert prompt info */}
              <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 flex items-center gap-4 bg-brand-orange/5 dark:bg-slate-900/10">
                <AlertCircle className="text-brand-orange shrink-0" size={24} />
                <div className="text-xs">
                  <h4 className="font-bold text-brand-orange">Organizer Quick Check</h4>
                  <p className="text-slate-500 dark:text-slate-350 mt-1 font-normal leading-relaxed">
                    Creating an event here will append it to the global list context. Logout or return to Home to inspect the newly added event under upcoming registrations!
                  </p>
                </div>
              </div>

              {/* Stats Counters Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { label: "My Club Events", val: clubEvents.length, icon: <Calendar size={18} />, color: "text-blue-500 bg-blue-500/10" },
                  { label: "Logged Registrations", val: clubRegs.length, icon: <Users size={18} />, color: "text-brand-orange bg-brand-orange/10" },
                  { label: "Total Club Members", val: 450, icon: <Award size={18} />, color: "text-teal-500 bg-teal-505/10" }
                ].map((stat, i) => (
                  <div key={i} className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{stat.label}</h4>
                      <p className="text-2xl font-black text-brand-blue dark:text-white mt-1">{stat.val}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                ))}
              </div>

              {/* Event Analytics graph */}
              <div className="glass p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">Upcoming Ticket Registration Statuses</h3>
                <div className="space-y-4">
                  {clubEvents.slice(0, 3).map((evt, idx) => {
                    const booked = evt.maxSeats - evt.seats;
                    const fillPct = Math.round((booked / evt.maxSeats) * 100);
                    return (
                      <div key={idx} className="p-4.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-880/40">
                        <div className="flex justify-between items-center text-xs mb-2 font-semibold">
                          <span className="text-brand-blue dark:text-white font-extrabold">{evt.title}</span>
                          <span className="text-brand-orange font-bold">{fillPct}% Booked ({booked}/{evt.maxSeats})</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-brand-orange h-full rounded-full" style={{ width: `${fillPct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'new' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-xl">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-4">Create New Event</h3>
              <p className="text-xs text-slate-400 font-normal mb-6">Complete event particulars to dispatch the details to the SNIST Upcoming grid.</p>
              
              <form onSubmit={handleCreateEvent} className="space-y-5 text-xs font-normal">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Event Title (Required)</label>
                  <input
                    type="text"
                    required
                    value={formEvent.title}
                    onChange={(e) => setFormEvent({ ...formEvent, title: e.target.value })}
                    placeholder="e.g. NextGen Web Dev Bootcamp"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Short description</label>
                  <textarea
                    rows={4}
                    value={formEvent.description}
                    onChange={(e) => setFormEvent({ ...formEvent, description: e.target.value })}
                    placeholder="Type details for students..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none focus:ring-2 focus:ring-brand-orange resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Event Date (Required)</label>
                    <input
                      type="date"
                      required
                      value={formEvent.date}
                      onChange={(e) => setFormEvent({ ...formEvent, date: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Venue (Required)</label>
                    <input
                      type="text"
                      required
                      value={formEvent.venue}
                      onChange={(e) => setFormEvent({ ...formEvent, venue: e.target.value })}
                      placeholder="e.g. PG Seminar Hall"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Capacity Seats</label>
                    <input
                      type="number"
                      value={formEvent.maxSeats}
                      onChange={(e) => setFormEvent({ ...formEvent, maxSeats: parseInt(e.target.value) })}
                      placeholder="60"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Cover Image Url</label>
                    <input
                      type="text"
                      value={formEvent.banner}
                      onChange={(e) => setFormEvent({ ...formEvent, banner: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brand-orange text-white font-bold rounded-xl hover:bg-brand-orange-hover shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Send size={13} />
                  Schedule Event
                </button>
              </form>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Manage SDC Club Events</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 font-bold text-slate-455 uppercase tracking-wider text-[10px]">
                      <th className="pb-3 pr-4">Event Topic</th>
                      <th className="pb-3 pr-4">Venue location</th>
                      <th className="pb-3 pr-4">Date</th>
                      <th className="pb-3 pr-4">Available Seats</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {clubEvents.map(e => (
                      <tr key={e.id}>
                        <td className="py-3.5 pr-4 font-semibold text-brand-blue dark:text-white">{e.title}</td>
                        <td className="py-3.5 pr-4 text-slate-500">{e.venue}</td>
                        <td className="py-3.5 pr-4 text-slate-500">{e.date}</td>
                        <td className="py-3.5 pr-4 text-slate-650 dark:text-slate-300 font-bold">{e.seats} / {e.maxSeats} Left</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'registrations' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">SDC Registrations roster</h3>
              {clubRegs.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-normal">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800/80 font-bold text-slate-455 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 pr-4">Student name</th>
                        <th className="pb-3 pr-4">Roll Number</th>
                        <th className="pb-3 pr-4">Registered Event</th>
                        <th className="pb-3 pr-4">Roster Date</th>
                        <th className="pb-3 text-right">Certificate credentials</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {clubRegs.map(r => (
                        <tr key={r.id}>
                          <td className="py-3.5 pr-4 font-semibold text-slate-800 dark:text-white">{r.name}</td>
                          <td className="py-3.5 pr-4 text-slate-500">{r.rollNumber}</td>
                          <td className="py-3.5 pr-4 text-slate-500">{r.eventTitle}</td>
                          <td className="py-3.5 pr-4 text-slate-400">{new Date(r.registeredAt).toLocaleDateString()}</td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => handleGrantCertificate(r.name)}
                              className="py-1.5 px-3 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-lg text-[10px] font-bold transition-all cursor-pointer inline-flex items-center gap-1"
                            >
                              <CheckCircle2 size={12} />
                              Issue Certificate
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-6 text-slate-450">No students registered for SDC events yet.</div>
              )}
            </div>
          )}

          {activeTab === 'attendance' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-205 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Student Check-in Attendance</h3>
              {clubRegs.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-normal">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800/80 font-bold text-slate-455 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 pr-4">Student details</th>
                        <th className="pb-3 pr-4 font-bold">Roster roll</th>
                        <th className="pb-3 pr-4">Signed Workshop</th>
                        <th className="pb-3 text-right">Mark present</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {clubRegs.map(r => (
                        <tr key={r.id}>
                          <td className="py-3.5 pr-4 font-medium text-slate-800 dark:text-white">{r.name}</td>
                          <td className="py-3.5 pr-4 text-slate-500 font-mono">{r.rollNumber}</td>
                          <td className="py-3.5 pr-4 text-slate-500">{r.eventTitle}</td>
                          <td className="py-3 text-right">
                            <input
                              type="checkbox"
                              checked={!!attendance[r.rollNumber]}
                              onChange={() => handleAttendanceChange(r.rollNumber)}
                              className="w-4.5 h-4.5 rounded border-slate-200 text-brand-orange focus:ring-brand-orange cursor-pointer"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-6 text-slate-450">Rosters checklist empty.</div>
              )}
            </div>
          )}
        </main>
      </div>

    </div>
  );
}
