import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Award, Search, Flame } from 'lucide-react';

const menuData = {
  mandi: {
    title: 'Signature Mandi',
    items: [
      { name: 'Royal Saffron Chicken Mandi', price: 260, desc: 'Tender chicken leg quarter cooked underground, served over saffron-infused Basmati rice with raita and chutney.', spicy: false, chef: true },
      { name: 'Royal Saffron Mutton Mandi', price: 360, desc: 'Juicy wood-fired mutton pieces slow-smoked to perfection, laid over dual-saffron basmati rice.', spicy: false, chef: true },
      { name: 'Grand Master Platter (Full)', price: 750, desc: 'A royal feast for sharing. A combination of slow-smoked chicken and mutton portions over a mountain of spiced rice.', spicy: false, chef: true },
      { name: 'Grand Master Platter (Half)', price: 450, desc: 'Perfect for sharing between two. Chicken and mutton mandi portions served with traditional sides.', spicy: false, chef: false },
    ]
  },
  mains: {
    title: 'Non-Veg Main Course',
    items: [
      { name: 'Mutton Handi SPL', price: 380, desc: 'Special mutton preparation slow-cooked in a traditional clay handi with rich aromatic gravy.', spicy: true, chef: true },
      { name: 'Mutton Fry', price: 350, desc: 'Succulent mutton chunks pan-fried with caramelized onions, green chilies, and black pepper.', spicy: true, chef: false },
      { name: 'Mutton Adraki', price: 300, desc: 'Tender mutton cooked in a rich ginger-infused onion-tomato gravy with fresh coriander.', spicy: false, chef: false },
      { name: 'Gongura Mutton', price: 300, desc: 'Traditional Andhra specialty. Lamb cooked with tangy sorrel (gongura) leaves and fiery spices.', spicy: true, chef: true },
      { name: 'Chicken Tikka Masala (BL)', price: 250, desc: 'Boneless chargrilled chicken tikkas simmered in a creamy, mildly spiced tomato butter gravy.', spicy: false, chef: false },
      { name: 'Chicken Makhan Wala (BL)', price: 250, desc: 'Rich and buttery boneless chicken chunks cooked in a silky smooth tomato gravy.', spicy: false, chef: false },
      { name: 'Butter Chicken (BL)', price: 250, desc: 'Classic Delhi style boneless tandoori chicken cooked in a rich butter gravy.', spicy: false, chef: false },
      { name: 'Andhra Chicken Curry (B+B)', price: 250, desc: 'Spicy chicken curry prepared with a traditional coastal Andhra spice blend and coconut milk.', spicy: true, chef: false },
      { name: 'Telangana Chicken', price: 220, desc: 'Fiery chicken preparation from the Telangana plateau, loaded with dry coconut and red chilies.', spicy: true, chef: false },
      { name: 'Chicken Varta (BL)', price: 160, desc: 'Shredded chicken cooked in a thick egg-infused onion gravy.', spicy: false, chef: false },
      { name: 'Fish Fry', price: 250, desc: 'Fresh local fish marinated in Andhra spices and shallow-fried till crispy.', spicy: true, chef: false },
      { name: 'Prawn Masala', price: 250, desc: 'Prawns cooked in a semi-dry gravy of onions, tomatoes, and ground spices.', spicy: true, chef: false }
    ]
  },
  starters: {
    title: 'Starters & Rolls',
    items: [
      { name: 'Chicken Segilar Starters', price: 500, desc: 'Premium chef-special starter marinated in cashew paste and smoked spices.', spicy: false, chef: true },
      { name: 'Veg Segilar Starters', price: 450, desc: 'Grilled cottage cheese and mixed vegetable skewers in a rich green herb rub.', spicy: false, chef: false },
      { name: 'Dragon Chicken Roll', price: 180, desc: 'Crispy roll stuffed with spicy, sweet, and tangy shredded Indo-Chinese dragon chicken.', spicy: true, chef: true },
      { name: 'Chicken Spring Roll', price: 160, desc: 'Golden fried wrappers stuffed with seasoned chicken and crunchy vegetables.', spicy: false, chef: false },
      { name: 'Veg Spring Roll', price: 140, desc: 'Classic golden fried rolls loaded with mixed vegetables and glass noodles.', spicy: false, chef: false },
      { name: 'Chicken Cheese Spring Roll', price: 160, desc: 'Golden crispy rolls packed with shredded chicken and melted mozzarella.', spicy: false, chef: false },
    ]
  },
  noodles: {
    title: 'Noodles & Chinese',
    items: [
      { name: 'Chicken Manchurian Noodles', price: 200, desc: 'Wok-tossed noodles topped with dry chicken manchurian balls and scallions.', spicy: true, chef: false },
      { name: 'Chicken Hakka Noodles', price: 160, desc: 'Classic street-style Hakka noodles tossed with shredded chicken, cabbage, and soy sauce.', spicy: false, chef: false },
      { name: 'Egg Hakka Noodles', price: 150, desc: 'Egg ribbons and vegetables wok-tossed with thin Hakka noodles.', spicy: false, chef: false },
      { name: 'Egg Noodles', price: 140, desc: 'Simple wok-fried noodles tossed with scrambled eggs and spring onions.', spicy: false, chef: false },
      { name: 'Prawn Noodles', price: 180, desc: 'Wok-tossed noodles with tender pan-seared prawns and white pepper.', spicy: false, chef: false },
      { name: 'Mix Noodles', price: 180, desc: 'Noodles loaded with chicken, egg, prawns, and seasonal vegetables.', spicy: false, chef: true }
    ]
  },
  breads: {
    title: 'Breads & Tandoor',
    items: [
      { name: 'Garlic Naan', price: 35, desc: 'Tandoor-baked leavened flatbread brushed with fresh garlic butter.', spicy: false, chef: false },
      { name: 'Butter Naan', price: 35, desc: 'Classic soft tandoori naan brushed with rich butter.', spicy: false, chef: false },
      { name: 'Plain Naan', price: 30, desc: 'Traditional leavened flatbread baked in the clay oven.', spicy: false, chef: false },
      { name: 'Kasmiri Naan', price: 40, desc: 'Sweet leavened flatbread stuffed with cherries, nuts, and raisins.', spicy: false, chef: true },
      { name: 'Rumali Roti', price: 40, desc: 'Paper-thin soft flatbread cooked over an inverted tandoor dome.', spicy: false, chef: false },
      { name: 'Tandoori Butter Roti', price: 25, desc: 'Whole wheat flatbread baked in tandoor and brushed with butter.', spicy: false, chef: false },
      { name: 'Tandoori Roti', price: 20, desc: 'Plain whole wheat flatbread baked in the clay oven.', spicy: false, chef: false },
      { name: 'Paneer Kulcha', price: 70, desc: 'Soft leavened kulcha stuffed with seasoned cottage cheese.', spicy: false, chef: false },
      { name: 'Chicken Kulcha', price: 100, desc: 'Soft leavened kulcha stuffed with spiced minced chicken.', spicy: true, chef: true }
    ]
  }
};

