import { cn } from "@/lib/utils";

/** "Chip de categoría" del UI Kit. Fila horizontal con scroll. */
export function CategoryChips({
  options,
  value,
  onChange,
}: {
  options: { id: string; name: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Categorías"
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4"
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
              "h-8 shrink-0 rounded-lg border px-3.5 text-xs font-semibold transition-colors",
              selected
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card text-foreground hover:bg-accent"
            )}
          >
            {option.name}
          </button>
        );
      })}
    </div>
  );
}
