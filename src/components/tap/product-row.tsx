import Link from "next/link";
import { formatGTQ } from "@/lib/format";
import type { Product } from "@/lib/types";
import { AddButton } from "./add-button";
import { ProductThumb } from "./product-thumb";

/**
 * Fila del menú: ilustración, nombre, descripción, precio y "+".
 * Tocar la fila abre el detalle del producto. El "+" agrega directo si el
 * producto no tiene opciones; si las tiene, también abre el detalle.
 */
export function ProductRow({
  product,
  href,
  onAdd,
}: {
  product: Product;
  href: string;
  onAdd: () => void;
}) {
  const soldOut = !product.available;

  return (
    <li className="flex items-center gap-3 border-b border-border py-4 last:border-b-0">
      <Link href={href} className="flex min-w-0 flex-1 items-center gap-3">
        <ProductThumb
          imageUrl={product.imageUrl}
          icon={product.icon}
          name={product.name}
          dimmed={soldOut}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-medium">{product.name}</p>
          <p className="truncate text-base text-muted-foreground">
            {product.description.replace(/\.$/, "")}
          </p>
        </div>
        <span
          className={
            soldOut
              ? "font-mono text-base text-muted-foreground"
              : "font-mono text-base text-primary"
          }
        >
          {soldOut ? "Agotado" : formatGTQ(product.price)}
        </span>
      </Link>
      {!soldOut && (
        <AddButton
          label={`Agregar ${product.name}, ${formatGTQ(product.price)}`}
          onClick={onAdd}
        />
      )}
    </li>
  );
}
