"use client";

import { useState } from "react";
import { Receipt } from "lucide-react";
import { CartBar } from "@/components/tap/cart-bar";
import { CategoryChips } from "@/components/tap/category-chips";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { ProductCard } from "@/components/tap/product-card";
import { LoginButton } from "@/components/tap/login-button";
import { HeaderPill, ScreenHeader } from "@/components/tap/screen-header";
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
  const [category, setCategory] = useState(ALL);
  const cart = useCart(venue.slug);
  const hydrated = useHydrated();
  const { total } = resolveCart(cart.items, products);

  const visible =
    category === ALL
      ? products
      : products.filter((p) => p.categoryId === category);

  return (
    <MobileShell>
      {/* Encabezado + chips quedan fijos arriba al hacer scroll */}
      <div className="sticky top-0 z-10 bg-background">
        <ScreenHeader
          title={venue.name}
          titleHref={`/${venue.slug}`}
          subtitle={venue.kind}
          backHref={`/${venue.slug}`}
          right={
            <>
              <HeaderPill icon={Receipt}>En barra</HeaderPill>
              <LoginButton />
            </>
          }
          className="border-b-0"
        />
        <div className="px-4 pb-3">
          <CategoryChips
            options={[{ id: ALL, name: "Todo" }, ...categories]}
            value={category}
            onChange={setCategory}
          />
        </div>
      </div>

      <main className="flex flex-col gap-2.5 px-4 pt-1">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={
              hydrated
                ? (cart.items.find((i) => i.productId === product.id)
                    ?.quantity ?? 0)
                : 0
            }
            onAdd={() => cart.add(product.id)}
            onChangeQuantity={(q) => cart.setQuantity(product.id, q)}
          />
        ))}
        {visible.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No hay productos en esta categoría.
          </p>
        )}
      </main>

      {hydrated && cart.count > 0 && (
        <BottomAction>
          <CartBar
            href={`/${venue.slug}/carrito`}
            count={cart.count}
            total={total}
          />
        </BottomAction>
      )}
    </MobileShell>
  );
}
