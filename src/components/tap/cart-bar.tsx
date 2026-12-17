import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatGTQ } from "@/lib/format";
import type { Cents } from "@/lib/types";

/** "Barra inferior del carrito" del UI Kit (ámbar o oscura). */
export function CartBar({
  href,
  count,
  total,
  variant = "primary",
}: {
  href: string;
  count: number;
  total: Cents;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex h-12 w-full items-center gap-2 rounded-xl px-4 text-[15px] font-semibold transition-colors",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "border border-border bg-card text-foreground hover:bg-accent"
      )}
    >
      <ShoppingBag className="size-4" />
      <span>Ver carrito · {count}</span>
      <span className="ml-auto tabular-nums">{formatGTQ(total)}</span>
    </Link>
  );
}
