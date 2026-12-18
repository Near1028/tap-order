import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/** Flecha ‹ de regreso. Área táctil de 48 px. */
export function BackButton({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="Volver"
      className={cn(
        "-ml-3 flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-accent",
        className
      )}
    >
      <ChevronLeft className="size-6" />
    </Link>
  );
}
