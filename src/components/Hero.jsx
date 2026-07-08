import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Users, Award, ShieldAlert, Cpu } from 'lucide-react';

export default function Hero() {
  const [stats, setStats] = useState({
    events: 0,
    clubs: 0,
    students: 0,
    participation: 0
  });

  useEffect(() => {
    // Animate statistics counter
    const duration = 1500; // ms
    const startTime = performance.now();

    const targets = {
      events: 100,
      clubs: 15,
      students: 5000,
      participation: 95
    };

    let animationFrameId;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);

      setStats({
        events: Math.floor(easeProgress * targets.events),
        clubs: Math.floor(easeProgress * targets.clubs),
        students: Math.floor(easeProgress * targets.students),
        participation: Math.floor(easeProgress * targets.participation)
      });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Overlays - Complex beautiful background gradient with grid overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-brand-blue/5 via-slate-50 to-brand-orange/5 dark:from-brand-blue-dark dark:via-slate-950 dark:to-brand-orange/5" />
      <div 
        className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-blue-light/10 rounded-full blur-[80px] pointer-events-none"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Tagline pill */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse-slow">
              <Sparkles size={14} />
              <span>Coordinating Student Excellence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-blue dark:text-white leading-[1.1] mb-6">
              Sreenidhi Institute of <br />
              <span className="bg-gradient-to-r from-brand-orange to-red-500 bg-clip-text text-transparent">
                Science and Technology
              </span>
            </h1>

            <p className="text-lg text-slate-500 dark:text-slate-350 leading-relaxed max-w-xl mb-8">
              One Platform for All College Events, Technical Clubs, Workshops, Hackathons, Cultural Festivals, and Student Development Activities.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button 
                onClick={() => handleScrollTo('events')}
                className="px-8 py-3.5 bg-gradient-to-r from-brand-orange to-red-500 hover:from-brand-orange-hover hover:to-red-650 text-white font-semibold rounded-2xl shadow-lg hover:shadow-brand-orange/30 shadow-orange-500/20 hover:scale-103 hover:-translate-y-0.5 transition-all text-sm cursor-pointer"
              >
                Explore Events
              </button>
              <button 
                onClick={() => handleScrollTo('clubs')}
                className="px-8 py-3.5 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-semibold rounded-2xl shadow-md hover:-translate-y-0.5 transition-all text-sm cursor-pointer"
              >
                Join Clubs
              </button>
            </div>

            {/* Statistics Counters */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full pt-6 border-t border-slate-200 dark:border-slate-800 m-0">
              <div className="flex flex-col">
                <dd className="text-3xl font-extrabold text-brand-blue dark:text-white flex items-center m-0">
                  {stats.events}+
                </dd>
                <dt className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Events Managed</dt>
              </div>
              <div className="flex flex-col">
                <dd className="text-3xl font-extrabold text-brand-blue dark:text-white flex items-center m-0">
                  {stats.clubs}+
                </dd>
                <dt className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Active Clubs</dt>
              </div>
              <div className="flex flex-col">
                <dd className="text-3xl font-extrabold text-brand-blue dark:text-white flex items-center m-0">
                  {stats.students}+
                </dd>
                <dt className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Students Enrolled</dt>
              </div>
              <div className="flex flex-col">
                <dd className="text-3xl font-extrabold text-brand-blue dark:text-white flex items-center m-0">
                  {stats.participation}%
                </dd>
                <dt className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Participation Rate</dt>
              </div>
            </dl>
          </div>

          {/* Attractive illustration / cards dashboard display */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            {/* Main Mockup Graphic Wrapper */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] bg-gradient-to-tr from-brand-blue-dark to-brand-blue rounded-3xl p-6 shadow-2xl overflow-hidden animate-float">
              {/* Overlay Glass Card */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />
              
              <div className="relative z-10 flex flex-col h-full justify-between text-white">
                <div className="flex justify-between items-center">
                  <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold">
                    SNIST Portal 
                  </div>
                  <Cpu className="text-brand-orange animate-spin-slow" size={24} />
                </div>

                {/* Decorative coding graph / layout representation */}
                <div className="my-auto py-8">
                  <p className="text-xs text-brand-orange font-bold uppercase tracking-wider mb-2">Happening This Month</p>
                  <p className="text-2xl font-extrabold mb-4 leading-tight">National Hackathon & Robotics Expo 2026</p>
                  
                  <div className="flex gap-2 items-center mb-6">
                    <Calendar size={14} className="text-slate-350" />
                    <span className="text-xs text-slate-350">August 05 - August 12</span>
                  </div>

                  <div className="flex -space-x-2.5 overflow-hidden">
                    <img className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-blue" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="avatar" />
                    <img className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-blue" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="avatar" />
                    <img className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-blue" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="avatar" />
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-brand-orange text-[10px] ring-2 ring-brand-blue font-bold">
                      +450
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Award className="text-brand-orange shrink-0" size={18} />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">1st Prize Reward</span>
                      <span className="text-[10px] text-slate-350">Certificate & Laptop Kit</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-brand-orange bg-white px-2 py-0.5 rounded-full">Explore</span>
                </div>
              </div>
            </div>

            {/* Micro Floating indicators */}
            <div className="absolute -top-4 -left-6 glass p-3.5 rounded-2xl flex items-center gap-3 shadow-lg max-w-[170px] animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold text-sm">
                ✓
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-medium text-slate-400">Webinar Sync</span>
                <span className="text-xs font-bold">Seats Secured!</span>
              </div>
            </div>

            <div className="absolute bottom-6 -right-6 glass p-3.5 rounded-2xl flex items-center gap-3 shadow-lg max-w-[160px]">
              <div className="w-8 h-8 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange font-bold text-sm">
                ★
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-medium text-slate-400">Technical Fests</span>
                <span className="text-xs font-bold">Top Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
