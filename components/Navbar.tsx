
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Coffee } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Ulasan', path: '/reviews' },
    { name: 'Lokasi', path: '/location' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-[#3E2723] text-stone-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <Coffee className="w-8 h-8 text-[#D7CCC8] group-hover:scale-110 transition-transform" />
            <span className="font-serif text-2xl font-bold tracking-tight">KOKAMBAR</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-[#D7CCC8] border-b-2 border-[#D7CCC8]'
                      : 'hover:text-[#D7CCC8]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/6281215819525"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D7CCC8] text-[#3E2723] px-5 py-2 rounded-full text-sm font-bold hover:bg-[#BCAAA4] transition-all transform hover:scale-105"
              >
                Pesan Sekarang
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-stone-100 hover:text-[#D7CCC8]"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#3E2723] border-t border-stone-800 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-[#4E342E] text-[#D7CCC8]'
                    : 'hover:bg-[#4E342E] hover:text-[#D7CCC8]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
