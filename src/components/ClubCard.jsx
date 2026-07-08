import React from 'react';
import { Users, GraduationCap, User, ArrowRight } from 'lucide-react';

export default function ClubCard({ club, onExplore }) {
  const { name, logo, description, facultyCoordinator, studentCoordinator, membersCount, logoColor } = club;

  return (
    <article className="group relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-205/60 dark:border-slate-800/80 shadow-premium hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Accent Top Bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${logoColor}`} />
      
      <div className="p-6 sm:p-8 flex flex-col flex-grow">
        {/* Logo and Member Count Header */}
        <div className="flex justify-between items-start mb-6">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${logoColor} flex items-center justify-center text-white shadow-md group-hover:rotate-6 transition-transform duration-300`}>
            {logo}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-full">
            <Users size={12} className="text-slate-400" />
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{membersCount} Members</span>
          </div>
        </div>

        {/* Club Details */}
        <h3 className="text-xl font-bold text-brand-blue dark:text-white mb-3 group-hover:text-brand-orange transition-colors">
          {name}
        </h3>
        <p className="text-xs text-slate-450 dark:text-slate-350 leading-relaxed mb-6 flex-grow font-normal">
          {description}
        </p>

        {/* Coordinators */}
        <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs mb-6">
          <div className="flex items-center gap-2">
            <GraduationCap size={14} className="text-slate-400 shrink-0" />
            <span className="text-slate-450 dark:text-slate-400">
              Faculty: <strong className="text-slate-700 dark:text-slate-200 font-semibold">{facultyCoordinator}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <User size={14} className="text-slate-400 shrink-0" />
            <span className="text-slate-450 dark:text-slate-400">
              Student Lead: <strong className="text-slate-700 dark:text-slate-200 font-semibold">{studentCoordinator}</strong>
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onExplore(name)}
          className="w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-brand-orange hover:text-white dark:bg-slate-950 dark:hover:bg-brand-orange text-brand-blue dark:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all group-hover:shadow-md cursor-pointer"
        >
          Explore Events
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </article>
  );
}
