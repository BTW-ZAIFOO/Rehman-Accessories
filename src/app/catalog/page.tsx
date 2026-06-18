"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFilters } from "@/context/FilterContext";
import { useCart } from "@/context/CartContext";
import { mockProducts } from "@/data/mockProducts";
import { Product, AccessoryCategory } from "@/types/product";
import {
  Search,
  Sparkles,
  X,
  ChevronDown,
  Check,
  ShoppingCart,
  Cpu,
  Layers,
  SlidersHorizontal,
  ArrowUpRight,
  Package,
} from "lucide-react";

const categoryImages: Record<string, string> = {
  Batteries: "image_agent_tag_2658396376032274172",
  Audio: "image_agent_tag_2658396376032276375",
  Panels: "image_agent_tag_2658396376032276065",
};

export default function CatalogPage() {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedModel,
    setSelectedModel,
    searchQuery,
    setSearchQuery,
    resetFilters,
  } = useFilters();

  const { addToCart } = useCart();
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(
    null,
  );

  const categories: (AccessoryCategory | "All")[] = [
    "All",
    "Protection",
    "Power",
    "Audio",
    "Utility",
    "Batteries",
    "Panels",
  ];

  const popularModels = [
    "iPhone 15 Pro Max",
    "iPhone 15 Pro",
    "iPhone 14 Pro Max",
    "Samsung S24 Ultra",
    "Samsung S23 Ultra",
    "Google Pixel 8 Pro",
  ];

  const filteredProducts = mockProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesModel =
      !selectedModel ||
      product.compatibleModels.some((m) =>
        m.toLowerCase().includes(selectedModel.toLowerCase()),
      );
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesModel && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product, product.variants?.[0] || null, 1);
    setActiveModalProduct(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24 min-h-screen transition-colors duration-500 bg-transparent selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Background Glow Accents for High Aesthetics */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neutral-200/30 dark:bg-neutral-900/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-neutral-100/40 dark:bg-neutral-950/20 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <header className="relative flex flex-col md:flex-row md:items-end justify-between mb-16 pb-12 gap-8 border-b border-neutral-100 dark:border-neutral-900 animate-fade-in">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 text-neutral-500 dark:text-neutral-400">
            <Layers className="w-3 h-3 text-neutral-400" />
            <span>Premium Accessories & Parts</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight uppercase sm:text-5xl bg-clip-text text-transparent bg-linear-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400">
            The Product Catalog
          </h1>
          <p className="text-sm leading-relaxed max-w-xl text-neutral-500 dark:text-neutral-400">
            Browse our original display panels, long-lasting replacement
            batteries, and premium mobile accessories designed to keep your
            phone running perfectly.
          </p>
        </div>

        {/* Elegant Search Input */}
        <div className="relative w-full md:w-80 group transition-all duration-300">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl text-xs font-semibold outline-none border transition-all duration-300 focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600 bg-neutral-50/40 dark:bg-neutral-950/20 backdrop-blur-md border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400"
          />
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 transition-opacity group-focus-within:opacity-80 pointer-events-none" />
        </div>
      </header>

      {/* Main Filter & Products Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
        {/* ========================================================= */}
        {/* SIDEBAR FILTERS                                           */}
        {/* ========================================================= */}
        <aside className="space-y-8 lg:sticky lg:top-28 h-fit p-6 rounded-2xl border bg-white/60 dark:bg-neutral-950/20 backdrop-blur-xl border-neutral-200/80 dark:border-neutral-800/80 shadow-xs">
          <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-900 pb-3">
            <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-500" />
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200">
              Filter By
            </h2>
          </div>

          {/* Categories List */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
              Categories
            </h3>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer w-full group ${
                      isSelected
                        ? "bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm translate-x-1"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900/40"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {cat === "All" && (
                        <Sparkles className="w-3 h-3 text-amber-500" />
                      )}
                      <span>{cat === "All" ? "All Collections" : cat}</span>
                    </div>
                    {!isSelected && (
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Device Model Selector */}
          <div className="space-y-3 pt-6 border-t border-neutral-100 dark:border-neutral-900">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
              Device Compatibility
            </h3>
            <div className="relative group">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full pl-9 pr-8 py-3 rounded-xl text-xs font-medium border outline-none cursor-pointer appearance-none bg-transparent border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 transition-colors focus:border-neutral-400 dark:focus:border-neutral-600"
              >
                <option value="" className="dark:bg-[#0c0c0c]">
                  All Phone Models
                </option>
                {popularModels.map((model) => (
                  <option
                    key={model}
                    value={model}
                    className="dark:bg-[#0c0c0c]"
                  >
                    {model}
                  </option>
                ))}
              </select>
              <Cpu className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none group-hover:text-neutral-600 transition-colors" />
            </div>
          </div>

          {/* Reset Filters Trigger */}
          {(selectedCategory !== "All" || selectedModel || searchQuery) && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-red-500 hover:text-red-400 transition-colors cursor-pointer pt-4 w-full border-t border-dashed border-neutral-200 dark:border-neutral-800"
            >
              <X className="w-3 h-3" /> Reset All Filters
            </button>
          )}
        </aside>

        {/* ========================================================= */}
        {/* PRODUCTS GRID REVEAL                                      */}
        {/* ========================================================= */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="w-full text-center py-24 rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center p-8 backdrop-blur-xs">
              <Package className="w-8 h-8 text-neutral-300 dark:text-neutral-700 mb-3" />
              <p className="text-xs uppercase font-bold tracking-widest text-neutral-400 max-w-sm">
                No items match your search filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => {
                const productImg =
                  (product as any).image || categoryImages[product.category];

                return (
                  <div
                    key={product.id}
                    className="group rounded-2xl overflow-hidden flex flex-col justify-between bg-white dark:bg-[#0c0c0c] border border-neutral-200/70 dark:border-neutral-900 transition-all duration-500 hover:shadow-lg hover:shadow-neutral-200/50 dark:hover:shadow-black/30 hover:-translate-y-1 relative"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div>
                      {/* Product Card Image Wrapper */}
                      <div className="w-full h-48 relative overflow-hidden bg-neutral-50 dark:bg-neutral-900/30 border-b border-neutral-100 dark:border-neutral-900 transition-colors">
                        {productImg ? (
                          <img
                            src={productImg}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-linear-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 flex items-center justify-center">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-300 dark:text-neutral-700">
                              Premium Image
                            </span>
                          </div>
                        )}

                        {/* Floating Category Tag */}
                        <span className="absolute top-4 left-4 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md backdrop-blur-md bg-white/90 dark:bg-black/80 border border-neutral-200/40 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200">
                          {product.category}
                        </span>

                        {/* Fast Add to Cart Circle Overlay */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                          className="absolute bottom-4 right-4 bg-neutral-900/90 dark:bg-white/90 text-white dark:text-black p-2.5 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-md hover:scale-110 active:scale-95 cursor-pointer"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Info Content Area */}
                      <div
                        className="p-5 space-y-2 cursor-pointer"
                        onClick={() => setActiveModalProduct(product)}
                      >
                        <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 line-clamp-1 group-hover:text-neutral-500 dark:group-hover:text-neutral-400 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="p-5 pt-0 mt-4 flex items-center justify-between border-t border-neutral-100 dark:border-neutral-900">
                      <div className="flex flex-col pt-3">
                        <span className="text-[9px] font-medium uppercase tracking-wider text-neutral-400">
                          Price
                        </span>
                        <span className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                          {product.basePrice}
                        </span>
                      </div>

                      <button
                        onClick={() => setActiveModalProduct(product)}
                        className="text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-xl cursor-pointer transition-all duration-300 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* ========================================================= */}
      {/* QUICK VIEW POPUP MODAL DIALOG                             */}
      {/* ========================================================= */}
      <AnimatePresence>
        {activeModalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 dark:bg-black/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden relative border bg-white dark:bg-[#0c0c0c] border-neutral-200 dark:border-neutral-800"
            >
              {/* Close Button Anchor */}
              <button
                onClick={() => setActiveModalProduct(null)}
                className="absolute right-5 top-5 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md flex items-center justify-center shadow-sm opacity-70 hover:opacity-100 transition-all cursor-pointer border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Popup Image Frame */}
              {((activeModalProduct as any).image ||
                categoryImages[activeModalProduct.category]) && (
                <div className="w-full h-56 relative overflow-hidden bg-neutral-50 dark:bg-neutral-900/50 border-b border-neutral-100 dark:border-neutral-900">
                  <img
                    src={
                      (activeModalProduct as any).image ||
                      categoryImages[activeModalProduct.category]
                    }
                    alt={activeModalProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Core Context Detail Area */}
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 border border-neutral-200/60 dark:border-neutral-800/60">
                    {activeModalProduct.category}
                  </span>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white uppercase tracking-tight">
                    {activeModalProduct.name}
                  </h2>
                  <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {activeModalProduct.availability}
                  </div>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {activeModalProduct.description}
                </p>

                {/* Bullet Highlights */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                    Product Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeModalProduct.features.map((feat, i) => (
                      <li
                        key={i}
                        className="text-xs flex items-center gap-2 text-neutral-600 dark:text-neutral-400"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Supported Phone Models Tags */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                    Compatible Models
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalProduct.compatibleModels.map((model) => (
                      <span
                        key={model}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sticky Action Row */}
                <div className="pt-6 border-t border-neutral-100 dark:border-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-medium uppercase tracking-wider text-neutral-400">
                      Price
                    </span>
                    <span className="text-xl font-bold text-neutral-900 dark:text-white">
                      {activeModalProduct.basePrice}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddToCart(activeModalProduct)}
                    className="px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-neutral-900 dark:bg-white text-white dark:text-black hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 shadow-md cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Add to Shopping
                    Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
