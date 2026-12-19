"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "@/lib/local-store";
import type { Album, OrderLine, StampCounts } from "@/lib/types";

type StampState = {
  counts: StampCounts;
  /** Sellos nuevos del último pedido, para la pantalla "Sello nuevo". */
  latest: { venueSlug: string; drinkIds: string[] } | null;
};

// Por ahora los sellos viven en el celular. Con cuentas los debe dar el
// servidor cuando la barra marque el pedido como entregado.
const stampStore = createLocalStore<StampState>("tap-order:stamps", {
  counts: {},
  latest: null,
});

export function useStamps() {
  const state = useSyncExternalStore(
    stampStore.subscribe,
    stampStore.getSnapshot,
    stampStore.getServerSnapshot,
  );
  return { stamps: state.counts, latest: state.latest };
}

/**
 * Suma las bebidas de un pedido recogido.
 * Devuelve qué pasó: sello nuevo, solo suma al récord, o pedido sin bebidas.
 */
export function collectStamps(
  album: Album,
  lines: OrderLine[],
): "new" | "repeat" | "none" {
  const drinks = lines.filter((l) =>
    album.drinks.some((d) => d.id === l.productId),
  );
  if (drinks.length === 0) return "none";

  let newIds: string[] = [];
  stampStore.update((prev) => {
    const before = prev.counts[album.slug] ?? {};
    const after = { ...before };
    for (const l of drinks) {
      after[l.productId] = (after[l.productId] ?? 0) + l.quantity;
    }
    newIds = Object.keys(after).filter((id) => !before[id]);
    return {
      counts: { ...prev.counts, [album.slug]: after },
      latest: { venueSlug: album.slug, drinkIds: newIds },
    };
  });
  return newIds.length > 0 ? "new" : "repeat";
}
