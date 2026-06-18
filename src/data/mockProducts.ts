import { Product, AccessoryCategory } from '@/types/product';

/**
 * High-Fidelity catalog inventory matrix.
 * Structured to perfectly match your project's native Product types interface.
 */
export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Ultra-Armor MagSafe Case',
    slug: 'ultra-armor-magsafe-case',
    category: 'Protection' as AccessoryCategory,
    description: 'Military-grade drop protective case built with dynamic internal impact structural patterns and reinforced premium metallic button accents.',
    basePrice: 'Premium Quality', // Restored to string to fix TS Error 2322
    imageUrl: 'https://au.tech21.com/cdn/shop/files/T21-11374_iphone17pro_evodusk-ms_titanium_D_1_76a9210b-2b3f-4a48-9e5e-c21a839b3e70.jpg?v=1757116102',
    compatibleModels: ['iPhone 15 Pro', 'iPhone 15 Pro Max', 'Samsung S24 Ultra'],
    features: [
      '12ft Drop Protection Certified', 
      'Integrated Neodymium N52 Magnets', 
      'Anti-Yellowing Polycarbonate Canvas'
    ],
    variants: [
      { color: 'Carbon Black' }, // Restored to inline dynamic shapes to fix TS Error 2353
      { color: 'Titanium Gray' }
    ],
    isTrending: true,
    availability: 'In Stock'
  },
  {
    id: 'p2',
    name: 'HyperCharge 65W GaN Adapter',
    slug: 'hypercharge-65w-gan-adapter',
    category: 'Power' as AccessoryCategory,
    description: 'Next-generation Gallium Nitride multi-port high-speed travel block engineering delivering safe, intelligent power delivery profiles.',
    basePrice: 'Fast Charging',
    imageUrl: 'https://image.made-in-china.com/2f0j00zqkhtCvdZTMV/GaN-Charger-USB-a-USB-C-65W-Factory-Pd-Three-Ports-for-Quick-Charging-HS-Code-Adapter-Power-Adaptor-Mobilephone-Accessories-Cell-Phone-Charger-Phone-Charger.jpg',
    compatibleModels: ['Universal Type-C Hardware', 'MacBook Air', 'iPad Pro'],
    features: [
      'Dual USB-C PD Ports + Single USB-A', 
      'Smart Thermal Management Monitoring', 
      'Foldable Form Factor Design'
    ],
    variants: [],
    isTrending: true,
    availability: 'In Stock'
  },
  {
    id: 'p3',
    name: 'High-Capacity Replacement Battery Unit',
    slug: 'premium-replacement-battery-iphone13',
    category: 'Batteries' as AccessoryCategory,
    description: 'Zero-cycle, high-density internal replacement power core engineered with premium polymer formulation matching OEM specs exactly.',
    basePrice: 'Inquire Availability',
    imageUrl: 'https://cdn-ijlmj.nitrocdn.com/oBrbkZFPsqYboHsNmfSRLloOmMoDxvdo/assets/images/optimized/rev-d962037/mophoneparts.com/wp-content/uploads/2025/10/fc400cd29b20bb80e13ad2b2487d4b2f.jpg',
    compatibleModels: ['iPhone 13', 'iPhone 13 Pro'],
    features: [
      'Original Equipment Capacity Structure', 
      'Overcharge & Short Circuit Safety Gateway', 
      'Includes Pro Adhesive Strips Matrix'
    ],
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
    category: 'Panels' as AccessoryCategory,
    description: 'Grade-A ultra-crisp replacement digitized touch glass assembly layer holding rich color spectrum array reproduction scores.',
    basePrice: 'Elite Tier Repair',
    imageUrl: 'https://fonepro.pk/wp-content/uploads/2022/06/Hcdff05b90aca4fe1b5858b7a7f04fce2U.png',
    compatibleModels: ['Samsung S23 Ultra'],
    features: [
      '120Hz Smooth Refresh Architecture Native Response', 
      'High Contrast True-Black Pixel Density', 
      'Pre-installed Optical Oleophobic Coating Layer'
    ],
    variants: [
      { panelType: 'Super AMOLED' }
    ],
    isTrending: true,
    availability: 'Limited'
  }
];