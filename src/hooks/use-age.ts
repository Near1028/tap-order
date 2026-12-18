"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "@/lib/local-store";
import type { AgeAnswer, Product } from "@/lib/types";

// Respuesta de la bienvenida: mayor de edad o "ver sin alcohol".
// OJO: es solo una barrera en el celular; el servidor también debe validarlo.
const ageStore = createLocalStore<AgeAnswer | null>("tap-order:age", null);

export function useAge() {
  const age = useSyncExternalStore(
    ageStore.subscribe,
    ageStore.getSnapshot,
    ageStore.getServerSnapshot
  );
  return {
    age,
    isMinor: age === "minor",
    setAge(answer: AgeAnswer | null) {
      ageStore.update(() => answer);
    },
  };
}

/** ¿Esta persona puede ver y pedir este producto? */
export function canOrder(product: Product, isMinor: boolean) {
  return !(isMinor && product.alcohol);
}
