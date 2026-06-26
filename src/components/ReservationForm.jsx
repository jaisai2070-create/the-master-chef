import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Phone, Mail, Clock, Users, FileText, Sparkles, CheckCircle } from 'lucide-react';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    date: '',
    time: '07:00 PM',
    guests: '2 Guests',
    requests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const timeSlots = [
    '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM',
    '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM'
  ];

  const guestOptions = [
    '1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests',
    '6 Guests', '7 Guests', '8 Guests', '9 Guests', '10+ Guests'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate luxury API booking delay
    setTimeout(() => {
      const randomRef = 'MCR-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(randomRef);
      setLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="reservation" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-luxury-green/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase block mb-3">
            Secure Your Table
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-4">
            Private Desk <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-glow-gold">Reservations</span>
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <div className="h-[1px] w-12 bg-luxury-gold/40" />
            <Sparkles size={14} className="text-luxury-gold" />
            <div className="h-[1px] w-12 bg-luxury-gold/40" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="booking-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-3xl p-8 md:p-12 shadow-2xl border border-luxury-gold/20"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name Input */}
                  <div className="relative">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 font-semibold mb-2 block">
                      Full Name
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-luxury-gold/65">
                        <User size={16} />
                      </span>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Shanmuk Shahith"
                        className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Mobile Number Input */}
                  <div className="relative">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 font-semibold mb-2 block">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-luxury-gold/65">
                        <Phone size={16} />
                      </span>
                      <input
                        type="tel"
                        name="mobile"
                        required
                        value={formData.mobile}
                        onChange={handleInputChange}
                        placeholder="81434 43143"
                        className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 font-semibold mb-2 block">
                      Email Address
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-luxury-gold/65">
                        <Mail size={16} />
                      </span>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="shahith@gmail.com"
                        className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Date Input */}
                  <div className="relative">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 font-semibold mb-2 block">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-luxury-gold/65 pointer-events-none">
                        <Calendar size={16} />
                      </span>
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none transition-all duration-300 [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  {/* Time Selector */}
                  <div className="relative">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 font-semibold mb-2 block">
                      Dining Hour
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-luxury-gold/65 pointer-events-none">
                        <Clock size={16} />
                      </span>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none transition-all duration-300 appearance-none font-sans"
                      >
                        {timeSlots.map(slot => (
                          <option key={slot} value={slot} className="bg-luxury-black text-white">{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Number of Guests Selector */}
                  <div className="relative">
                    <label className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 font-semibold mb-2 block">
                      Number of Guests
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-luxury-gold/65 pointer-events-none">
                        <Users size={16} />
                      </span>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none transition-all duration-300 appearance-none font-sans"
                      >
                        {guestOptions.map(option => (
                          <option key={option} value={option} className="bg-luxury-black text-white">{option}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                </div>

                {/* Special Requests */}
                <div className="relative">
                  <label className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 font-semibold mb-2 block">
                    Special Gastronomic Notes / Requests
                  </label>
                  <div className="relative">
                    <span className="absolute top-3 left-4 text-luxury-gold/65">
                      <FileText size={16} />
                    </span>
                    <textarea
                      name="requests"
                      rows="4"
                      value={formData.requests}
                      onChange={handleInputChange}
                      placeholder="Dietary requests, table preferences, or special celebrations (e.g. Anniversary private dining booth)"
                      className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-all duration-300 resize-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center space-x-2 bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black font-semibold px-12 py-4 rounded-full uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-xl shadow-luxury-gold/20 disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Sparkles size={14} />
                        <span>Reserve Table</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            <motion.div
              key="booking-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="glass-panel rounded-3xl p-8 md:p-12 shadow-2xl border border-luxury-gold/40 text-center relative overflow-hidden max-w-2xl mx-auto"
            >
              {/* Gold light shimmer */}
              <div className="absolute top-0 inset-x-0 h-1 gold-shimmer" />

              <div className="flex flex-col items-center">
                <CheckCircle size={56} className="text-luxury-gold mb-6 animate-bounce" />
                <h3 className="font-serif text-3xl font-bold text-white mb-2">Reservation Secured</h3>
                <span className="text-[10px] uppercase font-sans tracking-[0.3em] font-semibold text-luxury-gold mb-8 block">
                  Reference: {bookingRef}
                </span>

                <div className="w-full border-t border-b border-white/10 py-6 mb-8 text-left space-y-3 font-sans text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Guest Name:</span>
                    <span className="font-semibold text-white">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Mobile Number:</span>
                    <span className="font-semibold text-white">{formData.mobile}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Date & Hour:</span>
                    <span className="font-semibold text-white">{formData.date} at {formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Number of Guests:</span>
                    <span className="font-semibold text-white">{formData.guests}</span>
                  </div>
                  {formData.requests && (
                    <div className="pt-2 border-t border-white/5">
                      <span className="text-neutral-400 block mb-1">Notes:</span>
                      <p className="italic text-neutral-300 font-light text-xs bg-white/5 p-3 rounded-lg border border-white/5">
                        "{formData.requests}"
                      </p>
                    </div>
                  )}
                </div>

                <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed max-w-md mb-8">
                  We are preparing a premium fine dining table for your arrival. A luxurious details card has been dispatched to your email <span className="text-luxury-gold">{formData.email}</span>.
                </p>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      mobile: '',
                      date: '',
                      time: '07:00 PM',
                      guests: '2 Guests',
                      requests: ''
                    });
                  }}
                  className="bg-transparent border border-luxury-gold/50 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black text-xs font-semibold px-8 py-3 rounded-full uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  Book Another Table
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
