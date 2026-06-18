"use client";

import React from "react";
import { mockProducts } from "@/data/mockProducts";
import { AccessoryCategory } from "@/types/product";
import { ShieldCheck, Zap, Gem } from "lucide-react";
import HeroCanvas from "@/components/home/modules/HeroCanvas";
import CurationHubs from "@/components/home/modules/CurationHubs";
import ShowroomSpotlight from "@/components/home/modules/ShowroomSpotlight";
import QualityManifesto from "@/components/home/modules/QualityManifesto";

export default function Home() {
  const trendingProducts = mockProducts.filter((p) => p.isTrending);

  const popularModels = [
    "iPhone 15 Pro Max",
    "iPhone 15 Pro",
    "iPhone 14 Pro Max",
    "Samsung S24 Ultra",
    "Samsung S23 Ultra",
    "Google Pixel 8 Pro",
    "Xiaomi 14 Ultra",
  ];

  const curationHubs = [
    {
      title: "Device Protection",
      category: "Protection" as AccessoryCategory,
      desc: "Precision-engineered armor and impact-resistant shields designed to keep your device in pristine condition.",
      count: "Premium Selection",
    },
    {
      title: "Intelligent Power",
      category: "Power" as AccessoryCategory,
      desc: "Next-gen GaN chargers and ultra-durable braided cables designed for fast, efficient, and safe daily power.",
      count: "Charging Essentials",
    },
    {
      title: "Replacement Batteries",
      category: "Batteries" as AccessoryCategory,
      desc: "Revive your device with zero-cycle, high-density cells that meet the highest standards of performance and longevity.",
      count: "OEM Standard",
    },
    {
      title: "Display Panels",
      category: "Panels" as AccessoryCategory,
      desc: "Experience vibrant visuals with our Grade-A replacement AMOLED screens, perfectly color-calibrated for your device.",
      count: "High-Fidelity",
    },
  ];

  const qualityManifesto = [
    {
      icon: (
        <ShieldCheck className="w-5 h-5 text-neutral-900 dark:text-white" />
      ),
      title: "Precision Fit",
      body: "Every screen panel and protective case undergoes rigorous testing to guarantee a flawless, factory-grade fit for your device.",
    },
    {
      icon: <Zap className="w-5 h-5 text-neutral-900 dark:text-white" />,
      title: "Safety First",
      body: "Our power adapters and replacement batteries feature advanced smart-circuit protection to safeguard your device’s core hardware.",
    },
    {
      icon: <Gem className="w-5 h-5 text-neutral-900 dark:text-white" />,
      title: "Uncompromising Fidelity",
      body: "We source only premium components that match original touch responsiveness, color depth, and refresh rate standards.",
    },
  ];

  return (
    <div className="w-full min-h-screen flex flex-col items-center selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Hero Section */}
      <HeroCanvas popularModels={popularModels} />

      {/* Categories */}
      <CurationHubs hubs={curationHubs} />

      {/* Trending Products */}
      <ShowroomSpotlight products={trendingProducts} />

      {/* Our Quality Promise */}
      <QualityManifesto manifesto={qualityManifesto} />
    </div>
  );
}
