import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// Mock Initial Events
const initialEvents = [
  // Upcoming Events
  {
    id: 1,
    title: "Web Development Workshop",
    description: "Learn React, Tailwind CSS, and modern frontend development standards in this hands-on workshop led by industry experts.",
    date: "2026-07-15",
    venue: "Seminar Hall 1",
    club: "SDC Club",
    seats: 45,
    maxSeats: 80,
    banner: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
    completed: false
  },
  {
    id: 2,
    title: "AI & Deep Learning Bootcamp",
    description: "Deep dive into neural networks, PyTorch, and NLP models. Gain practical project experience during this 3-day bootcamp.",
    date: "2026-07-20",
    venue: "PG Auditorium",
    club: "CDC Club",
    seats: 120,
    maxSeats: 150,
    banner: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80",
    completed: false
  },
  {
    id: 3,
    title: "National Level Hackathon 2026",
    description: "Code around the clock to solve complex real-world problems. Cash prizes up to ₹1,00,000 for top development teams.",
    date: "2026-08-05",
    venue: "Main Lab Block",
    club: "SDC Club",
    seats: 15,
    maxSeats: 100,
    banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
    completed: false
  },
  {
    id: 4,
    title: "Python Programming Contest",
    description: "Showcase your data structures and algorithm optimization skills in this speed-coding programming competition.",
    date: "2026-07-22",
    venue: "Placement Lab",
    club: "Placement Committee",
    seats: 80,
    maxSeats: 120,
    banner: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    completed: false
  },
  {
    id: 5,
    title: "Robotics Challenge & Drone Wars",
    description: "Design autonomous bots and compete in hurdle navigation labs and heavy combat battle arenas.",
    date: "2026-08-12",
    venue: "Indoor Stadium",
    club: "Robotics Club",
    seats: 30,
    maxSeats: 50,
    banner: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
    completed: false
  },
  {
    id: 6,
    title: "Innovation Project Expo 2026",
    description: "An annual exhibition dedicated to highlighting revolutionary research work, engineering prototypes, and startup pitches.",
    date: "2026-08-28",
    venue: "Seminar Hall 2",
    club: "Placement Committee",
    seats: 50,
    maxSeats: 70,
    banner: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    completed: false
  },
  
  // Completed Events
  {
    id: 101,
    title: "Vividha - Annual Cult Fest 2025",
    description: "The primary cultural extravaganza filled with classical fusions, rock concerts, drama showcases, and modern art.",
    date: "2026-03-10",
    venue: "Main Open Auditorium",
    club: "ECA Club",
    seats: 0,
    maxSeats: 2000,
    banner: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80",
    completed: true
  },
  {
    id: 102,
    title: "International AI Workshop 2025",
    description: "Explored advanced paradigms in large language models, generative image prompts, and enterprise AI developments.",
    date: "2026-04-18",
    venue: "Seminar Hall 1",
    club: "SDC Club",
    seats: 0,
    maxSeats: 300,
    banner: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&w=600&q=80",
    completed: true
  },
  {
    id: 103,
    title: "Mock Interview & Aptitude Prep",
    description: "Intensive 2-day session featuring guest HR representatives coordinating practice rounds and code vetting analyses.",
    date: "2026-05-02",
    venue: "CDC Seminar Hall",
    club: "Placement Committee",
    seats: 0,
    maxSeats: 500,
    banner: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80",
    completed: true
  },
  {
    id: 104,
    title: "Aerotech & IoT Expo",
    description: "Toured quadcopter prototypes, automation sensor arrays, smart-home models, and robotics assembly kits.",
    date: "2026-06-05",
    venue: "Main Library Lounge",
    club: "Robotics Club",
    seats: 0,
    maxSeats: 150,
    banner: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    completed: true
  }
];

