'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/types/product';

interface ShowroomSpotlightProps {
  products: Product[];
}

export default function ShowroomSpotlight({ products }: ShowroomSpotlightProps) {
  const router = useRouter();

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-24 border-t border-neutral-200/60 dark:border-neutral-800/60 animate-slide-up [animation-delay:250ms]">
      <div className="flex flex-col mb-12 space-y-1.5">
        <h2 className="text-xl font-black tracking-tight uppercase" style={{ color: 'var(--accent)' }}>
          Showroom Spotlight
        </h2>
        <p className="text-xs" style={{ color: 'var(--muted)' }}>
          High-demand component metrics and hot-swappable enterprise assets.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {products.map((product) => (
          <div 
            key={product.id}
            className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0c0c0c] border transition-all duration-500 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
            style={{ borderColor: 'var(--card-border)' }}
          >
            {/* Visual Framing Node Container */}
            <div className="w-full h-48 relative overflow-hidden bg-neutral-50 dark:bg-neutral-900 border-b transition-colors" style={{ borderColor: 'var(--card-border)' }}>
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-neutral-100 dark:bg-neutral-900">
                  <span className="text-[9px] font-black uppercase tracking-widest opacity-20" style={{ color: 'var(--accent)' }}>Spec Studio Frame</span>
                </div>
              )}
            </div>

            <div className="p-6 space-y-4 grow flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-900 text-neutral-500 border border-neutral-200 dark:border-neutral-800">
                    {product.category}
                  </span>
                  <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-emerald-500捷 animate-pulse" />
                    {product.availability}
                  </span>
                </div>
                <h3 className="text-sm font-black uppercase tracking-tight line-clamp-1" style={{ color: 'var(--accent)' }}>
                  {product.name}
                </h3>
                <p className="text-xs line-clamp-2 leading-relaxed opacity-80" style={{ color: 'var(--muted)' }}>
                  {product.description}
                </p>
              </div>

              {/* Dynamic Action Block */}
              <div className="p-0 pt-4 flex items-center justify-between border-t border-dashed mt-4" style={{ borderColor: 'var(--card-border)' }}>
                <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-wider opacity-30" style={{ color: 'var(--accent)' }}>Valuation</span>
                  <span className="text-xs font-black tracking-tight" style={{ color: 'var(--accent)' }}>{product.basePrice}</span>
                </div>
                <button
                  onClick={() => router.push('/catalog')}
                  className="text-[9px] tracking-widest font-bold uppercase px-4 py-2.5 rounded-xl cursor-pointer transition-all duration-300 bg-neutral-950 dark:bg-white text-white dark:text-black hover:opacity-80 active:scale-95 shadow-sm"
                >
                  View Blueprint
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}