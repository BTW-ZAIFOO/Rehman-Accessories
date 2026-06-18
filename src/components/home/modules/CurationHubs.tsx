'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useFilters } from '@/context/FilterContext';
import { AccessoryCategory } from '@/types/product';
import { ArrowUpRight } from 'lucide-react';

interface HubItem {
  title: string;
  category: AccessoryCategory;
  desc: string;
  count: string;
}

interface CurationHubsProps {
  hubs: HubItem[];
}

export default function CurationHubs({ hubs }: CurationHubsProps) {
  const router = useRouter();
  const { setSelectedCategory } = useFilters();

  const handleCategoryClick = (category: AccessoryCategory) => {
    setSelectedCategory(category);
    router.push('/catalog');
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-24 animate-in fade-in duration-700">
      <div className="flex flex-col mb-12 space-y-2">
        <h2 className="text-xl font-bold tracking-tight uppercase text-neutral-900 dark:text-white">
          Our Collections
        </h2>
        <p className="text-sm text-neutral-500">
          Precision-engineered accessories for your daily devices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {hubs.map((hub) => (
          <div 
            key={hub.title}
            onClick={() => handleCategoryClick(hub.category)}
            className="group relative p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm transition-all duration-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1 cursor-pointer flex flex-col justify-between min-h-[190px]"
          >
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                {hub.count}
              </span>
              <h3 className="text-lg font-bold uppercase tracking-tight text-neutral-900 dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                {hub.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-sm">
                {hub.desc}
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase mt-8 text-neutral-900 dark:text-white group-hover:gap-2.5 transition-all">
              <span>View Collection</span> 
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}