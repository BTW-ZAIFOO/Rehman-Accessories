'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRegistrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Phase 1 Mock collection interaction
      setIsSubmitted(true);
      setEmail('');
    }
  };

  const contactHubs = [
    {
      title: 'WhatsApp Business Link',
      subtitle: 'Instant Product Inquiry Desk',
      actionText: 'Open Chat Portal',
      href: 'https://wa.me/923000000000', // Replace with your actual WhatsApp business line
      color: '#25D366'
    },
    {
      title: 'Direct Support Line',
      subtitle: 'Voice Channel Operational Daily',
      actionText: '+92 300 1234567', // Replace with your phone number
      href: 'tel:+923001234567',
      color: 'var(--accent)'
    },
    {
      title: 'Corporate Inbox Desk',
      subtitle: 'Bulk Supply B2B Proposals',
      actionText: 'Inquire via Email',
      href: 'mailto:support@rehmanmobile.com',
      color: 'var(--accent)'
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12 min-h-screen space-y-20">
      {/* Page Context Heading */}
      <div>
        <h1 className="text-3xl font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>Contact & Hub Desk</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>Connect with our technical fulfillment team or locate our physical wholesale showroom warehouse.</p>
      </div>

      {/* ========================================================= */}
      {/* SECTION A: DIRECT MESSAGING PORTAL                        */}
      {/* ========================================================= */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {contactHubs.map((hub, index) => (
          <div key={index} className="p-6 rounded-2xl glass-panel flex flex-col justify-between min-h-[160px] shadow-sm">
            <div className="space-y-1">
              <h3 className="text-base font-bold uppercase tracking-tight" style={{ color: 'var(--accent)' }}>{hub.title}</h3>
              <p className="text-xs" style={{ color: 'var(--muted)' }}>{hub.subtitle}</p>
            </div>
            
            <a 
              href={hub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-center transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{ 
                backgroundColor: hub.color === 'var(--accent)' ? 'var(--accent)' : hub.color,
                color: hub.color === 'var(--accent)' ? 'var(--accent-invert)' : '#ffffff'
              }}
            >
              {hub.actionText}
            </a>
          </div>
        ))}
      </section>

      {/* ========================================================= */}
      {/* SECTION B: SHOWROOM HEADQUARTERS MAPPING                  */}
      {/* ========================================================= */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-center border-t pt-16" style={{ borderColor: 'var(--card-border)' }}>
        <div className="lg:col-span-1 space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md glass-panel" style={{ color: 'var(--muted)' }}>
            Physical Node
          </span>
          <h2 className="text-xl font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>Storefront Headquarters</h2>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
            Visit our operational brick-and-mortar hub to verify screen panel display grades or test custom device protections in person.
          </p>
          <div className="text-xs space-y-1 font-medium" style={{ color: 'var(--accent)' }}>
            <p>📍 Shop #12, Mobile Market Axis, Pakistan</p>
            <p>⏰ 10:00 AM – 10:00 PM | Open Daily</p>
          </div>
        </div>

        {/* Embedded Interactive Clean Google Map Node */}
        <div className="lg:col-span-2 w-full h-[320px] rounded-2xl overflow-hidden glass-panel relative shadow-md">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.912345678901!2d73.5123456!3d30.8123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQ4JzQ0LjQiTiA3M8KwMzAnNDQuNCJF!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk" 
            className="w-full h-full border-0 grayscale invert-[0.1] dark:invert-[0.9] dark:contrast-[1.2]"
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION C: THE PRIORITY VIP REGISTRY                      */}
      {/* ========================================================= */}
      <section className="w-full rounded-2xl p-8 text-center relative overflow-hidden glass-panel border shadow-lg" style={{ borderColor: 'var(--card-border)' }}>
        <div className="max-w-xl mx-auto space-y-4 py-4">
          <h2 className="text-lg font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>Join Phase 2 Pipeline Registry</h2>
          <p className="text-xs leading-relaxed mx-auto max-w-sm" style={{ color: 'var(--muted)' }}>
            Commit your electronic email node to be instantly blasted the moment our fully automated digital cart checkout network goes live online.
          </p>

          {isSubmitted ? (
            <div className="p-3 text-xs font-bold text-emerald-500 bg-emerald-500/10 rounded-xl inline-block">
              ✓ Address logged safely. You are locked into the VIP distribution pool.
            </div>
          ) : (
            <form onSubmit={handleRegistrySubmit} className="flex flex-col sm:flex-row items-center gap-3 mt-4">
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address..."
                className="w-full px-4 py-3 rounded-xl text-xs font-medium outline-none border transition-all"
                style={{ backgroundColor: 'var(--background)', color: 'var(--accent)', borderColor: 'var(--card-border)' }}
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest whitespace-nowrap cursor-pointer transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
              >
                Secure Access
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}