import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Featured', href: '#featured' },
    { name: 'Signature Mandi', href: '#mandi' },
    { name: 'Our Story', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Toggle compact view on scroll
      setIsScrolled(window.scrollY > 20);

      // Scroll-Spy detection
      const sections = navLinks.map((link) => link.href.substring(1));
      let currentSection = 'home';
      // Buffer offset for navigation height (tall or short)
      const buffer = window.scrollY > 20 ? 120 : 180;
      const scrollPosition = window.scrollY + buffer;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initial scroll check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth-scroll to internal sections with offset to account for fixed navbar
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const nav = document.querySelector('nav');
    const navHeight = nav ? nav.offsetHeight : 0;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight + 8;
    window.scrollTo({ top, behavior: 'smooth' });
    try {
      history.replaceState(null, '', `#${id}`);
    } catch (e) {
      // ignore
    }
  };

  // If page loads with a hash, scroll to it after mount
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => scrollToId(id), 120);
    }
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex items-center ${
          isScrolled 
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#F4B01A]/30 h-20 md:h-24 shadow-[0_4px_30px_rgba(0,0,0,0.8)] shadow-[#F4B01A]/5' 
            : 'bg-transparent h-20 md:h-44 border-b border-white/5'
        }`}
      >
        <div className="max-w-[1400px] w-full mx-auto px-6 md:px-10 lg:px-16 xl:px-20 flex items-center justify-between">
          
          {/* Column 1: Left Branding (Logo + Name, Vertically Centered) */}
          <div className="flex justify-start">
            <a href="#home" className="flex items-center gap-4 group shrink-0">
              <img 
                src="/logo.png" 
                alt="The Master Chef Logo" 
                className={`object-contain border border-[#F4B01A]/20 rounded-full p-1 group-hover:border-[#F4B01A]/80 transition-all duration-500 bg-black/40 ${
                  isScrolled ? 'h-12 w-12 md:h-20 md:w-20' : 'h-12 w-12 md:h-28 md:w-28'
                }`}
              />
              <div className="flex flex-col justify-center">
                <span className={`font-serif font-bold text-white group-hover:text-[#F4B01A] transition-all duration-500 uppercase leading-none tracking-[0.2em] ${
                  isScrolled ? 'text-sm md:text-lg' : 'text-base md:text-2xl'
                }`}>
                  <span className="text-white">THE </span>
                  <span className="text-[#F4B01A]">MASTER CHEF</span>
                </span>
                <span className="text-[7.5px] md:text-[8.5px] tracking-[0.38em] text-neutral-400 uppercase mt-2 group-hover:text-neutral-300 transition-colors">
                  <span className="text-neutral-400">MANDI </span>
                  <span className="text-[#A4BE2B] font-bold">•</span>
                  <span className="text-neutral-400"> RESTAURANT </span>
                  <span className="text-[#A4BE2B] font-bold">•</span>
                  <span className="text-neutral-400"> BAKERY</span>
                </span>
              </div>
            </a>
          </div>

          {/* Column 2: Right Multi-row Nav Menu & Centered CTA (Desktop/Tablet) */}
          <div className={`hidden md:flex flex-col items-center justify-center transition-all duration-500 ${
            isScrolled ? 'gap-1' : 'gap-3'
          }`}>
            
            {/* Row 1: Social Icons & Gold Line (Desktop only, hidden on scroll or tablet) */}
            <div className={`hidden lg:flex items-center justify-between gap-6 w-full transition-all duration-500 overflow-hidden ${
              isScrolled ? 'h-0 opacity-0 pointer-events-none' : 'h-5 opacity-100'
            }`}>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-transparent via-[#F4B01A]/30 to-transparent relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border border-[#F4B01A]/30 bg-[#0A0A0A]" />
              </div>
              <div className="flex items-center gap-4 text-[#F4B01A]">
                {/* Facebook */}
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                {/* WhatsApp */}
                <a href="https://wa.me/918143443143" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Row 2: Menu links (40px - 60px spacing) */}
            <div className="flex items-center justify-center gap-6 lg:gap-10 xl:gap-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(link.href.substring(1));
                  }}
                  className={`group font-sans text-[11px] uppercase tracking-[0.18em] transition-all duration-300 relative py-1 ${
                    activeSection === link.href.substring(1)
                      ? 'text-[#F4B01A] font-bold text-glow-gold'
                      : 'text-neutral-300 hover:text-white font-medium'
                  }`}
                >
                  {link.name}
                  {/* Gold underline animation */}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-[#F4B01A] transition-all duration-300 ${
                    activeSection === link.href.substring(1)
                      ? 'w-full shadow-[0_0_8px_rgba(244,176,26,0.8)]'
                      : 'w-0 group-hover:w-full'
                  }`} />
                </a>
              ))}
            </div>

            {/* Row 3: Centered Reserve Table Button (Pill shaped, gradient, glow on hover) */}
            <div className="transition-all duration-500 mt-1">
              <a
                href="#reservation"
                onClick={(e) => { e.preventDefault(); scrollToId('reservation'); }}
                className={`inline-flex items-center gap-2.5 bg-gradient-to-r from-[#F4B01A] via-[#FFC94D] to-[#C2850A] text-black border border-transparent rounded-full text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-500 shadow-[0_0_15px_rgba(244,176,26,0.3)] hover:shadow-[0_0_25px_rgba(244,176,26,0.7)] hover:-translate-y-0.5 hover:scale-105 active:scale-95 ${
                  isScrolled ? 'py-[10px] px-[24px]' : 'py-[16px] px-[36px]'
                }`}
              >
                <Calendar size={13} className="text-black stroke-[2.5]" />
                <span>Reserve Table</span>
              </a>
            </div>

          </div>

          {/* Hamburger Menu Toggle (Mobile only) */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#F4B01A] focus:outline-none hover:text-white transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </motion.nav>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl flex flex-col justify-center items-center lg:hidden"
          >
            {/* Close button on mobile overlay */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-[#F4B01A] hover:text-white transition-colors"
            >
              <X size={28} />
            </button>

            <div className="flex flex-col items-center space-y-6 text-center px-6 w-full max-w-md">
              <img 
                src="/logo.png" 
                alt="The Master Chef Logo" 
                className="h-20 w-20 object-contain mb-2 border border-[#F4B01A]/30 rounded-full p-1 bg-black/40"
              />
              <div className="flex flex-col items-center">
                <span className="font-serif text-2xl font-bold tracking-[0.22em] text-[#F4B01A] uppercase">
                  THE MASTER CHEF
                </span>
                <span className="text-[9px] tracking-[0.3em] text-neutral-400 uppercase mt-1">
                  Mandi • Restaurant • Bakery
                </span>
              </div>
              
              {/* Divider */}
              <div className="w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#F4B01A]/30 to-transparent my-4" />

              <div className="flex flex-col space-y-4 w-full">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => { setIsOpen(false); e.preventDefault(); scrollToId(link.href.substring(1)); }}
                    className={`font-sans text-sm uppercase tracking-[0.2em] transition-colors py-2 block ${
                      activeSection === link.href.substring(1)
                        ? 'text-[#F4B01A] font-bold text-glow-gold'
                        : 'text-neutral-200 hover:text-[#F4B01A]'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <a
                href="#reservation"
                onClick={(e) => { setIsOpen(false); e.preventDefault(); scrollToId('reservation'); }}
                className="mt-8 inline-flex items-center space-x-2.5 bg-gradient-to-r from-[#F4B01A] via-[#FFC94D] to-[#C2850A] text-black font-bold px-8 py-3.5 rounded-full uppercase tracking-[0.2em] text-xs shadow-[0_0_15px_rgba(244,176,26,0.3)] hover:shadow-[0_0_25px_rgba(244,176,26,0.55)] transition-all duration-300"
              >
                <Calendar size={14} className="stroke-[2.5]" />
                <span>Reserve Table</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
