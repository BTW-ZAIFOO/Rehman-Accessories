"use client";

import React from "react";

interface ManifestoItem {
  icon: React.ReactNode;
  title: string;
  body: string;
}

interface QualityManifestoProps {
  manifesto: ManifestoItem[];
}

export default function QualityManifesto({ manifesto }: QualityManifestoProps) {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {manifesto.map((item) => (
          <div key={item.title} className="space-y-6 group">
            {/* Icon Wrapper */}
            <div className="w-14 h-14 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center transition-all duration-300 group-hover:border-neutral-400 dark:group-hover:border-neutral-600 group-hover:scale-105">
              <div className="text-neutral-600 dark:text-neutral-400">
                {item.icon}
              </div>
            </div>

            {/* Content */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
