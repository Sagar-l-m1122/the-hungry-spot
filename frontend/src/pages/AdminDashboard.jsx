import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import {
  menuAPI,
  offersAPI,
  reservationAPI,
  reviewsAPI,
  inquiriesAPI,
  ordersAPI,
} from '../services/api.js';
import {
  LayoutDashboard,
  Utensils,
  Percent,
  CalendarCheck,
  MessageSquare,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  FileText,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';

const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('analytics');

  // Datasets
  const [menu, setMenu] = useState([]);
  const [offers, setOffers] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [orders, setOrders] = useState([]);

  // Modals & Form States
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [editingMenuItem, setEditingMenuItem] = useState(null);
  const [menuForm, setMenuForm] = useState({
    name: '',
    price: '',
    description: '',
    category: 'pizzas',
    image: '',
    isVeg: true,
    isAvailable: true
  });

  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);
  const [offerForm, setOfferForm] = useState({
    title: '',
    description: '',
    price: '',
    originalPrice: '',
    code: '',
    active: true,
    badge: 'Limited Offer',
    items: '' // comma-separated
  });

  // Page Load
  useEffect(() => {
    if (!admin) {
      navigate('/admin/login');
      return;
    }
    loadData();
  }, [admin]);

  const loadData = async () => {
    try {
      const menuData = await menuAPI.getAll();
      setMenu(menuData);

      const offersData = await offersAPI.getAll();
      setOffers(offersData);

      const resData = await reservationAPI.getAll();
      setReservations(resData);

      const reviewsData = await reviewsAPI.getAllAdmin();
      setReviews(reviewsData);

      const inqData = await inquiriesAPI.getAll();
      setInquiries(inqData);

      const ordersData = await ordersAPI.getAll();
      setOrders(ordersData);
    } catch (err) {
      console.error('Error loading admin dashboard datasets:', err);
    }
  };

  // --- MENU CRUD ---
  const handleOpenMenuModal = (item = null) => {
    if (item) {
      setEditingMenuItem(item);
      setMenuForm({
        name: item.name,
        price: item.price,
        description: item.description,
        category: item.category,
        image: item.image,
        isVeg: item.isVeg,
        isAvailable: item.isAvailable
      });
    } else {
      setEditingMenuItem(null);
      setMenuForm({
        name: '',
        price: '',
        description: '',
        category: 'pizzas',
        image: '',
        isVeg: true,
        isAvailable: true
      });
    }
    setMenuModalOpen(true);
  };

  const handleMenuSubmit = async (e) => {
    e.preventDefault();
    if (!menuForm.name || !menuForm.price) return;

    try {
      const payload = {
        ...menuForm,
        price: parseFloat(menuForm.price),
        image: menuForm.image || `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80`
      };

      if (editingMenuItem) {
        const id = editingMenuItem.id || editingMenuItem._id;
        const updated = await menuAPI.update(id, payload);
        setMenu(prev => prev.map(item => (item.id === id || item._id === id) ? updated : item));
      } else {
        const created = await menuAPI.create(payload);
        setMenu(prev => [...prev, created]);
      }
      setMenuModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteMenuItem = async (id) => {
    if (!window.confirm('Delete this menu item?')) return;
    try {
      await menuAPI.delete(id);
      setMenu(prev => prev.filter(item => item.id !== id && item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleMenuAvailability = async (item) => {
    try {
      const id = item.id || item._id;
      const updated = await menuAPI.update(id, { isAvailable: !item.isAvailable });
      setMenu(prev => prev.map(i => (i.id === id || i._id === id) ? updated : i));
    } catch (err) {
      console.error(err);
    }
  };

  // --- OFFERS CRUD ---
  const handleOpenOfferModal = (offer = null) => {
    if (offer) {
      setEditingOffer(offer);
      setOfferForm({
        title: offer.title,
        description: offer.description,
        price: offer.price,
        originalPrice: offer.originalPrice || '',
        code: offer.code || '',
        active: offer.active,
        badge: offer.badge,
        items: offer.items.join(', ')
      });
    } else {
      setEditingOffer(null);
      setOfferForm({
        title: '',
        description: '',
        price: '',
        originalPrice: '',
        code: '',
        active: true,
        badge: 'Limited Offer',
        items: ''
      });
    }
    setOfferModalOpen(true);
  };

  const handleOfferSubmit = async (e) => {
    e.preventDefault();
    if (!offerForm.title || !offerForm.price) return;

    try {
      const payload = {
        ...offerForm,
        price: parseFloat(offerForm.price),
        originalPrice: offerForm.originalPrice ? parseFloat(offerForm.originalPrice) : undefined,
        items: offerForm.items.split(',').map(i => i.trim()).filter(Boolean)
      };

      if (editingOffer) {
        const id = editingOffer.id || editingOffer._id;
        const updated = await offersAPI.update(id, payload);
        setOffers(prev => prev.map(o => (o.id === id || o._id === id) ? updated : o));
      } else {
        const created = await offersAPI.create(payload);
        setOffers(prev => [...prev, created]);
      }
      setOfferModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteOffer = async (id) => {
    if (!window.confirm('Delete this combo offer?')) return;
    try {
      await offersAPI.delete(id);
      setOffers(prev => prev.filter(o => o.id !== id && o._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // --- RESERVATIONS ACTIONS ---
  const handleUpdateReservationStatus = async (id, status) => {
    try {
      const updated = await reservationAPI.updateStatus(id, status);
      setReservations(prev => prev.map(r => (r.id === id || r._id === id) ? updated : r));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteReservation = async (id) => {
    if (!window.confirm('Remove this reservation record?')) return;
    try {
      await reservationAPI.delete(id);
      setReservations(prev => prev.filter(r => r.id !== id && r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // --- ORDERS ACTIONS ---
  const handleUpdateOrderStatus = async (id, status) => {
    try {
      const updated = await ordersAPI.updateStatus(id, status);
      setOrders(prev => prev.map(o => (o.id === id || o._id === id) ? updated : o));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm('Remove this order record from history?')) return;
    try {
      await ordersAPI.delete(id);
      setOrders(prev => prev.filter(o => o.id !== id && o._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // --- REVIEWS MODERATION ---
  const handleToggleReviewActive = async (item) => {
    try {
      const id = item.id || item._id;
      const updated = await reviewsAPI.updateStatus(id, !item.active);
      setReviews(prev => prev.map(r => (r.id === id || r._id === id) ? updated : r));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteReview = async (id) => {
    if (!window.confirm('Delete this customer review?')) return;
    try {
      await reviewsAPI.delete(id);
      setReviews(prev => prev.filter(r => r.id !== id && r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // --- INQUIRIES ACTIONS ---
  const handleMarkInquiryRead = async (id) => {
    try {
      const updated = await inquiriesAPI.markRead(id);
      setInquiries(prev => prev.map(i => (i.id === id || i._id === id) ? updated : i));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await inquiriesAPI.delete(id);
      setInquiries(prev => prev.filter(i => i.id !== id && i._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const getWhatsAppReservationLink = (r) => {
    let clean = r.mobile.replace(/\D/g, '');
    if (clean.length === 11 && clean.startsWith('0')) {
      clean = clean.substring(1);
    }
    const finalMobile = clean.startsWith('91') && clean.length > 10 ? clean : `91${clean}`;
    const text = `Hi ${r.name}, this is The Hungry Spot Café. We are writing to confirm your table reservation for ${r.guests} guests on ${r.date} at ${r.time}.`;
    return `https://wa.me/${finalMobile}?text=${encodeURIComponent(text)}`;
  };

  // Analytics helper calculations
  const totalCompletedSales = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length;
  const pendingReservationsCount = reservations.filter(r => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#070707] text-gray-300 flex flex-col md:flex-row">
      {/* Sidebar Panel */}
      <div className="w-full md:w-64 bg-[#0a0a0a] border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between p-6">
        <div>
          {/* Logo brand */}
          <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => navigate('/')}>
            <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
            <span className="text-md font-black font-serif tracking-tight text-white uppercase">
              Spot <span className="text-primary">Admin</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="space-y-1">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'analytics' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard View
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'orders' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              Orders Manager
              {pendingOrdersCount > 0 && (
                <span className="ml-auto w-5 h-5 rounded-full bg-primary text-black text-[10px] flex items-center justify-center font-black animate-pulse">
                  {pendingOrdersCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('menu')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'menu' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Utensils className="w-4 h-4" />
              Menu Manager
            </button>

            <button
              onClick={() => setActiveTab('offers')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'offers' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Percent className="w-4 h-4" />
              Combos & Offers
            </button>

            <button
              onClick={() => setActiveTab('reservations')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'reservations' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              Reservations
              {pendingReservationsCount > 0 && (
                <span className="ml-auto w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold">
                  {pendingReservationsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('inquiries')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'inquiries' ? 'bg-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Feedbacks & Reviews
              {inquiries.filter(i => !i.isRead).length > 0 && (
                <span className="ml-auto w-5 h-5 rounded-full bg-white/10 text-white text-[10px] flex items-center justify-center font-bold">
                  {inquiries.filter(i => !i.isRead).length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Footer logout */}
        <div className="pt-6 border-t border-white/5 mt-6 md:mt-0">
          <div className="text-xs text-gray-500 mb-3 truncate">Logged in as {admin?.username || 'Admin'}</div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen">
        
        {/* TAB: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black font-serif text-white tracking-tight">Admin Dashboard Control</h2>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Quick café analytics overview</p>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-primary/10 text-primary">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-2xl font-black text-white font-serif">{orders.length}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mt-0.5">Total Orders</span>
                </div>
              </GlassCard>

              <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-2xl font-black text-white font-serif">₹{totalCompletedSales}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mt-0.5">Completed Sales</span>
                </div>
              </GlassCard>

              <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-amber-500/10 text-amber-400">
                  <CalendarCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-2xl font-black text-white font-serif">{reservations.length}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mt-0.5">Reservations</span>
                </div>
              </GlassCard>

              <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-rose-500/10 text-rose-400">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-2xl font-black text-white font-serif">{pendingOrdersCount}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mt-0.5">Pending Orders</span>
                </div>
              </GlassCard>
            </div>

            {/* Split panel: recent bookings & orders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Orders */}
              <GlassCard hover={false} className="p-6 border border-white/5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold font-serif text-white">Recent Orders Received</h3>
                  <button onClick={() => setActiveTab('orders')} className="text-xs text-primary flex items-center gap-1">
                    Manage Orders <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {orders.slice(0, 4).map((o) => (
                    <div key={o.id || o._id} className="flex justify-between items-center p-3 rounded-lg bg-black/40 border border-white/5">
                      <div>
                        <h4 className="text-sm font-semibold text-white">{o.name}</h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">₹{o.totalAmount} • {o.orderType} • {o.items.length} items</p>
                      </div>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        o.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                        o.status === 'preparing' ? 'bg-primary/10 text-primary' :
                        o.status === 'cancelled' ? 'bg-rose-500/10 text-rose-400' :
                        'bg-amber-500/10 text-amber-400'
                      }`}>
                        {o.status}
                      </span>
                    </div>
                  ))}
                  {orders.length === 0 && <p className="text-xs text-gray-500 text-center py-6">No orders registered yet.</p>}
                </div>
              </GlassCard>

              {/* Recent bookings */}
              <GlassCard hover={false} className="p-6 border border-white/5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold font-serif text-white">Recent Table Bookings</h3>
                  <button onClick={() => setActiveTab('reservations')} className="text-xs text-primary flex items-center gap-1">
                    Bookings Panel <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {reservations.slice(0, 4).map((r) => (
                    <div key={r.id || r._id} className="flex justify-between items-center p-3 rounded-lg bg-black/40 border border-white/5">
                      <div>
                        <h4 className="text-sm font-semibold text-white">{r.name}</h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">{r.date} • {r.time} • {r.guests} guests</p>
                      </div>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        r.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' :
                        r.status === 'cancelled' ? 'bg-rose-500/10 text-rose-400' :
                        'bg-amber-500/10 text-amber-400'
                      }`}>
                        {r.status}
                      </span>
                    </div>
                  ))}
                  {reservations.length === 0 && <p className="text-xs text-gray-500 text-center py-6">No reservations log.</p>}
                </div>
              </GlassCard>
            </div>
          </div>
        )}

        {/* TAB: ORDERS MANAGER */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-black font-serif text-white tracking-tight">Order Management</h2>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Monitor and update customer WhatsApp orders</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {orders.map((o) => (
                <GlassCard key={o.id || o._id} hover={false} className="p-6 border border-white/5 flex flex-col md:flex-row justify-between gap-6 bg-white/2">
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-base font-bold text-white">{o.name}</span>
                      <span className="text-xs font-mono text-gray-400">({o.mobile})</span>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                        o.orderType === 'delivery' ? 'bg-blue-500/10 text-blue-400' : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {o.orderType === 'delivery' ? '🚚 Delivery' : '🛍️ Takeaway'}
                      </span>
                      <span className="text-[10px] text-gray-600 ml-auto md:ml-0">{new Date(o.createdAt).toLocaleString()}</span>
                    </div>

                    {o.orderType === 'delivery' && o.address && (
                      <p className="text-xs text-gray-400 bg-black/30 p-2 rounded border border-white/5">
                        Address: <span className="text-gray-300 font-medium">{o.address}</span>
                      </p>
                    )}

                    {/* Order items list */}
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Items Stack:</p>
                      <ul className="space-y-1">
                        {o.items.map((item, idx) => (
                          <li key={idx} className="text-xs text-gray-300 flex items-center justify-between max-w-md">
                            <span className="flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                              {item.name} <span className="text-gray-500">x{item.quantity}</span>
                            </span>
                            <span className="font-semibold">₹{item.price * item.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center justify-between md:justify-center md:items-end gap-4 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 min-w-[180px]">
                    <div className="text-left md:text-right">
                      <span className="text-xs text-gray-500 block mb-0.5">Total Amount</span>
                      <span className="text-xl font-bold text-primary font-serif">₹{o.totalAmount}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-end">
                      {o.status === 'pending' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(o.id || o._id, 'preparing')}
                          className="px-2.5 py-1.5 rounded bg-primary/10 hover:bg-primary text-primary hover:text-black text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Prepare
                        </button>
                      )}
                      {o.status === 'preparing' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(o.id || o._id, 'completed')}
                          className="px-2.5 py-1.5 rounded bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Complete
                        </button>
                      )}
                      {o.status !== 'completed' && o.status !== 'cancelled' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(o.id || o._id, 'cancelled')}
                          className="px-2.5 py-1.5 rounded bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteOrder(o.id || o._id)}
                        className="p-1.5 rounded bg-white/5 hover:bg-rose-500 hover:text-white text-gray-500 transition-colors cursor-pointer"
                        title="Delete Log"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              ))}
              {orders.length === 0 && (
                <div className="text-center py-20 text-gray-500 text-sm border border-white/5 rounded-2xl">
                  No orders logged yet. Customers place orders via checkout cart!
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: MENU MANAGER */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-black font-serif text-white tracking-tight">Menu Manager</h2>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Configure cafe dishes, photos and price edits</p>
              </div>
              <button
                onClick={() => handleOpenMenuModal()}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                Add Menu Item
              </button>
            </div>

            {/* Menu Items Table list */}
            <GlassCard hover={false} className="border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/2 text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <th className="p-4">Dish</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Veg/Non-Veg</th>
                      <th className="p-4">Availability</th>
                      <th className="p-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menu.map((item) => (
                      <tr key={item.id || item._id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                            <span className="font-bold text-white block truncate max-w-[160px]">{item.name}</span>
                          </div>
                        </td>
                        <td className="p-4 capitalize text-xs">{item.category}</td>
                        <td className="p-4 font-bold text-white font-serif">₹{item.price}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            item.isVeg ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          }`}>
                            {item.isVeg ? 'Veg' : 'Non-Veg'}
                          </span>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleMenuAvailability(item)}
                            className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                              item.isAvailable
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-gray-500/10 text-gray-500 border border-white/5'
                            }`}
                          >
                            {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex justify-center gap-3">
                            <button
                              onClick={() => handleOpenMenuModal(item)}
                              className="p-1.5 rounded bg-white/5 hover:bg-primary hover:text-black text-gray-400 transition-colors cursor-pointer"
                              title="Edit Item Details"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteMenuItem(item.id || item._id)}
                              className="p-1.5 rounded bg-white/5 hover:bg-rose-500 hover:text-white text-gray-500 transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>
        )}

        {/* TAB: OFFERS & COMBOS */}
        {activeTab === 'offers' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-black font-serif text-white tracking-tight">Combos & Offers</h2>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Manage special promotional discount combos</p>
              </div>
              <button
                onClick={() => handleOpenOfferModal()}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                Add Offer/Combo
              </button>
            </div>

            {/* Combos list card grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offers.map((o) => (
                <GlassCard key={o.id || o._id} hover={false} className="p-6 border border-white/5 relative flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="px-2 py-0.5 rounded bg-primary text-black text-[10px] font-black uppercase tracking-wider">
                        {o.badge}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        o.active ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-gray-500/10 text-gray-500 border-white/5'
                      }`}>
                        {o.active ? 'Active' : 'Disabled'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white font-serif">{o.title}</h3>
                    <p className="text-xs text-gray-400 mt-1 leading-normal">{o.description}</p>
                    
                    <div className="mt-3">
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Contents:</span>
                      <p className="text-xs text-gray-300 mt-0.5">{o.items.join(' • ')}</p>
                    </div>

                    {o.code && (
                      <div className="mt-2 text-xs bg-black/40 p-1.5 rounded w-fit border border-white/5">
                        Code: <span className="font-bold text-white">{o.code}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                    <div>
                      {o.originalPrice && <span className="text-xs text-gray-500 line-through block">₹{o.originalPrice}</span>}
                      <span className="text-xl font-bold text-primary font-serif">₹{o.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOpenOfferModal(o)}
                        className="p-2 rounded bg-white/5 hover:bg-primary hover:text-black text-gray-400 transition-colors cursor-pointer"
                        title="Edit Offer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteOffer(o.id || o._id)}
                        className="p-2 rounded bg-white/5 hover:bg-rose-500 hover:text-white text-gray-500 transition-colors cursor-pointer"
                        title="Delete Offer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* TAB: RESERVATIONS MANAGER */}
        {activeTab === 'reservations' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-black font-serif text-white tracking-tight">Table Bookings</h2>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Moderation panel for guest reservations</p>
            </div>

            <GlassCard hover={false} className="border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/2 text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <th className="p-4">Customer</th>
                      <th className="p-4">Contact</th>
                      <th className="p-4">Booking Details</th>
                      <th className="p-4">Special request</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((r) => (
                      <tr key={r.id || r._id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="p-4 font-bold text-white">{r.name}</td>
                        <td className="p-4 font-mono text-xs">{r.mobile}</td>
                        <td className="p-4 text-xs">
                          <div>Date: {r.date}</div>
                          <div className="mt-0.5">Time: {r.time}</div>
                          <div className="mt-0.5 text-primary font-bold">Guests: {r.guests}</div>
                        </td>
                        <td className="p-4 text-xs text-gray-400 max-w-[200px] truncate" title={r.request}>
                          {r.request || '-'}
                        </td>
                        <td className="p-4">
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                            r.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            r.status === 'cancelled' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                            'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex justify-center gap-2">
                            {r.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleUpdateReservationStatus(r.id || r._id, 'approved')}
                                  className="p-1.5 rounded bg-white/5 hover:bg-emerald-500 hover:text-black text-emerald-400 transition-colors cursor-pointer"
                                  title="Approve Reservation"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleUpdateReservationStatus(r.id || r._id, 'cancelled')}
                                  className="p-1.5 rounded bg-white/5 hover:bg-rose-500 hover:text-white text-rose-400 transition-colors cursor-pointer"
                                  title="Cancel Reservation"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            )}
                            <a
                              href={getWhatsAppReservationLink(r)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded bg-white/5 hover:bg-[#25d366] hover:text-white text-emerald-400 transition-colors cursor-pointer"
                              title="Contact/Confirm on WhatsApp"
                            >
                              <MessageSquare className="w-4 h-4" />
                            </a>
                            <button
                              onClick={() => handleDeleteReservation(r.id || r._id)}
                              className="p-1.5 rounded bg-white/5 hover:bg-rose-500 hover:text-white text-gray-500 transition-colors cursor-pointer"
                              title="Delete Record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {reservations.length === 0 && (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-gray-500 text-xs">
                          No table booking requests in logs.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>
        )}

        {/* TAB: INBOX & FEEDBACK */}
        {activeTab === 'inquiries' && (
          <div className="space-y-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-black font-serif text-white tracking-tight">Feedbacks & Inbox</h2>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Moderate customer inquiries and reviews</p>
              </div>

              {/* Inquiries inbox */}
              <GlassCard hover={false} className="border border-white/5 p-6 space-y-4">
                <h3 className="text-lg font-bold font-serif text-white">Contact Us Inquiries</h3>
                
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div key={inq.id || inq._id} className={`p-4 rounded-xl border flex flex-col sm:flex-row justify-between gap-4 ${
                      inq.isRead ? 'bg-black/20 border-white/5 opacity-75' : 'bg-white/3 border-primary/20 shadow-md'
                    }`}>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{inq.name}</span>
                          <span className="text-[10px] text-gray-500 font-mono">({inq.email})</span>
                          {!inq.isRead && (
                            <span className="px-2 py-0.5 rounded bg-primary text-black text-[8px] font-black uppercase">
                              New
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-primary font-semibold">{inq.subject}</p>
                        <p className="text-xs text-gray-400 leading-relaxed pt-1">{inq.message}</p>
                        <p className="text-[10px] text-gray-600">{new Date(inq.createdAt).toLocaleString()}</p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0">
                        <div className="flex gap-2">
                          {!inq.isRead && (
                            <button
                              onClick={() => handleMarkInquiryRead(inq.id || inq._id)}
                              className="p-1.5 rounded bg-white/5 hover:bg-emerald-500 hover:text-black text-gray-400 transition-colors cursor-pointer"
                              title="Mark as Read"
                            >
                              <Check className="w-4.5 h-4.5" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteInquiry(inq.id || inq._id)}
                            className="p-1.5 rounded bg-white/5 hover:bg-rose-500 hover:text-white text-gray-500 transition-colors cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {inquiries.length === 0 && <p className="text-xs text-gray-500 text-center py-6">Inquiries inbox is clean!</p>}
                </div>
              </GlassCard>

              {/* Reviews moderation */}
              <GlassCard hover={false} className="border border-white/5 p-6 space-y-4">
                <h3 className="text-lg font-bold font-serif text-white">Moderate Customer Reviews</h3>

                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div key={rev.id || rev._id} className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex gap-3 items-start">
                        <img src={rev.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-white/10" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{rev.name}</span>
                            <span className="text-xs text-primary font-serif">★ {rev.rating}</span>
                          </div>
                          <p className="text-xs text-gray-400 leading-normal mt-1 italic font-serif">"{rev.comment}"</p>
                        </div>
                      </div>

                      <div className="flex gap-2 self-end sm:self-auto">
                        <button
                          onClick={() => handleToggleReviewActive(rev)}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                            rev.active
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/25'
                              : 'bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25'
                          }`}
                        >
                          {rev.active ? 'Showing' : 'Hidden'}
                        </button>
                        <button
                          onClick={() => handleDeleteReview(rev.id || rev._id)}
                          className="p-1.5 rounded bg-white/5 hover:bg-rose-500 hover:text-white text-gray-500 transition-colors cursor-pointer"
                          title="Delete Review"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {reviews.length === 0 && <p className="text-xs text-gray-500 text-center py-6">No reviews submitted.</p>}
                </div>
              </GlassCard>
            </div>
          </div>
        )}
      </div>

      {/* --- FORM MODALS --- */}
      {/* Menu item modal */}
      {menuModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <GlassCard hover={false} className="w-full max-w-lg p-6 bg-zinc-950 border border-white/10 shadow-2xl relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setMenuModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold font-serif text-white mb-6">
              {editingMenuItem ? 'Edit Menu Item' : 'Add New Menu Item'}
            </h3>

            <form onSubmit={handleMenuSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Dish Name</label>
                  <input
                    type="text"
                    required
                    value={menuForm.name}
                    onChange={e => setMenuForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={menuForm.price}
                    onChange={e => setMenuForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary font-serif font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  required
                  value={menuForm.description}
                  onChange={e => setMenuForm(prev => ({ ...prev, description: e.target.value }))}
                  rows={2}
                  className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={menuForm.category}
                    onChange={e => setMenuForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary capitalize"
                  >
                    {['pizzas', 'burgers', 'sandwiches', 'snacks', 'continental', 'specials', 'beverages', 'desserts'].map(cat => (
                      <option key={cat} value={cat} className="bg-zinc-950 text-white capitalize">{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Image URL</label>
                  <input
                    type="text"
                    value={menuForm.image}
                    placeholder="Unsplash/Direct image link"
                    onChange={e => setMenuForm(prev => ({ ...prev, image: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={menuForm.isVeg}
                    onChange={e => setMenuForm(prev => ({ ...prev, isVeg: e.target.checked }))}
                    className="rounded bg-black border-white/10 text-primary focus:ring-0 w-4 h-4"
                  />
                  🟢 Vegetarian Dish
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={menuForm.isAvailable}
                    onChange={e => setMenuForm(prev => ({ ...prev, isAvailable: e.target.checked }))}
                    className="rounded bg-black border-white/10 text-primary focus:ring-0 w-4 h-4"
                  />
                  📦 In Stock / Available
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary hover:bg-primary-dark text-black font-black text-xs uppercase tracking-wider transition-colors cursor-pointer mt-4"
              >
                {editingMenuItem ? 'Save Changes' : 'Create Menu Dish'}
              </button>
            </form>
          </GlassCard>
        </div>
      )}

      {/* Offer modal */}
      {offerModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <GlassCard hover={false} className="w-full max-w-lg p-6 bg-zinc-950 border border-white/10 shadow-2xl relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setOfferModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold font-serif text-white mb-6">
              {editingOffer ? 'Edit Combo Offer' : 'Add New Combo Offer'}
            </h3>

            <form onSubmit={handleOfferSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Combo Title</label>
                  <input
                    type="text"
                    required
                    value={offerForm.title}
                    onChange={e => setOfferForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Badge tag</label>
                  <input
                    type="text"
                    value={offerForm.badge}
                    placeholder="e.g. 1+1 Offer"
                    onChange={e => setOfferForm(prev => ({ ...prev, badge: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  required
                  value={offerForm.description}
                  onChange={e => setOfferForm(prev => ({ ...prev, description: e.target.value }))}
                  rows={2}
                  className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Combo Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={offerForm.price}
                    onChange={e => setOfferForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary font-serif font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={offerForm.originalPrice}
                    onChange={e => setOfferForm(prev => ({ ...prev, originalPrice: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary font-serif"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Coupon Code</label>
                  <input
                    type="text"
                    value={offerForm.code}
                    onChange={e => setOfferForm(prev => ({ ...prev, code: e.target.value }))}
                    className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-primary font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Included items list (comma-separated)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2 Pizzas, Fries, 2 Cokes"
                  value={offerForm.items}
                  onChange={e => setOfferForm(prev => ({ ...prev, items: e.target.value }))}
                  className="w-full p-2.5 rounded bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-primary"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={offerForm.active}
                    onChange={e => setOfferForm(prev => ({ ...prev, active: e.target.checked }))}
                    className="rounded bg-black border-white/10 text-primary focus:ring-0 w-4 h-4"
                  />
                  🟢 Combo is Active and visible
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary hover:bg-primary-dark text-black font-black text-xs uppercase tracking-wider transition-colors cursor-pointer mt-4"
              >
                {editingOffer ? 'Save Changes' : 'Create Offer Combo'}
              </button>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
