"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Product, ProductVariant } from "@/types/product";

export interface CartItem {
  id: string; // Unique combination of product and selected variant
  product: Product;
  selectedVariant: ProductVariant | null;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (
    product: Product,
    variant: ProductVariant | null,
    quantity?: number,
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (
    cartItemId: string,
    action: "increment" | "decrement",
  ) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load cart from storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("rm-cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to load cart from storage:", error);
      }
    }
    setIsHydrated(true);
  }, []);

  // Save cart to storage on change
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("rm-cart", JSON.stringify(cart));
    }
  }, [cart, isHydrated]);

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant | null, quantity = 1) => {
      setCart((prevCart) => {
        const variantKey = variant
          ? `${variant.color || ""}-${variant.capacity || ""}-${variant.panelType || ""}`
          : "standard";
        const compositeId = `${product.id}-${variantKey}`;

        const existingIndex = prevCart.findIndex(
          (item) => item.id === compositeId,
        );

        if (existingIndex > -1) {
          const updatedCart = [...prevCart];
          updatedCart[existingIndex].quantity += quantity;
          return updatedCart;
        }

        return [
          ...prevCart,
          { id: compositeId, product, selectedVariant: variant, quantity },
        ];
      });
    },
    [],
  );

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  }, []);

  const updateQuantity = useCallback(
    (cartItemId: string, action: "increment" | "decrement") => {
      setCart((prevCart) =>
        prevCart.map((item) => {
          if (item.id !== cartItemId) return item;
          const newQuantity =
            action === "increment"
              ? item.quantity + 1
              : Math.max(1, item.quantity - 1);
          return { ...item, quantity: newQuantity };
        }),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const basePrice =
        parseFloat(item.product.basePrice.replace(/[^0-9.]/g, "")) || 0;
      const modifier = item.selectedVariant?.priceModifier || 0;
      return total + (basePrice + modifier) * item.quantity;
    }, 0);
  }, [cart]);

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
