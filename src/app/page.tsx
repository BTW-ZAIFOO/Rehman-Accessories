'use client';

import React from 'react';
import { mockProducts } from '@/data/mockProducts';
import { AccessoryCategory } from '@/types/product';
import { ShieldCheck, Zap, Gem } from 'lucide-react';
import HeroCanvas from '@/components/home/modules/HeroCanvas';
import CurationHubs from '@/components/home/modules/CurationHubs';
import ShowroomSpotlight from '@/components/home/modules/ShowroomSpotlight';
import QualityManifesto from '@/components/home/modules/QualityManifesto';

export default function Home() {
  const trendingProducts = mockProducts.filter((p) => p.isTrending);

  const popularModels = [
    'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 14 Pro Max',
    'Samsung S24 Ultra', 'Samsung S23 Ultra', 'Google Pixel 8 Pro', 'Xiaomi 14 Ultra'
  ];

  const curationHubs = [
    {
      title: 'Device Protection',
      category: 'Protection' as AccessoryCategory,
      desc: 'Premium armored architecture, scratch-resistant protection matrices, and structural impact lens shields.',
      count: 'Premium Shielding'
    },
    {
      title: 'Intelligent Power',
      category: 'Power' as AccessoryCategory,
      desc: 'Next-gen compact GaN chargers, rugged high-frequency braided data lines, and dynamic power hubs.',
      count: 'Charging Modules'
    },
    {
      title: 'Internal Battery Cells',
      category: 'Batteries' as AccessoryCategory,
      desc: 'Zero-cycle, high-density premium chemical internal architecture cells built for precision durability.',
      count: 'OEM Matrix Specifications'
    },
    {
      title: 'High-Fidelity Display Panels',
      category: 'Panels' as AccessoryCategory,
      desc: 'Grade-A native replacement AMOLED digitized modular screens matching structural performance factors.',
      count: '120Hz Native Core'
    }
  ];

  const qualityManifesto = [
    {
      icon: <ShieldCheck className="w-5 h-5 opacity-70" style={{ color: 'var(--accent)' }} />,
      title: 'Resilient Quality Engineering',
      body: 'Every armor solution and structural screen panel undergoes rigorous dimensional tolerance testing to guarantee an exact architectural fit.'
    },
    {
      icon: <Zap className="w-5 h-5 opacity-70" style={{ color: 'var(--accent)' }} />,
      title: 'Intelligent Cell Safety',
      body: 'Our power adapters and premium replacement battery matrices feature smart overcurrent chips to safeguard core hardware boards.'
    },
    {
      icon: <Gem className="w-5 h-5 opacity-70" style={{ color: 'var(--accent)' }} />,
      title: 'Fidelity Guaranteed',
      body: 'Display panel units feature original touch responsiveness, native hardware refresh loops, and accurate color balance curves.'
    }
  ];

  return (
    <div className="w-full min-h-screen flex flex-col items-center selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Component Layer 1: Main Title Canvas Block */}
      <HeroCanvas popularModels={popularModels} />

      {/* Component Layer 2: Filterable Navigation Arrays */}
      <CurationHubs hubs={curationHubs} />

      {/* Component Layer 3: Showroom Spotlight Real */}
      <ShowroomSpotlight products={trendingProducts} />

      {/* Component Layer 4: Quality Pillars Node Map */}
      <QualityManifesto manifesto={qualityManifesto} />
    </div>
  );
}