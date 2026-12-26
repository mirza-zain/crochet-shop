"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  addCartItem,
  clearCartItems,
  getCartSnapshot,
  getHydratedSnapshot,
  getServerCartSnapshot,
  getServerHydratedSnapshot,
  removeCartItem,
  subscribeCart,
  updateCartQuantity,
  type CartItem,
} from "@/lib/cart-store";
import type { Product } from "@/lib/products";

export type { CartItem };

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  drawerOpen: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, size: string, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const ready = useSyncExternalStore(
    subscribeCart,
    getHydratedSnapshot,
    getServerHydratedSnapshot
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  const addItem = useCallback((product: Product, size: string, quantity = 1) => {
    addCartItem(product, size, quantity);
    setDrawerOpen(true);
  }, []);
  const updateQuantity = useCallback((key: string, quantity: number) => {
    updateCartQuantity(key, quantity);
  }, []);
  const removeItem = useCallback((key: string) => {
    removeCartItem(key);
  }, []);
  const clearCart = useCallback(() => {
    clearCartItems();
  }, []);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );
  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      ready,
      drawerOpen,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
    }),
    [
      items,
      ready,
      drawerOpen,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return context;
}
