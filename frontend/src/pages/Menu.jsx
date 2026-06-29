import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';
import { menuAPI } from '../services/api.js';
import { Search, Heart, Plus, Leaf, Star, Sparkles } from 'lucide-react';
import { SkeletonGrid } from '../components/SkeletonLoader.jsx';

const Menu = () => {
  const { addToCart, cartItems } = useCart();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [addedItemName, setAddedItemName] = useState(null);

  const categories = [
    { id: 'pizzas', name: '🍕 Pizzas' },
    { id: 'burgers', name: '🍔 Burgers' },
    { id: 'sandwiches', name: '🥪 Sandwiches' },
    { id: 'snacks', name: '🍟 Snacks' },
    { id: 'continental', name: '🍝 Continental' },
    { id: 'specials', name: '🍗 Specials' },
    { id: 'beverages', name: '🥤 Drinks' },
    { id: 'desserts', name: '🍰 Desserts' },
  ];

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await menuAPI.getAll();
        setMenuItems(data);
      } catch (err) {
        console.error('Error fetching menu:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();

    const savedFavorites = localStorage.getItem('ths_favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const toggleFavorite = (itemId, e) => {
    e.stopPropagation();
    let updated;
    if (favorites.includes(itemId)) {
      updated = favorites.filter((id) => id !== itemId);
    } else {
      updated = [...favorites, itemId];
    }
    setFavorites(updated);
    localStorage.setItem('ths_favorites', JSON.stringify(updated));
  };

  const handleAddToCartClick = (item) => {
    addToCart(item);
    setAddedItemName(item.name);
    setTimeout(() => setAddedItemName(null), 1500);
  };

  const handleCategoryScroll = (targetId) => {
    setActiveCategory(targetId);
    const element = document.getElementById(`cat_${targetId}`);
    if (element) {
      const offset = 100; // offset for sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Group menu items by category
  const getGroupedItems = () => {
    const grouped = {};
    categories.forEach(cat => {
      grouped[cat.id] = [];
    });

    menuItems.forEach(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesVeg = !vegOnly || item.isVeg;
      const matchesAvailable = item.isAvailable;

      if (matchesSearch && matchesVeg && matchesAvailable) {
        if (grouped[item.category]) {
          grouped[item.category].push(item);
        }
      }
    });

    return grouped;
  };

  const groupedMenu = getGroupedItems();
  const totalFound = Object.values(groupedMenu).reduce((acc, list) => acc + list.length, 0);

  return (
    <section id="menu" className="py-24 bg-[#0e0e0e] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0e0e0e] to-[#0a0a0a] pointer-events-none" />

      {/* Added Toast Notification */}
      <AnimatePresence>
        {addedItemName && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-emerald-500 text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-500/25"
          >
            <Sparkles className="w-4 h-4" />
            Added {addedItemName} to Cart!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Swiggy Vibe Menu
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-serif text-white tracking-tight">
            The Hungry Spot <span className="text-gold-gradient">Food Station</span>
          </h2>
          <p className="text-gray-400 mt-2 text-xs leading-relaxed">
            Order delicious pizzas, burgers, shakes, and fast food options. Stacked and scrolled in Zomato & Swiggy layout.
          </p>
        </div>

        {/* Sticky Filters & Category Bar */}
        <div className="sticky top-[60px] z-30 bg-[#0e0e0ed9] backdrop-blur-md border border-white/5 p-4 rounded-2xl mb-8 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search */}
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search food items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-full py-2 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-primary placeholder:text-gray-500 transition-all"
              />
            </div>

            {/* Veg Switch */}
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block" />
                Veg Only
              </span>
              <button
                onClick={() => setVegOnly(!vegOnly)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${
                  vegOnly ? 'bg-emerald-500' : 'bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                    vegOnly ? 'translate-x-4' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Sticky Categories Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none select-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryScroll(cat.id)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-primary text-black scale-105 shadow-md shadow-primary/10'
                    : 'bg-white/2 border border-white/5 text-gray-400 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Listings */}
        {loading ? (
          <SkeletonGrid count={3} />
        ) : totalFound === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h3 className="text-lg font-bold text-gray-400">No items match your filters</h3>
            <p className="text-xs text-gray-600 mt-1">Reset your searches or toggle off Veg Only.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {categories.map((cat) => {
              const items = groupedMenu[cat.id] || [];
              if (items.length === 0) return null;

              return (
                <div key={cat.id} id={`cat_${cat.id}`} className="space-y-4 pt-4 border-b border-white/5 pb-8 last:border-b-0">
                  {/* Category Title Heading */}
                  <h3 className="text-xl font-black font-serif text-white flex items-center gap-2">
                    {cat.name}
                    <span className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded-full font-bold">
                      {items.length}
                    </span>
                  </h3>

                  {/* Swiggy/Zomato Vertical list of items */}
                  <div className="space-y-6">
                    {items.map((item) => {
                      const isFav = favorites.includes(item.id || item._id);
                      return (
                        <div
                          key={item.id || item._id}
                          className="flex justify-between items-stretch py-5 gap-4 border-b border-white/5 last:border-b-0 hover:bg-white/1 rounded-xl p-3 transition-colors"
                        >
                          {/* Left: Food description & details */}
                          <div className="flex-1 flex flex-col justify-between space-y-2">
                            <div>
                              {/* Veg indicator badge */}
                              <div className="flex items-center gap-2 mb-1.5">
                                <span className={`w-4 h-4 border flex items-center justify-center rounded-sm ${
                                  item.isVeg ? 'border-emerald-500' : 'border-rose-500'
                                }`}>
                                  <span className={`w-2 h-2 rounded-full ${
                                    item.isVeg ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
                                  }`} />
                                </span>
                                {item.isVeg ? (
                                  <span className="text-[9px] font-black tracking-widest text-emerald-500 uppercase">VEG</span>
                                ) : (
                                  <span className="text-[9px] font-black tracking-widest text-rose-500 uppercase">NON-VEG</span>
                                )}
                              </div>

                              <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">{item.name}</h4>
                              <p className="text-sm font-extrabold text-primary font-serif mt-0.5">₹{item.price}</p>
                              
                              <p className="text-xs text-gray-400 mt-2 leading-relaxed line-clamp-2 sm:line-clamp-none max-w-xl">
                                {item.description}
                              </p>
                            </div>

                            {/* Favorite Button */}
                            <button
                              onClick={(e) => toggleFavorite(item.id || item._id, e)}
                              className="text-xs text-gray-500 hover:text-red-400 transition-colors flex items-center gap-1.5 w-fit"
                            >
                              <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-red-400 text-red-400' : ''}`} />
                              <span>{isFav ? 'Added to Faves' : 'Favorite'}</span>
                            </button>
                          </div>

                          {/* Right: Food Image & Clean Floating ADD Button */}
                          <div className="relative w-28 sm:w-32 h-28 sm:h-32 flex-shrink-0">
                            <img
                              src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80'}
                              alt={item.name}
                              className="w-full h-full object-cover rounded-xl border border-white/10"
                            />
                            
                            {/* ADD Button overlay */}
                            <div className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-[80%]">
                              <button
                                onClick={() => handleAddToCartClick(item)}
                                className="w-full bg-[#121212] hover:bg-primary border border-white/15 hover:border-transparent text-primary hover:text-black font-black py-1.5 px-3 rounded-lg text-[10px] uppercase tracking-wider shadow-lg shadow-black/80 transition-all flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                                Add
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
