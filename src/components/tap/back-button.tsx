import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Botón de regreso (flecha ←). Es el mismo en todas las pantallas.
 * `floating`: versión semitransparente para ponerla encima de una foto.
 */
export function BackButton({
  href,
  floating,
  className,
}: {
  href: string;
  floating?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="Volver"
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg border border-border transition-colors",
        floating
          ? "bg-background/60 backdrop-blur-md hover:bg-background/80"
          : "bg-card hover:bg-accent",
        className
      )}
    >
      <ArrowLeft className="size-4" />
    </Link>
  );
}
