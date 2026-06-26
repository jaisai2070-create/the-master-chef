import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDishes from './components/FeaturedDishes';
import InteractiveMenu from './components/InteractiveMenu';
import SignatureMandi from './components/SignatureMandi';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ReservationForm from './components/ReservationForm';
import Contact from './components/Contact';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#050705] min-h-screen text-neutral-100 selection:bg-luxury-gold selection:text-luxury-black">
      {/* Sticky Premium Navigation */}
      <Navbar />

      {/* Hero Entrance Section */}
      <Hero />

      {/* Featured Gastronomy Grid */}
      <FeaturedDishes />

      {/* Full Tabbed Interactive Menu */}
      <InteractiveMenu />

      {/* Signature Smoked Mandi Showcase */}
      <SignatureMandi />

      {/* About The Master & Philosophy */}
      <About />

      {/* Visual Journal Gallery */}
      <Gallery />

      {/* Testimonials and Critique Reviews */}
      <Reviews />

      {/* Table Booking Desk */}
      <ReservationForm />

      {/* Operational Hours, Contact, Embedded Map */}
      <Contact />

      {/* Fixed Floating Actions: WhatsApp, Zomato, Swiggy */}
      <FloatingActions />

      {/* Luxury Footer details */}
      <Footer />
    </div>
  );
}
