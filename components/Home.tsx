
import React from 'react';
import { Link } from 'react-router-dom';
import { CAFE_INFO } from '../constants';
import { Star, MapPin, Phone, Menu, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=2000"
            alt="Cafe Ambience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-7xl font-serif text-white font-bold mb-6 leading-tight">
            {CAFE_INFO.name}
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 mb-10 italic">
            "{CAFE_INFO.tagline}"
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/location"
              className="bg-[#D7CCC8] text-[#3E2723] px-8 py-4 rounded-full font-bold flex items-center space-x-2 hover:bg-white transition-all transform hover:scale-105"
            >
              <MapPin className="w-5 h-5" />
              <span>Lihat Lokasi</span>
            </Link>
            <a
              href={`https://wa.me/${CAFE_INFO.whatsapp}`}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold flex items-center space-x-2 hover:bg-white hover:text-[#3E2723] transition-all transform hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
            <Link
              to="/menu"
              className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold flex items-center space-x-2 hover:bg-white/20 transition-all transform hover:scale-105"
            >
              <Menu className="w-5 h-5" />
              <span>Lihat Menu</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Bar */}
      <section className="bg-[#3E2723] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border-r border-stone-700 last:border-0">
            <div className="flex justify-center mb-2">
              <Star className="w-8 h-8 text-yellow-500 fill-current" />
            </div>
            <h3 className="text-2xl font-bold">{CAFE_INFO.rating} / 5</h3>
            <p className="text-stone-400">{CAFE_INFO.reviewsCount} Ulasan Google</p>
          </div>
          <div className="p-6 border-r border-stone-700 last:border-0">
            <h3 className="text-2xl font-bold font-serif mb-2">Rp 25k - 50k</h3>
            <p className="text-stone-400">Harga Terjangkau</p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">Layanan Lengkap</h3>
            <p className="text-stone-400">Dine-in | Takeaway | Delivery</p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-[#FDF5E6]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
              alt="Cozy Interior"
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-4xl font-serif font-bold text-[#3E2723]">Nongkrong Nyaman Nuansa Kampung</h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Nikmati sensasi ngopi otentik di Kopi Kampung Ambarukmo. Kami menyatukan keramahan desa dengan kualitas kopi juara di jantung Ambarukmo. Tempat sempurna untuk berdiskusi, nugas, atau sekadar melepas lelah hingga dini hari.
            </p>
            <Link to="/about" className="inline-flex items-center space-x-2 text-[#3E2723] font-bold hover:underline">
              <span>Baca Cerita Kami</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
