import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import EventCard from './EventCard';

export default function UpcomingEvents({ onRegisterSelect, activeClubFilter, onClearClubFilter }) {
  const { events } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClub, setSelectedClub] = useState('All');
  const [loading, setLoading] = useState(false);

  // Sync club filter from Clubs page clicks
  useEffect(() => {
    if (activeClubFilter) {
      setSelectedClub(activeClubFilter);
    }
  }, [activeClubFilter]);

  const upcomingList = events.filter(e => !e.completed);

  // Handle filter changes
  const handleClubChange = (club) => {
    setSelectedClub(club);
    if (onClearClubFilter && club === 'All') {
      onClearClubFilter();
    }
  };

  // Filtered upcoming list
  const filteredEvents = upcomingList.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClub = selectedClub === 'All' || event.club === selectedClub;
    return matchesSearch && matchesClub;
  });

  const triggerResetFilters = () => {
    setSearchQuery('');
    setSelectedClub('All');
    if (onClearClubFilter) onClearClubFilter();
  };

  const clubs = ['All', 'SDC Club', 'ECA Club', 'Robotics Club', 'Placement Committee', 'CDC Club'];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-extrabold text-brand-blue dark:text-white">Active Upcoming Registrations</h3>
            <div className="w-20 h-[1.5px] bg-brand-orange" />
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-350">
            Secure your credentials and participate in interactive quizzes, coding tests, and projects.
          </p>
        </div>

        {/* Filters Controls */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 z-10">
          {/* Search bar */}
          <div className="relative flex-grow sm:w-60">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search workshops, fests..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2.5 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
            />
          </div>

          {/* Club Dropdown Filter */}
          <div className="relative">
            <select
              value={selectedClub}
              onChange={(e) => handleClubChange(e.target.value)}
              className="w-full sm:w-48 py-2.5 pl-3.5 pr-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all appearance-none cursor-pointer"
            >
              {clubs.map((c, i) => (
                <option key={i} value={c}>{c === 'All' ? 'All Club Sponsors' : c}</option>
              ))}
            </select>
            <Filter className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
          </div>
        </div>
      </div>

      {/* Club filter alert flag */}
      {selectedClub !== 'All' && (
        <div className="flex items-center gap-2 mb-6 px-4 py-2 bg-brand-orange/5 border border-brand-orange/10 rounded-xl text-xs w-max">
          <span className="text-slate-500">Filtered by: <strong className="text-brand-orange">{selectedClub}</strong></span>
          <button 
            onClick={triggerResetFilters} 
            className="text-[10px] text-slate-400 hover:text-brand-orange font-bold uppercase ml-2 cursor-pointer"
          >
            Clear Filter
          </button>
        </div>
      )}

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map(event => (
            <EventCard 
              key={event.id}
              event={event} 
              onRegister={onRegisterSelect} 
              isCompleted={false}
            />
          ))}
        </div>
      ) : (
        <div className="glass p-12 text-center rounded-3xl border border-slate-200/50 dark:border-slate-800/80 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center mb-4 text-slate-400">
            <RefreshCw size={24} className="animate-spin-slow" />
          </div>
          <h4 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-1">No upcoming events found</h4>
          <p className="text-xs text-slate-400 max-w-xs mb-4">Try refining your search queries or clearing active club filtration targets.</p>
          <button
            onClick={triggerResetFilters}
            className="px-4 py-2 bg-brand-blue dark:bg-slate-900 border border-slate-700 dark:border-slate-800 text-white rounded-lg text-xs font-semibold hover:bg-brand-orange transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
