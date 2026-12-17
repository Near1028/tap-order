import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * "Stepper de cantidad" del UI Kit.
 * Con min=1 el botón "−" se apaga en 1 (variante deshabilitada del diseño).
 * Con min=0, bajar de 1 quita el producto del carrito.
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  label,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  label?: string;
}) {
  const canDecrease = value > Math.max(min, 1) || min === 0;

  return (
    <div className="inline-flex h-8 items-center rounded-lg border border-border bg-background">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={!canDecrease}
        aria-label={`Quitar uno${label ? ` de ${label}` : ""}`}
        className={cn(
          "flex h-full w-8 items-center justify-center",
          !canDecrease && "text-muted-foreground/50"
        )}
      >
        <Minus className="size-3.5" />
      </button>
      <span className="w-6 text-center text-xs font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label={`Agregar uno${label ? ` de ${label}` : ""}`}
        className="flex h-full w-8 items-center justify-center"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
