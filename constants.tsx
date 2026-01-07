
import { MenuItem, Review } from './types';

export const CAFE_INFO = {
  name: "Kopi Kampung Ambarukmo (Kokambar)",
  tagline: "Ngopi Kampung, Rasa Juara di Ambarukmo",
  rating: 4.6,
  reviewsCount: 4151,
  priceRange: "Rp 25.000 – Rp 50.000",
  address: "Jalan Kampung Ambarukmo, Jaranan, Banguntapan, Kec. Banguntapan, Kabupaten Bantul, Daerah Istimewa Yogyakarta 55281",
  plusCode: "6C63+XF Banguntapan, Bantul",
  whatsapp: "6281215819525",
  whatsappDisplay: "0812-1581-9525",
  hours: "Buka setiap hari, tutup pukul 01.30",
  socials: {
    instagram: "https://instagram.com/kokambar",
  }
};

export const MENU_ITEMS: MenuItem[] = [
  { id: '1', name: 'Es Kopi Susu Kokambar', price: '25.000', category: 'Kopi', description: 'Signature blend with palm sugar and fresh milk.', imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400' },
  { id: '2', name: 'Americano', price: '22.000', category: 'Kopi', description: 'Double shot of our finest local beans.', imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400' },
  { id: '3', name: 'Caramel Macchiato', price: '32.000', category: 'Kopi', description: 'Velvety espresso with caramel drizzle.', imageUrl: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=400' },
  { id: '4', name: 'Matcha Latte', price: '30.000', category: 'Non-Kopi', description: 'Premium ceremonial grade matcha.', imageUrl: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=400' },
  { id: '5', name: 'Iced Chocolate', price: '28.000', category: 'Non-Kopi', description: 'Rich dark chocolate mixed with creamy milk.', imageUrl: 'https://images.unsplash.com/photo-1544787210-2213d64ad9d4?auto=format&fit=crop&q=80&w=400' },
  { id: '6', name: 'Kentang Goreng', price: '20.000', category: 'Snack', description: 'Crispy golden fries with savory seasoning.', imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400' },
  { id: '7', name: 'Nasi Goreng Kokambar', price: '35.000', category: 'Heavy Meal', description: 'Traditional kampung style fried rice.', imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=400' },
  { id: '8', name: 'Pisang Bakar Cokelat Keju', price: '22.000', category: 'Snack', description: 'Grilled banana with chocolate and cheese toppings.', imageUrl: 'https://images.unsplash.com/photo-1621841957884-1210fe19d66d?auto=format&fit=crop&q=80&w=400' },
];

export const REVIEWS: Review[] = [
  { id: 1, author: "Ahmad Rizky", rating: 5, text: "Tempat nongkrong paling asik di daerah Ambarukmo. Kopi kampungnya juara banget, suasananya tenang walau di pinggir kampung.", date: "2 minggu yang lalu" },
  { id: 2, author: "Siti Sarah", rating: 4, text: "Parkiran luas, pelayanan ramah. Cocok buat nugas sampai malam karena bukanya sampai jam setengah 2 pagi.", date: "1 bulan yang lalu" },
  { id: 3, author: "Budi Santoso", rating: 5, text: "Harga bersahabat untuk kantong mahasiswa. Makanannya juga enak-enak terutama Nasi Gorengnya.", date: "3 minggu yang lalu" },
];
