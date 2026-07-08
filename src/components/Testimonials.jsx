import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Rohit Deshmukh",
      dept: "Computer Science & Eng (CS)",
      feedback: "EventHub made registering for technical hackathons incredibly smooth! I participated in the last AI workshop, and tracking seat statuses in real time kept me updated. The certificate portal is also a major plus factor.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      id: 2,
      name: "Aanya Reddy",
      dept: "Information Technology (IT)",
      feedback: "Organizing workshops under the SDC club has never been easier. With the Organizer dashboard, we can monitor registrations, approve attendance, and generate certificates instantly. It's a complete game-changer!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      id: 3,
      name: "Sai Kiran",
      dept: "Electronics & Comm (ECE)",
      feedback: "Participating in the Robotics Drone Wars event was a memorable campus event! The registration interface is super responsive. EventHub makes sure information is available all in one central workspace portal.",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Autoplay
  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-orange uppercase tracking-wider mb-2">Student Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue dark:text-white mb-4">
            Hear What Sreenidhians Say
          </h2>
          <div className="w-12 h-1.5 bg-brand-orange mx-auto rounded-full mb-6" />
        </div>

        {/* Carousel Slide Wrapper */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Card */}
          <blockquote className="glass rounded-3xl border border-slate-200/50 dark:border-slate-800 p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden transition-all duration-500">
            {/* Quote Icon Background decoration */}
            <Quote className="absolute right-8 top-8 text-brand-orange/5 dark:text-brand-orange/5 pointer-events-none" size={180} />

            {/* Avatar block */}
            <div className="shrink-0 relative">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden shadow-md ring-4 ring-white dark:ring-slate-950">
                <img 
                  src={testimonials[activeIndex].avatar} 
                  alt={testimonials[activeIndex].name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs select-none">
                ”
              </div>
            </div>

            {/* Testimonial texts */}
            <div className="flex-grow flex flex-col items-center md:items-start text-center md:text-left">
              {/* Stars */}
              <div className="flex gap-1.5 mb-4">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-orange text-brand-orange" />
                ))}
                {testimonials[activeIndex].rating < 5 && (
                  <Star size={16} className="text-slate-350 dark:text-slate-700" />
                )}
              </div>

              {/* Speech */}
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-350 italic leading-relaxed mb-6 font-normal">
                "{testimonials[activeIndex].feedback}"
              </p>

              {/* Meta */}
              <cite className="not-italic">
                <h4 className="text-base font-extrabold text-brand-blue dark:text-white mb-0.5">{testimonials[activeIndex].name}</h4>
                <p className="text-[11px] font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest">{testimonials[activeIndex].dept}</p>
              </cite>
            </div>
          </blockquote>

          {/* Slider controls */}
          <div className="flex justify-center md:justify-end gap-3 mt-6">
            <button
              onClick={prevSlide}
              className="p-3.5 rounded-full border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900/60 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 hover:shadow-md cursor-pointer transition-all hover:scale-105"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextSlide}
              className="p-3.5 rounded-full border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900/60 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 hover:shadow-md cursor-pointer transition-all hover:scale-105"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
