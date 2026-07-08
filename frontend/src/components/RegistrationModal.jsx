import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Mail, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function RegistrationModal({ event, isOpen, onClose }) {
  const { registerForEvent, user } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    email: '',
    department: 'Computer Science',
    year: '1st',
    phone: '',
    gender: 'Male'
  });
  
  const [isSuccess, setIsSuccess] = useState(false);

  // Prefill form if student is already logged in
  useEffect(() => {
    if (user && user.role === 'student') {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        rollNumber: user.rollNumber || '',
        email: user.email || '',
        department: user.department || 'Computer Science',
        year: user.year || '1st'
      }));
    }
  }, [user, isOpen]);

  if (!isOpen || !event) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Call Context to decrement seat tally and insert registration record
    const success = registerForEvent(formData, event.id);
    
    if (success) {
      setIsSuccess(true);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  const departments = [
    'Computer Science', 
    'Information Technology', 
    'Electronics & Communication', 
    'Electrical & Electronics', 
    'Mechanical Engineering', 
    'Civil Engineering'
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Dark Overlay */}
      <div 
        onClick={handleClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 overflow-hidden max-h-[90vh] overflow-y-auto transform scale-100 transition-transform">
        
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-orange to-red-500" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-950 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {!isSuccess ? (
          /* Step 1: Form */
          <>
            <div className="mb-6">
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider bg-brand-orange/10 px-2.5 py-1 rounded-full">
                {event.club}
              </span>
              <h3 className="text-xl font-extrabold text-brand-blue dark:text-white mt-3 leading-snug">
                Event Registration
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-350 mt-1">
                Signing up for: <strong className="text-slate-700 dark:text-white">{event.title}</strong>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Student Name */}
              <div>
                <label className="block text-[11px] font-bold text-slate-450 dark:text-slate-405 uppercase tracking-wide mb-1.5">Student Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                />
              </div>

              {/* Roll Number & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-455 dark:text-slate-405 uppercase tracking-wide mb-1.5">Roll Number</label>
                  <input
                    type="text"
                    required
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                    placeholder="e.g. 22311A05XX"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-450 dark:text-slate-405 uppercase tracking-wide mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 9876543210"
                    pattern="[0-9]{10}"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[11px] font-bold text-slate-450 dark:text-slate-405 uppercase tracking-wide mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="student@snist.edu.in"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
                />
              </div>

              {/* Department & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-450 dark:text-slate-405 uppercase tracking-wide mb-1.5">Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all cursor-pointer"
                  >
                    {departments.map((d, index) => (
                      <option key={index} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-450 dark:text-slate-405 uppercase tracking-wide mb-1.5">Year of Study</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955 text-xs focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all cursor-pointer"
                  >
                    <option value="1st">1st Year</option>
                    <option value="2nd">2nd Year</option>
                    <option value="3rd">3rd Year</option>
                    <option value="4th">4th Year</option>
                  </select>
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-[11px] font-bold text-slate-450 dark:text-slate-405 uppercase tracking-wide mb-1.5">Gender</label>
                <div className="flex gap-6">
                  {['Male', 'Female', 'Other'].map((g, i) => (
                    <label key={i} className="flex items-center gap-2 text-xs text-slate-650 dark:text-slate-350 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        checked={formData.gender === g}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="text-brand-orange focus:ring-brand-orange"
                      />
                      {g}
                    </label>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-220 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-950 text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-orange-500/10"
                >
                  <Send size={12} />
                  Submit Registration
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Step 2: Animated Success Modal */
          <div className="text-center py-6 flex flex-col items-center">
            {/* Animated Celebration Ring */}
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6 animate-pulse">
              <CheckCircle size={40} />
            </div>

            <h3 className="text-2xl font-black text-brand-blue dark:text-white mb-2 tracking-tight">
              🎉 Registration Successful!
            </h3>
            
            <p className="text-xs text-slate-500 dark:text-slate-350 max-w-sm mb-6 leading-relaxed">
              You have successfully registered for <strong className="text-brand-blue dark:text-white font-semibold">{event.title}</strong>. 
              A confirmation email has been sent to <strong className="text-brand-blue dark:text-white font-semibold">{formData.email}</strong>.
            </p>

            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl w-full mb-6 text-left space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-450">
                <Mail size={14} className="text-brand-orange" />
                <span>Ticket details logged to roll: <strong className="text-slate-800 dark:text-white">{formData.rollNumber}</strong></span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="w-full py-3 bg-brand-blue dark:bg-slate-900 border border-slate-705 dark:border-slate-800 text-white rounded-xl text-xs font-bold hover:bg-brand-orange transition-all cursor-pointer"
            >
              Back to Events
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
