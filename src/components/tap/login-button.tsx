import Link from "next/link";
import { UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Botón "Log in" que lleva a la página de cuenta.
 * `floating`: versión semitransparente para ponerla encima de una foto.
 */
export function LoginButton({
  floating,
  className,
}: {
  floating?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/cuenta"
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-semibold transition-colors",
        floating
          ? "bg-background/60 backdrop-blur-md hover:bg-background/80"
          : "bg-card hover:bg-accent",
        className
      )}
    >
      <UserRound className="size-3.5" />
      Log in
    </Link>
  );
}
