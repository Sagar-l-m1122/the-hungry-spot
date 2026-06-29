import React, { useState } from 'react';
import { reservationAPI } from '../services/api.js';
import { Calendar, Users, Clock, MessageSquare, Landmark, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';

const Reservation = () => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [request, setRequest] = useState('');
  const [zone, setZone] = useState('indoor'); // indoor, terrace, lounge
  
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState({});

  const zones = [
    { id: 'indoor', name: '🛋️ Indoor Lounge', desc: 'Premium seating, air-conditioned' },
    { id: 'terrace', name: '🌌 Rooftop Terrace', desc: 'Beautiful night sky views' },
    { id: 'lounge', name: '☕ Quiet Corner', desc: 'Perfect for working or dating' },
  ];

  // Prevent selecting past dates
  const todayDateStr = new Date().toISOString().split('T')[0];

  const handleBooking = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!mobile.trim()) newErrors.mobile = 'Mobile number is required';
    if (!date) newErrors.date = 'Date is required';
    if (!time) newErrors.time = 'Time is required';

    // Validate opening hours (10 AM to 11 PM)
    if (time) {
      const hour = parseInt(time.split(':')[0], 10);
      if (hour < 10 || hour >= 23) {
        newErrors.time = 'Table bookings are only available between 10:00 AM and 11:00 PM';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await reservationAPI.create({
        name,
        mobile,
        guests: parseInt(guests, 10),
        date,
        time,
        request: `[Zone: ${zone}] ${request}`.trim(),
      });
      
      setConfirmed(true);
      setErrors({});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setMobile('');
    setGuests(2);
    setDate('');
    setTime('');
    setRequest('');
    setZone('indoor');
    setConfirmed(false);
  };

  return (
    <section id="reservation" className="py-24 bg-[#0e0e0e] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0e0e0e] to-[#0a0a0a] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Reservation
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-serif text-white tracking-tight">
            Reserve Your <span className="text-gold-gradient">Premium Table</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Avoid waiting in line. Secure your favorite spot in our café for a business meeting, family dinner, or romantic date.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-serif text-white">Select Your Seating Ambiance</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Choose a dining zone that suits your mood. We have special setups for couples, large family gatherings, and remote work sessions.
              </p>

              {/* Zones selections */}
              <div className="space-y-3">
                {zones.map((z) => (
                  <div
                    key={z.id}
                    onClick={() => setZone(z.id)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                      zone === z.id
                        ? 'bg-primary/10 border-primary text-white'
                        : 'bg-white/2 border-white/5 text-gray-400 hover:border-white/10'
                    }`}
                  >
                    <h4 className="font-bold text-sm text-white">{z.name}</h4>
                    <p className="text-[11px] mt-0.5 text-gray-400">{z.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Availabilities indicator */}
            <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-400 flex items-start gap-3">
              <span className="relative flex h-2 w-2 mt-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <div>
                <span className="font-bold">Live Status:</span> Slots are filling up fast for tonight! Reserve soon. No booking fee required.
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <GlassCard hover={false} className="h-full p-6 sm:p-8 bg-white/3 border border-white/5">
              {confirmed ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-12 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
                  <h3 className="text-2xl font-bold font-serif text-white">Table Booking Requested!</h3>
                  <p className="text-gray-400 text-xs max-w-sm">
                    Hi {name}, we have received your request for **{guests} guests** on **{date}** at **{time}** ({zone} zone). We will call you at **{mobile}** shortly to confirm.
                  </p>
                  <button
                    onClick={resetForm}
                    className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer mt-4"
                  >
                    Book Another Table
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Aniket Verma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full p-3 rounded-xl bg-black/40 border text-sm text-white focus:outline-none focus:border-primary ${
                          errors.name ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="e.g. 98765 43210"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className={`w-full p-3 rounded-xl bg-black/40 border text-sm text-white focus:outline-none focus:border-primary ${
                          errors.mobile ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Guests Count</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                          <Users className="w-4 h-4" />
                        </span>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary appearance-none"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                            <option key={num} value={num} className="bg-[#121212] text-white">
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Select Date</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                          <Calendar className="w-4 h-4" />
                        </span>
                        <input
                          type="date"
                          min={todayDateStr}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className={`w-full bg-black/40 border rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary ${
                            errors.date ? 'border-red-500' : 'border-white/10'
                          }`}
                        />
                      </div>
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Select Time</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                          <Clock className="w-4 h-4" />
                        </span>
                        <input
                          type="time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className={`w-full bg-black/40 border rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary ${
                            errors.time ? 'border-red-500' : 'border-white/10'
                          }`}
                        />
                      </div>
                      {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Special Requests (Optional)</label>
                    <div className="relative">
                      <span className="absolute top-3.5 left-3.5 text-gray-500">
                        <MessageSquare className="w-4 h-4" />
                      </span>
                      <textarea
                        placeholder="e.g. Need a birthday cake decoration, high chair for kids, candle light set-up..."
                        value={request}
                        onChange={(e) => setRequest(e.target.value)}
                        rows={2}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-black text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.01] active:scale-95 shadow-md shadow-primary/10 cursor-pointer"
                  >
                    {loading ? 'Processing Booking...' : 'Request My Table Slot'}
                  </button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
