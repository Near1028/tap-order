import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { formatGTQ } from "@/lib/format";
import { FORWARD } from "@/lib/nav";
import type { Cents } from "@/lib/types";

/** Botón flotante "Ver pedido (2)  Q60" del menú. */
export function CartBar({
  href,
  count,
  total,
}: {
  href: string;
  count: number;
  total: Cents;
}) {
  return (
    <Link
      href={href}
      transitionTypes={FORWARD}
      className="flex h-14 w-full items-center gap-3 rounded-2xl bg-primary px-5 text-[17px] font-semibold text-primary-foreground shadow-glow-morado transition-colors hover:bg-primary/90"
    >
      <ShoppingBag className="size-6" />
      <span>Ver pedido ({count})</span>
      <span className="ml-auto font-mono tabular-nums">{formatGTQ(total)}</span>
    </Link>
  );
}
