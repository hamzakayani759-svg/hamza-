import { Property, User } from '../types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@estatehub.pk', role: 'admin', favorites: [] },
  { id: 'u2', name: 'Regular User', email: 'user@example.com', role: 'user', favorites: ['p1'] },
];

export const mockProperties: Property[] = [
  {
    id: 'p1',
    title: 'Luxury Villa in Sector E-7',
    price: 250000000,
    location: 'Sector E-7, Islamabad',
    city: 'Islamabad',
    type: 'House',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687931-cebf00463290?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A stunning 5-bedroom luxury house with modern architecture, swimming pool, and smart home features. Perfect for a large family looking for a premium lifestyle in the heart of Islamabad.',
    bedrooms: 5,
    bathrooms: 6,
    area: '1000 Sq. Yd.',
    agent: { name: 'Ali Khan', phone: '0300-1234567', email: 'ali@apnaghar.pk' },
    reviews: [
      { id: 'r1', userId: 'u2', userName: 'Regular User', rating: 5, comment: 'Beautiful property, great location!', date: '2023-10-15' }
    ],
    featured: true,
  },
  {
    id: 'p2',
    title: 'Modern House in DHA Phase 2',
    price: 85000000,
    location: 'DHA Phase 2, Islamabad',
    city: 'Islamabad',
    type: 'House',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Beautiful modern house located in the secure environment of DHA Phase 2. Great investment opportunity with high-end finishes.',
    bedrooms: 4,
    bathrooms: 4,
    area: '10 Marla',
    agent: { name: 'Sara Ahmed', phone: '0321-7654321', email: 'sara@apnaghar.pk' },
    reviews: [],
    featured: true,
  },
  {
    id: 'p3',
    title: 'Designer Home in Bahria Town',
    price: 65000000,
    location: 'Bahria Town Phase 8, Rawalpindi',
    city: 'Rawalpindi',
    type: 'House',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Luxury designer house in Bahria Town with imported fixtures, spacious lawn, and modern amenities.',
    bedrooms: 6,
    bathrooms: 7,
    area: '1 Kanal',
    agent: { name: 'Usman Tariq', phone: '0333-9876543', email: 'usman@apnaghar.pk' },
    reviews: [],
    featured: true,
  }
];
