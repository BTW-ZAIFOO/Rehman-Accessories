"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  Sparkles,
  Compass,
} from "lucide-react";

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRegistrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  const contactHubs = [
    {
      title: "WhatsApp Business",
      subtitle: "Instant product inquiries & stock checks",
      actionText: "Start Chat Channel",
      href: "https://wa.me/923000000000",
      icon: <MessageSquare className="w-4 h-4 text-[#25D366]" />,
      color: "#25D366",
    },
    {
      title: "Direct Support",
      subtitle: "Available daily for phone support",
      actionText: "+92 300 1234567",
      href: "tel:+923001234567",
      icon: (
        <Phone className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
      ),
      color: "var(--accent)",
    },
    {
      title: "Corporate Email",
      subtitle: "Bulk sourcing & business proposals",
      actionText: "Send Email Inquiry",
      href: "mailto:support@rehmanmobile.com",
      icon: <Mail className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />,
      color: "var(--accent)",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24 min-h-screen space-y-24 bg-transparent relative selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Soft Background Accent Blurs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-neutral-100 dark:bg-neutral-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* ========================================================= */}
      {/* HEADER SECTION                                            */}
      {/* ========================================================= */}
      <header className="border-b border-neutral-200/60 dark:border-neutral-800/60 pb-12 animate-fade-in space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-500">
          <Compass className="w-3 h-3" />
          <span>Connect With Us</span>
        </div>
        <h1 className="text-4xl font-extrabold uppercase tracking-tight sm:text-5xl text-neutral-900 dark:text-white">
          Help & Support
        </h1>
        <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 max-w-xl">
          Get in touch with our customer service team directly online, or find
          the physical navigation coordinates to visit our wholesale showroom
          distribution floor.
        </p>
      </header>

      {/* ========================================================= */}
      {/* SECTION A: CONTACT HUBS CARDS                             */}
      {/* ========================================================= */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-slide-up">
        {contactHubs.map((hub, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl border bg-white/50 dark:bg-neutral-950/20 backdrop-blur-xl border-neutral-200/80 dark:border-neutral-800/80 flex flex-col justify-between min-h-[220px] shadow-xs group hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center border border-neutral-200/60 dark:border-neutral-800/60">
                {hub.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold uppercase tracking-tight text-neutral-900 dark:text-white">
                  {hub.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {hub.subtitle}
                </p>
              </div>
            </div>

            <a
              href={hub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-center transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-xs"
              style={{
                backgroundColor:
                  hub.color === "var(--accent)" ? "var(--accent)" : hub.color,
                color:
                  hub.color === "var(--accent)"
                    ? "var(--accent-invert)"
                    : "#ffffff",
              }}
            >
              {hub.actionText}
            </a>
          </div>
        ))}
      </section>

      {/* ========================================================= */}
      {/* SECTION B: SHOWROOM LOCATOR MAP                           */}
      {/* ========================================================= */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-center border-t pt-16 border-neutral-200/60 dark:border-neutral-800/60 animate-slide-up [animation-delay:100ms]">
        <div className="lg:col-span-1 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-widest bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-500">
              <Building2 className="w-3 h-3" />
              <span>Our Showroom</span>
            </div>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-neutral-900 dark:text-white">
              Visit Our Flagship Store
            </h2>
            <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
              Stop by our brick-and-mortar storefront to test device replacement
              components, benchmark display screens, or pick up your retail
              stock orders directly in person.
            </p>
          </div>

          <div className="space-y-3.5 pt-5 border-t border-dashed border-neutral-200 dark:border-neutral-800">
            <div className="flex items-start gap-3 text-xs text-neutral-800 dark:text-neutral-200">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-neutral-400" />
              <span className="font-semibold uppercase tracking-wide leading-tight">
                Shop #12, Mobile Market Axis, Pakistan
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-neutral-800 dark:text-neutral-200">
              <Clock className="w-4 h-4 shrink-0 text-neutral-400" />
              <span className="font-semibold uppercase tracking-wide">
                10:00 AM – 10:00 PM | Open Daily
              </span>
            </div>
          </div>
        </div>

        {/* Clean Glassmorphic Google Maps Window */}
        <div className="lg:col-span-2 w-full h-[360px] rounded-2xl overflow-hidden border bg-white/40 dark:bg-neutral-950/20 border-neutral-200/80 dark:border-neutral-800/80 p-1 relative shadow-sm group hover:border-neutral-400 dark:hover:border-neutral-700 transition-all duration-500">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.912345678901!2d73.5123456!3d30.8123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQ4JzQ0LjQiTiA3M8KwMzAnNDQuNCJF!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
            className="w-full h-full rounded-xl border-0 grayscale invert-[0.05] dark:invert-[0.92] dark:contrast-[1.12] opacity-85 group-hover:opacity-100 transition-opacity duration-500"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION C: EXCLUSIVE MEMBER NEWSLETTER                    */}
      {/* ========================================================= */}
      <section className="w-full rounded-2xl p-8 md:p-12 text-center relative overflow-hidden border bg-white/50 dark:bg-neutral-950/15 backdrop-blur-xl border-neutral-200/80 dark:border-neutral-800/80 shadow-xs animate-slide-up [animation-delay:200ms]">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-neutral-400 dark:text-neutral-500 animate-pulse" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white">
              Join Our Priority Mailing List
            </h2>
            <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 mx-auto max-w-sm">
              Subscribe with your email address to receive immediate updates the
              moment new premium components drop.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-4 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-xl inline-flex items-center gap-2 border border-emerald-500/20 animate-scale-up">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Subscription confirmed. Welcome to our inner distribution
                circle!
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleRegistrySubmit}
              className="flex flex-col sm:flex-row items-center gap-3 mt-2 max-w-md mx-auto w-full group"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full px-4 py-3.5 rounded-xl text-xs font-semibold tracking-wider outline-none border transition-all focus:border-neutral-400 dark:focus:border-neutral-600 bg-white/50 dark:bg-neutral-950/30 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest whitespace-nowrap cursor-pointer transition-all duration-300 bg-neutral-900 text-white dark:bg-white dark:text-black hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Subscribe</span>
                <Send className="w-3 h-3" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
