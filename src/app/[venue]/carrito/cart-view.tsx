"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CreditCard, Store } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { ProductThumb } from "@/components/tap/product-thumb";
import { QuantityStepper } from "@/components/tap/quantity-stepper";
import { LoginButton } from "@/components/tap/login-button";
import { HeaderPill, ScreenHeader } from "@/components/tap/screen-header";
import { resolveCart, useCart } from "@/hooks/use-cart";
import { useHydrated } from "@/hooks/use-hydrated";
import { createOrder, useOrder } from "@/hooks/use-order";
import { formatGTQ, pluralize } from "@/lib/format";
import type { Product, Venue } from "@/lib/types";
import { cn } from "@/lib/utils";

export function CartView({
  venue,
  products,
}: {
  venue: Venue;
  products: Product[];
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const cart = useCart(venue.slug);
  const { saveOrder } = useOrder(venue.slug);
  const { lines, total } = resolveCart(cart.items, products);
  const menuHref = `/${venue.slug}/menu`;

  function confirmOrder() {
    // Por ahora el pedido se guarda en el celular. Con Supabase, aquí se
    // insertará en la tabla de pedidos y la barra lo verá en tiempo real.
    saveOrder(
      createOrder(
        venue.slug,
        lines.map((l) => ({
          productId: l.product.id,
          name: l.product.name,
          unitPrice: l.product.price,
          quantity: l.quantity,
        }))
      )
    );
    cart.clear();
    router.push(`/${venue.slug}/pedido`);
  }

  return (
    <MobileShell>
      <ScreenHeader
        title="Tu carrito"
        backHref={menuHref}
        right={
          <>
            <HeaderPill icon={Store} href={`/${venue.slug}`}>
              {venue.name}
            </HeaderPill>
            <LoginButton />
          </>
        }
      />

      {!hydrated ? null : lines.length === 0 ? (
        <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p className="text-lg font-semibold">Tu carrito está vacío</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Agregá productos desde el menú.
          </p>
          <Link
            href={menuHref}
            className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")}
          >
            Ver menú
            <ArrowRight />
          </Link>
        </main>
      ) : (
        <>
          <main className="px-4 pt-5">
            <h1 className="text-[26px] font-extrabold tracking-tight">
              Revisá tu pedido
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              {pluralize(cart.count, "producto", "productos")} · Recogida en
              barra
            </p>

            <ul className="mt-4 space-y-2.5">
              {lines.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="rounded-2xl border border-border bg-card p-3"
                >
                  <div className="flex items-center gap-3">
                    <ProductThumb
                      imageUrl={product.imageUrl}
                      icon={product.icon}
                      name={product.name}
                      size="sm"
                    />
                    <p className="flex-1 text-sm font-semibold">
                      {product.name}
                    </p>
                    <p className="text-sm font-semibold text-primary tabular-nums">
                      {formatGTQ(product.price * quantity)}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {formatGTQ(product.price)} c/u
                    </p>
                    <QuantityStepper
                      value={quantity}
                      min={0}
                      label={product.name}
                      onChange={(q) => cart.setQuantity(product.id, q)}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between">
              <p className="text-sm font-semibold">Total a pagar</p>
              <p className="text-xl font-bold text-primary tabular-nums">
                {formatGTQ(total)}
              </p>
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                <CreditCard className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">Pagá en la barra</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Te damos un número de pedido al confirmar.
                </p>
              </div>
            </div>
          </main>

          <BottomAction caption="No se hará ningún cobro en línea.">
            <Button size="xl" className="w-full" onClick={confirmOrder}>
              Confirmar pedido
              <ArrowRight />
            </Button>
          </BottomAction>
        </>
      )}
    </MobileShell>
  );
}
