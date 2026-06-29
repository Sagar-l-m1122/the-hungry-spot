import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';
import { offersAPI } from '../services/api.js';
import { Gift, Copy, ShoppingBag, Check } from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';

const Specials = () => {
  const { addToCart } = useCart();
  const [combos, setCombos] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const data = await offersAPI.getAll();
        setCombos(data.filter(o => o.active));
      } catch (err) {
        console.error('Error fetching offers:', err);
      }
    };
    fetchOffers();
  }, []);

  const handleCopyCode = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddComboToCart = (combo) => {
    // Treat the combo as a single food item with price
    addToCart({
      id: combo.id || combo._id,
      name: combo.title,
      price: combo.price,
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80', // Default kitchen combo visual
      isVeg: !combo.title.toLowerCase().includes('chicken'),
      quantity: 1
    });
  };

  return (
    <section id="combos" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Hot Deals
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-serif text-white tracking-tight">
            Special Combos & <br />
            <span className="text-gold-gradient">Weekend Offers</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Order our curated feast combinations to enjoy your favorite items together at heavily discounted prices.
          </p>
        </div>

        {/* Combos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {combos.map((combo) => (
            <GlassCard
              key={combo.id || combo._id}
              hover={false}
              className="relative p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6 border border-white/5 bg-gradient-to-br from-white/5 to-white/0"
            >
              {/* Left Column: Details */}
              <div className="flex-1 space-y-4">
                {/* Promo Badge */}
                <div className="inline-block px-2.5 py-1 rounded bg-primary text-black text-[10px] font-black tracking-widest uppercase">
                  {combo.badge || 'COMBO OFFER'}
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white font-serif tracking-tight">{combo.title}</h3>
                  <p className="text-gray-400 text-xs mt-1.5 leading-relaxed">{combo.description}</p>
                </div>

                {/* Items included list */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-gray-300 uppercase tracking-wide">What's Inside:</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {combo.items.map((itm, i) => (
                      <li key={i} className="text-xs text-gray-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {itm}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Promo Code Copy bar */}
                {combo.code && (
                  <div className="inline-flex items-center gap-3 p-2 rounded-lg bg-black/50 border border-white/10 text-xs">
                    <span className="text-gray-400">Coupon Code:</span>
                    <span className="font-bold text-white tracking-wider select-all">{combo.code}</span>
                    <button
                      onClick={() => handleCopyCode(combo.code, combo.id || combo._id)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-primary transition-colors cursor-pointer"
                      title="Copy Coupon Code"
                    >
                      {copiedId === (combo.id || combo._id) ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Pricing & Call to Action */}
              <div className="flex flex-row md:flex-col items-center justify-between md:justify-center md:items-end gap-4 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
                <div className="text-left md:text-right">
                  {combo.originalPrice && (
                    <span className="text-xs text-gray-500 line-through block mb-0.5">
                      Original: ₹{combo.originalPrice}
                    </span>
                  )}
                  <span className="text-2xl md:text-3xl font-black text-primary font-serif">
                    ₹{combo.price}
                  </span>
                </div>

                <button
                  onClick={() => handleAddComboToCart(combo)}
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-primary hover:bg-primary-dark text-black font-black text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-primary/10 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order Deal
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Promo Notice */}
        <div className="mt-12 text-center text-xs text-gray-500 max-w-md mx-auto">
          ⚠️ *All festival and weekend offers are valid only for dynamic direct orders. Discounts cannot be clubbed with other pre-existing offers.*
        </div>
      </div>
    </section>
  );
};

export default Specials;
