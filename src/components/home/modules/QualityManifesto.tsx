'use client';

import React from 'react';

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
    <section className="w-full max-w-7xl mx-auto px-6 py-24 border-t border-neutral-200/60 dark:border-neutral-800/60 animate-slide-up [animation-delay:300ms]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
        {manifesto.map((item) => (
          <div key={item.title} className="space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-neutral-100/50 dark:bg-neutral-900/50 border border-neutral-200/40 dark:border-neutral-800/40 flex items-center justify-center transition-colors group-hover:border-neutral-400 dark:group-hover:border-neutral-700 duration-300">
              {item.icon}
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xs font-black tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed opacity-80" style={{ color: 'var(--muted)' }}>
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}