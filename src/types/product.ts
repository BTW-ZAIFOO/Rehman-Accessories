/**
 * Strict product categorization matrix.
 * Maps directly to global catalog filtering and navigation routes.
 */
export type AccessoryCategory = 
  | 'Protection' 
  | 'Power' 
  | 'Audio' 
  | 'Utility' 
  | 'Batteries' 
  | 'Panels';

/**
 * Global stock condition metric flags.
 */
export type ProductAvailability = 'In Stock' | 'Limited' | 'Coming Soon';

/**
 * High-fidelity variant specifications for modular internal architectures.
 * Implements loose optional parameters with predefined type configurations.
 */
export interface ProductVariant {
  /** Visual presentation property (e.g., "Carbon Black", "Titanium Gray") */
  color?: string;
  /** Internal hardware fuel capacities (e.g., "3227mAh") */
  capacity?: string;      
  /** Digital layer glass structures (e.g., "Super AMOLED", "OLED") */
  panelType?: string;     
  /** Numeric price shifts reserved for upcoming runtime commerce additions */
  priceModifier?: number;  
}

/**
 * Root product database entry schema blueprint.
 * Clean, scannable architecture structured for high-performance rendering.
 */
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: AccessoryCategory;
  description: string;
  /** Presentation-tier pricing indicator (e.g., "Premium Quality", "Elite Tier Repair") */
  basePrice: string;       
  imageUrl: string;
  /** Array of verified compatible device targets */
  compatibleModels: string[]; 
  /** High-value characteristic highlights processed in modal detail popups */
  features: string[];      
  variants?: ProductVariant[];
  isTrending: boolean;
  availability: ProductAvailability;
}

// ==========================================
// Type Guards & Utility Helper Extensions
// ==========================================

/**
 * Run-time helper utility to immediately pull the primary attribute value of an active variant node.
 */
export function getVariantLabel(variant: ProductVariant): string {
  if (variant.color) return variant.color;
  if (variant.capacity) return variant.capacity;
  if (variant.panelType) return variant.panelType;
  return 'Standard Edition';
}