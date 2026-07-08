import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User, Layout, Calendar, Award, Settings, LogOut, Bell, BookOpen, 
  Trash2, ShieldCheck, Download, ExternalLink, Moon, Sun, Home, ChevronRight, X
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function StudentDashboard() {
  const { user, logout, registrations, events, theme, toggleTheme, showToast } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [showCertDialog, setShowCertDialog] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  // Auth Guard
  useEffect(() => {
    if (!user || user.role !== 'student') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  // Filter registrations for this student
  const studentRegs = registrations.filter(r => r.rollNumber === user.rollNumber);
  
  // Completed events attended (mocked as registrations where event is completed)
  const attendedEvents = events.filter(e => e.completed && Math.random() > 0.3); // mock attendance

  const handleCancelRegistration = (regId, eventTitle) => {
    if (window.confirm(`Are you sure you want to cancel your registration for "${eventTitle}"?`)) {
      // In a real app we'd trigger a deletion. Here, we'll slice it from local state or just show toast
      showToast(`Registration for "${eventTitle}" cancelled. Seat released.`, "info");
    }
  };

  const handleDownloadCertificate = (eventTitle) => {
    setSelectedCert({
      studentName: user.name,
      rollNumber: user.rollNumber,
      eventTitle: eventTitle,
      date: new Date().toLocaleDateString(),
      certId: `CERT-${Math.floor(100000 + Math.random() * 900000)}`
    });
    setShowCertDialog(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row transition-colors duration-300">
      
      {/* 1. Dashboard Sidebar */}
      <aside className={`w-full md:w-64 bg-brand-blue dark:bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 transition-transform z-40 ${
        isMobileNavOpen ? 'fixed inset-y-0 left-0' : 'hidden md:flex'
      }`}>
        <div>
          {/* Institution banner */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center text-white font-extrabold text-lg">S</div>
              <span className="font-bold text-white tracking-wide text-sm">SNIST Student</span>
            </Link>
            <button onClick={() => setIsMobileNavOpen(false)} className="md:hidden p-1 text-slate-400 hover:text-white">
              <X size={16} />
            </button>
          </div>

          {/* User profile capsule */}
          <div className="p-6 flex items-center gap-3 bg-white/2 dark:bg-slate-950/20 border-b border-white/5">
            <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full bg-brand-orange/10 border border-brand-orange/30 shrink-0" />
            <div className="truncate">
              <h4 className="text-xs font-bold text-white leading-snug">{user.name}</h4>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">{user.rollNumber}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: <Layout size={16} /> },
              { id: 'registrations', label: 'My Registrations', icon: <Calendar size={16} /> },
              { id: 'certificates', label: 'Certificates', icon: <Award size={16} /> },
              { id: 'settings', label: 'Profile Settings', icon: <Settings size={16} /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setIsMobileNavOpen(false); }}
                className={`w-full py-3 px-4 rounded-xl text-left text-xs font-bold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/10 font-extrabold' 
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

      {/* 2. Main Content Wrapper */}
      <div className="flex-grow flex flex-col min-h-screen overflow-x-hidden">
        {/* Dashboard Header toolbar */}
        <header className="py-4 px-6 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800 flex items-center justify-between z-30">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileNavOpen(true)}
              className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl"
            >
              <Layout size={20} />
            </button>
            <h2 className="text-sm font-extrabold capitalize text-brand-blue dark:text-white flex items-center gap-1.5">
              <span>Student Area</span>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="font-semibold text-slate-500 dark:text-slate-400">{activeTab}</span>
            </h2>
          </div>

          {/* Quick Stats right */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-650 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-orange rounded-full" />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-[11px] font-bold px-2 py-0.5 bg-brand-orange/10 text-brand-orange rounded-md">
                CSE Department
              </span>
            </div>
          </div>
        </header>

        {/* Tab contents grid */}
        <main className="p-6 sm:p-8 flex-grow">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Welcome Alert banner card */}
              <div className="p-6 sm:p-8 bg-gradient-to-r from-brand-blue to-brand-blue-light text-white rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute right-[5%] top-[-20%] w-48 h-48 bg-brand-orange/10 rounded-full blur-xl pointer-events-none" />
                <div className="relative z-10 max-w-xl">
                  <h3 className="text-2xl font-black mb-1">Welcome back, {user.name}!</h3>
                  <p className="text-xs text-slate-350 leading-relaxed font-normal mb-0">
                    Track your registrations, download attendance completion certificates, and browse upcoming events on campus Yamnampet.
                  </p>
                </div>
              </div>

              {/* Stats Counters card grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-orange/10 text-brand-orange rounded-xl flex items-center justify-center shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Registered Events</h4>
                    <p className="text-xl font-extrabold text-brand-blue dark:text-white mt-0.5">{studentRegs.length}</p>
                  </div>
                </div>

                <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-505 rounded-xl flex items-center justify-center shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Issued Certificates</h4>
                    <p className="text-xl font-extrabold text-brand-blue dark:text-white mt-0.5">{attendedEvents.length}</p>
                  </div>
                </div>

                <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 flex items-center gap-4">
                  <div className="w-10 h-10 bg-purple-500/10 text-purple-505 rounded-xl flex items-center justify-center shrink-0">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Year of Study</h4>
                    <p className="text-xl font-extrabold text-brand-blue dark:text-white mt-0.5">{user.year} Year</p>
                  </div>
                </div>
              </div>

              {/* Secondary Layout columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* My Active Tickets */}
                <div className="lg:col-span-8 glass p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800 flex flex-col h-max">
                  <h3 className="text-sm font-extrabold text-brand-blue dark:text-white mb-4">My Booked Workshops</h3>
                  {studentRegs.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 dark:border-slate-820 font-bold text-slate-450 uppercase tracking-wider text-[10px]">
                            <th className="pb-3 pr-4">Event Details</th>
                            <th className="pb-3 pr-4">Registered Date</th>
                            <th className="pb-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                          {studentRegs.map(reg => (
                            <tr key={reg.id} className="group">
                              <td className="py-3.5 pr-4">
                                <div className="font-semibold text-brand-blue dark:text-white">{reg.eventTitle}</div>
                                <div className="text-[10px] text-slate-450 font-normal">{reg.department} Area</div>
                              </td>
                              <td className="py-3.5 pr-4 text-slate-400">
                                {new Date(reg.registeredAt).toLocaleDateString()}
                              </td>
                              <td className="py-3.5 text-right">
                                <button
                                  onClick={() => handleCancelRegistration(reg.id, reg.eventTitle)}
                                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                                  title="Cancel Registration"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-6 text-slate-405 text-xs">No active registrations list. View upcoming events to register.</div>
                  )}
                </div>

                {/* Notifications Center */}
                <div className="lg:col-span-4 glass p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800">
                  <h3 className="text-sm font-extrabold text-brand-blue dark:text-white mb-4">Latest Alerts</h3>
                  <div className="space-y-4 text-xs font-normal">
                    {[
                      { title: "Certificates Available", desc: "SDC Web Development certificate is loaded for download.", time: "1 hour ago", icon: <Award size={14} className="text-emerald-500" /> },
                      { title: "Upcoming Bootcamp Alert", desc: "AI Bootcamp begins on July 20. Confirm attendance.", time: "1 day ago", icon: <Calendar size={14} className="text-brand-orange" /> }
                    ].map((note, index) => (
                      <div key={index} className="flex gap-3 items-start pb-3.5 border-b border-slate-100 last:border-0 dark:border-slate-820">
                        <div className="p-2 bg-slate-50 dark:bg-slate-950 rounded-xl shrink-0 mt-0.5">{note.icon}</div>
                        <div>
                          <h4 className="font-semibold text-slate-800 dark:text-white">{note.title}</h4>
                          <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">{note.desc}</p>
                          <span className="text-[9px] text-slate-500 mt-1 block">{note.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'registrations' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Registered Activities</h3>
              {studentRegs.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {studentRegs.map(reg => (
                    <div key={reg.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-820 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <span className="px-2.5 py-0.5 text-[9px] font-bold bg-brand-orange/10 text-brand-orange rounded-full uppercase tracking-wider">
                          Ticket Confirmed
                        </span>
                        <h4 className="text-sm font-extrabold text-brand-blue dark:text-white mt-2 mb-1">{reg.eventTitle}</h4>
                        <p className="text-[10px] text-slate-350 leading-relaxed font-normal">
                          Registered roll: <strong className="text-slate-650 dark:text-white">{reg.rollNumber}</strong> • Date Booked: {new Date(reg.registeredAt).toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleCancelRegistration(reg.id, reg.eventTitle)}
                        className="py-2 px-3 border border-red-500/20 text-red-550 dark:text-red-400 hover:bg-red-550 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <Trash2 size={12} />
                        Cancel Booking
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <Calendar className="mx-auto mb-3" size={32} />
                  <p className="text-sm font-semibold">No active registrations</p>
                  <p className="text-xs text-slate-400 mt-1 mb-4">Go to the homepage events and reserve a seat!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="mb-6">
                <h3 className="text-base font-extrabold text-brand-blue dark:text-white">Credentials Portfolio</h3>
                <p className="text-xs text-slate-405 dark:text-slate-400 mt-1 font-normal">Digital verify certificates made ready on concluding your registered workshops.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {attendedEvents.map((evt, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-820 flex flex-col justify-between group">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <span className="px-2.5 py-0.5 text-[9px] font-bold bg-emerald-500/10 text-emerald-500 rounded-full tracking-wider uppercase">Verified</span>
                        <ShieldCheck className="text-emerald-500" size={18} />
                      </div>
                      <h4 className="text-sm font-extrabold text-brand-blue dark:text-white capitalize mb-1">{evt.title}</h4>
                      <p className="text-[10px] text-slate-450 leading-relaxed font-normal mb-6">Concluded: {new Date(evt.date).toDateString()} • Issued by faculty coordinates.</p>
                    </div>
                    <button
                      onClick={() => handleDownloadCertificate(evt.title)}
                      className="w-full py-2.5 rounded-xl bg-brand-blue dark:bg-slate-900 border border-slate-705 dark:border-slate-800 text-white hover:bg-brand-orange text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Download size={14} />
                      Download Certificate
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-xl">
              <h3 className="text-base font-extrabold text-brand-blue dark:text-white mb-6">Profile Settings</h3>
              <form onSubmit={(e) => { e.preventDefault(); showToast("Settings updated successfully (Simulated).", "success"); }} className="space-y-4 text-xs font-normal">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Full Name</label>
                  <input type="text" defaultValue={user.name} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Roll Number</label>
                  <input type="text" readOnly disabled value={user.rollNumber} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-805 bg-slate-100 dark:bg-slate-920 text-slate-450 outline-none cursor-not-allowed" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Email Address</label>
                  <input type="email" defaultValue={user.email} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Department</label>
                    <input type="text" readOnly disabled value={user.department} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-805 bg-slate-100 dark:bg-slate-920 text-slate-450 outline-none cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">Year</label>
                    <input type="text" defaultValue={user.year} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none" />
                  </div>
                </div>
                <button type="submit" className="px-6 py-2.5 bg-brand-orange text-white font-bold rounded-xl hover:bg-brand-orange-hover shadow-md cursor-pointer">
                  Save Changes
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* Certificate Lightbox Preview Modal */}
      {showCertDialog && selectedCert && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div onClick={() => setShowCertDialog(false)} className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" />
          <div className="glass rounded-3xl border border-slate-205 dark:border-slate-800/80 p-8 max-w-2xl w-full text-slate-800 z-10 overflow-hidden relative text-center bg-white">
            
            {/* Certificate Style Design Box */}
            <div className="border-[10px] border-double border-slate-900 p-8 relative flex flex-col items-center">
              
              {/* Institution Title */}
              <h3 className="text-lg font-black tracking-widest text-[#0b2545] uppercase">
                Sreenidhi Institute of Science & Technology
              </h3>
              <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-6">Yamnampet, Ghatkesar, Hyderabad, Telangana</p>
              
              <h4 className="text-xl font-bold font-serif italic text-brand-orange mb-4">Certificate of Completion</h4>
              <p className="text-xs text-slate-400 mb-4">This is to certify that</p>
              
              <div className="text-xl font-bold text-slate-900 border-b-2 border-slate-900/10 pb-1.5 px-6 mb-4 w-fit">
                {selectedCert.studentName}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-md mb-6">
                bearing Registration Number <strong className="text-slate-800">{selectedCert.rollNumber}</strong> has successfully participated and completed all workshops criteria for the institutional activity:
              </p>
              
              <div className="text-base font-extrabold text-[#0b2545] bg-[#0b2545]/5 py-2 px-6 rounded-xl mb-8">
                {selectedCert.eventTitle}
              </div>

              <div className="flex justify-between w-full pt-6 border-t border-slate-900/10 text-xs">
                <div className="text-left">
                  <span className="block text-[10px] font-bold text-slate-400">Date Issued</span>
                  <span className="font-semibold text-slate-900">{selectedCert.date}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-bold text-slate-400">Faculty Coordinator</span>
                  <span className="font-semibold text-slate-900 italic font-serif">Dr. K. Sridhar In-charge</span>
                </div>
              </div>

              {/* Cert watermark stamp */}
              <div className="absolute top-[40%] right-[10%] opacity-[0.04] text-[90px] font-bold text-slate-900 pointer-events-none select-none">
                SNIST
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowCertDialog(false)}
                className="py-2.5 px-4 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-bold cursor-pointer"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  showToast("Certificate PDF generated and downloaded to device (Simulated).", "success");
                  setShowCertDialog(false);
                }}
                className="py-2.5 px-5 bg-brand-orange text-white hover:bg-brand-orange-hover text-xs font-bold rounded-xl shadow-md cursor-pointer"
              >
                Save PDF
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
