'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Showroom Catalog', href: '/catalog' },
    { name: 'Contact Desk', href: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Identity Layout */}
        <Link href="/" className="text-xl font-bold tracking-wider uppercase flex items-center gap-2" style={{ color: 'var(--accent)' }}>
          REHMAN 
          <span className="text-xs px-1.5 py-0.5 rounded font-black tracking-normal" style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}>
            STUDIO
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide transition-colors duration-200 hover:text-(--accent)"
                style={{ 
                  color: isActive ? 'var(--accent)' : 'var(--muted)',
                  fontWeight: isActive ? 600 : 400 
                }}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Group: Theme Toggle + Inquiry Button */}
        <div className="flex items-center gap-4">
          {/* Professional Minimalist Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Display Mode"
            className="p-2.5 rounded-full border text-xs font-bold transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center"
            style={{ 
              backgroundColor: 'var(--card-bg)', 
              borderColor: 'var(--card-border)',
              color: 'var(--accent)'
            }}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <Link
            href="/contact"
            className="text-xs tracking-widest uppercase font-semibold px-5 py-2.5 rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 block"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
          >
            Direct Inquiry
          </Link>
        </div>
      </div>
    </header>
  );
}