'use client';

import React, { useState } from 'react';
import { useFilters } from '@/context/FilterContext';
import { mockProducts } from '@/data/mockProducts';
import { Product, AccessoryCategory } from '@/types/product';
import { 
  Search, 
  Sparkles, 
  X, 
  ChevronDown, 
  Check, 
  MessageSquare,
  Cpu,
  Layers,
  SlidersHorizontal,
  ArrowUpRight
} from 'lucide-react';

// Premium high-fidelity visual asset bindings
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
    <div className="w-full max-w-7xl mx-auto px-6 py-24 min-h-screen transition-colors duration-500 bg-transparent selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      
      {/* ========================================================= */}
      {/* SECTION 1: MASTER PAGE HERO BLOCK                         */}
      {/* ========================================================= */}
      <header className="relative flex flex-col md:flex-row md:items-end justify-between mb-16 pb-12 gap-8 border-b border-neutral-200/60 dark:border-neutral-800/60 animate-fade-in">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-500">
            <Layers className="w-3 h-3" />
            <span>Enterprise Inventory System</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight uppercase sm:text-5xl" style={{ color: 'var(--accent)' }}>
            Digital Showroom
          </h1>
          <p className="text-xs leading-relaxed max-w-xl" style={{ color: 'var(--muted)' }}>
            Systematically browsing through premium high-grade protection layers, zero-cycle internal battery cell blocks, and architectural original display components.
          </p>
        </div>
        
        {/* Elite Interactive Search Input Frame */}
        <div className="relative w-full md:w-80 group transition-all duration-300">
          <input 
            type="text" 
            placeholder="Search core hardware nodes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider outline-none border transition-all duration-300 focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600 bg-neutral-50/50 dark:bg-neutral-950/30 backdrop-blur-md group-hover:border-neutral-400 dark:group-hover:border-neutral-700"
            style={{ color: 'var(--accent)', borderColor: 'var(--card-border)' }}
          />
          <Search className="w-3.5 h-3.5 absolute left-3.5 opacity-40 transition-opacity group-focus-within:opacity-80 pointer-events-none" style={{ color: 'var(--accent)' }} />
        </div>
      </header>

      {/* Main Structural Control & Showroom Grid Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
        
        {/* ========================================================= */}
        {/* SECTION 2: FILTER CONTROL CENTER (SIDEBAR PANEL)         */}
        {/* ========================================================= */}
        <aside className="space-y-8 lg:sticky lg:top-28 h-fit p-6 rounded-2xl border bg-neutral-50/40 dark:bg-neutral-950/20 backdrop-blur-md animate-slide-up" style={{ borderColor: 'var(--card-border)' }}>
          
          {/* Header Marker */}
          <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: 'var(--card-border)' }}>
            <SlidersHorizontal className="w-3.5 h-3.5 opacity-60" style={{ color: 'var(--accent)' }} />
            <h2 className="text-[10px] font-black uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Control Matrices</h2>
          </div>

          {/* Segment Categories Split */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-40" style={{ color: 'var(--accent)' }}>Hardware Segments</h3>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer border w-full group ${
                      isSelected 
                        ? 'shadow-md shadow-neutral-900/5 dark:shadow-black/20 translate-x-1' 
                        : 'border-transparent hover:bg-neutral-100/80 dark:hover:bg-neutral-900/60'
                    }`}
                    style={{
                      backgroundColor: isSelected ? 'var(--accent)' : 'transparent',
                      color: isSelected ? 'var(--accent-invert)' : 'var(--accent)',
                    }}
                  >
                    <div className="flex items-center gap-2">
                      {cat === 'All' && <Sparkles className="w-3 h-3 animate-pulse" />}
                      <span className="uppercase text-[11px] tracking-wider">{cat === 'All' ? 'All Collections' : cat}</span>
                    </div>
                    {!isSelected && (
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Device Hardware Target Dropdown */}
          <div className="space-y-3 pt-6 border-t" style={{ borderColor: 'var(--card-border)' }}>
            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-40" style={{ color: 'var(--accent)' }}>Device Optimization Map</h3>
            <div className="relative group">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full pl-9 pr-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border outline-none cursor-pointer appearance-none bg-transparent transition-colors group-hover:border-neutral-400 dark:group-hover:border-neutral-700"
                style={{ color: 'var(--accent)', borderColor: 'var(--card-border)' }}
              >
                <option value="" className="dark:bg-[#0c0c0c]">All Architectures</option>
                {popularModels.map(model => (
                  <option key={model} value={model} className="dark:bg-[#0c0c0c]">{model}</option>
                ))}
              </select>
              <Cpu className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-40 transition-opacity group-focus-within:opacity-100" style={{ color: 'var(--accent)' }} />
              <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 opacity-40 pointer-events-none group-hover:opacity-80 transition-opacity" style={{ color: 'var(--accent)' }} />
            </div>
          </div>

          {/* Reset Triggers */}
          {(selectedCategory !== 'All' || selectedModel || searchQuery) && (
            <button 
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-red-500 hover:text-red-400 transition-colors cursor-pointer pt-4 w-full border-t border-dashed"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <X className="w-3 h-3" /> Flush Active Query
            </button>
          )}
        </aside>

        {/* ========================================================= */}
        {/* SECTION 3: DYNAMIC PRODUCT COMPONENT MATRICES             */}
        {/* ========================================================= */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="w-full text-center py-24 rounded-2xl border border-dashed flex flex-col items-center justify-center p-8 backdrop-blur-xs animate-fade-in" style={{ borderColor: 'var(--card-border)' }}>
              <Cpu className="w-8 h-8 opacity-20 mb-3 animate-spin-slow" style={{ color: 'var(--accent)' }} />
              <p className="text-xs uppercase font-bold tracking-widest max-w-sm" style={{ color: 'var(--muted)' }}>
                No hardware components align with your filter parameters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {filteredProducts.map((product, index) => {
                const productImg = (product as any).image || categoryImages[product.category];

                return (
                  <div 
                    key={product.id}
                    className="group rounded-2xl overflow-hidden flex flex-col justify-between bg-white dark:bg-[#0c0c0c] border transition-all duration-500 hover:shadow-xl hover:shadow-neutral-950/5 dark:hover:shadow-black/40 hover:-translate-y-1"
                    style={{ 
                      borderColor: 'var(--card-border)',
                      animationDelay: `${index * 50}ms`
                    }}
                  >
                    <div>
                      {/* Premium Asset Lens Framing container */}
                      <div className="w-full h-48 relative overflow-hidden bg-neutral-50 dark:bg-neutral-900/50 border-b transition-colors" style={{ borderColor: 'var(--card-border)' }}>
                        {productImg ? (
                          <img 
                            src={productImg} 
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-linear-to-br from-neutral-100 to-neutral-200 dark:from-neutral-900 dark:to-neutral-950 flex items-center justify-center">
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-20" style={{ color: 'var(--accent)' }}>RM Spec Studio</span>
                          </div>
                        )}
                        
                        {/* Spatial Floating Category Stamp */}
                        <span className="absolute top-4 left-4 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md backdrop-blur-md bg-white/80 dark:bg-black/80 border transition-all shadow-xs" style={{ color: 'var(--accent)', borderColor: 'var(--card-border)' }}>
                          {product.category}
                        </span>
                      </div>

                      {/* Content Informational Cluster */}
                      <div className="p-6 space-y-2">
                        <h3 className="text-sm font-black uppercase tracking-tight line-clamp-1 group-hover:opacity-80 transition-opacity" style={{ color: 'var(--accent)' }}>
                          {product.name}
                        </h3>
                        <p className="text-xs line-clamp-2 leading-relaxed opacity-80" style={{ color: 'var(--muted)' }}>
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Footer Pricing Actions Block */}
                    <div className="p-6 pt-0 mt-4 flex items-center justify-between border-t border-dashed" style={{ borderColor: 'var(--card-border)' }}>
                      <div className="flex flex-col pt-4">
                        <span className="text-[9px] font-black uppercase tracking-wider opacity-30" style={{ color: 'var(--accent)' }}>Grade Allocation</span>
                        <span className="text-sm font-black tracking-tight" style={{ color: 'var(--accent)' }}>{product.basePrice}</span>
                      </div>
                      
                      <button 
                        onClick={() => setActiveModalProduct(product)}
                        className="text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-xl cursor-pointer transition-all duration-300 bg-neutral-900 dark:bg-white text-white dark:text-black hover:opacity-80 active:scale-95 shadow-sm"
                      >
                        Inspect Node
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
      {/* SECTION 4: DEEP INSIGHT QUICK VIEW OVERLAY DIALOG         */}
      {/* ========================================================= */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 dark:bg-black/70 backdrop-blur-md animate-fade-in">
          
          <div 
            className="w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden relative border bg-white dark:bg-[#0c0c0c] animate-scale-up"
            style={{ borderColor: 'var(--card-border)' }}
          >
            {/* Minimalist Close Utility Anchor */}
            <button 
              onClick={() => setActiveModalProduct(null)}
              className="absolute right-5 top-5 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md flex items-center justify-center shadow-md opacity-60 hover:opacity-100 transition-all cursor-pointer border border-neutral-200 dark:border-neutral-800"
              style={{ color: 'var(--accent)' }}
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Modal Image Lens Area */}
            {((activeModalProduct as any).image || categoryImages[activeModalProduct.category]) && (
              <div className="w-full h-56 relative overflow-hidden bg-neutral-50 dark:bg-neutral-900 border-b" style={{ borderColor: 'var(--card-border)' }}>
                <img 
                  src={(activeModalProduct as any).image || categoryImages[activeModalProduct.category]} 
                  alt={activeModalProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Information Matrix Fields */}
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-900 text-neutral-500 border border-neutral-200 dark:border-neutral-800">
                  {activeModalProduct.category}
                </span>
                <h2 className="text-2xl font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>
                  {activeModalProduct.name}
                </h2>
                <div className="text-xs font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {activeModalProduct.availability}
                </div>
              </div>

              <p className="text-xs leading-relaxed opacity-90" style={{ color: 'var(--muted)' }}>
                {activeModalProduct.description}
              </p>

              {/* Dynamic Feature Maps Array */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-widest opacity-40" style={{ color: 'var(--accent)' }}>Technical Tolerances & Parameters</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeModalProduct.features.map((feat, i) => (
                    <li key={i} className="text-xs flex items-center gap-2 font-medium" style={{ color: 'var(--muted)' }}>
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> 
                      <span className="line-clamp-1">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hardware Targets Array */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-widest opacity-40" style={{ color: 'var(--accent)' }}>Architectural Integration Map</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalProduct.compatibleModels.map((model) => (
                    <span key={model} className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-lg bg-neutral-50 dark:bg-neutral-900 border" style={{ backgroundColor: 'var(--card-bg)', color: 'var(--accent)', borderColor: 'var(--card-border)' }}>
                      {model}
                    </span>
                  ))}
                </div>
              </div>

              {/* Primary Order Action Footer Split */}
              <div className="pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-6" style={{ borderColor: 'var(--card-border)' }}>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black uppercase tracking-wider opacity-30" style={{ color: 'var(--accent)' }}>Showroom Valuation</span>
                  <span className="text-xl font-black tracking-tight" style={{ color: 'var(--accent)' }}>{activeModalProduct.basePrice}</span>
                </div>

                <button
                  onClick={() => handleWhatsAppInquiry(activeModalProduct)}
                  className="px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#25D366] text-white hover:bg-[#20ba5a] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 shadow-md shadow-emerald-600/10 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Initialize Secure Request
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}