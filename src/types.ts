export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  favorites: string[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  city: string;
  type: 'House' | 'Plot' | 'Rent';
  images: string[];
  description: string;
  bedrooms?: number;
  bathrooms?: number;
  area: string;
  agent: { name: string; phone: string; email: string };
  reviews: Review[];
  featured?: boolean;
}
