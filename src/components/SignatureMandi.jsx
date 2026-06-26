import React, { useState } from 'react';
import { Flame, Sparkles, Clock, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: Compass,
    title: 'The Marination',
    desc: 'Cured for 24 hours in a bespoke house rub of green cardamom, ground cloves, dry black lime, and hand-harvested Kashmiri saffron.'
  },
  {
    icon: Flame,
    title: 'The Clay Pit Smoking',
    desc: 'Slow-cooked in an authentic underground clay pit oven over seasoned oak wood and organic embers for 12 hours until fork-tender.'
  },
  {
    icon: Clock,
    title: 'The Saffron Infusion',
    desc: 'Served over premium long-grain Basmati rice, cooked in the rich natural drippings of the lamb and infused with dual-saffron strands.'
  },
  {
    icon: Sparkles,
    title: 'The Gold Finish',
    desc: 'Dressed with caramelized onions, toasted pine nuts, and slivered almonds, finished with a crown of edible 24k gold leaf.'
  }
];

export default function SignatureMandi() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="mandi" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Outer borders and glowing ambient elements */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-luxury-green/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image Collage & Details */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 relative"
          >
            {/* Background Frame decoration */}
            <div className="absolute -inset-4 border border-luxury-gold/20 rounded-3xl pointer-events-none transform -rotate-2" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-luxury-gold/30 aspect-[4/3] w-full bg-neutral-900">
              <img 
                src="/real-mandi-large.jpg" 
                alt="Signature Royal Mandi Platter" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-panel rounded-xl border border-luxury-gold/20 flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-luxury-gold">Traditional Heritage</span>
                  <h4 className="font-serif text-xl font-bold text-white mt-1">Royal Saffron Mandi Platter</h4>
                </div>
                <div className="bg-luxury-gold text-luxury-black text-xs font-bold px-4 py-2 rounded-lg">
                  ₹750
                </div>
              </div>
            </div>

            {/* Glowing Accent */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-luxury-gold/30 rounded-full filter blur-xl animate-pulse-slow pointer-events-none" />
          </motion.div>

          {/* Right Column: Culinary Narrative */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <span className="text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase block mb-3">
              The Gastronomic Legacy
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Our Signature <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold via-luxury-gold-light to-luxury-gold-dark text-glow-gold">Royal Saffron Mandi</span>
            </h2>
            <p className="font-sans text-sm font-light text-neutral-300 leading-relaxed mb-8">
              At The Master Chef, we elevate the historic Yemeni Mandi into a sophisticated dining ritual. Every plate is cooked with traditional underground firewood techniques, balancing age-old smoking methods with modern flavor profiles and exquisite presentation.
            </p>

            {/* Steps / Tabs */}
            <div className="space-y-4">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                const isSelected = activeStep === idx;
                
                return (
                  <div 
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`flex items-start p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                      isSelected 
                        ? 'bg-luxury-green/40 border-luxury-gold/60 shadow-lg translate-x-2' 
                        : 'bg-white/5 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg mr-4 transition-colors ${
                      isSelected ? 'bg-luxury-gold text-luxury-black' : 'bg-white/5 text-luxury-gold'
                    }`}>
                      <IconComponent size={18} />
                    </div>
                    <div>
                      <h4 className={`font-serif text-base font-semibold ${
                        isSelected ? 'text-luxury-gold' : 'text-white'
                      }`}>
                        {step.title}
                      </h4>
                      {isSelected && (
                        <motion.p 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="font-sans text-xs text-neutral-300 font-light mt-1.5 leading-relaxed"
                        >
                          {step.desc}
                        </motion.p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
