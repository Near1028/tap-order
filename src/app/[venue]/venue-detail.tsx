"use client";

import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Footprints,
  PackageCheck,
  ScanQrCode,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LoginButton } from "@/components/tap/login-button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { PageHeader } from "@/components/tap/page-header";
import { Morph } from "@/components/tap/page-transition";
import { Price } from "@/components/tap/price";
import { TabBarSpacer } from "@/components/tap/tab-bar";
import { canOrder, useAge } from "@/hooks/use-age";
import { formatDistance } from "@/lib/format";
import { FORWARD } from "@/lib/nav";
import type { Product, Venue } from "@/lib/types";
import { cn } from "@/lib/utils";

export function VenueDetail({
  venue,
  popular,
}: {
  venue: Venue;
  popular: Product[];
}) {
  const { isMinor } = useAge();
  const shown = popular.filter((p) => canOrder(p, isMinor)).slice(0, 2);

  const facts = [
    {
      icon: Clock,
      label: venue.isOpen ? "Cierra hoy" : "Ahora",
      value: venue.isOpen ? venue.closesAt : "Cerrado",
    },
    {
      icon: Footprints,
      label: "A pie",
      value: formatDistance(venue.distanceMeters),
    },
    {
      icon: PackageCheck,
      label: "Espera en barra",
      value: `${venue.waitMinutes} min`,
    },
  ];

  return (
    <MobileShell>
      <PageHeader
        backHref="/"
        compactTitle={venue.name}
        right={<LoginButton />}
      />

      <main className="px-margen pt-2">
        <Morph name={`venue-${venue.slug}`}>
          <h1 className="text-[40px] leading-tight font-bold tracking-tight">
            {venue.name}
          </h1>
        </Morph>
        <p className="mt-1 text-base">
          <span className="text-muted-foreground">
            {venue.kind}, {venue.zone}
          </span>
          <span
            className={cn(
              "ml-3 font-medium",
              venue.isOpen ? "text-naranja" : "text-muted-foreground",
            )}
          >
            {venue.isOpen ? "Abierto" : "Cerrado"}
          </span>
        </p>

        <ul className="mt-6 rounded-2xl border border-border bg-card px-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <li
              key={label}
              className="flex h-12 items-center gap-3 border-b border-border last:border-b-0"
            >
              <Icon className="size-6 text-muted-foreground" />
              <span className="flex-1 text-base">{label}</span>
              <span className="font-mono text-base tabular-nums">{value}</span>
            </li>
          ))}
        </ul>

        {shown.length > 0 && (
          <section className="mt-6">
            <h2 className="text-xl font-semibold">Lo más pedido</h2>
            <ul className="mt-1">
              {shown.map((p) => (
                <li
                  key={p.id}
                  className="border-b border-border last:border-b-0"
                >
                  <Link
                    href={`/${venue.slug}/menu/${p.id}`}
                    transitionTypes={FORWARD}
                    className="flex h-14 items-center gap-3 transition-opacity hover:opacity-80"
                  >
                    <span className="flex-1 truncate text-[17px]">
                      {p.name}
                    </span>
                    <Price cents={p.price} />
                    <ChevronRight className="size-5 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      {/* Se puede entrar al menú escaneando el QR o directamente */}
      <BottomAction aboveTabBar>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/escanear"
            transitionTypes={FORWARD}
            className={cn(buttonVariants({ variant: "secondary", size: "xl" }))}
          >
            <ScanQrCode />
            Escanear
          </Link>
          <Link
            href={`/${venue.slug}/menu`}
            transitionTypes={FORWARD}
            className={cn(buttonVariants({ size: "xl" }))}
          >
            Ver el menú
          </Link>
        </div>
      </BottomAction>
      <TabBarSpacer />
    </MobileShell>
  );
}
