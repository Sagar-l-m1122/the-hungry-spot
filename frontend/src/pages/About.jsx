import React from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, Heart, Smile } from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';

const About = () => {
  const stats = [
    { label: 'Years of Flavor', value: '3+' },
    { label: 'Dishes Served', value: '50k+' },
    { label: 'Happy Customers', value: '99%' },
    { label: 'Daily Visitors', value: '300+' },
  ];

  const features = [
    {
      icon: <Leaf className="text-primary w-6 h-6" />,
      title: 'Fresh Ingredients',
      description: 'We source fresh organic vegetables and premium quality dairy daily from local farms.'
    },
    {
      icon: <Award className="text-primary w-6 h-6" />,
      title: 'Hygienic Cooking',
      description: 'Our kitchen maintains five-star food safety practices, sanitized hourly for safe preparation.'
    },
    {
      icon: <Heart className="text-primary w-6 h-6" />,
      title: 'Cozy Ambiance',
      description: 'Ergonomic seating, relaxing dim lighting, and curated lo-fi music make it perfect for families.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider">
              Our Story
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black font-serif text-white tracking-tight leading-tight">
              Crafting Good Food & <br />
              <span className="text-gold-gradient">Memorable Vibes</span>
            </h2>
            
            <p className="text-gray-300 leading-relaxed font-sans">
              Founded in the heart of our community, **The Hungry Spot** was born from a simple passion: to serve premium, fresh, and mouthwatering food in a warm, welcoming space. We believe that a great meal is about more than just taste—it is about sharing laughs, relaxing, and leaving with a smile.
            </p>

            <p className="text-gray-400 text-sm leading-relaxed">
              Whether you are catching up with friends over a cheese-burst pizza, having a quiet espresso, or ordering our famous burgers to your doorstep, we pour love into every recipe.
            </p>

            {/* Features Row */}
            <div className="space-y-4 pt-4">
              {features.map((feature, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="p-2.5 rounded-lg bg-white/5 flex-shrink-0 flex items-center justify-center h-12 w-12">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">{feature.title}</h4>
                    <p className="text-gray-400 text-xs leading-normal">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Layout & Counter Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Visual Frame */}
            <div className="relative group">
              {/* Decorative golden backing blur */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-primary to-secondary opacity-30 blur group-hover:opacity-40 transition duration-1000" />
              
              <div className="relative h-96 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80" 
                  alt="The Hungry Spot Interior" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Floating quote badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass border border-white/10 text-center">
                  <p className="text-white font-serif italic text-sm md:text-base">
                    "A comfortable corner with comfortable food, perfect for making memories."
                  </p>
                </div>
              </div>
            </div>

            {/* Statistics Counters Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <GlassCard 
                  key={idx} 
                  hover={false}
                  className="p-4 text-center border border-white/5 flex flex-col justify-center items-center rounded-xl bg-white/2"
                >
                  <span className="text-2xl md:text-3xl font-black text-primary font-serif block mb-1 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest text-center">
                    {stat.label}
                  </span>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
