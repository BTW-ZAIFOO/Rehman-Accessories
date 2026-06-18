import { Product } from '@/types/product';

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Ultra-Armor MagSafe Case',
    slug: 'ultra-armor-magsafe-case',
    category: 'Protection',
    description: 'Military-grade drop protective case built with dynamic internal impact structural patterns and reinforced premium metallic button accents.',
    basePrice: 'Premium Quality',
    imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=500',
    compatibleModels: ['iPhone 15 Pro', 'iPhone 15 Pro Max', 'Samsung S24 Ultra'],
    features: ['12ft Drop Protection Certified', 'Integrated Neodymium N52 Magnets', 'Anti-Yellowing Polycarbonate Canvas'],
    variants: [
      { color: 'Carbon Black' },
      { color: 'Titanium Gray' }
    ],
    isTrending: true,
    availability: 'In Stock'
  },
  {
    id: 'p2',
    name: 'HyperCharge 65W GaN Adapter',
    slug: 'hypercharge-65w-gan-adapter',
    category: 'Power',
    description: 'Next-generation Gallium Nitride multi-port high-speed travel block engineering delivering safe, intelligent power delivery profiles.',
    basePrice: 'Fast Charging',
    imageUrl: 'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?q=80&w=500',
    compatibleModels: ['Universal Type-C Hardware', 'MacBook Air', 'iPad Pro'],
    features: ['Dual USB-C PD Ports + Single USB-A', 'Smart Thermal Management Monitoring', 'Foldable Form Factor Design'],
    isTrending: true,
    availability: 'In Stock'
  },
  {
    id: 'p3',
    name: 'High-Capacity Replacement Battery Unit',
    slug: 'premium-replacement-battery-iphone13',
    category: 'Batteries',
    description: 'Zero-cycle, high-density internal replacement power core engineered with premium polymer formulation matching OEM specs exactly.',
    basePrice: 'Inquire Availability',
    imageUrl: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=500',
    compatibleModels: ['iPhone 13', 'iPhone 13 Pro'],
    features: ['Original Equipment Capacity Structure', 'Overcharge & Short Circuit Safety Gateway', 'Includes Pro Adhesive Strips Matrix'],
    variants: [
      { capacity: '3227mAh' }
    ],
    isTrending: false,
    availability: 'In Stock'
  },
  {
    id: 'p4',
    name: 'Super AMOLED Premium Replacement Panel',
    slug: 'amoled-panel-s23-ultra',
    category: 'Panels',
    description: 'Grade-A ultra-crisp replacement digitized touch glass assembly layer holding rich color spectrum array reproduction scores.',
    basePrice: 'Elite Tier Repair',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=500',
    compatibleModels: ['Samsung S23 Ultra'],
    features: ['120Hz Smooth Refresh Architecture Native Response', 'High Contrast True-Black Pixel Density', 'Pre-installed Optical Oleophobic Coating Layer'],
    variants: [
      { panelType: 'Super AMOLED' }
    ],
    isTrending: true,
    availability: 'Limited'
  }
];