// Mock Initial Registrations
const initialRegistrations = [
  {
    id: 1,
    name: "Abhinay Reddy",
    rollNumber: "22311A0501",
    email: "abhinay@snist.edu.in",
    department: "Computer Science",
    year: "3rd",
    phone: "9876543210",
    gender: "Male",
    eventId: 1,
    eventTitle: "Web Development Workshop",
    registeredAt: "2026-07-06T10:15:30Z"
  },
  {
    id: 2,
    name: "Shreya Sharma",
    rollNumber: "23311A1208",
    email: "shreya@snist.edu.in",
    department: "Information Technology",
    year: "2nd",
    phone: "9123456789",
    gender: "Female",
    eventId: 1,
    eventTitle: "Web Development Workshop",
    registeredAt: "2026-07-07T08:30:00Z"
  },
  {
    id: 3,
    name: "Vikram Sen",
    rollNumber: "21311A0415",
    email: "vikram.e@snist.edu.in",
    department: "Electronics & Communication",
    year: "4th",
    phone: "8765432109",
    gender: "Male",
    eventId: 3,
    eventTitle: "National Level Hackathon 2026",
    registeredAt: "2026-07-05T14:22:10Z"
  }
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [events, setEvents] = useState(initialEvents);
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  useEffect(() => {
    // Sync theme class to html element
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 4000);
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  const login = (email, password, role) => {
    // Simple mock authentication mapping
    let name = "Rohan Verma";
    let roll = "22311A0542";
    let dept = "Computer Science";
    let yr = "3rd";

    if (role === 'admin') {
      name = "Dr. K. Sridhar (Admin)";
      roll = "ADMIN-001";
      dept = "Administration";
    } else if (role === 'hod') {
      name = "Dr. C. V. Subhashini (HOD)";
      roll = "HOD-CSE-01";
      dept = "Computer Science & Engineering";
    } else if (role === 'organizer') {
      name = "Karthik Reddy (SDC President)";
      roll = "21311A12M4";
      dept = "Information Technology";
    }

    const newUser = {
      email,
      role,
      name,
      rollNumber: roll,
      department: dept,
      year: yr,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${name}`
    };

    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    showToast(`Logged in successfully as ${newUser.name}!`, "success");
    return newUser;
  };

  const signup = (studentData) => {
    const newUser = {
      name: studentData.name,
      rollNumber: studentData.rollNumber,
      email: studentData.email,
      phone: studentData.phone,
      department: studentData.department,
      year: studentData.year,
      role: 'student',
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${studentData.name}`
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    showToast(`Registered and logged in as ${newUser.name}! Welcome to EventHub!`, "success");
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    showToast("Logged out successfully.", "info");
  };

  const registerForEvent = (studentDetails, eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) {
      showToast("Event not found!", "error");
      return false;
    }
    if (event.seats <= 0) {
      showToast("Registration failed! No seats left.", "error");
      return false;
    }

    // Verify if already registered
    const alreadyRegistered = registrations.some(
      r => r.rollNumber === studentDetails.rollNumber && r.eventId === eventId
    );
    if (alreadyRegistered) {
      showToast("You have already registered for this event!", "error");
      return false;
    }

    // Decrement seats
    setEvents(prevEvents =>
      prevEvents.map(e => (e.id === eventId ? { ...e, seats: e.seats - 1 } : e))
    );

    // Add registration
    const newReg = {
      id: registrations.length + 1,
      ...studentDetails,
      eventId,
      eventTitle: event.title,
      registeredAt: new Date().toISOString()
    };
    setRegistrations(prevReg => [newReg, ...prevReg]);
    showToast("🎉 Registration Successful!", "success");
    return true;
  };

  const addEvent = (newEventData) => {
    const newEvent = {
      id: events.length + 100,
      seats: parseInt(newEventData.maxSeats),
      ...newEventData,
      completed: false
    };
    setEvents(prev => [newEvent, ...prev]);
    showToast(`Event "${newEvent.title}" successfully created!`, "success");
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        login,
        signup,
        logout,
        events,
        addEvent,
        registrations,
        registerForEvent,
        toast,
        showToast,
        hideToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
