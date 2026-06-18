import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { FilterProvider } from "@/context/FilterContext";
import { ThemeProvider } from "@/context/ThemeContext"; // Added theme context import

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rehman Mobile | Premium Accessories, Batteries & Panels",
  description: "Explore ultra-premium smartphone hardware accessories, zero-cycle internal batteries, and high-fidelity display panels.",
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
    >
      <body className="min-h-full flex flex-col selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
        {/* 1. Global Display Mode Configuration Context */}
        <ThemeProvider>
          {/* 2. Global Filter State Engine */}
          <FilterProvider>
            
            {/* Frosted Glass Navigation Header */}
            <Header />
            
            {/* Main Viewport Content Frame */}
            <main className="grow pt-24">
              {children}
            </main>
            
            {/* Adaptive Footnote Area */}
            <Footer />
            
          </FilterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}