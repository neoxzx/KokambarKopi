
import React from 'react';
import { CAFE_INFO } from '../constants';
import { Instagram, MapPin, Phone, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A1A1A] text-stone-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand & Tagline */}
          <div>
            <h3 className="text-white font-serif text-2xl font-bold mb-4">Kokambar</h3>
            <p className="mb-6">{CAFE_INFO.tagline}</p>
            <div className="flex space-x-4">
              <a href={CAFE_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Info */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-lg mb-2">Informasi Cepat</h4>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <p className="text-sm">{CAFE_INFO.address}</p>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{CAFE_INFO.whatsappDisplay}</p>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{CAFE_INFO.hours}</p>
            </div>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Layanan Kami</h4>
            <ul className="space-y-2 text-sm">
              <li>• Makan di tempat</li>
              <li>• Bawa pulang</li>
              <li>• Pesan antar via WhatsApp</li>
              <li>• Parkir Luas</li>
              <li>• WiFi Gratis</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Kopi Kampung Ambarukmo (Kokambar). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
