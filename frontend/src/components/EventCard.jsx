import React from 'react';
import { Calendar, MapPin, Users, Ticket, Image as ImageIcon } from 'lucide-react';

export default function EventCard({ event, onRegister, onViewGallery }) {
  const { title, description, date, venue, club, seats, maxSeats, banner, completed } = event;

  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  if (completed) {
    // Completed Event: Horizontal Layout
    return (
      <article className="group relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-premium hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row gap-6 p-4">
        {/* Banner Section */}
        <div className="w-full md:w-44 lg:w-56 aspect-[4/3] md:aspect-square shrink-0 rounded-2xl overflow-hidden relative">
          <img 
            src={banner} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Completed overlay badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] text-white font-bold tracking-wider uppercase">
            Concluded
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-between py-2 flex-grow">
          <div>
            <div className="flex justify-between items-start gap-4 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-950 text-slate-500 text-[10px] font-bold">
                {club}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                <Calendar size={12} />
                {formatDate(date)}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-brand-blue dark:text-white mb-2 leading-snug group-hover:text-brand-orange transition-colors">
              {title}
            </h3>
            
            <p className="text-xs text-slate-450 dark:text-slate-350 leading-relaxed line-clamp-2 md:line-clamp-3 font-normal mb-4">
              {description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-105 dark:border-slate-800/80">
            <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
              <MapPin size={12} />
              {venue}
            </span>
            <button
              onClick={() => onViewGallery(title)}
              className="py-2 px-4 rounded-xl bg-brand-blue/5 text-brand-blue dark:bg-slate-950 dark:text-slate-300 hover:bg-brand-orange hover:text-white dark:hover:bg-brand-orange dark:hover:text-white text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <ImageIcon size={14} />
              View Gallery
            </button>
          </div>
        </div>
      </article>
    );
  }

  // Upcoming Event: Vertical Card
  const percentageSeatsLeft = Math.round((seats / maxSeats) * 100);
  let seatAlertColor = "text-emerald-500 bg-emerald-500/10";
  if (seats <= 15) seatAlertColor = "text-red-500 bg-red-500/10 animate-pulse";
  else if (seats <= 40) seatAlertColor = "text-amber-500 bg-amber-500/10";

  return (
    <article className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-premium hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Banner */}
      <div className="w-full aspect-[16/10] overflow-hidden relative">
        <img 
          src={banner} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Date Overlap Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-slate-900/90 text-brand-blue dark:text-white rounded-xl shadow-md text-xs font-bold flex items-center gap-1.5 backdrop-blur-md">
          <Calendar size={14} className="text-brand-orange" />
          {formatDate(date)}
        </div>
        {/* Club Tag */}
        <div className="absolute bottom-4 right-4 px-2.5 py-1 bg-brand-blue text-white rounded-lg text-[9px] font-extrabold uppercase tracking-wide">
          {club}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-brand-blue dark:text-white mb-2 leading-snug group-hover:text-brand-orange transition-colors">
          {title}
        </h3>
        
        <p className="text-xs text-slate-450 dark:text-slate-350 leading-relaxed font-normal mb-5 flex-grow line-clamp-2">
          {description}
        </p>

        {/* Location & Seats stats */}
        <div className="space-y-4 pt-4 border-t border-slate-105 dark:border-slate-800/80 mb-6">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 flex items-center gap-1 font-medium">
              <MapPin size={14} />
              {venue}
            </span>
            <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${seatAlertColor}`}>
              <Ticket size={12} />
              {seats > 0 ? `${seats} Seats Left` : 'Sold Out'}
            </div>
          </div>

          {/* Seat Capacity Bar visual */}
          {seats > 0 && (
            <div className="w-full bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-brand-orange to-red-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${100 - percentageSeatsLeft}%` }}
              />
            </div>
          )}
        </div>

        {/* Reg CTA Button */}
        <button
          onClick={() => onRegister(event)}
          disabled={seats <= 0}
          className={`w-full py-3 rounded-xl text-center text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            seats > 0 
              ? 'bg-brand-orange text-white hover:bg-brand-orange-hover hover:shadow-brand-orange/30 shadow-orange-500/20' 
              : 'bg-slate-200 dark:bg-slate-850 text-slate-400 dark:text-slate-655 cursor-not-allowed shadow-none'
          }`}
        >
          <Users size={14} />
          {seats > 0 ? 'Register for Event' : 'Closed'}
        </button>
      </div>
    </article>
  );
}
