'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Terminal, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="w-full py-16 mt-32 border-t bg-white dark:bg-[#060606] transition-colors duration-300" 
      style={{ borderColor: 'var(--card-border)' }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 text-xs md:gap-8">
        
        {/* Brand System Info Frame */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neutral-900 dark:bg-white animate-pulse" />
            <span className="font-black tracking-widest uppercase text-[10px]" style={{ color: 'var(--accent)' }}>
              Rehman Mobile
            </span>
          </div>
          <p className="max-w-sm leading-relaxed opacity-80" style={{ color: 'var(--muted)' }}>
            Curating resilient device protection, zero-cycle internal battery cells, high-fidelity replacement panels, and premium content-creator utility assets.
          </p>
        </div>

        {/* Quick Portals Vector Mapping */}
        <div className="md:col-span-3 space-y-4">
          <span className="block font-black uppercase tracking-widest text-[9px] opacity-40" style={{ color: 'var(--accent)' }}>
            Quick Portals
          </span>
          <ul className="space-y-2.5 flex flex-col font-bold">
            {[
              { label: 'Home Base', path: '/' },
              { label: 'Showroom Catalog', path: '/catalog' },
              { label: 'Direct Support Desk', path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link 
                  href={link.path} 
                  className="group inline-flex items-center gap-1 transition-all duration-200 hover:opacity-70"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Operational Status Panel */}
        <div className="md:col-span-4 space-y-4">
          <span className="block font-black uppercase tracking-widest text-[9px] opacity-40" style={{ color: 'var(--accent)' }}>
            Operational Status
          </span>
          <div className="space-y-3 font-medium" style={{ color: 'var(--muted)' }}>
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 opacity-60" />
              <span>Physical Hub: Open Daily (10:00 AM – 10:00 PM)</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] opacity-70">
              <Shield className="w-3.5 h-3.5 text-emerald-500 opacity-80" />
              <span>Digital Catalog Phase 1 • Server Pipeline Online</span>
            </div>
          </div>
        </div>

      </div>

      {/* Structural Footer Baseline */}
      <div 
        className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest font-bold opacity-40" 
        style={{ borderColor: 'var(--card-border)', color: 'var(--accent)' }}
      >
        <div>
          © {currentYear} Rehman Mobile. Built for High-Fidelity.
        </div>
        <div className="flex items-center gap-6 normal-case tracking-normal font-medium">
          <span>v1.0.0-alpha</span>
        </div>
      </div>
    </footer>
  );
}