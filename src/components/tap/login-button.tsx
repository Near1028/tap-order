import Link from "next/link";
import { FORWARD } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** Botón "Log in" que lleva a la página de cuenta. */
export function LoginButton({ className }: { className?: string }) {
  return (
    <Link
      href="/cuenta"
      transitionTypes={FORWARD}
      className={cn(
        "inline-flex h-10 shrink-0 items-center rounded-xl border border-border bg-card px-3.5 text-base font-medium transition-colors hover:bg-accent",
        className,
      )}
    >
      Log in
    </Link>
  );
}
