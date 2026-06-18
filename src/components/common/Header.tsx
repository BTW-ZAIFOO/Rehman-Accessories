'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile navigation layout on view alterations
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'home base', href: '/' },
    { name: 'showroom catalog', href: '/catalog' },
    { name: 'contact desk', href: '/contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'glass-nav py-3.5 shadow-xs' 
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Brand Identity Layout */}
          <Link 
            href="/" 
            className="flex items-center gap-2 group tracking-tight select-none"
          >
            <span className="text-sm font-black uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              rehman
            </span>
            <span className="text-[9px] px-1.5 py-0.5 rounded-md font-black tracking-widest uppercase transition-opacity group-hover:opacity-80" style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}>
              studio
            </span>
          </Link>

          {/* Desktop Navigation Matrix */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-bold tracking-widest uppercase transition-all duration-300 relative py-1 hover:opacity-100"
                  style={{ color: isActive ? 'var(--accent)' : 'var(--muted)' }}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-0 w-full h-px animate-fade-in" 
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Group Block */}
          <div className="flex items-center gap-3">
            {/* Display Mode Interface Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle display layout variant"
              className="w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer group bg-transparent"
              style={{ borderColor: 'var(--card-border)', color: 'var(--accent)' }}
            >
              {theme === 'light' ? (
                <Moon className="w-3.5 h-3.5 transition-transform duration-500 ease-elastic group-hover:-rotate-12 group-hover:opacity-70" />
              ) : (
                <Sun className="w-3.5 h-3.5 transition-transform duration-500 ease-elastic group-hover:rotate-45 group-hover:opacity-70" />
              )}
            </button>

            {/* Direct Action Portal Node */}
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1 text-[10px] tracking-widest uppercase font-black px-4 py-2.5 rounded-xl transition-all duration-300 active:scale-95 hover:opacity-80 shadow-2xs"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
            >
              <span>Inquire</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>

            {/* Mobile Menu Toggle Anchor */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile overlay layout"
              className="md:hidden w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer text-neutral-500 transition-all active:scale-95"
              style={{ borderColor: 'var(--card-border)' }}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Structural Overlay Menu */}
      <div 
        className={`fixed inset-0 z-40 md:hidden glass-nav transition-all duration-500 flex flex-col justify-center px-8 border-none ${
          mobileMenuOpen 
            ? 'opacity-100 pointer-events-auto backdrop-blur-2xl' 
            : 'opacity-0 pointer-events-none backdrop-blur-none'
        }`}
      >
        <nav className="flex flex-col gap-6 text-left">
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-xl font-black uppercase tracking-tight transition-transform duration-500 block"
                style={{ 
                  color: isActive ? 'var(--accent)' : 'var(--muted)',
                  transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(16px)',
                  transitionDelay: `${idx * 50}ms`
                }}
              >
                {link.name}
              </Link>
            );
          })}
          
          <div 
            className="pt-6 border-t transition-transform duration-500"
            style={{ 
              borderColor: 'var(--card-border)',
              transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(16px)',
              transitionDelay: `${navLinks.length * 50}ms`
            }}
          >
            <Link
              href="/contact"
              className="inline-flex w-full justify-between items-center text-xs tracking-widest uppercase font-black p-4 rounded-xl"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
            >
              <span>Open Inquiry Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}