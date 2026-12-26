import type { Product } from "@/lib/products";

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  shadeName: string;
  size: string;
  quantity: number;
};

const STORAGE_KEY = "breezeweave-cart-v1";
const MAX_QUANTITY = 20;
const EMPTY: CartItem[] = [];

const listeners = new Set<() => void>();
let cache: CartItem[] = EMPTY;
let rawCache: string | null = null;

function notify() {
  for (const listener of listeners) listener();
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.key === "string" &&
    typeof item.productId === "string" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.image === "string" &&
    typeof item.colorName === "string" &&
    typeof item.size === "string" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
}

export function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY;
  }
  if (raw === null) {
    cache = EMPTY;
    rawCache = null;
    return EMPTY;
  }
  if (raw === rawCache) return cache;
  try {
    const parsed: unknown = JSON.parse(raw);
    cache = Array.isArray(parsed) ? parsed.filter(isCartItem) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  rawCache = raw;
  return cache;
}

export function getServerCartSnapshot(): CartItem[] {
  return EMPTY;
}

export function getHydratedSnapshot(): boolean {
  return true;
}

export function getServerHydratedSnapshot(): boolean {
  return false;
}

export function subscribeCart(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      rawCache = null;
      notify();
    }
  };
  if (listeners.size === 1 && typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function commit(items: CartItem[]) {
  const serialized = JSON.stringify(items);
  cache = items;
  rawCache = serialized;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota or privacy restrictions.
  }
  notify();
}

export function addCartItem(product: Product, size: string, quantity = 1) {
  const key = `${product.id}__${size}`;
  const current = getCartSnapshot();
  const existing = current.find((item) => item.key === key);
  const next = existing
    ? current.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
          : item
      )
    : [
        ...current,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          shadeName: product.shadeName,
          size,
          quantity: Math.min(Math.max(quantity, 1), MAX_QUANTITY),
        },
      ];
  commit(next);
}

export function updateCartQuantity(key: string, quantity: number) {
  const current = getCartSnapshot();
  const next =
    quantity <= 0
      ? current.filter((item) => item.key !== key)
      : current.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
            : item
        );
  commit(next);
}

export function removeCartItem(key: string) {
  commit(getCartSnapshot().filter((item) => item.key !== key));
}

export function clearCartItems() {
  commit(EMPTY);
}
