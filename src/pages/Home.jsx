import React, { useState } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Clubs from '../components/Clubs';
import CompletedEvents from '../components/CompletedEvents';
import UpcomingEvents from '../components/UpcomingEvents';
import RegistrationModal from '../components/RegistrationModal';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';

export default function Home() {
  const [selectedClub, setSelectedClub] = useState(null);
  
  // Registration Modal State
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [selectedEventForReg, setSelectedEventForReg] = useState(null);

  const handleSelectClubFilter = (clubName) => {
    setSelectedClub(clubName);
    // Scroll smoothly to events
    const eventsEl = document.getElementById('events');
    if (eventsEl) {
      eventsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTriggerRegistration = (eventData) => {
    setSelectedEventForReg(eventData);
    setIsRegModalOpen(true);
  };

  return (
    <div className="relative">
      
      {/* 1. Hero banner */}
      <Hero />

      {/* 2. About section */}
      <About />

      {/* 3. Clubs section */}
      <Clubs onSelectClub={handleSelectClubFilter} />

      {/* 4. Events section */}
      <section id="events" className="py-20 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold text-brand-orange uppercase tracking-wider mb-2">Activities Dashboard</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue dark:text-white mb-4">
              Explore Academic & Extracurricular Events
            </h2>
            <div className="w-12 h-1.5 bg-brand-orange mx-auto rounded-full mb-6" />
          </div>

          {/* Upcoming Events grid */}
          <UpcomingEvents 
            onRegisterSelect={handleTriggerRegistration} 
            activeClubFilter={selectedClub}
            onClearClubFilter={() => setSelectedClub(null)}
          />

          {/* Spacer divider */}
          <div className="my-16 border-t border-slate-100 dark:border-slate-800/80" />

          {/* Completed Events list */}
          <CompletedEvents />

        </div>
      </section>

      {/* 5. Gallery masonry grid */}
      <Gallery />

      {/* 6. Testimonials student reviews */}
      <Testimonials />

      {/* 7. FAQ accordions */}
      <FAQ />

      {/* 8. Contact email forms */}
      <Contact />

      {/* Shared Registration Modal Overlay */}
      <RegistrationModal 
        event={selectedEventForReg} 
        isOpen={isRegModalOpen} 
        onClose={() => { setIsRegModalOpen(false); setSelectedEventForReg(null); }} 
      />

    </div>
  );
}
