export type AccessoryCategory = 
  | 'Protection' 
  | 'Power' 
  | 'Audio' 
  | 'Utility' 
  | 'Batteries' 
  | 'Panels';

export interface ProductVariant {
  color?: string;
  capacity?: string;      // e.g., "5000mAh" for Batteries
  panelType?: string;     // e.g., "OLED", "IPS LCD" for Panels
  priceModifier?: number;  // For Phase 2 pricing shifts
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: AccessoryCategory;
  description: string;
  basePrice: string;       // Display format text for Phase 1 (e.g., "Inquire Price")
  imageUrl: string;
  compatibleModels: string[]; // e.g., ["iPhone 15 Pro", "Samsung S24 Ultra"]
  features: string[];      // Bullet-points for details modal
  variants?: ProductVariant[];
  isTrending: boolean;
  availability: 'In Stock' | 'Limited' | 'Coming Soon';
}