"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "@/lib/local-store";
import { describeOptions, lineIdFor, unitPrice } from "@/lib/pricing";
import type { CartItem, Product } from "@/lib/types";

type VenueCart = { items: CartItem[]; note: string };

// Un carrito por local, guardado en el celular (sobrevive a una recarga).
// La "v2" evita leer carritos guardados con el formato anterior.
const cartStore = createLocalStore<Record<string, VenueCart>>(
  "tap-order:cart:v2",
  {},
);

const EMPTY: VenueCart = { items: [], note: "" };

export function useCart(venueSlug: string) {
  const all = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );
  const cart = all[venueSlug] ?? EMPTY;

  function update(fn: (prev: VenueCart) => VenueCart) {
    cartStore.update((prev) => ({
      ...prev,
      [venueSlug]: fn(prev[venueSlug] ?? EMPTY),
    }));
  }

  return {
    items: cart.items,
    note: cart.note,
    count: cart.items.reduce((sum, i) => sum + i.quantity, 0),

    /** Agrega `quantity` unidades del producto con esas opciones. */
    add(productId: string, optionIds: string[] = [], quantity = 1) {
      const lineId = lineIdFor(productId, optionIds);
      update((prev) => {
        const found = prev.items.find((i) => i.lineId === lineId);
        const items = found
          ? prev.items.map((i) =>
              i.lineId === lineId
                ? { ...i, quantity: i.quantity + quantity }
                : i,
            )
          : [...prev.items, { lineId, productId, optionIds, quantity }];
        return { ...prev, items };
      });
    },

    /** Cantidad 0 = quitar la línea del carrito. */
    setQuantity(lineId: string, quantity: number) {
      update((prev) => ({
        ...prev,
        items:
          quantity <= 0
            ? prev.items.filter((i) => i.lineId !== lineId)
            : prev.items.map((i) =>
                i.lineId === lineId ? { ...i, quantity } : i,
              ),
      }));
    },

    /** Unidades de un producto en el carrito, sumando todas sus opciones. */
    quantityOf(productId: string) {
      return cart.items
        .filter((i) => i.productId === productId)
        .reduce((sum, i) => sum + i.quantity, 0);
    },

    /**
     * Quita una unidad del producto (botón "−" del menú). Si el producto está
     * con distintas opciones, la quita de la última línea agregada.
     */
    removeOne(productId: string) {
      update((prev) => {
        const last = prev.items.findLast((i) => i.productId === productId);
        if (!last) return prev;
        const items =
          last.quantity <= 1
            ? prev.items.filter((i) => i.lineId !== last.lineId)
            : prev.items.map((i) =>
                i.lineId === last.lineId
                  ? { ...i, quantity: i.quantity - 1 }
                  : i,
              );
        return { ...prev, items };
      });
    },

    /** Quita las líneas de los productos indicados (ej. alcohol para menores). */
    removeProducts(productIds: string[]) {
      update((prev) => ({
        ...prev,
        items: prev.items.filter((i) => !productIds.includes(i.productId)),
      }));
    },

    setNote(note: string) {
      update((prev) => ({ ...prev, note }));
    },

    clear() {
      update(() => EMPTY);
    },
  };
}

/** Une los items del carrito con los datos del producto y calcula el total. */
export function resolveCart(items: CartItem[], products: Product[]) {
  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return [];
    const price = unitPrice(product, item.optionIds);
    return [
      {
        ...item,
        product,
        unitPrice: price,
        detail: describeOptions(product, item.optionIds),
      },
    ];
  });
  const total = lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  return { lines, total };
}
