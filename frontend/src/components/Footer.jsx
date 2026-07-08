import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 group w-max">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-orange flex items-center justify-center text-white font-bold text-xl shadow-lg">
                S
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                SNIST <span className="font-light text-slate-400">EventHub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Sreenidhi Institute of Science and Technology (SNIST) provides a modern forum for students to coordinate, register, and showcase innovation under various technical, cultural, and development clubs.
            </p>
            <div className="flex items-center gap-3 mt-2">
              {/* Facebook */}
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-brand-orange hover:text-white transition-all duration-300 text-slate-400" aria-label="Facebook">
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* Twitter */}
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-brand-orange hover:text-white transition-all duration-300 text-slate-400" aria-label="Twitter">
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-brand-orange hover:text-white transition-all duration-350 text-slate-400" aria-label="Instagram">
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* Linkedin */}
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-brand-orange hover:text-white transition-all duration-300 text-slate-400" aria-label="Linkedin">
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-slate-900 w-max">Quick Links</h4>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li>
                <a href="#about" onClick={(e) => handleScrollToSection(e, 'about')} className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all duration-200">About Sreenidhi</a>
              </li>
              <li>
                <a href="#clubs" onClick={(e) => handleScrollToSection(e, 'clubs')} className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all duration-200">Student Forums & Clubs</a>
              </li>
              <li>
                <a href="#events" onClick={(e) => handleScrollToSection(e, 'events')} className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all duration-200">Upcoming & Completed Events</a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleScrollToSection(e, 'gallery')} className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all duration-200">Aesthetic Gallery</a>
              </li>
              <li>
                <Link to="/login" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all duration-200">Student/Faculty Login</Link>
              </li>
            </ul>
          </div>

          {/* Clubs Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-slate-900 w-max">Active Clubs</h4>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li>
                <a href="#clubs" onClick={(e) => handleScrollToSection(e, 'clubs')} className="hover:text-brand-orange flex items-center justify-between pb-1 border-b border-slate-900/40">
                  <span>Student Development Club (SDC)</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="#clubs" onClick={(e) => handleScrollToSection(e, 'clubs')} className="hover:text-brand-orange flex items-center justify-between pb-1 border-b border-slate-900/40">
                  <span>ECA Cultural Forum</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="#clubs" onClick={(e) => handleScrollToSection(e, 'clubs')} className="hover:text-brand-orange flex items-center justify-between pb-1 border-b border-slate-900/40">
                  <span>Robotics Club SNIST</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="#clubs" onClick={(e) => handleScrollToSection(e, 'clubs')} className="hover:text-brand-orange flex items-center justify-between pb-1 border-b border-slate-900/40">
                  <span>Placement & CDC Committees</span>
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-2 pb-2 border-b border-slate-900 w-max">SNIST Contact</h4>
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex gap-3 items-start">
                <MapPin className="text-brand-orange shrink-0 mt-0.5" size={16} />
                <span className="text-slate-400">
                  Yamnampet, Ghatkesar, Hyderabad, Telangana - 501301
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="text-brand-orange shrink-0" size={16} />
                <span className="text-slate-400">+91 96406 66612 / 13</span>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="text-brand-orange shrink-0" size={16} />
                <span className="text-slate-400">info@sreenidhi.edu.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © 2026 Sreenidhi Institute of Science and Technology. All rights reserved.
                           </p>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            Designed for <span className="text-brand-orange font-medium">SNIST EventHub</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
