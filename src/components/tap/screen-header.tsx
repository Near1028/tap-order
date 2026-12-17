import Link from "next/link";
import { Store } from "lucide-react";
import { BackButton } from "./back-button";
import { cn } from "@/lib/utils";

/**
 * Etiqueta pequeña de la derecha del encabezado ("En barra", "El Patio"...).
 * Con `href` se vuelve un enlace (ej. el nombre del local lleva a su bienvenida).
 */
export function HeaderPill({
  icon: Icon,
  href,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  children: React.ReactNode;
}) {
  const className = cn(
    "inline-flex h-8 max-w-32 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground",
    href && "transition-colors hover:bg-accent"
  );
  const content = (
    <>
      <Icon className="size-3.5 shrink-0 text-muted-foreground" />
      <span className="truncate">{children}</span>
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <span className={className}>{content}</span>
  );
}

/**
 * Encabezado de las pantallas.
 * - Con `backHref` (o `back`): flecha para volver.
 * - Sin ninguno: ícono del local.
 * - Con `titleHref`: el título es un enlace.
 */
export function ScreenHeader({
  title,
  titleHref,
  subtitle,
  backHref,
  back,
  right,
  className,
}: {
  title: string;
  titleHref?: string;
  subtitle?: string;
  backHref?: string;
  /** Botón de regreso personalizado (reemplaza a backHref). */
  back?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) {
  const text = (
    <>
      <p className="truncate text-[15px] font-semibold leading-tight">
        {title}
      </p>
      {subtitle && (
        <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
      )}
    </>
  );

  return (
    <header
      className={cn(
        "flex items-center gap-3 border-b border-border px-4 py-3",
        className
      )}
    >
      {back ??
        (backHref ? (
          <BackButton href={backHref} />
        ) : (
          <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-card">
            <Store className="size-4" />
          </span>
        ))}

      {titleHref ? (
        <Link
          href={titleHref}
          className="min-w-0 flex-1 transition-opacity hover:opacity-80"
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
