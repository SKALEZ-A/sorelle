"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/types";

type NewCartItem = Omit<CartItem, "key">;

type CartContextValue = {
  items: CartItem[];
  count: number;
  /** False until the saved cart has been read from localStorage. */
  hydrated: boolean;
  addItem: (item: NewCartItem) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "sorelle-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

export const cartItemKey = (item: Pick<CartItem, "productId" | "color" | "size">) =>
  `${item.productId}:${item.color}:${item.size}`;

function isCartItem(value: unknown): value is CartItem {
  const v = value as CartItem;
  return (
    typeof v?.key === "string" &&
    typeof v.productId === "string" &&
    typeof v.color === "string" &&
    typeof v.size === "string" &&
    Number.isInteger(v.quantity) &&
    v.quantity > 0
  );
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(stored)) setItems(stored.filter(isCartItem));
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((item: NewCartItem) => {
    const key = cartItemKey(item);
    setItems((prev) =>
      prev.some((i) => i.key === key)
        ? prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + item.quantity } : i))
        : [...prev, { ...item, key }],
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, quantity } : i)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      hydrated,
      addItem,
      removeItem,
      updateQuantity,
      clear,
    }),
    [items, hydrated, addItem, removeItem, updateQuantity, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
