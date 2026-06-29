import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { motion as fm_motion, AnimatePresence as fm_AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = [
    { id: 'all', name: 'All' },
    { id: 'interior', name: 'Interior & Seating' },
    { id: 'food', name: 'Gourmet Food' },
    { id: 'drinks', name: 'Mocktails & Shakes' },
    { id: 'moments', name: 'Customer Moments' }
  ];

  const galleryItems = [
    { id: 1, category: 'interior', title: 'Cozy Dining Corner', desc: 'Premium leather seating with warm ambient wood accents.', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80' },
    { id: 2, category: 'interior', title: 'Main Cafe Seating', desc: 'Comfortable family dining table layouts.', url: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80' },
    { id: 3, category: 'food', title: 'Wood-fired Pizza Crust', desc: 'Crispy burst mozzarella right from our oven.', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80' },
    { id: 4, category: 'food', title: 'Gourmet Smash Burger', desc: 'Double cheese stack beef burger patty preparation.', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
    { id: 5, category: 'drinks', title: 'Exotic Mocktail Collection', desc: 'Blue Lagoon and Lemon mint coolers chilled.', url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80' },
    { id: 6, category: 'drinks', title: 'Thick Oreo Shake', desc: 'Rich chocolate swirl topped with cookie crumbles.', url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80' },
    { id: 7, category: 'moments', title: 'Weekend Family Dinner', desc: 'Warm moments and smiles served on a sizzler.', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80' },
    { id: 8, category: 'moments', title: 'Celebrating Friendship', desc: 'Birthday cheers with double burgers and mocktails.', url: 'https://images.unsplash.com/photo-1525266811870-d10f068029fd?auto=format&fit=crop&w=800&q=80' }
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-24 bg-[#0e0e0e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl text-left">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
              Vibe & Space
            </div>
            <h2 className="text-3xl md:text-5xl font-black font-serif text-white tracking-tight">
              Glance at Our <br />
              <span className="text-gold-gradient">Café & Kitchen Vibe</span>
            </h2>
          </div>

          {/* Instagram CTA link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs uppercase font-black text-primary hover:text-white border-b border-primary/40 hover:border-white pb-1 tracking-widest transition-colors cursor-pointer self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" />
            Follow @TheHungrySpot
          </a>
        </div>

        {/* Filters Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10 select-none">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-primary text-black scale-105'
                  : 'bg-white/3 border border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <fm_motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <fm_AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <fm_motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIndex(index)}
                className="relative group rounded-xl overflow-hidden h-64 border border-white/5 bg-zinc-900 cursor-pointer shadow-lg"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover overlay details */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 border border-primary/20 rounded-xl">
                  <div className="p-2 rounded-full bg-primary/20 text-primary w-fit self-end border border-primary/30">
                    <Eye className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base font-serif">{item.title}</h4>
                    <p className="text-gray-400 text-xs mt-1 truncate">{item.desc}</p>
                  </div>
                </div>
              </fm_motion.div>
            ))}
          </fm_AnimatePresence>
        </fm_motion.div>
      </div>

      {/* Lightbox Overlay Module */}
      <fm_AnimatePresence>
        {lightboxIndex !== null && (
          <fm_motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            {/* Navigation Left */}
            <button
              onClick={handlePrev}
              className="absolute left-6 p-3 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-all cursor-pointer hidden sm:block"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Content details */}
            <fm_motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center bg-zinc-950/40 border border-white/10 rounded-2xl overflow-hidden"
            >
              <img
                src={filteredItems[lightboxIndex].url}
                alt={filteredItems[lightboxIndex].title}
                className="max-h-[60vh] w-auto object-contain border-b border-white/5"
              />
              <div className="p-6 text-center w-full bg-[#0a0a0a]">
                <span className="text-[10px] text-primary uppercase font-bold tracking-widest block mb-1">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="text-xl font-bold font-serif text-white">{filteredItems[lightboxIndex].title}</h3>
                <p className="text-gray-400 text-xs mt-2 max-w-lg mx-auto">
                  {filteredItems[lightboxIndex].desc}
                </p>
              </div>
            </fm_motion.div>

            {/* Navigation Right */}
            <button
              onClick={handleNext}
              className="absolute right-6 p-3 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-all cursor-pointer hidden sm:block"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </fm_motion.div>
        )}
      </fm_AnimatePresence>
    </section>
  );
};

export default Gallery;
