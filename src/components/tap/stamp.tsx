import { cn } from "@/lib/utils";
import type { AlbumDrink, ProductIcon } from "@/lib/types";
import { productIcons } from "./product-thumb";

// Formas del sello: [número de puntas, profundidad]. Se asignan según la
// posición en el álbum; hay 12, así que hasta 12 bebidas no se repiten.
const shapes = [
  [12, 3],
  [5, 7],
  [16, 2.5],
  [8, 4],
  [6, 5],
  [10, 3.5],
  [4, 6],
  [14, 3],
  [7, 4.5],
  [3, 6],
  [9, 4],
  [20, 2],
].map(([points, depth]) => {
  const path = Array.from({ length: 120 }, (_, i) => {
    const angle = (i / 120) * 2 * Math.PI;
    const r = 47 - depth + depth * Math.cos(points * angle);
    const x = 50 + r * Math.sin(angle);
    const y = 50 - r * Math.cos(angle);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return `M${path.join("L")}Z`;
});

const colors: Record<ProductIcon, string> = {
  beer: "text-naranja",
  cocktail: "text-primary",
  shot: "text-rosa",
  wine: "text-rosa",
  soft: "text-foreground",
  food: "text-foreground",
};

/** Sello de una bebida. Sin conseguir: silueta gris punteada. */
export function Stamp({
  drink,
  index,
  earned,
  className,
}: {
  drink: AlbumDrink;
  /** Posición en el álbum: define la forma. */
  index: number;
  earned: boolean;
  className?: string;
}) {
  const Icon = productIcons[drink.icon];
  return (
    <span
      aria-hidden
      className={cn(
        "relative flex size-20 items-center justify-center",
        earned ? colors[drink.icon] : "text-muted-foreground/50",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <path
          d={shapes[index % shapes.length]}
          fill={earned ? "currentColor" : "none"}
          fillOpacity={0.14}
          stroke="currentColor"
          strokeWidth={earned ? 2.5 : 1.5}
          strokeDasharray={earned ? undefined : "4 4"}
        />
        {earned && (
          <circle
            cx="50"
            cy="50"
            r="31"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
        )}
      </svg>
      <Icon className="relative size-[34%]" />
    </span>
  );
}
