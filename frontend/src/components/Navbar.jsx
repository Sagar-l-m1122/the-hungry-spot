import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'About', target: 'about' },
    { name: 'Menu', target: 'menu' },
    { name: 'Special Combos', target: 'combos' },
    { name: 'Gallery', target: 'gallery' },
    { name: 'Reviews', target: 'reviews' },
    { name: 'Reservation', target: 'reservation' },
    { name: 'Contact', target: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target) => {
    setIsOpen(false);
    
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: target } });
    } else {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    if (location.pathname === '/' && location.state && location.state.scrollTo) {
      const target = location.state.scrollTo;
      setTimeout(() => {
        const element = document.getElementById(target);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      // Clear location state
      navigate('/', { replace: true, state: {} });
    }
  }, [location, navigate]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3'
          : 'bg-transparent py-5 border-b border-white/0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Cafe Name */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <img src="/logo.svg" alt="The Hungry Spot Logo" className="w-10 h-10" />
            <div>
              <span className="text-xl font-black font-serif tracking-tight text-white block">
                THE HUNGRY <span className="text-primary">SPOT</span>
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => handleNavClick(link.target)}
                className="text-sm font-semibold text-gray-300 hover:text-primary transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Quick Admin Button */}
            {isAuthenticated ? (
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase hover:bg-primary/20 transition-all cursor-pointer"
                title="Go to Admin Panel"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin
              </button>
            ) : (
              <button
                onClick={() => navigate('/admin/login')}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/10 hover:border-primary text-gray-400 hover:text-white text-xs font-bold uppercase transition-all cursor-pointer"
                title="Login as Admin"
              >
                Admin Login
              </button>
            )}

            <button
              onClick={() => handleNavClick('reservation')}
              className="px-5 py-2 rounded-full bg-primary hover:bg-primary-dark text-black font-bold text-sm transition-all hover:scale-105 active:scale-95 shadow-md shadow-primary/15 cursor-pointer"
            >
              Book Table
            </button>
          </div>

          {/* Mobile hamburger & cart indicators */}
          <div className="flex items-center gap-3 lg:hidden">
            {isAuthenticated && (
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="p-2 rounded-full bg-white/5 border border-primary/20 text-primary"
              >
                <ShieldCheck className="w-5 h-5" />
              </button>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="lg:hidden glass-nav absolute top-full left-0 right-0 border-b border-white/5 bg-[#0e0e0ed9] py-4 px-6 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => handleNavClick(link.target)}
              className="block w-full text-left py-2 text-sm font-semibold text-gray-300 hover:text-primary transition-colors border-b border-white/5 pb-2"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => handleNavClick('reservation')}
              className="w-full py-2.5 rounded-full bg-primary hover:bg-primary-dark text-black font-bold text-center text-sm shadow-md"
            >
              Book A Table
            </button>
            {!isAuthenticated && (
              <button
                onClick={() => { setIsOpen(false); navigate('/admin/login'); }}
                className="w-full py-2 rounded-full border border-white/10 text-gray-400 font-semibold text-center text-xs hover:text-white"
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
