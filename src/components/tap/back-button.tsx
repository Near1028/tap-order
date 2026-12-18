import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BACK } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** Flecha ‹ de regreso (anima la página hacia la derecha). Área táctil de 48 px. */
export function BackButton({
  href,
  replace,
  className,
}: {
  href: string;
  /** Reemplaza la página actual en el historial en vez de agregar otra. */
  replace?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      replace={replace}
      transitionTypes={BACK}
      aria-label="Volver"
      className={cn(
        "-ml-3 flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-accent",
        className,
      )}
    >
      <ChevronLeft className="size-6" />
    </Link>
  );
}
