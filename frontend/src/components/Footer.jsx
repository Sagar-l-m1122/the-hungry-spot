import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, ArrowRight } from 'lucide-react';
import { inquiriesAPI } from '../services/api.js';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      // Treat newsletter subscription as an inquiry
      await inquiriesAPI.create({
        name: 'Newsletter Subscriber',
        email: email,
        subject: 'Newsletter Subscription',
        message: 'Customer subscribed to the newsletter feed.'
      });
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleScrollTo = (targetId) => {
    navigate('/');
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="The Hungry Spot Logo" className="w-12 h-12" />
              <span className="text-xl font-black font-serif text-white tracking-tight">
                THE HUNGRY <span className="text-primary">SPOT</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              "Serving Happiness One Bite at a Time." Experience a premium blend of fresh ingredients, hygienic cooking, and an unforgettable cozy vibe.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary hover:text-black flex items-center justify-center text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary hover:text-black flex items-center justify-center text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Timings Column */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-lg font-serif">Opening Hours</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold">Monday - Sunday</p>
                  <p className="text-xs mt-0.5">10:00 AM - 11:00 PM</p>
                </div>
              </div>
              <div className="p-3 bg-white/3 border border-white/5 rounded-xl text-xs leading-relaxed">
                🟢 We are open on all national holidays and festivals. Join us with family!
              </div>
            </div>
          </div>

          {/* Links Column */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-lg font-serif">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleScrollTo('home')} className="hover:text-primary transition-colors cursor-pointer text-left">Home</button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('about')} className="hover:text-primary transition-colors cursor-pointer text-left">Our Story</button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('menu')} className="hover:text-primary transition-colors cursor-pointer text-left">Digital Menu</button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('reservation')} className="hover:text-primary transition-colors cursor-pointer text-left">Book Table</button>
              </li>
              <li>
                <button onClick={() => navigate('/admin/login')} className="hover:text-primary text-gray-500 transition-colors cursor-pointer text-left text-xs">Admin Dashboard Portal</button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-lg font-serif">Newsletter</h4>
            <p className="text-sm">Subscribe to get special weekend coupons and event updates.</p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-3 pr-10 text-sm text-white focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 p-1.5 rounded-md bg-primary hover:bg-primary-dark text-black transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-emerald-400 text-xs mt-1">🎉 Subscribed successfully!</p>
            )}
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 The Hungry Spot Café. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed for <span className="text-white font-bold">Premium Quality Vibe</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
