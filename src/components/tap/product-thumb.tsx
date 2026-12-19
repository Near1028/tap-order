import {
  Beer,
  CupSoda,
  GlassWater,
  Martini,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductIcon } from "@/lib/types";

export const productIcons = {
  beer: Beer,
  cocktail: Martini,
  shot: GlassWater,
  wine: Wine,
  food: UtensilsCrossed,
  soft: CupSoda,
} satisfies Record<ProductIcon, unknown>;

/**
 * Ilustración del producto (o del lugar): ícono de línea en un cuadro de
 * superficie. Si hay foto (`imageUrl`, archivo en /public), se muestra la foto.
 */
export function ProductThumb({
  imageUrl,
  icon,
  name,
  dimmed,
  className,
}: {
  imageUrl?: string;
  icon: ProductIcon | React.ComponentType<{ className?: string }>;
  name: string;
  dimmed?: boolean;
  className?: string;
}) {
  const Icon = typeof icon === "string" ? productIcons[icon] : icon;

  return (
    <div
      className={cn(
        "relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card",
        dimmed && "opacity-40",
        className,
      )}
    >
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt={name} className="size-full object-cover" />
      ) : (
        <Icon aria-hidden className="size-6 text-primary" />
      )}
    </div>
  );
}
