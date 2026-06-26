import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Harsha Vardhan',
    title: 'Local Guide & Food Enthusiast',
    rating: 5,
    quote: 'The entrance ambiance and interior design are spectacular. Having large and small private Mandi rooms, plus a jungle-themed dining area and party hall, makes this the absolute best place in Anakapalle to hang out with family!'
  },
  {
    id: 2,
    name: 'Dr. Ananya Rao',
    title: 'Gastronomy Critic',
    rating: 5,
    quote: 'A unique experience blending a bakery, restaurant, and Mandi. Dining on the swings on the ground floor is incredibly fun! The Chicken Lollipop Biryani is absolutely delicious, rich in flavor, and extremely generous in portions.'
  },
  {
    id: 3,
    name: 'Kiran Kumar',
    title: 'Local Food Critic',
    rating: 5,
    quote: 'The Master Chef Special Pack serves three people generously and is a must-try value! Their Prawn Biryani is exceptionally flavorful and perfectly cooked. The ultimate spot for Mandi and fine dining.'
  }
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1: left, 1: right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' }
    })
  };

  return (
    <section id="reviews" className="py-24 bg-luxury-charcoal relative overflow-hidden border-t border-b border-luxury-gold/10">
      {/* Decorative Overlays */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        <Quote size={40} className="text-luxury-gold/25 mb-8 animate-pulse-slow" />
        
        {/* Carousel Container */}
        <div className="relative w-full h-[280px] md:h-[220px] overflow-hidden flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-full text-center flex flex-col items-center justify-center"
            >
              {/* Testimonial Quote */}
              <p className="font-serif italic text-lg md:text-2xl text-neutral-200 leading-relaxed max-w-3xl mb-8">
                "{reviews[index].quote}"
              </p>

              {/* Star Ratings */}
              <div className="flex space-x-1.5 mb-4">
                {[...Array(reviews[index].rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-luxury-gold text-luxury-gold text-glow-gold" />
                ))}
              </div>

              {/* Reviewer Details */}
              <div className="font-sans">
                <h4 className="font-serif text-base font-bold text-white tracking-wider">
                  {reviews[index].name}
                </h4>
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-luxury-gold mt-1 block">
                  {reviews[index].title}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center space-x-6 mt-8">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full border border-luxury-gold/20 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300"
            aria-label="Previous review"
          >
            <ChevronLeft size={18} />
          </button>
          
          {/* Indicators */}
          <div className="flex space-x-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > index ? 1 : -1);
                  setIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === idx ? 'w-6 bg-luxury-gold' : 'w-1.5 bg-neutral-600'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full border border-luxury-gold/20 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300"
            aria-label="Next review"
          >
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
