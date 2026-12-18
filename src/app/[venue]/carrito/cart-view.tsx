"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { LoginButton } from "@/components/tap/login-button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { PageHeader } from "@/components/tap/page-header";
import { Price } from "@/components/tap/price";
import { QuantityStepper } from "@/components/tap/quantity-stepper";
import { TabBarSpacer } from "@/components/tap/tab-bar";
import { canOrder, useAge } from "@/hooks/use-age";
import { resolveCart, useCart } from "@/hooks/use-cart";
import { useHydrated } from "@/hooks/use-hydrated";
import { createOrder, useOrder } from "@/hooks/use-order";
import { formatGTQ } from "@/lib/format";
import { BACK, FORWARD } from "@/lib/nav";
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
  const { isMinor } = useAge();
  const cart = useCart(venue.slug);
  const { saveOrder } = useOrder(venue.slug);
  const { lines, total } = resolveCart(cart.items, products);
  const menuHref = `/${venue.slug}/menu`;

  // Si la persona indicó ser menor, se quita del carrito todo lo que lleva alcohol.
  const blockedIds = lines
    .filter((l) => !canOrder(l.product, isMinor))
    .map((l) => l.productId)
    .join(",");
  useEffect(() => {
    if (blockedIds) cart.removeProducts(blockedIds.split(","));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blockedIds]);

  function sendOrder() {
    // Por ahora el pedido se guarda en el celular. Con Supabase, aquí se
    // insertará en la tabla de pedidos (y el total se recalculará en el
    // servidor) para que la barra lo vea en tiempo real.
    saveOrder(
      createOrder(
        venue.slug,
        lines.map((l) => ({
          productId: l.product.id,
          name: l.product.name,
          detail: l.detail,
          unitPrice: l.unitPrice,
          quantity: l.quantity,
        })),
        cart.note,
      ),
    );
    cart.clear();
    router.push(`/${venue.slug}/pedido`, { transitionTypes: FORWARD });
  }

  return (
    <MobileShell>
      <PageHeader
        backHref={menuHref}
        titleHref={`/${venue.slug}`}
        title="Tu pedido"
        subtitle={`${venue.name}, ${venue.pickupPoint}`}
        right={<LoginButton />}
      />

      {!hydrated ? null : lines.length === 0 ? (
        <main className="flex flex-1 flex-col items-center justify-center px-margen text-center">
          <p className="text-xl font-semibold">Tu pedido está vacío</p>
          <p className="mt-1 text-base text-muted-foreground">
            Agrega algo desde el menú.
          </p>
          <Link
            href={menuHref}
            transitionTypes={BACK}
            className={cn(
              buttonVariants({ variant: "secondary", size: "xl" }),
              "mt-8 w-full",
            )}
          >
            Volver al menú
          </Link>
        </main>
      ) : (
        <>
          <main className="px-margen pt-4">
            <ul>
              {lines.map((line) => (
                <li
                  key={line.lineId}
                  className="flex items-center gap-4 border-b border-border py-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[17px] font-medium">
                      {line.product.name}
                    </p>
                    <p className="truncate text-base text-muted-foreground">
                      {line.detail}
                    </p>
                    <Price cents={line.unitPrice * line.quantity} />
                  </div>
                  <QuantityStepper
                    value={line.quantity}
                    min={0}
                    label={line.product.name}
                    onChange={(q) => cart.setQuantity(line.lineId, q)}
                  />
                </li>
              ))}
            </ul>

            <label className="mt-4 flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-naranja">
              <Pencil className="size-6 shrink-0 text-muted-foreground" />
              <span className="sr-only">Nota para la barra</span>
              <input
                value={cart.note}
                onChange={(e) => cart.setNote(e.target.value)}
                maxLength={140}
                placeholder="Nota para la barra"
                className="h-full min-w-0 flex-1 bg-transparent text-base outline-none"
              />
            </label>

            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-xl font-semibold">Total</p>
                <p className="text-base text-muted-foreground">
                  Lo pagas en la barra
                </p>
              </div>
              <p className="font-mono text-[32px] font-bold text-primary tabular-nums">
                {formatGTQ(total)}
              </p>
            </div>
          </main>

          <BottomAction aboveTabBar>
            <Button size="xl" className="w-full" onClick={sendOrder}>
              Enviar pedido
            </Button>
          </BottomAction>
        </>
      )}
      <TabBarSpacer />
    </MobileShell>
  );
}
