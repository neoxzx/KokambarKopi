
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Location from './components/Location';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/location" element={<Location />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Persistent WhatsApp Floating Button */}
        <a
          href="https://wa.me/6281215819525"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all transform hover:scale-110 flex items-center justify-center animate-bounce-slow"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.767 0 1.267.405 2.436 1.091 3.393L6.5 20.5l5.242-.857c.94.532 2.015.829 3.158.829 3.181 0 5.767-2.586 5.767-5.767 0-3.181-2.586-5.767-5.767-5.767zm0 1.153c2.551 0 4.614 2.063 4.614 4.614 0 2.551-2.063 4.614-4.614 4.614-1.029 0-1.97-.336-2.742-.906l-.196-.145-3.085.504.515-3.012-.162-.218a4.595 4.595 0 0 1-.944-2.837c0-2.551 2.063-4.614 4.614-4.614zm2.768 2.873c-.116-.116-.307-.116-.423 0l-.33.33c-.046.046-.116.059-.176.033-.18-.08-.663-.245-1.127-.656-.36-.319-.604-.712-.705-.889-.033-.06-.02-.132.026-.178l.215-.215c.079-.079.079-.208 0-.287l-.604-.604c-.079-.079-.208-.079-.287 0l-.251.251c-.267.267-.406.634-.383 1.008.056.88.528 2.031 1.761 3.125.861.765 1.782 1.248 2.625 1.45.378.09.761-.01 1.042-.29l.251-.251c.079-.079.079-.208 0-.287l-.604-.604z" />
          </svg>
        </a>
      </div>
    </Router>
  );
}

export default App;
