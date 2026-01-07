
export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: 'Kopi' | 'Non-Kopi' | 'Snack' | 'Heavy Meal';
  description?: string;
  imageUrl?: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}
