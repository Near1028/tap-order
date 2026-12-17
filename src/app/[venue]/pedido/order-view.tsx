"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Store } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { OrderSteps } from "@/components/tap/order-steps";
import { LoginButton } from "@/components/tap/login-button";
import { HeaderPill, ScreenHeader } from "@/components/tap/screen-header";
import { StatusBadge } from "@/components/tap/status-badge";
import { useHydrated } from "@/hooks/use-hydrated";
import { useOrder, useSimulatedStatus } from "@/hooks/use-order";
import { formatGTQ } from "@/lib/format";
import type { OrderStatus, Venue } from "@/lib/types";
import { cn } from "@/lib/utils";

const copy: Record<OrderStatus, { title: string; text: string }> = {
  por_pagar: {
    title: "Pagá en la barra",
    text: "Mostrá este número al personal para pagar y empezar la preparación.",
  },
  preparando: {
    title: "Estamos preparando tu pedido",
    text: "Te avisamos aquí cuando esté listo para recoger.",
  },
  listo: {
    title: "¡Ya está listo!",
    text: "Pasá a la barra y mostrá tu número para recoger tu pedido.",
  },
};

export function OrderView({ venue }: { venue: Venue }) {
  const hydrated = useHydrated();
  const { order } = useOrder(venue.slug);
  const status = useSimulatedStatus(order);
  const menuHref = `/${venue.slug}/menu`;

  // Vibra cuando el pedido pasa a "listo" mientras el cliente mira la pantalla.
  const previous = useRef<OrderStatus | null>(null);
  useEffect(() => {
    if (previous.current && previous.current !== "listo" && status === "listo") {
      navigator.vibrate?.([200, 100, 200]);
    }
    previous.current = status;
  }, [status]);

  const header = (
    <ScreenHeader
      title="Tu pedido"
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
  );

  if (!hydrated) return <MobileShell>{header}</MobileShell>;

  if (!order) {
    return (
      <MobileShell>
        {header}
        <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p className="text-lg font-semibold">No tenés pedidos activos</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Elegí algo del menú para empezar.
          </p>
          <Link
            href={menuHref}
            className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")}
          >
            Ver menú
            <ArrowRight />
          </Link>
        </main>
      </MobileShell>
    );
  }

  const isPaid = status !== "por_pagar";

  return (
    <MobileShell>
      {header}

      <main className="px-4 pt-5">
        <h1 className="text-[26px] font-extrabold tracking-tight">
          {copy[status].title}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {copy[status].text}
        </p>

        <section
          aria-live="polite"
          className="mt-4 rounded-2xl border border-border bg-card p-4"
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Pedido
            </p>
            <StatusBadge kind={status} />
          </div>
          <p className="mt-2 text-5xl font-extrabold tracking-tight">
            #{order.code}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-dashed border-border pt-3">
            <p className="text-xs text-muted-foreground">
              {isPaid ? "Pagado en barra" : "Total a pagar"}
            </p>
            <p
              className={cn(
                "text-lg font-bold tabular-nums",
                isPaid ? "text-foreground" : "text-primary"
              )}
            >
              {formatGTQ(order.total)}
            </p>
          </div>
        </section>

        <div className="mt-5">
          <OrderSteps status={status} />
        </div>
      </main>

      <BottomAction
        caption={
          status === "listo"
            ? `Gracias por pedir en ${venue.name}.`
            : "Tu pedido queda guardado en este celular."
        }
      >
        <Link
          href={menuHref}
          className={cn(
            buttonVariants({ variant: "outline", size: "xl" }),
            "w-full bg-card"
          )}
        >
          Volver al menú
        </Link>
      </BottomAction>
    </MobileShell>
  );
}
