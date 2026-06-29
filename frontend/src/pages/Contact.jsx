import React, { useState } from 'react';
import { inquiriesAPI } from '../services/api.js';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!subject.trim()) newErrors.subject = 'Subject is required';
    if (!message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await inquiriesAPI.create({
        name,
        email,
        subject,
        message,
      });

      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-serif text-white tracking-tight">
            We Would Love To <span className="text-gold-gradient">Hear From You</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Have questions about catering, corporate bookings, hosting events, or feedback? Send us a message!
          </p>
        </div>

        {/* Contact Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Quick info boxes */}
          <div className="lg:col-span-4 space-y-6">
            <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary h-fit">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-1">Our Location</h4>
                <p className="text-xs text-gray-400 leading-normal">
                  102, Gourmet Street, Near City Clock Tower, Indore, Madhya Pradesh, Pin-452001
                </p>
              </div>
            </GlassCard>

            <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary h-fit">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-1">Call Booking / Delivery</h4>
                <p className="text-xs text-gray-400 font-mono">+91 95449 00459</p>
                <p className="text-xs text-gray-400 font-mono">+91 73124 56789</p>
              </div>
            </GlassCard>

            <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary h-fit">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-1">Email Support</h4>
                <p className="text-xs text-gray-400">hello@thehungryspot.com</p>
                <p className="text-xs text-gray-400">reservations@thehungryspot.com</p>
              </div>
            </GlassCard>

            <GlassCard hover={false} className="p-5 border border-white/5 bg-white/2 flex gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary h-fit">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-1">Cafe Timings</h4>
                <p className="text-xs text-gray-400 font-semibold">Monday - Sunday</p>
                <p className="text-[11px] text-gray-500">10:00 AM - 11:00 PM</p>
              </div>
            </GlassCard>
          </div>

          {/* Form box */}
          <div className="lg:col-span-8">
            <GlassCard hover={false} className="p-6 sm:p-8 bg-white/3 border border-white/5">
              <h3 className="text-xl font-bold font-serif text-white mb-6">Send Us A Message</h3>
              
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-emerald-400 animate-pulse" />
                  <h4 className="text-lg font-bold text-white font-serif">Message Sent Successfully!</h4>
                  <p className="text-xs text-gray-400 max-w-xs">
                    Thank you for reaching out. Our manager will reply to your registered email shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full p-3 rounded-xl bg-black/40 border text-sm text-white focus:outline-none focus:border-primary ${
                          errors.name ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <input
                        type="email"
                        placeholder="Your Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full p-3 rounded-xl bg-black/40 border text-sm text-white focus:outline-none focus:border-primary ${
                          errors.email ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={`w-full p-3 rounded-xl bg-black/40 border text-sm text-white focus:outline-none focus:border-primary ${
                        errors.subject ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <textarea
                      placeholder="Write your detailed inquiry or feedback message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className={`w-full p-3 rounded-xl bg-black/40 border text-sm text-white focus:outline-none focus:border-primary ${
                        errors.message ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-black text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {loading ? 'Sending Message...' : 'Send Message'}
                  </button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>

        {/* Map Integration Row */}
        <div className="mt-12 max-w-6xl mx-auto rounded-2xl overflow-hidden border border-white/5 shadow-2xl h-80 relative bg-zinc-900">
          {/* Dark themed styled Google Map frame */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117763.5566085189!2d75.79469578033621!3d22.723911681283624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b4106fd%3A0xe2048a016e494164!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(80%)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location Indore"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
