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
    <section className="w-full max-w-7xl mx-auto px-6 py-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-col mb-12 space-y-2">
        <h2 className="text-xl font-bold tracking-tight uppercase text-neutral-900 dark:text-white">
          Showroom Spotlight
        </h2>
        <p className="text-sm text-neutral-500">
          Essential hardware and high-performance replacement parts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {products.map((product) => (
          <div 
            key={product.id}
            className="group rounded-2xl overflow-hidden bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800 transition-all duration-300 hover:shadow-lg flex flex-col"
          >
            {/* Image Container */}
            <div className="w-full h-56 relative overflow-hidden bg-neutral-100 dark:bg-neutral-950">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-neutral-400">
                  <span>No Image</span>
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col grow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500">
                  {product.category}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider">
                  {product.availability}
                </span>
              </div>
              
              <h3 className="text-sm font-bold uppercase tracking-tight text-neutral-900 dark:text-white mb-2 line-clamp-1">
                {product.name}
              </h3>
              <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 mb-6 line-clamp-2 grow">
                {product.description}
              </p>

              {/* Action Area */}
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between mt-auto">
                <span className="text-sm font-bold text-neutral-900 dark:text-white">
                  {product.basePrice}
                </span>
                <button
                  onClick={() => router.push(`/product/${product.id}`)}
                  className="text-[10px] tracking-widest font-bold uppercase px-4 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 transition-transform hover:scale-[1.02]"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}