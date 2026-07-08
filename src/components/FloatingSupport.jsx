import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, CornerDownLeft } from 'lucide-react';

export default function FloatingSupport() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! Welcome to SNIST EventHub Chatbot. How can I help you coordinate coordinates today?', time: new Date() }
  ]);
  const [customText, setCustomText] = useState('');
  const chatEndRef = useRef(null);

  const quickReplies = [
    { q: "Next Hackathon date?", a: "The National Level Hackathon 2026 is scheduled from August 05 at the Main Lab Block! Total registrations are open." },
    { q: "How to download certificates?", a: "Log in to your Student Dashboard, go to the 'Certificates' tab, and click the download button opposite any conclued event you attended!" },
    { q: "Need CDC support", a: "You can reach out to CDC faculty coordinator Dr. K. Raghavendra at info@sreenidhi.edu.in or visit the CDC Cell at PG Block Main Floor." }
  ];

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    // Append User Message
    const userMsg = { sender: 'user', text: textToSend, time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setCustomText('');

    // Simulate Bot Delay
    setTimeout(() => {
      // Find matching reply or default
      const matched = quickReplies.find(qr => textToSend.toLowerCase().includes(qr.q.toLowerCase()) || qr.q.toLowerCase().includes(textToSend.toLowerCase()));
      const replyText = matched 
        ? matched.a 
        : "I'm a frontend simulation assistant. For detailed information, feel free to submit a contact inquiry on our Contact Form or write directly to info@sreenidhi.edu.in.";
      
      setMessages(prev => [...prev, { sender: 'bot', text: replyText, time: new Date() }]);
    }, 700);
  };

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-55 flex flex-col items-end">
      
      {/* Chat Window Panel */}
      {isOpen && (
        <aside className="w-[330px] sm:w-[360px] h-[450px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col mb-4 overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-brand-blue dark:bg-slate-950 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center font-bold text-sm">
                🤖
              </div>
              <div>
                <h4 className="text-xs font-bold leading-tight">EventHub Assistant</h4>
                <span className="text-[10px] text-slate-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Online
                </span>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Stream */}
          <ul className="flex-grow p-4 overflow-y-auto space-y-3.5 no-scrollbar bg-slate-50/50 dark:bg-slate-950/20 list-none m-0">
            {messages.map((m, idx) => (
              <li 
                key={idx} 
                className={`flex gap-2.5 max-w-[85%] ${m.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] text-white ${
                  m.sender === 'user' ? 'bg-brand-orange' : 'bg-brand-blue dark:bg-slate-800'
                }`}>
                  {m.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                </div>
                
                <div className={`p-3 rounded-2xl text-[11px] leading-relaxed font-normal shadow-sm ${
                  m.sender === 'user' 
                    ? 'bg-brand-orange text-white rounded-tr-none' 
                    : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 text-slate-700 dark:text-slate-200 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </li>
            ))}
            <li ref={chatEndRef} className="h-0" />
          </ul>

          {/* Quick Replies options shelf */}
          <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950 flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
            {quickReplies.map((qr, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qr.q)}
                className="shrink-0 max-w-[140px] truncate text-[9px] font-bold bg-white dark:bg-slate-900 hover:bg-brand-orange/5 dark:hover:bg-brand-orange/10 hover:text-brand-orange hover:border-brand-orange py-1.5 px-3 border border-slate-200 dark:border-slate-800 rounded-full transition-all cursor-pointer"
              >
                {qr.q}
              </button>
            ))}
          </div>

          {/* Input control footer */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(customText); }}
            className="p-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center gap-2"
          >
            <input 
              type="text" 
              placeholder="Ask anything..." 
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              className="flex-grow px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950 text-xs focus:ring-1 focus:ring-brand-orange focus:border-brand-orange outline-none"
            />
            <button 
              type="submit"
              className="p-2 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white transition-all cursor-pointer shrink-0"
              title="Submit message"
            >
              <Send size={14} />
            </button>
          </form>
        </aside>
      )}

      {/* Main Support Trigger Bubble Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 bg-brand-blue dark:bg-slate-900 hover:bg-brand-orange dark:hover:bg-brand-orange text-white rounded-full shadow-2xl hover:scale-108 transition-all duration-300 z-50 cursor-pointer border border-brand-orange/20 animate-float"
        aria-label="Open Chat support assistant"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
      </button>
    </div>
  );
}
