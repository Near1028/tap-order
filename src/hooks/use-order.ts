"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "@/lib/local-store";
import type { Order, OrderLine, OrderStatus } from "@/lib/types";

// El pedido activo de cada local queda guardado en el celular.
const orderStore = createLocalStore<Record<string, Order>>(
  "tap-order:order:v2",
  {}
);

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
    clearOrder() {
      orderStore.update((prev) => {
        const next = { ...prev };
        delete next[venueSlug];
        return next;
      });
    },
  };
}

/** Arma un pedido nuevo a partir de las líneas del carrito. */
export function createOrder(
  venueSlug: string,
  lines: OrderLine[],
  note: string
): Order {
  return {
    code: generateOrderCode(),
    venueSlug,
    lines,
    note: note.trim(),
    total: lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0),
    createdAt: Date.now(),
  };
}

/** Código corto tipo "A-047". */
function generateOrderCode() {
  const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const number = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
  return `${letter}-${number}`;
}

// ---------------------------------------------------------------------------
// SIMULACIÓN: mientras no exista el panel del local ni Supabase Realtime, el
// estado avanza solo con el tiempo para poder ver las 3 pantallas.
// En la app real lo cambia el local (al confirmar el pago), no el cliente.
export const SECONDS_TO_PREPARING = 10;
export const SECONDS_TO_READY = 20;

// Reloj que avanza cada segundo (en el servidor vale 0).
function subscribeClock(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const readClock = () => Math.floor(Date.now() / 1000);
const serverClock = () => 0;

export function useSimulatedStatus(order: Order | undefined): {
  status: OrderStatus;
  /** Hora (ms) en que empezó cada paso; undefined si aún no llega. */
  times: Record<OrderStatus, number | undefined>;
} {
  const nowSeconds = useSyncExternalStore(subscribeClock, readClock, serverClock);
  const start = order?.createdAt ?? 0;
  const preparingAt = start + SECONDS_TO_PREPARING * 1000;
  const readyAt = start + SECONDS_TO_READY * 1000;
  const now = nowSeconds * 1000;

  const status: OrderStatus =
    !order || nowSeconds === 0
      ? "recibido"
      : now >= readyAt
        ? "listo"
        : now >= preparingAt
          ? "preparando"
          : "recibido";

  return {
    status,
    times: {
      recibido: order ? start : undefined,
      preparando: status !== "recibido" ? preparingAt : undefined,
      listo: status === "listo" ? readyAt : undefined,
    },
  };
}
