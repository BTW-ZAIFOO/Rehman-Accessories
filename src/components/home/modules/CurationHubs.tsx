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
    <section className="w-full max-w-7xl mx-auto px-6 py-24 animate-slide-up [animation-delay:200ms]">
      <div className="flex flex-col mb-12 space-y-1.5">
        <h2 className="text-xl font-black tracking-tight uppercase" style={{ color: 'var(--accent)' }}>
          Core Curation Hubs
        </h2>
        <p className="text-xs" style={{ color: 'var(--muted)' }}>
          Select a specialized segment loop to filter and view the structural matrix array.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {hubs.map((hub) => (
          <div 
            key={hub.title}
            onClick={() => handleCategoryClick(hub.category)}
            className="group relative p-8 rounded-2xl glass-panel transition-all duration-500 hover:-translate-y-1 cursor-pointer flex flex-col justify-between min-h-[190px] shadow-2xs hover:shadow-lg hover:border-neutral-400 dark:hover:border-neutral-700"
          >
            <div className="space-y-2.5">
              <span className="text-[9px] font-black uppercase tracking-widest opacity-40" style={{ color: 'var(--accent)' }}>
                {hub.count}
              </span>
              <h3 className="text-lg font-black uppercase tracking-tight transition-opacity group-hover:opacity-80" style={{ color: 'var(--accent)' }}>
                {hub.title}
              </h3>
              <p className="text-xs leading-relaxed max-w-md opacity-80" style={{ color: 'var(--muted)' }}>
                {hub.desc}
              </p>
            </div>
            
            <div className="flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase mt-6 transition-all group-hover:opacity-70" style={{ color: 'var(--accent)' }}>
              <span>Browse Array Matrix</span> 
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}