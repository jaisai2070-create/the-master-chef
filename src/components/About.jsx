import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const stats = [
  { value: '12+', label: 'Years of Wood-Fire Mastery' },
  { value: '45+', label: 'Bespoke Spice Formulations' },
  { value: '3', label: 'Culinary Master Artisans' },
  { value: '100%', label: 'Organic Premium Ingredients' }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-luxury-green/20 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Our Story & Numbers */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <span className="text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase block mb-3">
              The Philosophy
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              A Symphony of Smoked <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-glow-gold">Heritage & Modern Fine Dining</span>
            </h2>
            
            <p className="font-sans text-sm font-light text-neutral-300 leading-relaxed mb-6">
              Founded under the vision of our Executive Chef, The Master Chef Restaurant reimagines luxury fine-dining by merging centuries-old wood-firing traditions with contemporary culinary art. Each dish is a crafted canvas representing passion, heritage, and gastronomical perfection.
            </p>
            
            <p className="font-sans text-sm font-light text-neutral-400 leading-relaxed mb-10">
              We carefully source our ingredients from premium organic fields and harvest wild spices across continents. Combined with our signature wood-fire pit roasting, the results are deeply layered flavors that pay homage to authentic roots while pushing the boundaries of haute cuisine.
            </p>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="font-serif text-3xl md:text-4xl font-bold text-luxury-gold mb-1">
                    {stat.value}
                  </div>
                  <div className="font-sans text-[10px] md:text-xs uppercase tracking-wider text-neutral-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Chef Image & Quote */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 order-1 lg:order-2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-luxury-gold/20 aspect-[4/5] w-full max-w-md mx-auto">
              <img 
                src="/real-ambiance-wrap.jpg" 
                alt="The Master Chef Lounge Ambiance" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />
              
              {/* Floating Quote Panel */}
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-panel rounded-xl border border-luxury-gold/30">
                <Quote size={20} className="text-luxury-gold mb-3 animate-pulse" />
                <p className="font-serif italic text-sm text-neutral-200 leading-relaxed mb-3">
                  "Gastronomy is an art that connects the past with the future. My goal is to make every bite a memorable voyage of smoke and spices."
                </p>
                <div className="font-sans text-[10px] uppercase tracking-widest text-luxury-gold font-bold">
                  — Chef Masterpiece, Executive Chef
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
