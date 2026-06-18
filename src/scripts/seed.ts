import * as dotenv from 'dotenv';
import path from 'path';

// Force load .env.local from the project root directory
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

import { connectToDatabase } from '../lib/db';
import Product from '../models/Product';

const seedPayload = [
  {
    name: 'Ultra-Armor MagSafe Case',
    slug: 'ultra-armor-magsafe-case',
    category: 'Protection',
    description: 'Military-grade drop protection with a reinforced metallic finish.',
    price: 59.00,
    displayPriceLabel: '$59.00',
    imageUrl: 'https://au.tech21.com/cdn/shop/files/T21-11374_iphone17pro_evodusk-ms_titanium_D_1_76a9210b-2b3f-4a48-9e5e-c21a839b3e70.jpg?v=1757116102',
    compatibleModels: ['iPhone 15 Pro', 'iPhone 15 Pro Max', 'Samsung S24 Ultra'],
    features: ['12ft Drop Protection', 'Integrated Magnets', 'Anti-Yellowing Material'],
    variants: [{ color: 'Carbon Black', priceModifier: 0 }, { color: 'Titanium Gray', priceModifier: 5.00 }],
    isTrending: true,
    availability: 'In Stock'
  },
  {
    name: 'Super AMOLED Replacement Panel',
    slug: 'amoled-panel-s23-ultra',
    category: 'Panels',
    description: 'Grade-A touch display assembly with high contrast and vivid color reproduction.',
    price: 249.00,
    displayPriceLabel: '$249.00',
    imageUrl: 'https://fonepro.pk/wp-content/uploads/2022/06/Hcdff05b90aca4fe1b5858b7a7f04fce2U.png',
    compatibleModels: ['Samsung S23 Ultra'],
    features: ['120Hz Refresh Rate', 'True-Black Contrast', 'Oleophobic Coating'],
    variants: [{ panelType: 'Super AMOLED', priceModifier: 0 }],
    isTrending: true,
    availability: 'Limited'
  }
];

async function runSeeder() {
  // Validate presence of URI before attempting connection
  if (!process.env.MONGODB_URI) {
    console.error('Critical Error: MONGODB_URI is undefined. Ensure .env.local exists in the project root.');
    process.exit(1);
  }

  try {
    console.log('Connecting to database...');
    await connectToDatabase();
    
    console.log('Clearing existing product catalog...');
    await Product.deleteMany({});
    
    console.log(`Seeding ${seedPayload.length} products...`);
    await Product.insertMany(seedPayload);
    
    console.log('Database seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Database seeding failed:', error);
    process.exit(1);
  }
}

runSeeder();