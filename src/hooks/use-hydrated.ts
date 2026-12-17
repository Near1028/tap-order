import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * false en el servidor y en el primer render; true cuando ya corre en el
 * navegador. Sirve para no mostrar "carrito vacío" un instante antes de leer
 * localStorage.
 */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
}
