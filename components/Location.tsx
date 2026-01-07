
import React from 'react';
import { CAFE_INFO } from '../constants';
import { MapPin, Phone, MessageCircle, Navigation, Copy } from 'lucide-react';

const Location: React.FC = () => {
  const copyPlusCode = () => {
    navigator.clipboard.writeText(CAFE_INFO.plusCode);
    alert('Plus Code disalin!');
  };

  return (
    <div className="bg-[#FDF5E6] min-h-screen">
      {/* Header */}
      <section className="bg-[#3E2723] text-white py-20 px-4 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Lokasi & Kontak</h1>
        <p className="text-stone-300">Kami tunggu kehadiran Anda di Kokambar.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Details */}
        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[3rem] shadow-xl space-y-8">
            <h2 className="text-3xl font-serif font-bold text-[#3E2723]">Hubungi Kami</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#FDF5E6] p-4 rounded-2xl">
                  <MapPin className="text-[#3E2723] w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[#3E2723]">Alamat Lengkap</h4>
                  <p className="text-stone-600 mt-1">{CAFE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#FDF5E6] p-4 rounded-2xl">
                  <Phone className="text-[#3E2723] w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[#3E2723]">Nomor Telepon</h4>
                  <p className="text-stone-600 mt-1">{CAFE_INFO.whatsappDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#FDF5E6] p-4 rounded-2xl">
                  <Navigation className="text-[#3E2723] w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[#3E2723]">Plus Code / Koordinat</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-stone-600">{CAFE_INFO.plusCode}</p>
                    <button onClick={copyPlusCode} className="text-[#3E2723] hover:text-black">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=-7.7831,110.3912"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#3E2723] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#4E342E] transition-all"
              >
                <Navigation className="w-5 h-5" />
                Buka Maps
              </a>
              <a
                href={`https://wa.me/${CAFE_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border-2 border-[#3E2723] text-[#3E2723] py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#3E2723] hover:text-white transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Map Embed */}
        <div className="h-[500px] lg:h-auto bg-stone-200 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.887635674061!2d110.3957582760233!3d-7.788544077287752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5996a0b9435b%3A0xe54e1a067a988d8b!2sKopi%20Kampung%20Ambarukmo!5e0!3m2!1sid!2sid!4v1709456789012!5m2!1sid!2sid"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Location;
