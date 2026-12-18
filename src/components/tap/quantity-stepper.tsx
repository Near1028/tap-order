import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Stepper de cantidad: − n +, 48 px de alto.
 * Con min=1 el "−" se apaga en 1. Con min=0, bajar de 1 quita el producto.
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
  const canDecrease = value > min;

  return (
    <div className="inline-flex h-12 shrink-0 items-center rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={!canDecrease}
        aria-label={`Quitar uno${label ? ` de ${label}` : ""}`}
        className={cn(
          "flex h-full w-12 items-center justify-center rounded-l-xl",
          !canDecrease && "text-muted-foreground/40"
        )}
      >
        <Minus className="size-6" />
      </button>
      <span
        aria-live="polite"
        className="w-6 text-center font-mono text-base tabular-nums"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label={`Agregar uno${label ? ` de ${label}` : ""}`}
        className="flex h-full w-12 items-center justify-center rounded-r-xl"
      >
        <Plus className="size-6" />
      </button>
    </div>
  );
}
