import { Beer, Martini, UtensilsCrossed, GlassWater } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductIcon } from "@/lib/types";

const icons = {
  beer: Beer,
  cocktail: Martini,
  shot: GlassWater,
  food: UtensilsCrossed,
} satisfies Record<ProductIcon, unknown>;

/**
 * Foto del producto. Si el producto aún no tiene foto, muestra un ícono
 * sobre un fondo cálido. Para usar fotos reales: guardarlas en /public y
 * llenar `imageUrl` del producto (ej. "/productos/gallo.jpg").
 */
export function ProductThumb({
  imageUrl,
  icon,
  name,
  size = "md",
  dimmed,
}: {
  imageUrl?: string;
  icon: ProductIcon;
  name: string;
  size?: "sm" | "md";
  dimmed?: boolean;
}) {
  const Icon = icons[icon];
  const box = size === "sm" ? "size-10 rounded-lg" : "size-14 rounded-xl";

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#7a4a17_0%,#2a1a0c_55%,#151518_100%)]",
        box,
        dimmed && "opacity-50 grayscale"
      )}
    >
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt={name} className="size-full object-cover" />
      ) : (
        <Icon
          aria-hidden
          className={cn(
            "absolute inset-0 m-auto text-primary/90",
            size === "sm" ? "size-5" : "size-6"
          )}
        />
      )}
    </div>
  );
}
