"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "@/lib/local-store";
import type { CartItem, Product } from "@/lib/types";

// Un carrito por local: { "el-patio": [{ productId, quantity }] }
const cartStore = createLocalStore<Record<string, CartItem[]>>(
  "tap-order:cart",
  {}
);

const EMPTY: CartItem[] = [];

export function useCart(venueSlug: string) {
  const all = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  );
  const items = all[venueSlug] ?? EMPTY;

  function setItems(fn: (prev: CartItem[]) => CartItem[]) {
    cartStore.update((prev) => ({
      ...prev,
      [venueSlug]: fn(prev[venueSlug] ?? []),
    }));
  }

  return {
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),

    add(productId: string) {
      setItems((prev) => {
        const found = prev.find((i) => i.productId === productId);
        if (found) {
          return prev.map((i) =>
            i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { productId, quantity: 1 }];
      });
    },

    /** Cantidad 0 = quitar del carrito. */
    setQuantity(productId: string, quantity: number) {
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((i) => i.productId !== productId)
          : prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
      );
    },

    clear() {
      setItems(() => []);
    },
  };
}

/** Une los items del carrito con los datos del producto y calcula el total. */
export function resolveCart(items: CartItem[], products: Product[]) {
  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const total = lines.reduce((s, l) => s + l.product.price * l.quantity, 0);
  return { lines, total };
}
