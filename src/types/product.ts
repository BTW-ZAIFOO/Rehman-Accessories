/**
 * Product categories for catalog filtering and site navigation.
 */
export type AccessoryCategory = 
  | 'Protection' 
  | 'Power' 
  | 'Audio' 
  | 'Utility' 
  | 'Batteries' 
  | 'Panels';

/**
 * Real-time inventory status indicators.
 */
export type ProductAvailability = 'In Stock' | 'Limited' | 'Coming Soon';

/**
 * Optional attributes for product variants.
 */
export interface ProductVariant {
  color?: string;
  capacity?: string;
  panelType?: string;
  priceModifier?: number;
}

/**
 * Core product interface defining the structure for catalog data.
 */
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: AccessoryCategory;
  description: string;
  /** Display price or pricing status (e.g., "$49.99" or "Inquire") */
  basePrice: string;
  imageUrl: string;
  /** List of device models compatible with this product */
  compatibleModels: string[];
  /** Key features for product detail highlights */
  features: string[];
  variants?: ProductVariant[];
  isTrending: boolean;
  availability: ProductAvailability;
}

/**
 * Utility to extract the primary display label from a variant.
 */
export function getVariantLabel(variant: ProductVariant): string {
  return variant.color || variant.capacity || variant.panelType || 'Standard';
}