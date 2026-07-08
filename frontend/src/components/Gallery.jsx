import React, { useState } from 'react';
import { ZoomIn, LayoutGrid } from 'lucide-react';

export default function Gallery() {
  const images = [
    {
      id: 1,
      category: "Hackathons",
      title: "Google DevFest - Code Sprint",
      url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      category: "Coding",
      title: "Inaugural Python Algorithms Contest",
      url: "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      category: "Workshops",
      title: "Data Science Hands-on Lab Session",
      url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      category: "Cultural",
      title: "Vividha - Annual Fusion Band Performance",
      url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      category: "Robotics",
      title: "Drone Wars & HURTLE Navigation Challenge",
      url: "https://images.unsplash.com/photo-1563784462276-8051a8f9024f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      category: "Sports",
      title: "Inter-College Cricket Tournament 2025",
      url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const categories = ["All", "Hackathons", "Coding", "Workshops", "Cultural", "Robotics", "Sports"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [activeLightboxImage, setActiveLightboxImage] = useState(null);

  const filteredImages = selectedCategory === "All" 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-white/40 dark:bg-slate-900/20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-semibold text-brand-orange uppercase tracking-wider mb-2">Moments & Memories</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue dark:text-white mb-4">
            SNIST Campus Event Gallery
          </h2>
          <div className="w-12 h-1.5 bg-brand-orange mx-auto rounded-full mb-6" />
          <p className="text-slate-500 dark:text-slate-350 leading-relaxed text-sm">
            Catch glimpses of student achievements, cultural fests, drone projects, and intensive technical sprints hosted at Sreenidhi.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(c)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === c 
                  ? 'bg-brand-orange text-white shadow-md' 
                  : 'bg-white hover:bg-slate-105 border border-slate-200 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img) => (
            <figure 
              key={img.id}
              onClick={() => setActiveLightboxImage(img)}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] shadow-premium hover:shadow-2xl transition-all duration-300 cursor-zoom-in border border-slate-200/20 dark:border-slate-800 m-0"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {/* Overlay on hover */}
              <figcaption className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] text-brand-orange uppercase font-bold tracking-wider mb-1.5">{img.category}</span>
                <p className="text-white text-sm font-extrabold mb-1">{img.title}</p>
                <div className="flex items-center gap-1 text-[10px] text-slate-350">
                  <ZoomIn size={12} />
                  <span>Click to Expand</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
      {activeLightboxImage && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div 
            onClick={() => setActiveLightboxImage(null)}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          <div className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 animate-fade-in">
            <button
              onClick={() => setActiveLightboxImage(null)}
              className="absolute top-5 right-5 z-20 py-2 px-3 text-slate-450 hover:text-white bg-slate-950/60 rounded-full hover:bg-slate-950 transition-colors text-xs font-bold cursor-pointer"
            >
              Close ✕
            </button>
            <div className="aspect-[16/10] sm:aspect-[16/9] w-full">
              <img src={activeLightboxImage.url} alt={activeLightboxImage.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 bg-slate-950 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <span className="text-xs text-brand-orange font-bold uppercase tracking-wider">{activeLightboxImage.category}</span>
                <h4 className="text-base font-extrabold mt-1">{activeLightboxImage.title}</h4>
              </div>
              <span className="text-slate-500 text-xs">Exhibition Memorial, Sreenidhi</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
