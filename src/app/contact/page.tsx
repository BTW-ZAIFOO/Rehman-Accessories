'use client';

import React, { useState } from 'react';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Building2, 
  Bot, 
  Layers 
} from 'lucide-react';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRegistrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  const contactHubs = [
    {
      title: 'WhatsApp Business Link',
      subtitle: 'Instant Product Inquiry Desk',
      actionText: 'Open Chat Portal',
      href: 'https://wa.me/923000000000', 
      icon: <MessageSquare className="w-5 h-5 text-[#25D366]" />,
      color: '#25D366'
    },
    {
      title: 'Direct Support Line',
      subtitle: 'Voice Channel Operational Daily',
      actionText: '+92 300 1234567', 
      href: 'tel:+923001234567',
      icon: <Phone className="w-5 h-5 opacity-70" style={{ color: 'var(--accent)' }} />,
      color: 'var(--accent)'
    },
    {
      title: 'Corporate Inbox Desk',
      subtitle: 'Bulk Supply B2B Proposals',
      actionText: 'Inquire via Email',
      href: 'mailto:support@rehmanmobile.com',
      icon: <Mail className="w-5 h-5 opacity-70" style={{ color: 'var(--accent)' }} />,
      color: 'var(--accent)'
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24 min-h-screen space-y-24 selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      
      {/* ========================================================= */}
      {/* HEADER: PAGE CONTEXT TITLE                                */}
      {/* ========================================================= */}
      <header className="border-b border-neutral-200/60 dark:border-neutral-800/60 pb-12 animate-fade-in space-y-3">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-500">
          <Layers className="w-3 h-3" />
          <span>Communications Gateway</span>
        </div>
        <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl" style={{ color: 'var(--accent)' }}>
          Contact & Hub Desk
        </h1>
        <p className="text-xs leading-relaxed max-w-xl" style={{ color: 'var(--muted)' }}>
          Connect directly with our technical fulfillment division or chart your navigation path to our wholesale showroom distribution node.
        </p>
      </header>

      {/* ========================================================= */}
      {/* SECTION A: DIRECT MESSAGING PORTAL HUB                    */}
      {/* ========================================================= */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-slide-up">
        {contactHubs.map((hub, index) => (
          <div 
            key={index} 
            className="p-6 rounded-2xl glass-panel flex flex-col justify-between min-h-[200px] shadow-xs group hover:border-neutral-400 dark:hover:border-neutral-700 transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-neutral-100/50 dark:bg-neutral-900/50 flex items-center justify-center border border-neutral-200/40 dark:border-neutral-800/40">
                {hub.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>
                  {hub.title}
                </h3>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>
                  {hub.subtitle}
                </p>
              </div>
            </div>
            
            <a 
              href={hub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest text-center transition-all duration-300 active:scale-[0.98] cursor-pointer"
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
      <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-center border-t pt-16 border-neutral-200/60 dark:border-neutral-800/60 animate-slide-up">
        <div className="lg:col-span-1 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-widest bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-500">
              <Building2 className="w-3 h-3" />
              <span>Physical Node</span>
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>
              Storefront Headquarters
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
              Visit our operational brick-and-mortar hub to systematically verify screen panel display grades, benchmark component metrics, or evaluate structural device protections in person.
            </p>
          </div>

          <div className="space-y-3.5 pt-4 border-t border-dashed border-neutral-200/60 dark:border-neutral-800/60">
            <div className="flex items-start gap-3 text-xs" style={{ color: 'var(--accent)' }}>
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 opacity-60" />
              <span className="font-semibold uppercase tracking-wide leading-tight">Shop #12, Mobile Market Axis, Pakistan</span>
            </div>
            <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--accent)' }}>
              <Clock className="w-4 h-4 shrink-0 opacity-60" />
              <span className="font-semibold uppercase tracking-wide">10:00 AM – 10:00 PM | Open Daily</span>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Clean Google Map Node */}
        <div className="lg:col-span-2 w-full h-[360px] rounded-2xl overflow-hidden glass-panel relative shadow-sm group hover:border-neutral-400 dark:hover:border-neutral-700 transition-all duration-500">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.912345678901!2d73.5123456!3d30.8123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQ4JzQ0LjQiTiA3M8KwMzAnNDQuNCJF!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk" 
            className="w-full h-full border-0 grayscale invert-[0.1] dark:invert-[0.9] dark:contrast-[1.15] opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION C: THE PRIORITY VIP REGISTRY                      */}
      {/* ========================================================= */}
      <section className="w-full rounded-2xl p-8 md:p-12 text-center relative overflow-hidden glass-panel shadow-sm animate-slide-up">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
              <Bot className="w-5 h-5 opacity-70 animate-pulse" style={{ color: 'var(--accent)' }} />
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-black uppercase tracking-tight" style={{ color: 'var(--accent)' }}>
              Join Phase 2 Pipeline Registry
            </h2>
            <p className="text-xs leading-relaxed mx-auto max-w-sm" style={{ color: 'var(--muted)' }}>
              Commit your electronic node to be instantly broadcasted the moment our fully automated digital checkout array maps out online.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-4 text-xs font-bold text-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-xl inline-flex items-center gap-2 animate-scale-up border border-emerald-500/20">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Network node logged. You are cleared inside the distribution pool.</span>
            </div>
          ) : (
            <form onSubmit={handleRegistrySubmit} className="flex flex-col sm:flex-row items-center gap-3 mt-2 max-w-md mx-auto w-full group">
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter technical mail handle..."
                className="w-full px-4 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider outline-none border transition-colors focus:ring-0 focus:border-neutral-400 dark:focus:border-neutral-600 bg-transparent"
                style={{ color: 'var(--accent)', borderColor: 'var(--card-border)' }}
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest whitespace-nowrap cursor-pointer transition-all duration-300 hover:opacity-80 active:scale-95 flex items-center justify-center gap-2"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-invert)' }}
              >
                <span>Secure Entry</span>
                <Send className="w-3 h-3" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}