import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Navigation } from 'lucide-react';

export default function Contact() {
  const mapLink = "https://www.google.com/maps/place/The+Master+Chef/@17.682258,83.001648,1659m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3a3971b84f974bad:0x3d3136c8347749d7!2sThe+Master+Chef!8m2!3d17.682258!4d83.001648!10e9!16s%2Fg%2F11t807pljt!3m5!1s0x3a3971b84f974bad:0x3d3136c8347749d7!8m2!3d17.682258!4d83.001648!16s%2Fg%2F11t807pljt";

  return (
    <section id="contact" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-green/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left Column: Direct info & Hours */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase block mb-3">
                Reach the Concierge
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                Locate & <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-glow-gold">Contact Us</span>
              </h2>
              <p className="font-sans text-sm font-light text-neutral-400 leading-relaxed mb-8">
                Whether you wish to reserve a private dining chamber, enquire about allergen profiles, or book our master chefs for corporate gatherings, our concierge is here to assist.
              </p>

              {/* Direct Info list */}
              <div className="space-y-5 mb-8">
                <div className="flex items-start">
                  <div className="p-3 bg-white/5 text-luxury-gold rounded-xl border border-white/5 mr-4 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white">Our Address</h4>
                    <p className="font-sans text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                      12-4-3, Opp. Sri Sagar Health Care,<br />
                      Pudimadaka Road, Ward No. 14,<br />
                      Anakapalle, Andhra Pradesh – 531001
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 bg-white/5 text-luxury-gold rounded-xl border border-white/5 mr-4 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white">Concierge Desk / WhatsApp</h4>
                    <p className="font-sans text-xs text-neutral-400 font-light mt-1">
                      Direct: +91 81434 43143
                    </p>
                    <p className="font-sans text-xs text-neutral-500 font-light">
                      WhatsApp: +91 81434 43143
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 bg-white/5 text-luxury-gold rounded-xl border border-white/5 mr-4 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white">Electronic Post</h4>
                    <p className="font-sans text-xs text-neutral-400 font-light mt-1">
                      concierge@themasterchef.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href="tel:+918143443143"
                  className="bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold px-6 py-3 rounded-xl flex items-center space-x-2 transition-all"
                >
                  <Phone size={14} className="text-luxury-gold" />
                  <span>Call Concierge</span>
                </a>
                <a
                  href="https://wa.me/918143443143"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/20 text-xs font-semibold px-6 py-3 rounded-xl flex items-center space-x-2 transition-all"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Operating Hours Box */}
            <div className="glass-panel rounded-2xl p-6 border border-luxury-gold/10">
              <div className="flex items-center space-x-2 text-luxury-gold mb-4">
                <Clock size={16} />
                <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">
                  Dining Hours
                </h4>
              </div>
              <div className="space-y-2.5 font-sans text-xs">
                <div className="flex justify-between pb-2 border-b border-white/5">
                  <span className="text-neutral-400">Monday — Thursday</span>
                  <span className="text-white font-medium">11:00 AM — 11:00 PM</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-white/5">
                  <span className="text-neutral-400">Friday — Sunday</span>
                  <span className="text-white font-medium">11:00 AM — Midnight</span>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Embedded Google Map */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Map Container */}
            <div className="relative flex-grow rounded-3xl overflow-hidden shadow-2xl border border-luxury-gold/20 bg-luxury-green/20 min-h-[400px] lg:min-h-full flex flex-col justify-between">
              
              {/* Google Maps Iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.076044708761!2d83.001648!3d17.682258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3971b84f974bad%3A0x3d3136c8347749d7!2sThe%20Master%20Chef!5e0!3m2!1sen!2sin!4v1780548000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, position: 'absolute', inset: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Master Chef Restaurant Location Map"
              ></iframe>

              {/* Map overlay hud controls (for styling consistency) */}
              <div className="relative z-10 p-6 flex justify-between items-start pointer-events-none w-full">
                <div className="glass-panel rounded-xl px-4 py-2 border border-luxury-gold/20 flex items-center space-x-2 pointer-events-auto">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-sans font-semibold tracking-wider text-white uppercase">
                    Live Map HUD
                  </span>
                </div>
              </div>

              {/* Map Footer Control */}
              <div className="relative z-10 p-6 mt-auto flex justify-between items-center bg-gradient-to-t from-luxury-black/90 via-luxury-black/40 to-transparent w-full">
                <div className="text-[10px] font-sans text-neutral-300 font-light flex items-center space-x-1">
                  <ShieldCheck size={12} className="text-luxury-gold" />
                  <span>Anakapalle Landmark Location</span>
                </div>
                <a 
                  href={mapLink}
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black text-[10px] font-semibold uppercase tracking-wider px-5 py-2.5 rounded-xl flex items-center space-x-2 transition-all shadow-lg shadow-luxury-gold/25 cursor-pointer"
                >
                  <Navigation size={12} />
                  <span>Get Directions</span>
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
