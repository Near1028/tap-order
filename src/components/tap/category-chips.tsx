import { cn } from "@/lib/utils";

/**
 * Chips de categoría o filtro. Fila horizontal con scroll.
 * Elegido: borde y texto morado. Resto: superficie y texto gris.
 */
export function CategoryChips({
  options,
  value,
  onChange,
  label = "Categorías",
}: {
  options: { id: string; name: string }[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="no-scrollbar -mx-margen flex gap-2 overflow-x-auto px-margen"
    >
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.id)}
            className={cn(
              "h-12 shrink-0 rounded-xl border px-4 text-base transition-colors",
              selected
                ? "border-primary text-primary"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {option.name}
          </button>
        );
      })}
    </div>
  );
}
