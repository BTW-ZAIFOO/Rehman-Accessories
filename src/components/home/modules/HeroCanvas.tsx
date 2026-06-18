"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useFilters } from "@/context/FilterContext";
import { Search, Sparkles, ChevronDown } from "lucide-react";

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
      router.push("/catalog");
    }
  };

  return (
    <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-6 text-center border-b border-neutral-200 dark:border-neutral-800 pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 bg-[radial-gradient(circle_at_center,rgba(150,150,150,0.15)_0,transparent_60%)]" />

      <div className="max-w-4xl mx-auto z-10 space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-500">
          <Sparkles className="w-3 h-3 text-neutral-400" />
          <span>Premium Accessory Studio</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.05] uppercase text-neutral-900 dark:text-white">
          Precision Parts <br />
          <span className="text-neutral-400 dark:text-neutral-600">
            For Your Device
          </span>
        </h1>

        <p className="max-w-lg mx-auto text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Curated screen replacements, high-capacity batteries, and premium
          protection. Quality-assured hardware to keep your device running
          perfectly.
        </p>

        <div className="pt-4">
          <button
            onClick={() => router.push("/catalog")}
            className="text-[10px] tracking-widest uppercase font-bold px-8 py-4 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 transition-transform hover:scale-[1.02] shadow-sm"
          >
            Browse Catalog
          </button>
        </div>
      </div>

      {/* Hardware Finder */}
      <div className="w-full max-w-xl mx-auto px-4 mt-16 z-10">
        <div className="w-full p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm text-left transition-all hover:border-neutral-400 dark:hover:border-neutral-600">
          <label
            htmlFor="device-matcher"
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest mb-3.5 text-neutral-900 dark:text-white"
          >
            <Search className="w-3.5 h-3.5" />
            Find Parts for Your Model
          </label>

          <div className="relative group">
            <select
              id="device-matcher"
              onChange={handleModelChange}
              defaultValue=""
              className="w-full pl-4 pr-10 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider appearance-none outline-none border border-neutral-200 dark:border-neutral-700 bg-transparent cursor-pointer hover:border-neutral-400 dark:hover:border-neutral-500 focus:ring-1 focus:ring-neutral-400 text-neutral-900 dark:text-white"
            >
              <option value="" disabled className="text-neutral-400">
                Select your device...
              </option>
              {popularModels.map((model) => (
                <option
                  key={model}
                  value={model}
                  className="py-2 bg-white dark:bg-neutral-900"
                >
                  {model}
                </option>
              ))}
            </select>

            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
