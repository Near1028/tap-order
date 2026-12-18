import Link from "next/link";
import { formatGTQ } from "@/lib/format";
import type { Product } from "@/lib/types";
import { FORWARD } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { AddButton } from "./add-button";
import { Morph } from "./page-transition";
import { ProductThumb } from "./product-thumb";
import { QuantityStepper } from "./quantity-stepper";

/**
 * Fila del menú: ilustración, nombre, descripción, precio y botones.
 * - Sin unidades en el pedido: botón "+".
 * - Con unidades: control "− cantidad +" (el mismo del carrito).
 * Tocar la fila abre el detalle del producto.
 */
export function ProductRow({
  product,
  href,
  quantity = 0,
  onAdd,
  onRemove,
}: {
  product: Product;
  href: string;
  quantity?: number;
  /** Sin `onAdd` no se muestran botones (ej. local cerrado). */
  onAdd?: () => void;
  onRemove?: () => void;
}) {
  const soldOut = !product.available;

  return (
    <li className="flex items-center gap-3 border-b border-border py-4 last:border-b-0">
      <Link
        href={href}
        transitionTypes={FORWARD}
        className="flex min-w-0 flex-1 items-center gap-3"
      >
        <ProductThumb
          imageUrl={product.imageUrl}
          icon={product.icon}
          name={product.name}
          dimmed={soldOut}
        />
        <div className="min-w-0 flex-1">
          <Morph name={`product-${product.id}`}>
            <p className="truncate text-[17px] font-medium">{product.name}</p>
          </Morph>
          <p className="truncate text-base text-muted-foreground">
            {product.description.replace(/\.$/, "")}
          </p>
          <p
            className={cn(
              "font-mono text-base",
              soldOut ? "text-muted-foreground" : "text-primary",
            )}
          >
            {soldOut ? "Agotado" : formatGTQ(product.price)}
          </p>
        </div>
      </Link>

      {!soldOut &&
        onAdd &&
        (quantity > 0 ? (
          <QuantityStepper
            value={quantity}
            min={0}
            label={product.name}
            onChange={(next) => (next > quantity ? onAdd() : onRemove?.())}
          />
        ) : (
          <AddButton
            label={`Agregar ${product.name}, ${formatGTQ(product.price)}`}
            onClick={onAdd}
          />
        ))}
    </li>
  );
}
