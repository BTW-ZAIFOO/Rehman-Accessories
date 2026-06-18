'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useFilters } from '@/context/FilterContext';
import { mockProducts } from '@/data/mockProducts';
import { AccessoryCategory } from '@/types/product';

export default function Home() {
  const router = useRouter();
  const { setSelectedModel, setSelectedCategory } = useFilters();

  // Filter out items marked as trending for Section D
  const trendingProducts = mockProducts.filter(p => p.isTrending);

  const popularModels = [
    'iPhone 15 Pro Max',
    'iPhone 15 Pro',
    'iPhone 14 Pro Max',
    'Samsung S24 Ultra',
    'Samsung S23 Ultra',
    'Google Pixel 8 Pro',
    'Xiaomi 14 Ultra'
  ];

  const curationHubs = [
    {
      title: 'Device Protection',
      category: 'Protection' as AccessoryCategory,
      desc: 'Premium armored cases, tempered glasses, and impact lens shields.',
      count: 'Premium Cases & Glass'
    },
    {
      title: 'Intelligent Power',
      category: 'Power' as AccessoryCategory,
      desc: 'Next-gen GaN chargers, durable braided cables, and power banks.',
      count: 'Charging Modules'
    },
    {
      title: 'Internal Battery Cells',
      category: 'Batteries' as AccessoryCategory,
      desc: 'Zero-cycle, high-density premium replacement power cells.',
      count: 'OEM Specification'
    },
    {
      title: 'High-Fidelity Display Panels',
      category: 'Panels' as AccessoryCategory,
      desc: 'Grade-A replacement AMOLED and LCD digitized screen assemblies.',
      count: '120Hz Native Touch'
    }
  ];

  const qualityManifesto = [
    {
      icon: '🛡️',
      title: 'Resilient Quality Engineering',
      body: 'Every armor solution and structural screen panel undergoes rigorous dimensional tolerance testing to guarantee an exact fit.'
    },
    {
      icon: '⚡',
      title: 'Intelligent Cell Safety',
      body: 'Our power adapters and premium replacement battery matrices feature smart overcurrent chips to safeguard core hardware boards.'
    },
    {
      icon: '💎',
      title: 'Fidelity Guaranteed',
      body: 'Display panel units feature original touch responsiveness, native refresh rates, and accurate color matching parameters.'
    }
  ];

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value) {
      setSelectedModel(value);
      router.push('/catalog');
    }
  };

  const handleCategoryClick = (category: AccessoryCategory) => {
    setSelectedCategory(category);
    router.push('/catalog');
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center">
      {/* ========================================================= */}
      {/* SECTION A & C: HERO CANVAS & MATCHER COMPONENT            */}
      {/* ========================================================= */}
      <section className="relative w-full min-h-[75vh] flex flex-col items-center justify-center px-6 text-center overflow-hidden border-b" style={{ borderColor: 'var(--card-border)' }}>
        <div className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-20 bg-[radial-gradient(circle_at_center,rgba(150,150,150,0.15)_0,transparent_60%)]" />
        
        <div className="max-w-4xl mx-auto z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase glass-panel">
            <span>Premium Showroom Phase 1</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1]" style={{ color: 'var(--accent)' }}>
            High-Grade Armor & <br />
            Precision Power Components
          </h1>
          
          <p className="max-w-xl mx-auto text-base sm:text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
            Curating resilient device protection, zero-cycle internal batteries, high-fidelity replacement panels, and premium content-creator utility assets.
          </p>

          <div className="pt-4">
            <button 
              onClick={() => router.push('/catalog')}
              className="text-xs tracking-widest uppercase font-bold px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 shadow-md cursor-pointer"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
            >
              Explore Digital Showroom
            </button>
          </div>
        </div>

        <div className="w-full max-w-2xl mx-auto px-4 mt-16 z-10">
          <div className="w-full p-6 rounded-2xl glass-panel text-left shadow-lg">
            <label 
              htmlFor="device-matcher" 
              className="block text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: 'var(--accent)' }}
            >
              ⚡ Hardware Compatibility Matcher
            </label>
            
            <div className="relative">
              <select
                id="device-matcher"
                onChange={handleModelChange}
                defaultValue=""
                className="w-full px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 appearance-none outline-none border cursor-pointer focus:ring-1"
                style={{ 
                  backgroundColor: 'var(--background)', 
                  color: 'var(--accent)',
                  borderColor: 'var(--card-border)'
                }}
              >
                <option value="" disabled>Select your exact phone hardware model...</option>
                {popularModels.map((model) => (
                  <option key={model} value={model} className="py-2">
                    {model}
                  </option>
                ))}
              </select>
              
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-60">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION B: STRATEGIC CURATION GRID                        */}
      {/* ========================================================= */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col mb-12">
          <h2 className="text-2xl font-black tracking-tight uppercase" style={{ color: 'var(--accent)' }}>
            Core Curation Hubs
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
            Select a specialized segment to open the showroom inventory array.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {curationHubs.map((hub) => (
            <div 
              key={hub.title}
              onClick={() => handleCategoryClick(hub.category)}
              className="group relative p-8 rounded-2xl glass-panel transition-all duration-300 hover:scale-[1.01] cursor-pointer flex flex-col justify-between min-h-[180px] shadow-sm hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60" style={{ color: 'var(--accent)' }}>
                  {hub.count}
                </span>
                <h3 className="text-xl font-bold transition-colors group-hover:opacity-80" style={{ color: 'var(--accent)' }}>
                  {hub.title}
                </h3>
                <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--muted)' }}>
                  {hub.desc}
                </p>
              </div>
              
              <div className="flex items-center gap-1 text-xs font-semibold tracking-wider uppercase mt-6 group-hover:translate-x-1 transition-transform" style={{ color: 'var(--accent)' }}>
                Browse Collection 
                <span className="text-sm">→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION D: THE SPOTLIGHT REEL (TRENDING NOW)              */}
      {/* ========================================================= */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 border-t" style={{ borderColor: 'var(--card-border)' }}>
        <div className="flex flex-col mb-12">
          <h2 className="text-2xl font-black tracking-tight uppercase" style={{ color: 'var(--accent)' }}>
            Showroom Spotlight
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
            Explore currently high-demand modules and trending hardware additions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {trendingProducts.map((product) => (
            <div 
              key={product.id}
              className="group rounded-2xl overflow-hidden glass-panel flex flex-col justify-between shadow-sm transition-all duration-300 hover:translate-y-[-2px]"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md glass-panel" style={{ color: 'var(--muted)' }}>
                    {product.category}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">
                    ● {product.availability}
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--accent)' }}>
                  {product.name}
                </h3>
                <p className="text-xs line-clamp-2 leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {product.description}
                </p>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-dashed mt-4" style={{ borderColor: 'var(--card-border)' }}>
                <span className="text-xs font-medium tracking-wide" style={{ color: 'var(--muted)' }}>
                  {product.basePrice}
                </span>
                <button
                  onClick={() => router.push('/catalog')}
                  className="text-[10px] tracking-widest font-bold uppercase px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
                >
                  View Blueprint
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION E: THE QUALITY MANIFESTO (BRAND PILLARS)          */}
      {/* ========================================================= */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 border-t" style={{ borderColor: 'var(--card-border)' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
          {qualityManifesto.map((item) => (
            <div key={item.title} className="space-y-3">
              <div className="text-3xl">{item.icon}</div>
              <h3 className="text-base font-bold tracking-tight uppercase" style={{ color: 'var(--accent)' }}>
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}