export default function InteractiveMenu() {
  const [activeCategory, setActiveCategory] = useState('mandi');
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategory = menuData[activeCategory];

  const filteredItems = currentCategory.items.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="menu" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-luxury-green/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-sans tracking-[0.3em] font-semibold text-luxury-gold uppercase block mb-3">
            The Master Menu
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-4">
            Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-glow-gold">Culinary Chapters</span>
          </h2>
          <p className="font-sans text-xs md:text-sm font-light text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Every dish is cooked fresh with high-end ingredients, pure spices, and traditional recipes.
          </p>
        </div>

        {/* Search & Tabs Controls */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start w-full lg:w-auto">
            {Object.keys(menuData).map((key) => (
              <button
                key={key}
                onClick={() => {
                  setActiveCategory(key);
                  setSearchQuery('');
                }}
                className={`font-sans text-[10px] md:text-xs uppercase tracking-[0.15em] font-bold px-5 py-3 rounded-xl border transition-all duration-300 ${
                  activeCategory === key
                    ? 'bg-luxury-gold text-luxury-black border-transparent shadow-lg shadow-luxury-gold/25'
                    : 'bg-luxury-black/40 border-white/5 text-neutral-300 hover:border-luxury-gold/30'
                }`}
              >
                {menuData[key].title}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full lg:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-luxury-gold/60">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold/40 focus:border-luxury-gold rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none placeholder-neutral-600 transition-all"
            />
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between p-6 glass-panel rounded-2xl border border-white/5 hover:border-luxury-gold/20 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Decorative corner glow */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-luxury-gold/5 rounded-full blur-xl pointer-events-none group-hover:bg-luxury-gold/10 transition-colors" />

                  <div>
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h3 className="font-serif text-lg font-bold text-white group-hover:text-luxury-gold transition-colors flex items-center gap-2">
                        {item.name}
                        {item.chef && (
                          <span className="p-1 bg-luxury-gold/10 rounded text-luxury-gold text-[9px] uppercase tracking-wider font-sans font-bold flex items-center gap-0.5">
                            <Award size={8} /> Chef Spec
                          </span>
                        )}
                        {item.spicy && (
                          <span className="p-1 bg-red-500/10 rounded text-red-400 text-[9px] uppercase tracking-wider font-sans font-bold flex items-center gap-0.5">
                            <Flame size={8} /> Spicy
                          </span>
                        )}
                      </h3>
                      <span className="font-serif text-lg font-black text-luxury-gold whitespace-nowrap">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] uppercase font-sans tracking-widest pt-3 border-t border-white/5">
                    <span className="text-neutral-500">Fresh Prep</span>
                    <a
                      href="#reservation"
                      className="text-luxury-gold hover:text-white transition-colors font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      Book Table to Order &rarr;
                    </a>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12 text-neutral-500 font-sans text-xs">
                No culinary items found matching your query.
              </div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
