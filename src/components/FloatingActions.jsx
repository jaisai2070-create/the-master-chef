import React from 'react';
import { MessageSquareCode, ShoppingBag, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingActions() {
  const actions = [
    {
      name: 'WhatsApp Booking',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      ),
      color: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/30 text-white',
      link: 'https://wa.me/918143443143?text=Hello%20The%20Master%20Chef%20Restaurant%2C%20I%20would%20like%20to%20reserve%20a%20table%20or%20place%20an%20order.',
    },
    {
      name: 'Order on Zomato',
      icon: (
        <span className="font-sans font-black text-sm tracking-tighter">z</span>
      ),
      color: 'bg-[#CB202D] hover:bg-[#b01b26] shadow-red-950/30 text-white',
      link: 'https://www.zomato.com/anakapalle/the-master-chef-anakapalle',
    },
    {
      name: 'Order on Swiggy',
      icon: (
        <ShoppingBag size={18} />
      ),
      color: 'bg-[#FC8019] hover:bg-[#e06f12] shadow-orange-950/30 text-white',
      link: 'https://www.swiggy.com/',
    }
  ];

  return (
    <div className="fixed right-4 bottom-6 md:bottom-10 z-50 flex flex-col space-y-3.5">
      {actions.map((action, idx) => (
        <motion.a
          key={action.name}
          href={action.link}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 + idx * 0.15, duration: 0.5 }}
          whileHover={{ scale: 1.1, x: -4 }}
          whileTap={{ scale: 0.95 }}
          className={`relative group flex items-center justify-center w-12 h-12 rounded-full shadow-2xl border border-white/10 transition-all duration-300 ${action.color}`}
          aria-label={action.name}
        >
          {action.icon}
          
          {/* Tooltip */}
          <span className="absolute right-14 whitespace-nowrap bg-luxury-black/90 text-luxury-gold border border-luxury-gold/30 px-3 py-1.5 rounded-lg text-[10px] font-sans font-bold uppercase tracking-widest opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all duration-300 shadow-xl backdrop-blur-md">
            {action.name}
          </span>
        </motion.a>
      ))}
    </div>
  );
}
