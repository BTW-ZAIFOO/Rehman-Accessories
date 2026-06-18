import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { FilterProvider } from "@/context/FilterContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";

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

export const metadata: Metadata = {
  title: "Rehman Mobile | Premium Accessories, Batteries & Panels",
  description: "Explore our collection of premium smartphone hardware, zero-cycle batteries, and high-fidelity display panels.",
  icons: {
    icon: "/favicon.ico",
  },
};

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
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
        <ThemeProvider>
          <FilterProvider>
            <CartProvider>
              
              <Header />
              
              <main className="grow pt-16 md:pt-24 transition-opacity duration-300">
                {children}
              </main>
              
              <Footer />
              
            </CartProvider>
          </FilterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}