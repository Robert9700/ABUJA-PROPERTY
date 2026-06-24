export interface Property {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string; // e.g., Maitama, Asokoro, etc.
  address: string;
  beds: number;
  baths: number;
  sqm: number;
  type: 'mansion' | 'villa' | 'penthouse' | 'terrace' | 'apartment' | 'land';
  purpose: 'buy' | 'rent' | 'short-let';
  images: string[];
  videoUrl: string;
  description: string;
  amenities: string[];
  securityLevel: 'high' | 'maximum' | 'standard';
  estateName?: string;
  isFeatured: boolean;
  roi: number; // annual ROI percentage
  coordinates: { x: number; y: number }; // Relative position on our interactive map
  nearbyAmenities: string[];
}

export interface Neighborhood {
  id: string;
  name: string;
  avgPriceBuy: string;
  avgPriceRent: string;
  investmentOpportunity: string;
  schools: string[];
  hospitals: string[];
  shoppingCentres: string[];
  securityLevel: 'Maximum' | 'Very High' | 'High';
  accessibility: string;
  description: string;
  image: string;
}

export interface Lead {
  id: string;
  type: 'inquiry' | 'inspection' | 'guide_download' | 'sell_listing';
  name: string;
  email: string;
  phone: string;
  details: string; // property title, budget, custom message, etc.
  timestamp: string;
  propertyId?: string;
  budget?: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
}
