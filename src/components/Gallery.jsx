import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Maximize2 } from 'lucide-react';

const galleryItems = [
  { id: 1, category: 'ambiance', title: 'The Tropic Lounge Seating', image: '/real-ambiance-wrap.jpg' },
  { id: 2, category: 'dishes', title: 'Grand Royal Mandi Platter', image: '/real-mandi-large.jpg' },
  { id: 3, category: 'dishes', title: 'Spicy Tandoor Kebabs', image: '/real-kebabs.jpg' },
  { id: 4, category: 'dishes', title: 'Classic Chicken Mandi Portion', image: '/real-mandi-chicken.jpg' },
  { id: 5, category: 'culinary', title: 'Blueberry & Mango Shakes', image: '/real-milkshake.jpg' },
  { id: 6, category: 'culinary', title: 'Mint & Citrus Mocktails', image: '/real-mojitos.jpg' },
  { id: 7, category: 'dishes', title: 'Premium Mutton Biryani', image: '/real-biryani.jpg' },
  { id: 8, category: 'dishes', title: 'Chili Sesame Appetizers', image: '/real-chili-chicken.jpg' },
  { id: 9, category: 'ambiance', title: 'Grand Entrance Lobby', image: '/ambiance-entrance.jpg' },
  { id: 10, category: 'ambiance', title: 'Jungle-Themed Dining Hall', image: '/ambiance-jungle-theme.jpg' },
  { id: 11, category: 'ambiance', title: 'Ground Floor Swing Seating', image: '/ambiance-swings.jpg' },
  { id: 12, category: 'ambiance', title: 'Private Mandi Chambers', image: '/ambiance-private-mandi.jpg' },
  { id: 13, category: 'ambiance', title: 'Premium Lounge Atmosphere', image: '/ambiance-lounge.jpg' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { value: 'all', label: 'All Chapters' },
    { value: 'ambiance', label: 'Ambiance' },
    { value: 'dishes', label: 'The Gastronomy' },
    { value: 'culinary', label: 'Culinary Art' },
  ];

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-luxury-green/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase block mb-3">
            Visual Journal
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-4">
            Capturing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-glow-gold">Experience</span>
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <div className="h-[1px] w-12 bg-luxury-gold/40" />
            <Sparkles size={14} className="text-luxury-gold" />
            <div className="h-[1px] w-12 bg-luxury-gold/40" />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold px-5 py-2.5 rounded-full border transition-all duration-300 ${
                filter === cat.value
                  ? 'bg-luxury-gold text-luxury-black border-transparent shadow-lg shadow-luxury-gold/25'
                  : 'bg-white/5 border-white/10 text-neutral-300 hover:border-luxury-gold/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={item.id}
                className="group relative rounded-2xl overflow-hidden aspect-square border border-white/5 cursor-pointer shadow-xl bg-neutral-900"
                onClick={() => setSelectedImage(item)}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Hover Glassmorphism Panel */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Maximize2 size={16} className="text-luxury-gold mb-2" />
                    <span className="text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-luxury-gold">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg font-semibold text-white mt-1">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/95 backdrop-blur-md cursor-pointer"
          >
            {/* Modal Image Wrapper */}
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[85vh] relative rounded-2xl overflow-hidden border border-luxury-gold/30 shadow-2xl bg-luxury-black"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title} 
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-luxury-black/90 to-transparent">
                <span className="text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-luxury-gold">
                  {selectedImage.category}
                </span>
                <h4 className="font-serif text-2xl font-bold text-white mt-1">
                  {selectedImage.title}
                </h4>
              </div>

              {/* Close Button inside Modal */}
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-luxury-black/80 rounded-full text-white/80 hover:text-white hover:bg-neutral-900 border border-white/10 transition-colors"
              >
                &times;
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
