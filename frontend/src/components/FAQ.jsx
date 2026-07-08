import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      q: "How can I register for an event?",
      a: "Simply browse the 'Upcoming Events' section on the homepage, select your preferred event, and click the 'Register' button. Fill out the registration form with your name, roll number, and department. Once submitted, you'll receive a toast confirmation and a simulated confirmation email."
    },
    {
      q: "Who is eligible to participate?",
      a: "All active undergraduate and postgraduate engineering students enrolled in Sreenidhi Institute of Science and Technology (SNIST) are fully eligible to join workshops, coding contests, and fests. Select national-level block hackathons may also admit external collegiate teams."
    },
    {
      q: "Can I cancel my registration?",
      a: "Yes! If you are unable to attend, you can log in to your Student Dashboard, navigate to the 'My Registrations' panel, and click 'Cancel Ticket'. This immediately frees up the seat for other waitlisted students."
    },
    {
      q: "Will digital certificates be provided?",
      a: "Yes, verified certificates will be issued by the respective club faculty coordinators on successful attendance completion. Once issued, certificates can be viewed and downloaded directly from the 'Certificates' tab in your Student Dashboard."
    },
    {
      q: "Is attendance mandatory after registering?",
      a: "Yes. In collaboration with the academic committees, attendance at registered workshops and hackathons is reported directly to the HOD systems and can influence internal marks or placement training permissions."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white/40 dark:bg-slate-900/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-brand-orange uppercase tracking-wider mb-2">Support Center</p>
          <h2 className="text-3xl font-extrabold text-brand-blue dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-1.5 bg-brand-orange mx-auto rounded-full mb-6" />
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <details 
                key={idx}
                open={isOpen}
                className="rounded-2xl border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900/40 overflow-hidden shadow-sm transition-all duration-300 group"
              >
                {/* Accordion Trigger Header */}
                <summary
                  onClick={(e) => { e.preventDefault(); toggleFAQ(idx); }}
                  className="w-full flex items-center justify-between p-5 text-left gap-4 font-bold text-sm sm:text-base text-brand-blue dark:text-white hover:text-brand-orange dark:hover:text-brand-orange hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-all cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="text-brand-orange shrink-0" size={18} />
                    <span>{faq.q}</span>
                  </div>
                  {isOpen ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                </summary>

                {/* Accordion Details */}
                {isOpen && (
                  <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-950 bg-slate-50/20 dark:bg-slate-950/10 text-xs sm:text-sm text-slate-450 dark:text-slate-350 leading-relaxed font-normal animate-slide-down">
                    {faq.a}
                  </div>
                )}
              </details>
            );
          })}
        </div>

      </div>
    </section>
  );
}
