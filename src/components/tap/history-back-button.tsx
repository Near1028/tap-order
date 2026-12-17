"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

/**
 * Flecha ← que regresa a la página anterior del historial (como el botón
 * atrás del navegador). Si no hay página anterior, va a `fallback`.
 * Se usa en /cuenta, porque se puede llegar desde cualquier local.
 */
/** Regresa a la página anterior o, si no hay, a `fallback`. */
export function useGoBack(fallback = "/") {
  const router = useRouter();
  return () => {
    if (window.history.length > 1) router.back();
    else router.push(fallback);
  };
}

export function HistoryBackButton({ fallback = "/" }: { fallback?: string }) {
  const goBack = useGoBack(fallback);

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label="Volver"
      className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-accent"
    >
      <ArrowLeft className="size-4" />
    </button>
  );
}
