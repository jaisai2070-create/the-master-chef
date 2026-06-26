import React from 'react';
import { Send, Award, ArrowUpRight, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black border-t border-luxury-gold/10 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#home" className="flex items-center space-x-3 group">
              <img 
                src="/logo.png" 
                alt="The Master Chef Logo" 
                className="h-10 w-10 object-contain border border-luxury-gold/30 rounded-full p-0.5"
              />
              <span className="font-serif text-xl font-bold tracking-[0.2em] text-white">
                THE MASTER CHEF
              </span>
            </a>
            
            <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
              An epicurean sanctuary where traditional clay pit roasting meets modern luxury fine dining. Elevating smoke, spices, and premium saffron to culinary art in Anakapalle.
            </p>

            {/* Address detail in brand column */}
            <div className="space-y-3 font-sans text-xs font-light text-neutral-400 pt-2">
              <div className="flex items-start">
                <MapPin size={14} className="text-luxury-gold mr-2.5 shrink-0 mt-0.5" />
                <span>
                  12-4-3, Opp. Sri Sagar Health Care,<br />
                  Pudimadaka Road, Ward No. 14, Anakapalle,<br />
                  Andhra Pradesh – 531001
                </span>
              </div>
              <div className="flex items-center">
                <Phone size={14} className="text-luxury-gold mr-2.5 shrink-0" />
                <span>+91 81434 43143</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-[10px] text-luxury-gold uppercase tracking-widest font-semibold pt-2">
              <Award size={14} />
              <span>Gastronomic Award Winner 2026</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
                The Sanctuary
              </h4>
              <ul className="space-y-2.5 font-sans text-xs font-light text-neutral-400">
                <li><a href="#home" className="hover:text-luxury-gold transition-colors">Home Lounge</a></li>
                <li><a href="#featured" className="hover:text-luxury-gold transition-colors">Featured Platings</a></li>
                <li><a href="#mandi" className="hover:text-luxury-gold transition-colors">Royal Mandi</a></li>
                <li><a href="#about" className="hover:text-luxury-gold transition-colors">The Master Story</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
                Inquiries
              </h4>
              <ul className="space-y-2.5 font-sans text-xs font-light text-neutral-400">
                <li><a href="#reservation" className="hover:text-luxury-gold transition-colors">Private Bookings</a></li>
                <li><a href="#gallery" className="hover:text-luxury-gold transition-colors">Visual Journal</a></li>
                <li><a href="#contact" className="hover:text-luxury-gold transition-colors">Directions</a></li>
                <li><a href="#contact" className="hover:text-luxury-gold transition-colors">Hours</a></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Newsletter Sign up */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Gastronomic Chapters
            </h4>
            <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed">
              Subscribe to receive private dinner invitations, chef recipe logs, and priority reservation releases.
            </p>
            
            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center">
              <input
                type="email"
                required
                placeholder="concierge@themasterchef.com"
                className="w-full bg-white/5 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-4 pr-12 py-3 text-xs text-white focus:outline-none placeholder-neutral-600 transition-all duration-300"
              />
              <button
                type="submit"
                className="absolute right-2 p-2 bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black rounded-lg transition-colors"
                aria-label="Subscribe"
              >
                <Send size={12} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright & socials */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-[10px] text-neutral-500">
          <div>
            &copy; {currentYear} The Master Chef Restaurant. All rights reserved. Crafted for Culinary Excellence.
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center hover:text-luxury-gold transition-colors">
              <svg className="h-3 w-3 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span>Instagram</span>
              <ArrowUpRight size={8} className="ml-0.5 text-neutral-600" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center hover:text-luxury-gold transition-colors">
              <svg className="h-3 w-3 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
              <span>Facebook</span>
              <ArrowUpRight size={8} className="ml-0.5 text-neutral-600" />
            </a>
            <a href="https://tripadvisor.com" target="_blank" rel="noreferrer" className="flex items-center hover:text-luxury-gold transition-colors">
              <Award size={12} className="mr-1.5" />
              <span>TripAdvisor</span>
              <ArrowUpRight size={8} className="ml-0.5 text-neutral-600" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
