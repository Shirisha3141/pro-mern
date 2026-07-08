import React from 'react';
import { Target, Eye, Cpu, Award, Zap, BookOpen } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Target className="text-brand-orange" size={24} />,
      title: "Mission",
      desc: "To deliver high-impact engineering education, foster collaborative industry partnerships, and seed an ecosystem of innovation."
    },
    {
      icon: <Eye className="text-brand-blue dark:text-blue-400" size={24} />,
      title: "Vision",
      desc: "To emerge as a premier center of technical education globally, nurturing leaders who build sustainable solutions."
    },
    {
      icon: <Cpu className="text-brand-orange" size={24} />,
      title: "Innovation Hub",
      desc: "Facilitating experimental robotics, IoT integrations, and incubation support to transform student ideas into reality."
    },
    {
      icon: <BookOpen className="text-brand-blue dark:text-blue-400" size={24} />,
      title: "Student Development",
      desc: "Conducting continuous coding bootcamps, fests, fusions, soft skill courses, and peer-to-peer workshops."
    },
    {
      icon: <Award className="text-brand-orange" size={24} />,
      title: "Technical Excellence",
      desc: "Nurturing deep analytical competencies that empower students to dominate national hackathons and contests."
    },
    {
      icon: <Zap className="text-brand-blue dark:text-blue-400" size={24} />,
      title: "Campus Life",
      desc: "A sprawling campus filled with cultural diversity, technical clubs, sports hubs, and academic enthusiasm."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white/40 dark:bg-slate-900/20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-orange uppercase tracking-wider mb-2">About the Institution</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue dark:text-white mb-4">
            Nurturing Engineering Excellence Since 1997
          </h2>
          <div className="w-12 h-1.5 bg-brand-orange mx-auto rounded-full mb-6" />
          <p className="text-slate-500 dark:text-slate-350 leading-relaxed">
            Sreenidhi Institute of Science and Technology (SNIST), Hyderabad, is a premier autonomous institution recognized for its academic brilliance, state-of-the-art research centers, and dynamic student community.
          </p>
        </div>

        {/* Section Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Institution Image Layer */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group border-4 border-white dark:border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80" 
                alt="SNIST Campus Block" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent flex items-end p-6" />
            </div>
            
            {/* Background elements decoration */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-orange/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-blue/5 rounded-full -z-10" />
          </div>

          {/* Guidelines Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((h, idx) => (
              <article 
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-premium hover:shadow-lg dark:hover:border-slate-700/50 transition-all duration-305 group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center mb-4 group-hover:scale-107 transition-transform duration-250 shadow-sm border border-slate-101 dark:border-slate-800">
                  {h.icon}
                </div>
                <h3 className="text-base font-bold text-brand-blue dark:text-white mb-2">{h.title}</h3>
                <p className="text-xs text-slate-400 dark:text-slate-350 leading-relaxed font-normal">{h.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
