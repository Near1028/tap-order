"use client";

import Link from "next/link";
import { useScrolled } from "@/hooks/use-scrolled";
import { BACK } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { BackButton } from "./back-button";

/**
 * Encabezado de las pantallas internas: ‹  Título / subtítulo.
 * Queda fijo arriba y, al hacer scroll, se vuelve de vidrio (estilo iOS).
 * - `backHref` o `back`: flecha de regreso.
 * - `titleHref`: el bloque de título es un enlace (ej. al detalle del lugar).
 * - `compactTitle`: título pequeño que aparece al centro al hacer scroll
 *   (para pantallas con un título grande debajo).
 * - `sticky={false}`: cuando un contenedor de afuera ya lo fija (menú).
 */
export function PageHeader({
  title,
  subtitle,
  titleHref,
  backHref,
  back,
  right,
  compactTitle,
  sticky = true,
  className,
}: {
  title?: string;
  subtitle?: string;
  titleHref?: string;
  backHref?: string;
  back?: React.ReactNode;
  right?: React.ReactNode;
  compactTitle?: string;
  sticky?: boolean;
  className?: string;
}) {
  // Con título grande, el vidrio aparece cuando ese título ya se fue de vista.
  const scrolled = useScrolled(compactTitle ? 64 : 4);

  const text = title ? (
    <>
      <p className="truncate text-xl leading-tight font-semibold">{title}</p>
      {subtitle && (
        <p className="truncate text-base text-muted-foreground">{subtitle}</p>
      )}
    </>
  ) : null;

  return (
    <header
      className={cn(
        "relative flex min-h-16 items-center gap-2 px-margen pt-[max(env(safe-area-inset-top),2.5rem)] pb-2",
        sticky &&
          "sticky top-0 z-20 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        sticky && (scrolled ? "glass-bar border-border" : "border-transparent"),
        className,
      )}
    >
      {back ?? (backHref && <BackButton href={backHref} />)}

      {titleHref ? (
        <Link
          href={titleHref}
          transitionTypes={BACK}
          className="min-w-0 flex-1 rounded-lg transition-opacity hover:opacity-80"
        >
          {text}
        </Link>
      ) : (
        <div className="min-w-0 flex-1">{text}</div>
      )}

      {compactTitle && (
        <p
          aria-hidden={!scrolled}
          className={cn(
            "pointer-events-none absolute inset-x-20 bottom-0 flex h-14 items-center justify-center truncate text-[17px] font-semibold transition-[opacity,translate] duration-300",
            scrolled ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
          )}
        >
          <span className="truncate">{compactTitle}</span>
        </p>
      )}

      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </header>
  );
}

/** Título grande de las pantallas principales ("Lugares", "Logros"...). */
export function LargeTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={cn(
        "text-[32px] leading-tight font-bold tracking-tight",
        className,
      )}
    >
      {children}
    </h1>
  );
}
