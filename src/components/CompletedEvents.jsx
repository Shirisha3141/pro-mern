import React from 'react';
import { useApp } from '../context/AppContext';
import EventCard from './EventCard';

export default function CompletedEvents() {
  const { events, showToast } = useApp();
  const completedList = events.filter(e => e.completed);

  const handleViewGallery = (eventTitle) => {
    // Scroll smoothly to gallery
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
      showToast(`Showing event photographs of "${eventTitle}" in the Gallery section below.`, "info");
    }
  };

  return (
    <div className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <h3 className="text-xl font-extrabold text-brand-blue dark:text-white">Concluded Events Legacy</h3>
        <div className="flex-grow h-[1px] bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {completedList.map(event => (
          <EventCard 
            key={event.id} 
            event={event} 
            onViewGallery={handleViewGallery}
            isCompleted={true}
          />
        ))}
      </div>
    </div>
  );
}
