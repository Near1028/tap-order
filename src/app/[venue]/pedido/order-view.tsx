"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { OrderSteps, statusColor } from "@/components/tap/order-steps";
import { PageHeader } from "@/components/tap/page-header";
import { Price } from "@/components/tap/price";
import { TabBarSpacer } from "@/components/tap/tab-bar";
import { useHydrated } from "@/hooks/use-hydrated";
import { useOrder, useSimulatedStatus } from "@/hooks/use-order";
import { collectStamps } from "@/hooks/use-stamps";
import { capitalize, pluralize } from "@/lib/format";
import { BACK, FORWARD } from "@/lib/nav";
import type { Album, OrderStatus, Venue } from "@/lib/types";
import { cn } from "@/lib/utils";

export function OrderView({ venue, album }: { venue: Venue; album: Album }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const { order, clearOrder } = useOrder(venue.slug);
  const { status, times } = useSimulatedStatus(order);
  const menuHref = `/${venue.slug}/menu`;

  const copy: Record<
    OrderStatus,
    { label: string; title: string; text: string }
  > = {
    recibido: {
      label: "Recibido",
      title: "Paga en la barra",
      text: "Muestra este número y empiezan.",
    },
    preparando: {
      label: "Preparando",
      title: `Listo en unos ${venue.waitMinutes} min`,
      text: "Te avisamos cuando puedas recogerlo.",
    },
    listo: {
      label: "Listo",
      title: `Recógelo en la ${venue.pickupPoint}`,
      text: "Enseña este número al recoger.",
    },
  };

  // Vibra cuando el pedido pasa a "listo" mientras la persona mira la pantalla.
  const previous = useRef<OrderStatus | null>(null);
  useEffect(() => {
    if (
      previous.current &&
      previous.current !== "listo" &&
      status === "listo"
    ) {
      navigator.vibrate?.([200, 100, 200]);
    }
    previous.current = status;
  }, [status]);

  const header = (
    <PageHeader
      backHref={menuHref}
      titleHref={`/${venue.slug}`}
      title={venue.name}
      subtitle={capitalize(venue.pickupPoint)}
    />
  );

  if (!hydrated) return <MobileShell>{header}</MobileShell>;

  if (!order) {
    return (
      <MobileShell>
        {header}
        <main className="flex flex-1 flex-col items-center justify-center px-margen text-center">
          <p className="text-xl font-semibold">No tienes pedidos activos</p>
          <p className="mt-1 text-base text-muted-foreground">
            Elige algo del menú para empezar.
          </p>
          <Link
            href={menuHref}
            transitionTypes={BACK}
            className={cn(
              buttonVariants({ variant: "secondary", size: "xl" }),
              "mt-8 w-full",
            )}
          >
            Ver el menú
          </Link>
        </main>
        <TabBarSpacer />
      </MobileShell>
    );
  }

  const color = statusColor[status];
  const items = order.lines.reduce((sum, l) => sum + l.quantity, 0);

  function finish(href: string) {
    clearOrder();
    router.push(href, { transitionTypes: BACK });
  }

  // Al recoger el pedido, sus bebidas dan sellos (solo si no se canceló).
  function pickUp() {
    if (!order) return;
    const result = collectStamps(album, order.lines);
    if (result === "none") return finish("/");
    clearOrder();
    // `replace`: al volver atrás no se regresa a un pedido ya cerrado.
    router.replace(
      result === "new" ? "/logros/nuevo" : `/logros/${venue.slug}`,
      {
        transitionTypes: FORWARD,
      },
    );
  }

  return (
    <MobileShell>
      {header}

      <main className="px-margen pt-6 text-center">
        <p
          className={cn(
            "font-mono text-base tracking-[0.15em] uppercase",
            color.text,
          )}
        >
          {copy[status].label}
        </p>
        <p
          aria-live="polite"
          className={cn(
            "mt-1 font-mono text-[80px] leading-none font-bold tracking-tight tabular-nums",
            color.text,
            color.glow,
          )}
        >
          {order.code}
        </p>
        <h1 className="mt-6 text-2xl font-semibold">{copy[status].title}</h1>
        <p className="mt-1 text-base text-muted-foreground">
          {copy[status].text}
        </p>

        <div className="mt-6 text-left">
          <OrderSteps status={status} times={times} />
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-border bg-card p-4 text-left">
          <div>
            <p className="text-base">
              {pluralize(items, "producto", "productos")}
            </p>
            <p className="text-base text-muted-foreground">
              {status === "recibido" ? "Pendiente de pago" : "Pagado"}
            </p>
          </div>
          <Price cents={order.total} className="text-2xl font-bold" />
        </div>
      </main>

      <BottomAction aboveTabBar>
        {status === "recibido" && (
          <Button
            variant="secondary"
            size="xl"
            className="w-full"
            onClick={() => finish(menuHref)}
          >
            Cancelar pedido
          </Button>
        )}
        {status === "preparando" && (
          <Link
            href={menuHref}
            transitionTypes={BACK}
            className={cn(
              buttonVariants({ variant: "secondary", size: "xl" }),
              "w-full",
            )}
          >
            Pedir algo más
          </Link>
        )}
        {status === "listo" && (
          <Button size="xl" className="w-full" onClick={pickUp}>
            Ya lo recogí
          </Button>
        )}
      </BottomAction>
      <TabBarSpacer />
    </MobileShell>
  );
}
