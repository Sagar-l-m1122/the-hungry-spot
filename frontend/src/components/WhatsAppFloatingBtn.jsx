import React, { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { ShoppingBag, X, Plus, Minus, Trash2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppFloatingBtn = () => {
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart, checkoutWhatsApp } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [orderType, setOrderType] = useState('takeaway'); // takeaway or delivery
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState({});

  const handleCheckout = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!mobile.trim()) newErrors.mobile = 'Mobile number is required';
    if (orderType === 'delivery' && !address.trim()) newErrors.address = 'Address is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    checkoutWhatsApp({ name, mobile, orderType, address });
    setIsOpen(false);
    // Reset form
    setName('');
    setMobile('');
    setAddress('');
    setErrors({});
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex items-center justify-center w-16 h-16 rounded-full bg-primary hover:bg-primary-dark text-black shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse-glow"
        >
          <ShoppingBag className="w-7 h-7" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white border-2 border-[#0a0a0a]">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Cart & Checkout Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Drawer Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0e0e0e] border-l border-white/5 shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="text-primary w-6 h-6" />
                  <h2 className="text-xl font-bold font-serif text-white">Your Cart</h2>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">
                    {cartCount} items
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <ShoppingBag className="w-16 h-16 text-gray-600 mb-4" />
                    <p className="text-gray-400 font-semibold mb-1">Your cart is empty</p>
                    <p className="text-sm text-gray-500">Go add some delicious food from the menu!</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id || item._id}
                      className="flex gap-4 p-3 rounded-xl bg-white/3 border border-white/5 items-center justify-between"
                    >
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80'}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          <h4 className="text-sm font-semibold text-white truncate">{item.name}</h4>
                        </div>
                        <p className="text-xs text-gray-400">₹{item.price} each</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id || item._id, -1)}
                            className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-semibold text-white w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id || item._id, 1)}
                            className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end gap-2">
                        <span className="text-sm font-bold text-white">₹{item.price * item.quantity}</span>
                        <button
                          onClick={() => removeFromCart(item.id || item._id)}
                          className="p-1 text-gray-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Checkout Form Section */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-white/5 bg-[#0a0a0a]">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-400 font-semibold">Subtotal</span>
                    <span className="text-xl font-black text-primary">₹{cartTotal}</span>
                  </div>

                  <form onSubmit={handleCheckout} className="space-y-3">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full p-2.5 rounded-lg bg-white/5 border text-sm text-white focus:outline-none focus:border-primary ${
                          errors.name ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className={`w-full p-2.5 rounded-lg bg-white/5 border text-sm text-white focus:outline-none focus:border-primary ${
                          errors.mobile ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
                    </div>

                    <div className="flex gap-2 p-1 bg-white/3 rounded-lg border border-white/5">
                      <button
                        type="button"
                        onClick={() => setOrderType('takeaway')}
                        className={`flex-1 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all ${
                          orderType === 'takeaway' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        🛍️ Takeaway
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderType('delivery')}
                        className={`flex-1 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all ${
                          orderType === 'delivery' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        🚚 Delivery
                      </button>
                    </div>

                    {orderType === 'delivery' && (
                      <div>
                        <textarea
                          placeholder="Delivery Address"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          rows={2}
                          className={`w-full p-2.5 rounded-lg bg-white/5 border text-sm text-white focus:outline-none focus:border-primary ${
                            errors.address ? 'border-red-500' : 'border-white/10'
                          }`}
                        />
                        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25d366] hover:bg-[#20ba5a] text-white font-bold transition-all shadow-lg hover:shadow-emerald-500/10 hover:scale-[1.02] cursor-pointer mt-4"
                    >
                      <Send className="w-5 h-5" />
                      Place Order on WhatsApp
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default WhatsAppFloatingBtn;
