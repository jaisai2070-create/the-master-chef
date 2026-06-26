import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-black"
    >
      {/* Background Image with parallax feel and scale effect */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 0.65 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0"
        style={{ 
          backgroundImage: "url('/real-mandi-platter.jpg')",
        }}
      />

      {/* Overlay Gradients for Cinematic Feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-luxury-black/70 z-10" />
      <div className="absolute inset-0 bg-radial-gradient-luxury z-10 opacity-30 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative max-w-5xl mx-auto px-6 text-center z-20 flex flex-col items-center">
        {/* Fine Dining Accent Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex items-center space-x-2 border border-luxury-gold/30 bg-luxury-green/40 backdrop-blur-md px-4 py-1.5 rounded-full mb-6"
        >
          <Sparkles size={12} className="text-luxury-gold animate-spin-slow" />
          <span className="text-[10px] md:text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase">
            An Unparalleled Fine Dining Gastronomy
          </span>
        </motion.div>

        {/* Master Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="font-serif text-5xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white mb-6 select-none"
        >
          The Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold via-luxury-gold-light to-luxury-gold-dark text-glow-gold">Chef</span>
        </motion.h1>

        {/* Premium Divider */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '120px' }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="h-[1px] bg-luxury-gold mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="font-sans text-sm md:text-lg lg:text-xl font-light text-neutral-300 max-w-2xl mx-auto mb-12 leading-relaxed tracking-wider"
        >
          Experience a symphony of traditional wood-fired smoke, rare saffron blends, and culinary masterpiece creations.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full max-w-md"
        >
          <a
            href="#featured"
            className="w-full sm:w-auto bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black font-semibold px-8 py-4 rounded-full uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-lg shadow-luxury-gold/20 hover:scale-105"
          >
            Explore Menu
          </a>
          <a
            href="#reservation"
            className="w-full sm:w-auto bg-transparent border border-white hover:border-luxury-gold text-white hover:text-luxury-gold font-semibold px-8 py-4 rounded-full uppercase tracking-[0.2em] text-xs transition-all duration-300 backdrop-blur-sm hover:scale-105"
          >
            Reserve Table
          </a>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
      >
        <a href="#featured" className="flex flex-col items-center">
          <span className="text-[10px] font-sans tracking-[0.25em] font-medium uppercase text-neutral-400 mb-2">
            Scroll to discover
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} className="text-luxury-gold" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
