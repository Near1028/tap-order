import { formatGTQ } from "@/lib/format";
import type { Cents } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Precio en Geist Mono morado: Q45. */
export function Price({
  cents,
  className,
}: {
  cents: Cents;
  className?: string;
}) {
  return (
    <span className={cn("font-mono text-base text-primary tabular-nums", className)}>
      {formatGTQ(cents)}
    </span>
  );
}
