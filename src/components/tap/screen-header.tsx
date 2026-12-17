import Link from "next/link";
import { ArrowLeft, Store } from "lucide-react";
import { cn } from "@/lib/utils";

/** Etiqueta pequeña de la derecha del encabezado ("En barra", "Mesa 08"...). */
export function HeaderPill({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground">
      <Icon className="size-3.5 text-muted-foreground" />
      {children}
    </span>
  );
}

/**
 * Encabezado de las pantallas.
 * - Con `backHref`: flecha para volver (carrito, pedido).
 * - Sin `backHref`: ícono del local (menú).
 */
export function ScreenHeader({
  title,
  subtitle,
  backHref,
  right,
  className,
}: {
  title: string;
  subtitle?: string;
  backHref?: string;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex items-center gap-3 border-b border-border px-4 py-3",
        className
      )}
    >
      {backHref ? (
        <Link
          href={backHref}
          aria-label="Volver"
          className="flex size-9 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-accent"
        >
          <ArrowLeft className="size-4" />
        </Link>
      ) : (
        <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-card">
          <Store className="size-4" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold leading-tight">
          {title}
        </p>
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {right}
    </header>
  );
}
