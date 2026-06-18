"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import {
  ShieldCheck,
  Truck,
  User,
  Phone,
  MapPin,
  MessageSquare,
  ArrowLeft,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";

interface OrderManifest {
  fullName: string;
  phone: string;
  address: string;
  notes: string;
}

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<OrderManifest>({
    fullName: "",
    phone: "",
    address: "",
    notes: "",
  });

  // Calculate order totals dynamically from price strings
  const cartTotal = cart.reduce((total, item) => {
    const numericPrice =
      parseInt(item.product.basePrice.replace(/[^0-9]/g, ""), 10) || 0;
    return total + numericPrice * item.quantity;
  }, 0);

  const shippingFee = cartTotal > 5000 ? 0 : 250;
  const grandTotal = cartTotal + shippingFee;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const executeOrderSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);

    try {
      const itemManifest = cart
        .map((item) => `• ${item.product.name} [x${item.quantity}]`)
        .join("\n");

      const orderMessage =
        `⚡ *NEW ORDER PLACED* ⚡\n\n` +
        `👤 *CUSTOMER DETAILS*\n` +
        `Name: ${form.fullName}\n` +
        `Phone: ${form.phone}\n` +
        `Address: ${form.address}\n` +
        `${form.notes ? `Delivery Notes: ${form.notes}\n` : ""}\n` +
        `📦 *ORDERED ITEMS*\n${itemManifest}\n\n` +
        `💰 *ORDER SUMMARY*\n` +
        `Subtotal: PKR ${cartTotal.toLocaleString()}\n` +
        `Shipping: ${shippingFee === 0 ? "FREE" : `PKR ${shippingFee}`}\n` +
        `*Grand Total: PKR ${grandTotal.toLocaleString()}*\n\n` +
        `Payment Method: Cash on Delivery (COD)`;

      // Put your official WhatsApp number format here
      const targetBusinessNumber = "923000000000";
      const whatsappUrl = `https://wa.me/${targetBusinessNumber}?text=${encodeURIComponent(orderMessage)}`;

      await new Promise((resolve) => setTimeout(resolve, 1200));
      clearCart();
      window.open(whatsappUrl, "_blank");
    } catch (err) {
      console.error("Order submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] w-full flex flex-col items-center justify-center px-6 text-center animate-fade-in">
        <div className="w-14 h-14 rounded-full border border-dashed border-neutral-300 dark:border-neutral-800 flex items-center justify-center mb-5 bg-neutral-50/50 dark:bg-neutral-950/10 backdrop-blur-sm">
          <ShoppingBag className="w-5 h-5 text-neutral-400 dark:text-neutral-500" />
        </div>
        <h2 className="text-base font-bold text-neutral-900 dark:text-white uppercase tracking-wider mb-2">
          Your Cart is Empty
        </h2>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mb-6 leading-relaxed">
          You don't have any products in your checkout basket yet. Explore our
          store page to get premium components.
        </p>
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition-all shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3" /> Back To Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24 min-h-screen bg-transparent relative selection:bg-neutral-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-neutral-100 dark:bg-neutral-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* ========================================================= */}
        {/* SHIPPING FORM DETAILS                                     */}
        {/* ========================================================= */}
        <div className="lg:col-span-7 space-y-8 animate-slide-up">
          <div className="space-y-3">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
            >
              <ArrowLeft className="w-3 h-3" /> Continue Shopping
            </Link>
            <h1 className="text-3xl font-extrabold uppercase tracking-tight text-neutral-900 dark:text-white">
              Checkout Details
            </h1>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Please enter your shipment delivery details below to finalize your
              cash-on-delivery order.
            </p>
          </div>

          <form onSubmit={executeOrderSubmission} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name Field */}
              <div className="space-y-2 relative group">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    required
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g., Mohammad Ali"
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-xs font-semibold outline-none border transition-all bg-white/40 dark:bg-neutral-950/20 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:border-neutral-400 dark:focus:border-neutral-600 placeholder-neutral-400"
                  />
                  <User className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-neutral-600" />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-2 relative group">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Phone Number
                </label>
                <div className="relative">
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="e.g., 03001234567"
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-xs font-semibold outline-none border transition-all bg-white/40 dark:bg-neutral-950/20 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:border-neutral-400 dark:focus:border-neutral-600 placeholder-neutral-400"
                  />
                  <Phone className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-neutral-600" />
                </div>
              </div>
            </div>

            {/* Delivery Address Field */}
            <div className="space-y-2 relative group">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                Delivery Address
              </label>
              <div className="relative">
                <input
                  required
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleInputChange}
                  placeholder="Street, Apartment, City name details..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-xs font-semibold outline-none border transition-all bg-white/40 dark:bg-neutral-950/20 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:border-neutral-400 dark:focus:border-neutral-600 placeholder-neutral-400"
                />
                <MapPin className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-neutral-600" />
              </div>
            </div>

            {/* Optional Notes Field */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                Order Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleInputChange}
                placeholder="Special delivery instructions or gate timings..."
                rows={3}
                className="w-full p-4 rounded-xl text-xs font-semibold outline-none border transition-all bg-white/40 dark:bg-neutral-950/20 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:border-neutral-400 dark:focus:border-neutral-600 placeholder-neutral-400 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all bg-neutral-900 dark:bg-white text-white dark:text-black hover:opacity-90 active:scale-[0.99] flex items-center justify-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Submitting
                  Your Order...
                </>
              ) : (
                <>
                  <MessageSquare className="w-3.5 h-3.5" /> Confirm & Send via
                  WhatsApp
                </>
              )}
            </button>
          </form>
        </div>

        {/* ========================================================= */}
        {/* BASKET SUMMARY INSIGHT CARD                               */}
        {/* ========================================================= */}
        <aside className="lg:col-span-5 p-6 rounded-2xl border bg-white/60 dark:bg-neutral-950/20 backdrop-blur-xl border-neutral-200/80 dark:border-neutral-800/80 shadow-xs sticky top-28 animate-slide-up [animation-delay:100ms]">
          <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-900 pb-4 mb-5">
            <ShieldCheck className="w-4 h-4 text-neutral-500" />
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200">
              Your Items Order
            </h2>
          </div>

          {/* Product Items List view inside summary */}
          <div className="max-h-60 overflow-y-auto space-y-4 pr-1 mb-5 divide-y divide-neutral-100 dark:divide-neutral-900">
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}`}
                className={`flex justify-between items-start text-xs pt-4 ${idx === 0 ? "pt-0" : ""}`}
              >
                <div className="space-y-1 max-w-[70%]">
                  <h4 className="font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-tight line-clamp-1">
                    {item.product.name}
                  </h4>
                  <p className="text-[10px] font-medium text-neutral-400">
                    Quantity: {item.quantity}
                  </p>
                </div>
                <span className="font-mono font-bold text-neutral-900 dark:text-white">
                  {item.product.basePrice}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Totals Breakout Stack */}
          <div className="border-t border-neutral-100 dark:border-neutral-900 pt-4 space-y-2.5">
            <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
              <span>Items Subtotal</span>
              <span className="font-mono font-semibold">
                PKR {cartTotal.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
              <span>Shipping Fee</span>
              <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {shippingFee === 0 ? "FREE DELIVERY" : `PKR ${shippingFee}`}
              </span>
            </div>
            <div className="border-t border-dashed border-neutral-200 dark:border-neutral-800 pt-3 flex justify-between text-sm font-bold uppercase tracking-tight text-neutral-900 dark:text-white">
              <span>Total Amount</span>
              <span className="font-mono font-extrabold">
                PKR {grandTotal.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Delivery Note Overlay */}
          <div className="mt-5 p-3.5 rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/10 flex gap-3 items-center">
            <Truck className="w-4 h-4 shrink-0 text-neutral-400" />
            <p className="text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400 font-medium">
              We offer convenient Cash on Delivery across Pakistan. Your order
              checkout details will verify instantly via WhatsApp messenger
              chat.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
