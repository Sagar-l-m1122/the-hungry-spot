import React, { createContext, useContext, useState, useEffect } from 'react';
import { ordersAPI } from '../services/api.js';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('ths_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        setCartItems([]);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    localStorage.setItem('ths_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === item.id || i._id === item._id);
      if (existing) {
        return prevItems.map((i) =>
          (i.id === item.id || i._id === item._id) ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((i) => i.id !== id && i._id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCartItems((prevItems) =>
      prevItems
        .map((i) => {
          if (i.id === id || i._id === id) {
            const newQty = i.quantity + amount;
            return { ...i, quantity: newQty };
          }
          return i;
        })
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const checkoutWhatsApp = async (details) => {
    const { name, mobile, orderType, address } = details;
    
    // Save order details to database/localStorage first
    try {
      await ordersAPI.create({
        name,
        mobile,
        orderType,
        address: orderType === 'delivery' ? address : '',
        items: cartItems.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          isVeg: item.isVeg
        })),
        totalAmount: cartTotal
      });
    } catch (err) {
      console.error('Failed to create order record:', err);
    }
    const whatsappNumber = '919544900459'; // Cafe WhatsApp number

    let message = `*NEW ORDER FROM THE HUNGRY SPOT* 🍔☕\n`;
    message += `----------------------------------\n`;
    message += `*Customer Details*:\n`;
    message += `• Name: ${name}\n`;
    message += `• Mobile: ${mobile}\n`;
    message += `• Type: ${orderType === 'delivery' ? '🚚 Delivery' : '🛍️ Takeaway'}\n`;
    if (orderType === 'delivery' && address) {
      message += `• Address: ${address}\n`;
    }
    message += `----------------------------------\n`;
    message += `*Items Ordered*:\n`;

    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}) x ${item.quantity} - ₹${item.price * item.quantity}\n`;
    });

    message += `----------------------------------\n`;
    message += `*Grand Total: ₹${cartTotal}*\n`;
    message += `----------------------------------\n`;
    message += `Thank you for ordering with us! Fresh Food • Great Taste • Good Vibes`;

    const encodedText = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    
    // Open WhatsApp link in new tab
    window.open(whatsappLink, '_blank');
    
    // Clear cart after checkout
    clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        checkoutWhatsApp,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
