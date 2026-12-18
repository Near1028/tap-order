"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CartBar } from "@/components/tap/cart-bar";
import { CategoryChips } from "@/components/tap/category-chips";
import { LoginButton } from "@/components/tap/login-button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { PageHeader } from "@/components/tap/page-header";
import { ProductRow } from "@/components/tap/product-row";
import { TabBar } from "@/components/tap/tab-bar";
import { canOrder, useAge } from "@/hooks/use-age";
import { resolveCart, useCart } from "@/hooks/use-cart";
import { useHydrated } from "@/hooks/use-hydrated";
import type { Category, Product, Venue } from "@/lib/types";

const ALL = "todo";

export function MenuView({
  venue,
  categories,
  products,
}: {
  venue: Venue;
  categories: Category[];
  products: Product[];
}) {
  const router = useRouter();
  const [category, setCategory] = useState(ALL);
  const hydrated = useHydrated();
  const { isMinor } = useAge();
  const cart = useCart(venue.slug);
  const { total } = resolveCart(cart.items, products);

  // Quien indicó ser menor no ve productos con alcohol (ni sus categorías).
  const allowed = products.filter((p) => canOrder(p, isMinor));
  const shownCategories = categories.filter((c) =>
    allowed.some((p) => p.categoryId === c.id)
  );
  const visible =
    category === ALL ? allowed : allowed.filter((p) => p.categoryId === category);

  const productHref = (p: Product) => `/${venue.slug}/menu/${p.id}`;

  function add(product: Product) {
    // Con opciones (ginebra, extras...) hay que elegirlas en el detalle.
    if (product.modifiers?.length) router.push(productHref(product));
    else cart.add(product.id);
  }

  return (
    <MobileShell>
      {/* Encabezado + chips quedan fijos arriba al hacer scroll */}
      <div className="sticky top-0 z-10 bg-background pb-2">
        <PageHeader
          backHref={`/${venue.slug}`}
          titleHref={`/${venue.slug}`}
          title={venue.name}
          subtitle={`Recoges en la ${venue.pickupPoint}`}
          right={<LoginButton />}
        />
        <div className="mt-4 px-margen">
          <CategoryChips
            options={[{ id: ALL, name: "Todo" }, ...shownCategories]}
            value={category}
            onChange={setCategory}
          />
        </div>
      </div>

      <main className="px-margen">
        <ul>
          {visible.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              href={productHref(product)}
              onAdd={() => add(product)}
            />
          ))}
        </ul>
        {visible.length === 0 && (
          <p className="py-10 text-center text-base text-muted-foreground">
            No hay productos en esta categoría.
          </p>
        )}
      </main>

      {hydrated && cart.count > 0 && (
        <BottomAction aboveTabBar>
          <CartBar
            href={`/${venue.slug}/carrito`}
            count={cart.count}
            total={total}
          />
        </BottomAction>
      )}
      <TabBar active="escanear" />
    </MobileShell>
  );
}
