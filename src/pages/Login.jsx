import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShieldAlert, Sparkles, User, LayoutGrid } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login, user } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      navigate(`/dashboard/${user.role}`);
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const loggedUser = login(email || `${role}@snist.edu.in`, password || 'password', role);
    navigate(`/dashboard/${loggedUser.role}`);
  };

  const handleQuickLogin = (demoRole) => {
    const demoEmail = `${demoRole}@snist.edu.in`;
    const loggedUser = login(demoEmail, 'password123', demoRole);
    navigate(`/dashboard/${demoRole}`);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-brand-blue/5 via-slate-50 to-brand-orange/5 dark:from-brand-blue-dark dark:via-slate-955 dark:to-slate-950" />
      <div className="absolute top-[-20%] right-[-10%] w-[450px] h-[450px] bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-brand-blue/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Illustration / Welcome banner info */}
        <div className="lg:col-span-6 hidden lg:flex flex-col items-start text-left">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles size={14} />
            <span>Secure Web Portal</span>
          </div>

          <h2 className="text-4xl font-extrabold text-brand-blue dark:text-white leading-tight mb-4">
            Welcome Back to <br />
            <span className="bg-gradient-to-r from-brand-orange to-red-500 bg-clip-text text-transparent">
              SNIST EventHub
            </span>
          </h2>
          
          <p className="text-sm text-slate-500 dark:text-slate-350 leading-relaxed max-w-sm mb-6 font-normal">
            Sign in as an administrator, department head, club manager, or student to coordinate schedules, confirm tickets, and browse certifications.
          </p>

          {/* Visual card badge */}
          <div className="p-4 bg-brand-blue/5 dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl flex items-center gap-3">
            <ShieldAlert className="text-brand-orange" size={20} />
            <div className="flex flex-col">
              <span className="text-xs font-bold">Credential Vetted Access</span>
              <span className="text-[10px] text-slate-400">Locked down via educational encryption policies</span>
            </div>
          </div>
        </div>

        {/* Right Side: Glassmorphism container Form */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="glass rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full relative overflow-hidden">
            
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-orange to-brand-blue" />
            
            <h3 className="text-xl font-black text-brand-blue dark:text-white text-center mb-6">Sign In</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role SELECT */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-405 uppercase tracking-wider mb-1.5">Acount Role</label>
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">
                  {['student', 'organizer', 'hod', 'admin'].map((r, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-2 rounded-lg border transition-all capitalize cursor-pointer ${
                        role === r 
                          ? 'border-brand-orange bg-brand-orange/5 text-brand-orange font-extrabold' 
                          : 'border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-400 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-900'
                      }`}
                    >
                      {r === 'hod' ? 'HOD' : r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-405 uppercase tracking-wider mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={`${role}@snist.edu.in`}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-450 uppercase tracking-wider">Password</label>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-[10px] text-slate-400 hover:text-brand-orange font-bold uppercase transition-colors">Forgot?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter security key"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                  />
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2 text-xs text-slate-450 dark:text-slate-350 py-1">
                <input type="checkbox" id="remember" className="rounded text-brand-orange focus:ring-brand-orange" />
                <label htmlFor="remember" className="cursor-pointer select-none">Keep me logged in</label>
              </div>

              {/* Submit btn */}
              <button
                type="submit"
                className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold rounded-xl shadow-md hover:shadow-brand-orange/30 shadow-orange-505/20 hover:scale-101 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                Sign In
              </button>

              <p className="text-center text-xs text-slate-400 py-2">
                Don't have an account? <Link to="/signup" className="text-brand-orange font-semibold hover:underline">Sign Up</Link>
              </p>
            </form>

            {/* Quick Demo Access Shelf */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80">
              <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center mb-3">
                Evaluate Dashboards (Quick Login)
              </span>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold">
                <button
                  onClick={() => handleQuickLogin('student')}
                  className="py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-brand-orange hover:text-brand-orange hover:scale-102 transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <User size={12} className="text-brand-orange shrink-0" />
                  Student Portal
                </button>
                <button
                  onClick={() => handleQuickLogin('organizer')}
                  className="py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-brand-orange hover:text-brand-orange hover:scale-102 transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <LayoutGrid size={12} className="text-emerald-500 shrink-0" />
                  Club Manager
                </button>
                <button
                  onClick={() => handleQuickLogin('hod')}
                  className="py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-brand-orange hover:text-brand-orange hover:scale-102 transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <LayoutGrid size={12} className="text-purple-500 shrink-0" />
                  HOD Access
                </button>
                <button
                  onClick={() => handleQuickLogin('admin')}
                  className="py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-brand-orange hover:text-brand-orange hover:scale-102 transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <LayoutGrid size={12} className="text-blue-500 shrink-0" />
                  Central Admin
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
