"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  HistoryBackButton,
  useGoBack,
} from "@/components/tap/history-back-button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { PageHeader } from "@/components/tap/page-header";
import { Price } from "@/components/tap/price";
import { QuantityStepper } from "@/components/tap/quantity-stepper";
import { canOrder, useAge } from "@/hooks/use-age";
import { useCart } from "@/hooks/use-cart";
import { formatExtra, formatGTQ } from "@/lib/format";
import { defaultOptionIds, unitPrice } from "@/lib/pricing";
import type { ModifierGroup, Product, Venue } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductView({
  venue,
  product,
}: {
  venue: Venue;
  product: Product;
}) {
  const menuHref = `/${venue.slug}/menu`;
  const goBack = useGoBack(menuHref);
  const cart = useCart(venue.slug);
  const { isMinor } = useAge();
  const [optionIds, setOptionIds] = useState(() => defaultOptionIds(product));
  const [quantity, setQuantity] = useState(1);

  const total = unitPrice(product, optionIds) * quantity;
  const blocked = !canOrder(product, isMinor);

  function toggle(group: ModifierGroup, optionId: string) {
    const groupIds = group.options.map((o) => o.id);
    setOptionIds((prev) => {
      if (group.selection === "single") {
        // Una sola opción por grupo: reemplaza la anterior.
        return [...prev.filter((id) => !groupIds.includes(id)), optionId];
      }
      return prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId];
    });
  }

  function addToOrder() {
    cart.add(product.id, optionIds, quantity);
    goBack();
  }

  return (
    <MobileShell>
      <PageHeader back={<HistoryBackButton fallback={menuHref} />} />

      <main className="px-margen pt-2">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[32px] leading-tight font-bold tracking-tight">
            {product.name}
          </h1>
          <Price cents={product.price} className="pt-1.5 text-2xl" />
        </div>
        <p className="mt-2 text-[17px] text-muted-foreground">
          {product.description}
        </p>

        {blocked ? (
          <p className="mt-8 rounded-2xl border border-border bg-card p-4 text-base text-muted-foreground">
            Este producto lleva alcohol y no está disponible para menores de
            edad.
          </p>
        ) : (
          <>
            {product.modifiers?.map((group) => (
              <fieldset key={group.id} className="mt-6">
                <legend className="mb-2 text-[17px] font-semibold">
                  {group.name}
                </legend>
                <div
                  role={group.selection === "single" ? "radiogroup" : "group"}
                  aria-label={group.name}
                  className="space-y-2"
                >
                  {group.options.map((option) => {
                    const selected = optionIds.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role={group.selection === "single" ? "radio" : "checkbox"}
                        aria-checked={selected}
                        onClick={() => toggle(group, option.id)}
                        className={cn(
                          "flex h-14 w-full items-center justify-between rounded-xl border bg-card px-4 text-base transition-colors",
                          selected ? "border-primary" : "border-border hover:bg-accent"
                        )}
                      >
                        <span>{option.name}</span>
                        <span className="font-mono text-primary">
                          {formatExtra(option.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}

            <div className="mt-6 flex items-center justify-between">
              <span className="text-[17px] font-semibold">Cantidad</span>
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                label={product.name}
              />
            </div>
          </>
        )}
      </main>

      {!blocked && (
        <BottomAction>
          <Button
            size="xl"
            className="w-full justify-between"
            disabled={!product.available}
            onClick={addToOrder}
          >
            <span>{product.available ? "Agregar al pedido" : "Agotado"}</span>
            {product.available && (
              <span className="font-mono tabular-nums">{formatGTQ(total)}</span>
            )}
          </Button>
        </BottomAction>
      )}
    </MobileShell>
  );
}
