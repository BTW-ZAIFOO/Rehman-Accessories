"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { getVariantLabel } from "@/types/product";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, cartSubtotal, cartCount, updateQuantity, removeFromCart } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-neutral-950/90 text-white shadow-2xl backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Your Cart</h2>
                <p className="text-xs text-neutral-400 mt-1">
                  {cartCount} {cartCount === 1 ? "item" : "items"} in your bag
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-neutral-400 hover:bg-white/10 hover:text-white transition"
              >
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-3">
                  <span className="text-4xl">🛒</span>
                  <p className="text-sm text-neutral-400">
                    Your bag is currently empty.
                  </p>
                  <button
                    onClick={onClose}
                    className="text-xs font-medium uppercase tracking-widest text-neutral-200 underline underline-offset-4 hover:text-white"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const baseNum =
                    parseFloat(
                      item.product.basePrice.replace(/[^0-9.]/g, ""),
                    ) || 0;
                  const modifier = item.selectedVariant?.priceModifier || 0;
                  const singleItemCost = baseNum + modifier;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-3"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-900 border border-white/10">
                        <Image
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="truncate text-sm font-semibold text-neutral-100">
                              {item.product.name}
                            </h3>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-xs text-neutral-500 hover:text-red-400 transition shrink-0"
                            >
                              ✕
                            </button>
                          </div>
                          {item.selectedVariant && (
                            <span className="mt-1 inline-block text-[10px] uppercase tracking-wider text-neutral-400 bg-white/5 px-2 py-0.5 rounded">
                              {getVariantLabel(item.selectedVariant)}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center rounded-md bg-neutral-900 border border-white/10 p-0.5">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, "decrement")
                              }
                              className="px-2 py-0.5 text-xs text-neutral-400 hover:text-white transition"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-mono font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, "increment")
                              }
                              className="px-2 py-0.5 text-xs text-neutral-400 hover:text-white transition"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-sm font-mono text-neutral-200">
                            ${(singleItemCost * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-white/10 p-6 bg-neutral-900/50 backdrop-blur-md space-y-4">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="text-neutral-400">Subtotal</span>
                  <span className="text-lg text-white">
                    ${cartSubtotal.toFixed(2)}
                  </span>
                </div>

                <p className="text-[11px] text-neutral-500 text-center leading-relaxed">
                  Shipping costs and taxes are calculated at checkout.
                </p>

                <button
                  onClick={() => alert("Proceeding to checkout...")}
                  className="w-full rounded-xl bg-white py-3.5 text-center text-sm font-bold text-black hover:bg-neutral-200 transition-all active:scale-[0.98]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
