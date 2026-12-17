"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "@/lib/local-store";
import type { Order, OrderLine, OrderStatus } from "@/lib/types";

// El pedido activo de cada local queda guardado en el celular.
const orderStore = createLocalStore<Record<string, Order>>("tap-order:order", {});

export function useOrder(venueSlug: string) {
  const all = useSyncExternalStore(
    orderStore.subscribe,
    orderStore.getSnapshot,
    orderStore.getServerSnapshot
  );

  return {
    order: all[venueSlug] as Order | undefined,
    saveOrder(order: Order) {
      orderStore.update((prev) => ({ ...prev, [venueSlug]: order }));
    },
  };
}

/** Arma un pedido nuevo a partir de las líneas del carrito. */
export function createOrder(venueSlug: string, lines: OrderLine[]): Order {
  return {
    code: generateOrderCode(),
    venueSlug,
    lines,
    total: lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0),
    createdAt: Date.now(),
  };
}

/** Código corto tipo "A024". */
function generateOrderCode() {
  const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const number = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
  return `${letter}${number}`;
}

// ---------------------------------------------------------------------------
// SIMULACIÓN: mientras no exista la vista de barra ni Supabase Realtime, el
// estado avanza solo con el tiempo para poder ver las 3 pantallas.
// Cuando exista el backend, esto se reemplaza por una suscripción en tiempo real.
const SECONDS_TO_PREPARING = 10;
const SECONDS_TO_READY = 20;

// Reloj que avanza cada segundo (en el servidor vale 0).
function subscribeClock(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const readClock = () => Math.floor(Date.now() / 1000);
const serverClock = () => 0;

export function useSimulatedStatus(order: Order | undefined): OrderStatus {
  const nowSeconds = useSyncExternalStore(subscribeClock, readClock, serverClock);

  if (!order || nowSeconds === 0) return "por_pagar";
  const elapsed = nowSeconds - order.createdAt / 1000;
  if (elapsed >= SECONDS_TO_READY) return "listo";
  if (elapsed >= SECONDS_TO_PREPARING) return "preparando";
  return "por_pagar";
}
