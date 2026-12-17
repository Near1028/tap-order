import { Minus, Plus } from "lucide-react";
import { formatGTQ } from "@/lib/format";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProductThumb } from "./product-thumb";

/**
 * "Tarjeta de producto" del UI Kit.
 * - Sin unidades en el carrito: botón ámbar "+".
 * - Con unidades: control "− cantidad +". Bajar de 1 lo quita del carrito.
 * - Agotado: texto "Agotado", sin botones.
 */
export function ProductCard({
  product,
  quantity = 0,
  onAdd,
  onChangeQuantity,
}: {
  product: Product;
  quantity?: number;
  onAdd?: () => void;
  onChangeQuantity?: (quantity: number) => void;
}) {
  const soldOut = !product.available;

  return (
    <article
      className={cn(
        "flex gap-3 rounded-2xl border bg-card p-3 transition-colors",
        quantity > 0 ? "border-primary/40" : "border-border"
      )}
    >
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
        ) : quantity === 0 ? (
          <RoundButton label={`Agregar ${product.name}`} onClick={onAdd}>
            <Plus className="size-4" />
          </RoundButton>
        ) : (
          <div className="flex items-center gap-1.5">
            <RoundButton
              variant="outline"
              label={`Quitar uno de ${product.name}`}
              onClick={() => onChangeQuantity?.(quantity - 1)}
            >
              <Minus className="size-4" />
            </RoundButton>
            <span
              aria-live="polite"
              className="w-5 text-center text-sm font-semibold tabular-nums"
            >
              {quantity}
            </span>
            <RoundButton
              label={`Agregar ${product.name}`}
              onClick={() => onChangeQuantity?.(quantity + 1)}
            >
              <Plus className="size-4" />
            </RoundButton>
          </div>
        )}
      </div>
    </article>
  );
}

/** Botón redondo de 32px: ámbar (sumar) o con borde (restar). */
function RoundButton({
  label,
  onClick,
  variant = "primary",
  children,
}: {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-full transition-transform active:scale-90",
        variant === "primary"
          ? "bg-primary text-primary-foreground"
          : "border border-border bg-background text-foreground hover:bg-accent"
      )}
    >
      {children}
    </button>
  );
}
