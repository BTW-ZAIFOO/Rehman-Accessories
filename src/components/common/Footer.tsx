'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="w-full py-16 mt-32 border-t bg-white dark:bg-[#060606] transition-colors duration-300" 
      style={{ borderColor: 'var(--card-border)' }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 text-xs md:gap-8">
        
        {/* Brand Information */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neutral-900 dark:bg-white animate-pulse" />
            <span className="font-bold tracking-widest uppercase text-[10px] text-neutral-900 dark:text-white">
              Rehman Mobile
            </span>
          </div>
          <p className="max-w-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            Premium smartphone accessories, reliable replacement batteries, and high-fidelity display panels. Quality-assured hardware for every device.
          </p>
        </div>

        {/* Navigation */}
        <div className="md:col-span-3 space-y-4">
          <span className="block font-bold uppercase tracking-widest text-[9px] text-neutral-400">
            Quick Links
          </span>
          <ul className="space-y-3 flex flex-col font-medium">
            {[
              { label: 'Home', path: '/' },
              { label: 'Catalog', path: '/catalog' },
              { label: 'Support', path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link 
                  href={link.path} 
                  className="group inline-flex items-center gap-1 transition-all duration-200 hover:text-neutral-900 dark:hover:text-white text-neutral-600 dark:text-neutral-400"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Store Operations */}
        <div className="md:col-span-4 space-y-4">
          <span className="block font-bold uppercase tracking-widest text-[9px] text-neutral-400">
            Store Info
          </span>
          <div className="space-y-3 text-neutral-600 dark:text-neutral-400 font-medium">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 opacity-60" />
              <span>Shop #12, Mobile Market, Pakistan</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900">
                10:00 AM – 10:00 PM Daily
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-500">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Quality Assurance</span>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Base */}
      <div 
        className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest font-bold text-neutral-400" 
        style={{ borderColor: 'var(--card-border)' }}
      >
        <div>
          © {currentYear} Rehman Mobile. All rights reserved.
        </div>
        <div className="flex items-center gap-6 normal-case tracking-normal font-medium">
          <span>v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}