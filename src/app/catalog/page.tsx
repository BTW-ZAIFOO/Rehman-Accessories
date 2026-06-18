'use client';

import React, { useState } from 'react';
import { useFilters } from '@/context/FilterContext';
import { mockProducts } from '@/data/mockProducts';
import { Product, AccessoryCategory } from '@/types/product';

// Mapping static placeholders for image nodes
const categoryImages: Record<string, string> = {
  Batteries: 'image_agent_tag_2658396376032274172',
  Audio: 'image_agent_tag_2658396376032276375',
  Panels: 'image_agent_tag_2658396376032276065',
};

export default function CatalogPage() {
  const { 
    selectedCategory, setSelectedCategory, 
    selectedModel, setSelectedModel,
    searchQuery, setSearchQuery, 
    resetFilters 
  } = useFilters();

  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);

  const categories: (AccessoryCategory | 'All')[] = [
    'All', 'Protection', 'Power', 'Audio', 'Utility', 'Batteries', 'Panels'
  ];
  
  const popularModels = [
    'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 14 Pro Max', 
    'Samsung S24 Ultra', 'Samsung S23 Ultra', 'Google Pixel 8 Pro'
  ];

  const filteredProducts = mockProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesModel = !selectedModel || product.compatibleModels.some(m => m.toLowerCase().includes(selectedModel.toLowerCase()));
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesModel && matchesSearch;
  });

  const handleWhatsAppInquiry = (product: Product) => {
    const businessNumber = '923000000000';
    const message = `Hello Rehman Mobile, I would like to inquire about the availability and pricing of the product: ${product.name} (${product.id}).`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${businessNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24 min-h-screen transition-colors duration-300">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4 border-b pb-8" style={{ borderColor: 'var(--card-border)' }}>
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>Digital Showroom</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Browse through premium accessories, core internal battery blocks, and display modules.</p>
        </div>
        
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search inventory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl text-xs font-medium outline-none border transition-all duration-200 focus:ring-1 focus:ring-emerald-500"
            style={{ backgroundColor: 'var(--card-bg)', color: 'var(--accent)', borderColor: 'var(--card-border)' }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* ========================================================= */}
        {/* SECTION A: FILTER COMMAND CENTER (SIDEBAR)                */}
        {/* ========================================================= */}
        <aside className="space-y-6 lg:sticky lg:top-28 h-fit">
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-60" style={{ color: 'var(--accent)' }}>Segments</h3>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
                    selectedCategory === cat 
                      ? 'shadow-sm' 
                      : 'border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                  style={{
                    backgroundColor: selectedCategory === cat ? 'var(--accent)' : 'transparent',
                    color: selectedCategory === cat ? 'var(--accent-invert)' : 'var(--accent)',
                  }}
                >
                  {cat === 'All' ? '✨ All Collections' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--card-border)' }}>
            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-60" style={{ color: 'var(--accent)' }}>Device Alignment</h3>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl text-xs font-semibold border outline-none cursor-pointer appearance-none"
              style={{ backgroundColor: 'var(--card-bg)', color: 'var(--accent)', borderColor: 'var(--card-border)' }}
            >
              <option value="">All Models Architecture</option>
              {popularModels.map(model => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
          </div>

          {(selectedCategory !== 'All' || selectedModel || searchQuery) && (
            <button 
              onClick={resetFilters}
              className="text-[10px] uppercase font-bold tracking-widest text-red-500 hover:underline cursor-pointer block pt-2"
            >
              ✕ Clear Filters
            </button>
          )}
        </aside>

        {/* ========================================================= */}
        {/* SECTION B: DYNAMIC PRODUCT MATRIX                         */}
        {/* ========================================================= */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="w-full text-center py-20 rounded-2xl glass-panel border border-dashed" style={{ borderColor: 'var(--card-border)' }}>
              <p className="text-sm font-medium" style={{ color: 'var(--muted)' }}>No components match your current active filter queries.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const productImg = (product as any).image || categoryImages[product.category];

                return (
                  <div 
                    key={product.id}
                    className="group rounded-2xl overflow-hidden flex flex-col justify-between bg-white dark:bg-[#0c0c0c] border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                    style={{ borderColor: 'var(--card-border)' }}
                  >
                    <div>
                      {/* Product Image Media Container */}
                      <div className="w-full h-44 relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b" style={{ borderColor: 'var(--card-border)' }}>
                        {productImg ? (
                          <img 
                            src={productImg} 
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-linear-to-br from-zinc-200 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950 flex items-center justify-center">
                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-30" style={{ color: 'var(--accent)' }}>RM Spec Studio</span>
                          </div>
                        )}
                        <span className="absolute top-3 left-3 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md backdrop-blur-md bg-white/80 dark:bg-black/80 border" style={{ color: 'var(--accent)', borderColor: 'var(--card-border)' }}>
                          {product.category}
                        </span>
                      </div>

                      {/* Content Description Area */}
                      <div className="p-5 space-y-2">
                        <h3 className="text-sm font-black uppercase tracking-tight line-clamp-1" style={{ color: 'var(--accent)' }}>{product.name}</h3>
                        <p className="text-xs line-clamp-2 leading-relaxed" style={{ color: 'var(--muted)' }}>{product.description}</p>
                      </div>
                    </div>

                    <div className="p-5 pt-0 mt-2 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold uppercase tracking-wider opacity-40" style={{ color: 'var(--accent)' }}>Wholesale</span>
                        <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>{product.basePrice}</span>
                      </div>
                      <button 
                        onClick={() => setActiveModalProduct(product)}
                        className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-xl cursor-pointer transition-all hover:opacity-90 active:scale-95"
                        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* ========================================================= */}
      {/* SECTION C: INTERACTIVE QUICK VIEW MODAL DRAWER            */}
      {/* ========================================================= */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div 
            className="w-full max-w-lg rounded-2xl shadow-xl overflow-hidden relative border"
            style={{ backgroundColor: 'var(--background)', borderColor: 'var(--card-border)' }}
          >
            <button 
              onClick={() => setActiveModalProduct(null)}
              className="absolute right-5 top-5 z-10 w-8 h-8 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md flex items-center justify-center text-xs font-bold shadow-sm opacity-60 hover:opacity-100 cursor-pointer"
              style={{ color: 'var(--accent)' }}
            >
              ✕
            </button>

            {/* Modal Image Header block */}
            {((activeModalProduct as any).image || categoryImages[activeModalProduct.category]) && (
              <div className="w-full h-48 relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b" style={{ borderColor: 'var(--card-border)' }}>
                <img 
                  src={(activeModalProduct as any).image || categoryImages[activeModalProduct.category]} 
                  alt={activeModalProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 space-y-5">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md" style={{ backgroundColor: 'var(--card-bg)', color: 'var(--muted)', border: '1px solid var(--card-border)' }}>
                  {activeModalProduct.category}
                </span>
                <h2 className="text-xl font-black uppercase tracking-tight mt-2" style={{ color: 'var(--accent)' }}>{activeModalProduct.name}</h2>
                <p className="text-xs font-semibold text-emerald-500 mt-0.5">● {activeModalProduct.availability}</p>
              </div>

              <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{activeModalProduct.description}</p>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-50" style={{ color: 'var(--accent)' }}>Technical Verification Specifications</h4>
                <ul className="space-y-1">
                  {activeModalProduct.features.map((feat, i) => (
                    <li key={i} className="text-xs flex items-center gap-2" style={{ color: 'var(--muted)' }}>
                      <span className="text-emerald-500 text-xs">✓</span> {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-50" style={{ color: 'var(--accent)' }}>Hardware Adaptability Map</h4>
                <div className="flex flex-wrap gap-1">
                  {activeModalProduct.compatibleModels.map((model) => (
                    <span key={model} className="text-[9px] font-medium px-2 py-1 rounded-md" style={{ backgroundColor: 'var(--card-bg)', color: 'var(--accent)', border: '1px solid var(--card-border)' }}>
                      {model}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderColor: 'var(--card-border)' }}>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold uppercase opacity-40" style={{ color: 'var(--accent)' }}>Price Grade</span>
                  <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>{activeModalProduct.basePrice}</span>
                </div>

                <button
                  onClick={() => handleWhatsAppInquiry(activeModalProduct)}
                  className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#25D366] text-white hover:bg-[#20ba5a] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  📥 WhatsApp Order Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}