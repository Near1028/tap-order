import { Plus } from "lucide-react";
import { formatGTQ } from "@/lib/format";
import type { Product } from "@/lib/types";
import { ProductThumb } from "./product-thumb";

/** "Tarjeta de producto" del UI Kit: disponible (botón +) o agotado. */
export function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd?: () => void;
}) {
  const soldOut = !product.available;

  return (
    <article className="flex gap-3 rounded-2xl border border-border bg-card p-3">
      <ProductThumb
        imageUrl={product.imageUrl}
        icon={product.icon}
        name={product.name}
        dimmed={soldOut}
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold leading-snug">{product.name}</h3>
        <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
          {product.description}
        </p>
        <p className="mt-1 text-xs font-semibold text-primary">
          {formatGTQ(product.price)}
        </p>
      </div>
      <div className="flex items-end">
        {soldOut ? (
          <span className="text-[11px] font-medium text-muted-foreground">
            Agotado
          </span>
        ) : (
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Agregar ${product.name}`}
            className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-90"
          >
            <Plus className="size-4" />
          </button>
        )}
      </div>
    </article>
  );
}
