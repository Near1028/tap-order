"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

/** Regresa a la página anterior o, si no hay, a `fallback`. */
export function useGoBack(fallback = "/") {
  const router = useRouter();
  return () => {
    if (window.history.length > 1) router.back();
    else router.push(fallback);
  };
}

/**
 * Flecha ‹ que regresa a la página anterior del historial (como el botón
 * atrás del navegador). Si no hay página anterior, va a `fallback`.
 */
export function HistoryBackButton({ fallback = "/" }: { fallback?: string }) {
  const goBack = useGoBack(fallback);

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label="Volver"
      className="-ml-3 flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-accent"
    >
      <ChevronLeft className="size-6" />
    </button>
  );
}
