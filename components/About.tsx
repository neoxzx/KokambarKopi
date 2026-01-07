
import React from 'react';
import { CAFE_INFO } from '../constants';
// Added Phone to the imports from lucide-react
import { CheckCircle2, Clock, Users, Coffee, Phone } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-[#FDF5E6]">
      {/* Header */}
      <section className="bg-[#3E2723] text-white py-20 px-4 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Tentang Kokambar</h1>
        <p className="text-stone-300 max-w-2xl mx-auto">Mengenal lebih dekat sudut kopi paling ikonik di Banguntapan.</p>
      </section>

      {/* Content */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold text-[#3E2723] mb-6">Konsep Ngopi Kampung</h2>
            <p className="text-stone-700 leading-relaxed mb-6">
              Kokambar (Kopi Kampung Ambarukmo) lahir dari keinginan untuk menghadirkan tempat berkumpul yang hangat layaknya di rumah sendiri. Dengan mempertahankan suasana "kampung" yang tenang namun tetap profesional dalam penyajian, kami telah menjadi destinasi favorit lintas generasi.
            </p>
            <p className="text-stone-700 leading-relaxed">
              Bagi kami, kopi bukan sekadar minuman, melainkan jembatan komunikasi. Itulah sebabnya kami tetap buka hingga pukul 01.30 setiap harinya, menyambut siapapun yang membutuhkan ruang untuk bercengkerama atau mencari inspirasi di malam hari.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400" alt="Cafe view 1" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
            <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=400" alt="Cafe view 2" className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8" />
            <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=400" alt="Cafe view 3" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
            <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400" alt="Cafe view 4" className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* Services & Hours */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-[#FDF5E6] p-10 rounded-3xl">
            <h3 className="text-2xl font-serif font-bold text-[#3E2723] mb-8 flex items-center gap-3">
              <CheckCircle2 className="text-[#3E2723]" /> Layanan Kami
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-stone-700">
                <Users className="w-5 h-5 text-[#3E2723]" />
                <span>Makan di tempat (Dine-in) dengan area indoor & outdoor</span>
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <Coffee className="w-5 h-5 text-[#3E2723]" />
                <span>Bawa pulang (Takeaway) dengan kemasan aman</span>
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <Phone className="w-5 h-5 text-[#3E2723]" />
                <span>Pesan antar via WhatsApp Messenger</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#3E2723] text-white p-10 rounded-3xl">
            <h3 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
              <Clock className="text-[#D7CCC8]" /> Jam Operasional
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-stone-700 pb-2">
                <span>Senin - Minggu</span>
                <span className="font-bold">Buka</span>
              </div>
              <div className="flex justify-between border-b border-stone-700 pb-2">
                <span>Waktu Tutup</span>
                <span className="font-bold">01.30 WIB</span>
              </div>
              <p className="text-stone-400 text-sm italic mt-4">
                *Kami tetap melayani pesanan terakhir 30 menit sebelum tutup.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
