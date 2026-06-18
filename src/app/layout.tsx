import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { FilterProvider } from "@/context/FilterContext";
import { ThemeProvider } from "@/context/ThemeContext";

// High-Fidelity Font Definitions with variable scaling configurations
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Premium SEO Optimization Core Metadata Meta Tag Node Mapping
export const metadata: Metadata = {
  title: "Rehman Mobile | Premium Accessories, Batteries & Panels",
  description: "Explore ultra-premium smartphone hardware accessories, zero-cycle internal batteries, and high-fidelity display panels.",
  icons: {
    icon: "/favicon.ico", // Ensure path points to asset mapping configuration
  },
};

// Layout Viewport Configuration
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning // Prevents cross-origin context mismatch flashing when ThemeProvider runs dynamic document updates
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
        
        {/* 1. Global Display Mode Configuration Context Matrix */}
        <ThemeProvider>
          
          {/* 2. Global Filter State Sync Engine Block */}
          <FilterProvider>
            
            {/* Frosted Adaptive Structural Navigation Frame */}
            <Header />
            
            {/* Main Showroom Viewport Grid Split Content Layer */}
            <main className="grow pt-16 md:pt-24 transition-opacity duration-300">
              {children}
            </main>
            
            {/* Minimalist Footnote Terminal Component Anchor */}
            <Footer />
            
          </FilterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}