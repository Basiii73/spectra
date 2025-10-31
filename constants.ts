import { GalleryItem, Package } from './types';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'nova',
    title: 'Nova Industries',
    imageUrl: 'https://picsum.photos/seed/nova/600/400',
    category: 'logo',
    brandGuidelines: {
      colors: [
        { name: 'Nova Blue', hex: '#00529B' },
        { name: 'Cosmic Silver', hex: '#C0C0C0' },
        { name: 'Deep Space', hex: '#2C3E50' },
        { name: 'Starlight White', hex: '#FFFFFF' },
      ],
      typography: {
        fontFamily: 'Montserrat',
        description: 'A modern, geometric sans-serif font that is clean, professional, and easy to read.',
      },
      logoUsage: 'Maintain a clear space of at least 25% of the logo width around the logo. Do not stretch, distort, or change the colors of the logo.',
    },
  },
  {
    id: 'terra',
    title: 'Terra Verde',
    imageUrl: 'https://picsum.photos/seed/terra/600/400',
    category: 'logo',
    brandGuidelines: {
      colors: [
        { name: 'Forest Green', hex: '#228B22' },
        { name: 'Earth Brown', hex: '#D2B48C' },
        { name: 'Sky Blue', hex: '#87CEEB' },
        { name: 'Sunbeam Yellow', hex: '#FFD700' },
      ],
      typography: {
        fontFamily: 'Lora',
        description: 'An elegant serif font that conveys tradition and a connection to nature. Perfect for headings.',
      },
      logoUsage: 'The logo should primarily be used on light backgrounds. When on a dark background, the white version of the logo must be used.',
    },
  },
  { id: 'ignite', title: 'Ignite Fitness', imageUrl: 'https://picsum.photos/seed/ignite/600/400', category: 'logo' },
  { id: 'aether', title: 'Aether Airways', imageUrl: 'https://picsum.photos/seed/aether/600/400', category: 'logo' },

  { id: 'event-flyer-1', title: 'Summer Music Fest', imageUrl: 'https://picsum.photos/seed/flyer1/400/600', category: 'flyer' },
  { id: 'event-flyer-2', title: 'Corporate Conference', imageUrl: 'https://picsum.photos/seed/flyer2/400/600', category: 'flyer' },
  { id: 'product-flyer', title: 'New Tech Gadget', imageUrl: 'https://picsum.photos/seed/flyer3/400/600', category: 'flyer' },
  { id: 'sale-flyer', title: 'Retail Season Sale', imageUrl: 'https://picsum.photos/seed/flyer4/400/600', category: 'flyer' },

  { id: 'movie-poster', title: 'Cosmic Odyssey', imageUrl: 'https://picsum.photos/seed/poster1/400/600', category: 'poster' },
  { id: 'art-poster', title: 'Abstract Dreams', imageUrl: 'https://picsum.photos/seed/poster2/400/600', category: 'poster' },
  { id: 'motivation-poster', title: 'Create & Inspire', imageUrl: 'https://picsum.photos/seed/poster3/400/600', category: 'poster' },
  { id: 'travel-poster', title: 'Explore the World', imageUrl: 'https://picsum.photos/seed/poster4/400/600', category: 'poster' },
];

export const PACKAGES: Package[] = [
  {
    tier: 'Golden',
    name: 'Basic',
    price: 999,
    features: ['Logo Design', 'Basic Brand Guidelines', 'Business Card Design', '2 Revisions'],
  },
  {
    tier: 'Platinum',
    name: 'Medium',
    price: 2499,
    features: ['Everything in Golden', 'Social Media Kit', 'Stationery Design', '5 Revisions', 'Dedicated Account Manager'],
  },
  {
    tier: 'Premium',
    name: 'High',
    price: 4999,
    features: ['Everything in Platinum', 'Website Design (Up to 5 Pages)', 'Full Brand Strategy', 'Unlimited Revisions', 'Priority Support'],
  },
];
