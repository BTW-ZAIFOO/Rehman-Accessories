'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useFilters } from '@/context/FilterContext';
import { Cpu, Sparkles, ChevronDown } from 'lucide-react';

interface HeroCanvasProps {
  popularModels: string[];
}

export default function HeroCanvas({ popularModels }: HeroCanvasProps) {
  const router = useRouter();
  const { setSelectedModel } = useFilters();

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value) {
      setSelectedModel(value);
      router.push('/catalog');
    }
  };

  return (
    <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-6 text-center border-b border-neutral-200/60 dark:border-neutral-800/60 pt-20 overflow-hidden">
      {/* Cinematic Blur Background Layer */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 bg-[radial-gradient(circle_at_center,rgba(150,150,150,0.15)_0,transparent_60%)] animate-fade-in" />
      
      <div className="max-w-4xl mx-auto z-10 space-y-6 animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 text-neutral-500">
          <Sparkles className="w-3 h-3 animate-pulse text-neutral-400" />
          <span>Premium Showroom Phase 1</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] uppercase" style={{ color: 'var(--accent)' }}>
          High-Grade Armor & <br />
          <span className="opacity-40">Precision Power Units</span>
        </h1>
        
        <p className="max-w-xl mx-auto text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          Systematic curation of resilient hardware shielding layers, zero-cycle internal cells, high-fidelity replacement panels, and premium cross-platform interface nodes.
        </p>

        <div className="pt-4">
          <button 
            onClick={() => router.push('/catalog')}
            className="text-[10px] tracking-widest uppercase font-black px-8 py-4 rounded-xl transition-all duration-300 hover:opacity-80 active:scale-95 shadow-sm cursor-pointer bg-neutral-900 dark:bg-white text-white dark:text-black"
          >
            Explore Digital Showroom
          </button>
        </div>
      </div>

      {/* Hardware Interface Matcher Block */}
      <div className="w-full max-w-2xl mx-auto px-4 mt-16 z-10 animate-slide-up [animation-delay:150ms]">
        <div className="w-full p-6 rounded-2xl glass-panel text-left shadow-xs hover:border-neutral-400 dark:hover:border-neutral-700 transition-colors duration-300">
          <label 
            htmlFor="device-matcher" 
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest mb-3.5"
            style={{ color: 'var(--accent)' }}
          >
            <Cpu className="w-3.5 h-3.5 animate-spin-slow opacity-60" />
            Hardware Compatibility Matcher
          </label>
          
          <div className="relative group">
            <select
              id="device-matcher"
              onChange={handleModelChange}
              defaultValue=""
              className="w-full pl-4 pr-10 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 appearance-none outline-none border cursor-pointer bg-transparent focus:ring-0 group-hover:border-neutral-400 dark:group-hover:border-neutral-700"
              style={{ color: 'var(--accent)', borderColor: 'var(--card-border)' }}
            >
              <option value="" disabled className="dark:bg-[#0c0c0c]">Select target phone specification architecture...</option>
              {popularModels.map((model) => (
                <option key={model} value={model} className="py-2 dark:bg-[#0c0c0c]">
                  {model}
                </option>
              ))}
            </select>
            
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity">
              <ChevronDown className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}