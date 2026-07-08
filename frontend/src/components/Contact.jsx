import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock, Map } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { showToast } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast("🎉 Thank you! Your message has been received. We will get back to you shortly.", "success");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-orange uppercase tracking-wider mb-2">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue dark:text-white mb-4">
            Contact SNIST EventHub Team
          </h2>
          <div className="w-12 h-1.5 bg-brand-orange mx-auto rounded-full mb-6" />
          <p className="text-slate-500 dark:text-slate-350 leading-relaxed text-sm">
            Have questions about upcoming fests, registrations, technical collaborations, or sponsorships? Drop us a prompt.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Columns */}
          <address className="lg:col-span-5 flex flex-col gap-6 not-italic">
            <h3 className="text-xl font-extrabold text-brand-blue dark:text-white mb-2">Campus Office</h3>

            <div className="space-y-6 text-sm">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 flex items-center justify-center text-brand-orange shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-700 dark:text-white mb-1">Location Address</h4>
                  <p className="text-xs text-slate-450 dark:text-slate-350 leading-relaxed">
                    Sreenidhi Institute of Science and Technology, <br />
                    Yamnampet, Ghatkesar, Hyderabad, Telangana - 501301
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 border border-slate-205 dark:border-slate-800 flex items-center justify-center text-brand-orange shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-750 dark:text-white mb-1">Helpline Phone</h4>
                  <p className="text-xs text-slate-455 dark:text-slate-350 leading-relaxed">
                    +91 96406 66612 / 13 (Admissions & Academic Office)<br />
                    +91 98851 23456 (Event Coordinator Support)
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 border border-slate-205 dark:border-slate-800 flex items-center justify-center text-brand-orange shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-750 dark:text-white mb-1">Email Queries</h4>
                  <p className="text-xs text-slate-455 dark:text-slate-350 leading-relaxed">
                    info@sreenidhi.edu.in<br />
                    support.eventhub@sreenidhi.edu.in
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/5 dark:bg-slate-900 border border-slate-205 dark:border-slate-800 flex items-center justify-center text-brand-orange shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-750 dark:text-white mb-1">Office Hours</h4>
                  <p className="text-xs text-slate-455 dark:text-slate-350 leading-relaxed">
                    Monday to Saturday: 09:30 AM - 04:30 PM <br />
                    Sundays & Public Holidays: Closed
                  </p>
                </div>
              </div>
            </div>
          </address>

            {/* Map Placeholder */}
            <div className="mt-4 rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-220 dark:border-slate-800 aspect-[16/9] flex items-center justify-center relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center filter opacity-45 dark:opacity-20 group-hover:scale-102 transition-transform duration-300 pointer-events-none"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=650&q=80')` }}
              />
              <div className="relative text-center p-6 flex flex-col items-center">
                <Map className="text-brand-orange mb-2" size={32} />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">SNIST Yamnampet, Ghatkesar Campus</span>
                <span className="text-[10px] text-slate-450 mt-1">Satellite Navigation Mockup Map</span>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-4 px-4 py-2 bg-brand-blue text-white group-hover:bg-brand-orange text-[10px] font-bold rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <MapPin size={12} />
                  Open in Google Maps
                </a>
              </div>
            </div>

          {/* Form Columns */}
          <div className="lg:col-span-7">
            <div className="glass rounded-3xl border border-slate-200/50 dark:border-slate-800 p-8 sm:p-10 shadow-lg">
              <h3 className="text-xl font-extrabold text-brand-blue dark:text-white mb-3 leading-snug">Send a Message</h3>
              <p className="text-xs text-slate-500 dark:text-slate-350 mb-6">
                Receive replies directly on your registered email address. Fill out the contact ticket details below.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-455 dark:text-slate-405 uppercase tracking-wide mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-455 dark:text-slate-405 uppercase tracking-wide mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-455 dark:text-slate-405 uppercase tracking-wide mb-1.5">Message / Inquiry Details</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type event, partnership or sponsorship questions here..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold rounded-xl shadow-md shadow-orange-505/20 hover:shadow-brand-orange/30 hover:scale-101 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={14} />
                  Submit Contact Request
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
