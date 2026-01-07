
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Coffee, Pizza, IceCream, Utensils } from 'lucide-react';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Kopi' | 'Non-Kopi' | 'Snack' | 'Heavy Meal'>('All');

  const categories = [
    { name: 'All', icon: <Utensils className="w-4 h-4" /> },
    { name: 'Kopi', icon: <Coffee className="w-4 h-4" /> },
    { name: 'Non-Kopi', icon: <IceCream className="w-4 h-4" /> },
    { name: 'Snack', icon: <Pizza className="w-4 h-4" /> },
    { name: 'Heavy Meal', icon: <Utensils className="w-4 h-4" /> },
  ];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#FDF5E6] min-h-screen pb-20">
      {/* Header */}
      <section className="bg-[#3E2723] text-white py-20 px-4 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Daftar Menu</h1>
        <p className="text-[#D7CCC8]">Cita Rasa Juara dengan Harga Kampung (Rp 25.000 – Rp 50.000)</p>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
        <div className="flex flex-wrap justify-center gap-2 bg-white p-2 rounded-2xl shadow-xl">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all ${
                activeCategory === cat.name
                  ? 'bg-[#3E2723] text-white'
                  : 'hover:bg-[#F5F5F5] text-stone-600'
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all group border border-stone-100">
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#3E2723]">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-[#3E2723] mb-2">{item.name}</h3>
                <p className="text-stone-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#3E2723] font-bold text-xl">Rp {item.price}</span>
                  <a
                    href={`https://wa.me/6281215819525?text=Halo%20Kokambar,%20saya%20ingin%20memesan%20${encodeURIComponent(item.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#FDF5E6] rounded-full hover:bg-[#3E2723] hover:text-white transition-colors"
                  >
                    <ArrowRightIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-stone-500 text-xl italic">Kategori ini akan segera hadir!</p>
          </div>
        )}
      </section>
    </div>
  );
};

const ArrowRightIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);

export default Menu;
