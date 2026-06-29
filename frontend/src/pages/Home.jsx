import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, CalendarDays, MessageSquareText, Star, ShieldAlert } from 'lucide-react';
import LiveStatusBadge from '../components/LiveStatusBadge.jsx';

const Home = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with premium Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 scale-105 transition-transform duration-1000"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80')` 
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/70 to-black/30" />

      {/* Grid Pattern overlay for tech-gourmet premium touch */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-12 z-10 flex flex-col items-center">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <LiveStatusBadge />
        </motion.div>

        {/* Logo and Cafe Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-3 mb-4"
        >
          <img src="/logo.svg" alt="The Hungry Spot Logo" className="w-16 h-16 md:w-20 md:h-20 animate-float" />
          <h1 className="text-4xl md:text-7xl font-black font-serif tracking-tight text-white">
            THE HUNGRY <span className="text-primary text-gold-gradient">SPOT</span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-2xl font-medium tracking-wide text-gray-300 max-w-2xl mb-2 font-sans"
        >
          "Serving Happiness One Bite at a Time"
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xs md:text-sm text-primary/80 uppercase tracking-widest font-black mb-8"
        >
          Fresh Food • Great Taste • Good Vibes
        </motion.p>

        {/* Quick Features Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 md:gap-5 mb-10 text-xs md:text-sm font-semibold text-gray-300"
        >
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-1.5">
            🚀 Super Fast Delivery
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-1.5">
            🛍️ Hot Takeaway
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-1.5">
            ⭐ 4.8 Rating
          </span>
        </motion.div>

        {/* Buttons CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollToSection('menu')}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary hover:bg-primary-dark text-black font-black text-base transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 cursor-pointer"
          >
            <Utensils className="w-5 h-5" />
            Explore Menu
          </button>
          
          <button
            onClick={() => scrollToSection('reservation')}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-black text-base border border-white/10 transition-all hover:scale-105 active:scale-95 backdrop-blur-sm cursor-pointer"
          >
            <CalendarDays className="w-5 h-5 text-primary" />
            Reserve Table
          </button>

          <a
            href="https://wa.me/919544900459?text=Hi%2C%20I%20would%20like%20to%20place%20an%20order%20from%20The%20Hungry%20Spot%21"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#25d366] hover:bg-[#20ba5a] text-white font-black text-base transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/15 cursor-pointer"
          >
            <MessageSquareText className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-500 text-xs tracking-widest uppercase cursor-pointer" onClick={() => scrollToSection('about')}>
        <span>Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-6 rounded-full bg-primary"
        />
      </div>
    </section>
  );
};

export default Home;
