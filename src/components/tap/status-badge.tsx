import { Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export type BadgeKind = "abierto" | "cerrado" | "por_pagar" | "preparando" | "listo";

const styles: Record<BadgeKind, string> = {
  abierto: "bg-success-muted text-success",
  cerrado: "bg-secondary text-muted-foreground",
  por_pagar: "bg-secondary text-foreground",
  preparando: "bg-secondary text-foreground",
  listo: "bg-success-muted text-success",
};

const labels: Record<BadgeKind, string> = {
  abierto: "Abierto",
  cerrado: "Cerrado",
  por_pagar: "Por pagar",
  preparando: "En preparación",
  listo: "Listo",
};

/** "Badge de estado" del UI Kit. */
export function StatusBadge({
  kind,
  className,
}: {
  kind: BadgeKind;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-md px-2 text-[11px] font-medium",
        styles[kind],
        className
      )}
    >
      {(kind === "abierto" || kind === "cerrado") && (
        <span className="size-1.5 rounded-full bg-current" />
      )}
      {(kind === "por_pagar" || kind === "preparando") && (
        <Clock className="size-3" />
      )}
      {kind === "listo" && <Check className="size-3" />}
      {labels[kind]}
    </span>
  );
}
