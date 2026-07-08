import React from 'react';
import { Music, Code, Briefcase, Milestone, Bot } from 'lucide-react';
import ClubCard from './ClubCard';

export default function Clubs({ onSelectClub }) {
  const clubsData = [
    {
      name: "SDC Club",
      logo: <Code size={28} />,
      logoColor: "from-blue-500 to-indigo-600",
      description: "Student Development Club organizing major hackathons, syntax coding contests, real-world development programs, and weekly technical workshops.",
      facultyCoordinator: "Dr. Sandeep Kumar (CSE Dept)",
      studentCoordinator: "Nikhil Gupta (3rd Year, CSE)",
      membersCount: 450
    },
    {
      name: "ECA Club",
      logo: <Music size={28} />,
      logoColor: "from-pink-500 to-rose-600",
      description: "Extra Curricular Activities Club coordinating classical dances, musical concerts, theatrical dramas, painting contests, and annual college cultural fests.",
      facultyCoordinator: "Mrs. G. Sreelatha (Humanities)",
      studentCoordinator: "Meghana Rao (3rd Year, ECE)",
      membersCount: 600
    },
    {
      name: "Robotics Club",
      logo: <Bot size={28} />,
      logoColor: "from-emerald-500 to-teal-600",
      description: "Pioneering club for IoT automation projects, drone designs, microcontroller workshops, heavy combat robotics wars, and national innovation Expos.",
      facultyCoordinator: "Dr. M. Nagesh (Mechanical)",
      studentCoordinator: "Siddharth Jain (4th Year, ME)",
      membersCount: 280
    },
    {
      name: "Placement Committee",
      logo: <Briefcase size={28} />,
      logoColor: "from-amber-500 to-orange-600",
      description: "Committed to conducting aptitude sessions, resume building, HR mock interviews, practice assessments, and hosting campus recruitment drives.",
      facultyCoordinator: "Mr. V. Prasanna (Principal In-charge)",
      studentCoordinator: "Pranati Reddy (4th Year, IT)",
      membersCount: 350
    },
    {
      name: "CDC Club",
      logo: <Milestone size={28} />,
      logoColor: "from-cyan-505 from-[#06b6d4] to-cyan-700",
      description: "Career Development Cell guiding students on international internship programs, higher education paths, and building technical industry skills.",
      facultyCoordinator: "Dr. K. Raghavendra (IT Dept)",
      studentCoordinator: "Ria Mehrotra (3rd Year, CS)",
      membersCount: 320
    }
  ];

  const handleExploreClubEvents = (clubName) => {
    if (onSelectClub) {
      onSelectClub(clubName);
    }
  };

  return (
    <section id="clubs" className="py-20 bg-slate-50/50 dark:bg-slate-900/10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-orange uppercase tracking-wider mb-2">Student Bodies</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue dark:text-white mb-4">
            Explore Active Clubs & Communities
          </h2>
          <div className="w-12 h-1.5 bg-brand-orange mx-auto rounded-full mb-6" />
          <p className="text-slate-500 dark:text-slate-350 leading-relaxed text-sm">
            SNIST supports multiple student-run organizations aimed at engineering, career preparation, fine arts, and technical innovations. Select any club to view their scheduled activities.
          </p>
        </div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clubsData.map((club, idx) => (
            <ClubCard key={idx} club={club} onExplore={handleExploreClubEvents} />
          ))}
        </div>
      </div>
    </section>
  );
}
