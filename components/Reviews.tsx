
import React from 'react';
import { CAFE_INFO, REVIEWS } from '../constants';
import { Star, MessageSquare, Quote } from 'lucide-react';

const Reviews: React.FC = () => {
  return (
    <div className="bg-[#FDF5E6] min-h-screen">
      {/* Header & Stats */}
      <section className="bg-[#3E2723] text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-serif font-bold mb-8">Apa Kata Mereka?</h1>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-white/10 backdrop-blur-md p-10 rounded-[3rem]">
            <div className="text-center">
              <div className="text-6xl font-serif font-bold text-[#D7CCC8] mb-2">{CAFE_INFO.rating}</div>
              <div className="flex justify-center mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-6 h-6 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-stone-400">Rating Google Maps</p>
            </div>
            
            <div className="hidden md:block w-px h-24 bg-stone-700"></div>
            
            <div className="text-center">
              <div className="text-5xl font-serif font-bold text-white mb-2">{CAFE_INFO.reviewsCount.toLocaleString()}</div>
              <p className="text-stone-400">Total Ulasan Positif</p>
            </div>
          </div>
        </div>
      </section>

      {/* Review Cards */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-[2rem] shadow-xl relative group">
              <Quote className="absolute top-6 right-8 w-12 h-12 text-[#FDF5E6] group-hover:text-[#D7CCC8] transition-colors" />
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-stone-600 mb-6 italic leading-relaxed">"{review.text}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#3E2723] rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {review.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-[#3E2723]">{review.author}</h4>
                  <p className="text-xs text-stone-400">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center bg-white py-16 px-4 rounded-[3rem] shadow-lg border-2 border-dashed border-[#D7CCC8]">
          <MessageSquare className="w-16 h-16 text-[#3E2723] mx-auto mb-6" />
          <h2 className="text-3xl font-serif font-bold text-[#3E2723] mb-4">Sudah Pernah ke Kokambar?</h2>
          <p className="text-stone-600 mb-8 max-w-xl mx-auto">Pengalaman Anda sangat berarti bagi kami. Bagikan cerita ngopi Anda di Google Maps untuk membantu pelanggan lain menemukan kami!</p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#3E2723] text-white px-10 py-4 rounded-full font-bold hover:bg-[#4E342E] transition-all transform hover:scale-105"
          >
            Tinggalkan Ulasan Anda
          </a>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
