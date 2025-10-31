export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  category: 'logo' | 'flyer' | 'poster';
  brandGuidelines?: BrandGuidelines;
}

export interface BrandGuidelines {
  colors: { name: string; hex: string }[];
  typography: {
    fontFamily: string;
    description: string;
  };
  logoUsage: string;
}

export interface Package {
  tier: 'Golden' | 'Platinum' | 'Premium';
  name: 'Basic' | 'Medium' | 'High';
  price: number;
  features: string[];
}
