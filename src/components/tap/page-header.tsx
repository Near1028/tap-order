import Link from "next/link";
import { BackButton } from "./back-button";
import { cn } from "@/lib/utils";

/**
 * Encabezado de las pantallas internas: ‹  Título / subtítulo.
 * - `backHref` o `back`: flecha de regreso.
 * - `titleHref`: el bloque de título es un enlace (ej. al detalle del lugar).
 */
export function PageHeader({
  title,
  subtitle,
  titleHref,
  backHref,
  back,
  right,
  className,
}: {
  title?: string;
  subtitle?: string;
  titleHref?: string;
  backHref?: string;
  back?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) {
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
        "flex min-h-16 items-center gap-2 px-margen pt-[max(env(safe-area-inset-top),2.5rem)]",
        className
      )}
    >
      {back ?? (backHref && <BackButton href={backHref} />)}

      {titleHref ? (
        <Link
          href={titleHref}
          className="min-w-0 flex-1 rounded-lg transition-opacity hover:opacity-80"
        >
          {text}
        </Link>
      ) : (
        <div className="min-w-0 flex-1">{text}</div>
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
        className
      )}
    >
      {children}
    </h1>
  );
}
