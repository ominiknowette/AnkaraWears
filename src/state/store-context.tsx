"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ProductSize } from "@/data/products";

export type CartItem = { productId: string; size: ProductSize["label"]; quantity: number };
type Toast = { id: number; message: string } | null;

type StoreContextValue = {
  hydrated: boolean;
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: CartItem) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toast: Toast;
  showToast: (message: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<Toast>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCart(readStorage<CartItem[]>("ankara-wears-cart", []));
      setWishlist(readStorage<string[]>("ankara-wears-wishlist", []));
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("ankara-wears-cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("ankara-wears-wishlist", JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => setToast((current) => (current?.id === id ? null : current)), 3000);
  }, []);

  const addToCart = useCallback((item: CartItem) => {
    setCart((current) => {
      const match = current.find((entry) => entry.productId === item.productId && entry.size === item.size);
      if (!match) return [...current, item];
      return current.map((entry) =>
        entry === match ? { ...entry, quantity: entry.quantity + item.quantity } : entry,
      );
    });
    showToast("Added to bag");
    setCartOpen(true);
  }, [showToast]);

  const updateQuantity = useCallback((productId: string, size: string, quantity: number) => {
    setCart((current) =>
      current.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: Math.max(1, quantity) }
          : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((current) => current.filter((item) => !(item.productId === productId && item.size === size)));
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) => {
      const saved = current.includes(productId);
      showToast(saved ? "Removed from wishlist" : "Saved to wishlist");
      return saved ? current.filter((id) => id !== productId) : [...current, productId];
    });
  }, [showToast]);

  const value = useMemo<StoreContextValue>(() => ({
    hydrated,
    cart,
    wishlist,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    wishlistCount: wishlist.length,
    cartOpen,
    setCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart: () => setCart([]),
    toggleWishlist,
    toast,
    showToast,
  }), [addToCart, cart, cartOpen, hydrated, removeFromCart, showToast, toast, toggleWishlist, updateQuantity, wishlist]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
