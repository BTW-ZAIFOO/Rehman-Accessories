import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full py-12 mt-24 border-t" style={{ backgroundColor: 'var(--background)', borderColor: 'var(--card-border)' }}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm" style={{ color: 'var(--muted)' }}>
        <div>
          <h3 className="font-semibold tracking-wider uppercase mb-4 text-xs" style={{ color: 'var(--accent)' }}>
            REHMAN MOBILE ACCESSORIES
          </h3>
          <p className="max-w-xs leading-relaxed">
            Curating high-grade protection, elite power components, internal battery units, and replacement display panels for modern mobile phone hardware ecosystems.
          </p>
        </div>
        <div>
          <h4 className="font-semibold uppercase mb-4 text-xs" style={{ color: 'var(--accent)' }}>
            Quick Portals
          </h4>
          <ul className="space-y-2 flex flex-col">
            <Link href="/" className="hover:opacity-80 transition-opacity">Home Base</Link>
            <Link href="/catalog" className="hover:opacity-80 transition-opacity">Showroom Catalog</Link>
            <Link href="/contact" className="hover:opacity-80 transition-opacity">Direct Support Desk</Link>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold uppercase mb-4 text-xs" style={{ color: 'var(--accent)' }}>
            Operational Status
          </h4>
          <p className="mb-2">Physical Hub: Open Daily (10:00 AM – 10:00 PM)</p>
          <p className="text-xs opacity-60">Digital Catalog Phase 1 • Server Interactive Pipeline Online</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t text-center text-xs opacity-40" style={{ borderColor: 'var(--card-border)' }}>
        © {new Date().getFullYear()} Rehman Mobile. All Rights Reserved.
      </div>
    </footer>
  );
}