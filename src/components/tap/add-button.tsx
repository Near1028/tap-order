import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** Botón cuadrado "+" de 48 px (agregar al pedido). */
export function AddButton({
  label,
  onClick,
  className,
}: {
  label: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card transition-colors hover:bg-accent active:scale-95",
        className
      )}
    >
      <Plus className="size-6" />
    </button>
  );
}
