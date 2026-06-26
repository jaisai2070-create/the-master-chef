import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye, Leaf } from 'lucide-react';

const dishes = [
  {
    id: 1,
    name: 'Royal Saffron Chicken Mandi',
    category: 'Mandi',
    price: '₹260',
    image: '/real-mandi-chicken.jpg',
    description: 'Juicy, marinated chicken leg quarter roasted to perfection, served over fragrant long-grain mandi rice infused with dual saffron, raisins, and toasted nuts.',
    tags: ['Signature', 'Best Seller'],
    calories: '650 kcal'
  },
  {
    id: 2,
    name: 'Spicy Chargrilled Kebabs',
    category: 'Starters',
    price: '₹180',
    image: '/real-kebabs.jpg',
    description: 'Fresh succulent chicken pieces marinated in yogurt, green chili, ginger-garlic paste, and secret spices, skewered and chargrilled with bell peppers.',
    tags: ['Spicy', 'Tandoor Grill'],
    calories: '450 kcal'
  },
  {
    id: 3,
    name: 'The Grand Mandi Platter',
    category: 'Platters',
    price: '₹750',
    image: '/real-mandi-large.jpg',
    description: 'A spectacular platter meant for sharing. Features a variety of roasted chicken portions over a mountain of spiced basmati, garnished with onions, lemon, and custom sauces.',
    tags: ['Royal Sharing', 'Premium'],
    calories: '1800 kcal'
  }
];

export default function FeaturedDishes() {
  const [activeDish, setActiveDish] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section id="featured" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-luxury-green/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase block mb-3">
            Gourmet Selection
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-4">
            Chef's Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold to-luxury-gold-light">Masterpieces</span>
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <div className="h-[1px] w-12 bg-luxury-gold/40" />
            <Sparkles size={14} className="text-luxury-gold" />
            <div className="h-[1px] w-12 bg-luxury-gold/40" />
          </div>
        </div>

        {/* Dishes Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {dishes.map((dish) => (
            <motion.div
              key={dish.id}
              variants={itemVariants}
              className="group relative rounded-2xl overflow-hidden glass-panel hover:border-luxury-gold/40 transition-all duration-500 shadow-2xl flex flex-col h-full"
            >
              {/* Image Container with Hover Scale */}
              <div className="relative overflow-hidden aspect-[4/3] w-full">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button 
                    onClick={() => setActiveDish(dish)}
                    className="p-3.5 bg-luxury-gold text-luxury-black rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:scale-110"
                  >
                    <Eye size={18} />
                  </button>
                </div>
                {/* Category Tag */}
                <span className="absolute top-4 left-4 font-sans text-[10px] uppercase tracking-[0.2em] font-bold bg-luxury-black/70 backdrop-blur-md text-luxury-gold border border-luxury-gold/30 px-3 py-1 rounded-full">
                  {dish.category}
                </span>
              </div>

              {/* Dish Info */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-white group-hover:text-luxury-gold transition-colors">
                    {dish.name}
                  </h3>
                  <span className="font-serif text-xl font-bold text-luxury-gold text-glow-gold">
                    {dish.price}
                  </span>
                </div>

                <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed mb-6 flex-grow">
                  {dish.description}
                </p>

                {/* Tags and Metadata Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/5">
                  <div className="flex items-center space-x-1 text-[10px] text-neutral-500">
                    <Leaf size={10} className="text-emerald-500" />
                    <span>{dish.calories}</span>
                  </div>
                  <div className="flex gap-2">
                    {dish.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="font-sans text-[8px] tracking-[0.1em] font-semibold text-neutral-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Dish Modal Dialog */}
      {activeDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/90 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-3xl glass-panel rounded-3xl overflow-hidden shadow-2xl relative"
          >
            {/* Close Button */}
            <button 
              onClick={() => setActiveDish(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-luxury-black/80 rounded-full text-neutral-400 hover:text-white border border-white/10 transition-colors"
            >
              &times;
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-full">
                <img 
                  src={activeDish.image} 
                  alt={activeDish.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="text-[10px] uppercase font-sans tracking-[0.3em] font-bold text-luxury-gold mb-2 block">
                  {activeDish.category}
                </span>
                <h3 className="font-serif text-3xl font-bold text-white mb-4">
                  {activeDish.name}
                </h3>
                <p className="font-sans text-sm font-light text-neutral-300 leading-relaxed mb-6">
                  {activeDish.description}
                </p>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans text-xs text-neutral-400">Calories: {activeDish.calories}</span>
                  <span className="font-serif text-3xl font-bold text-luxury-gold">{activeDish.price}</span>
                </div>
                <a 
                  href="#reservation"
                  onClick={() => setActiveDish(null)}
                  className="block text-center bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black font-semibold py-3.5 rounded-xl uppercase tracking-[0.15em] text-xs transition-colors"
                >
                  Order for Table Reservation
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
