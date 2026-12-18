"use client";

import Link from "next/link";
import { useState } from "react";
import { Martini, Music } from "lucide-react";
import { CategoryChips } from "@/components/tap/category-chips";
import { LoginButton } from "@/components/tap/login-button";
import { Logo } from "@/components/tap/logo";
import { MobileShell } from "@/components/tap/mobile-shell";
import { LargeTitle } from "@/components/tap/page-header";
import { ProductThumb } from "@/components/tap/product-thumb";
import { TabBar } from "@/components/tap/tab-bar";
import { useAge } from "@/hooks/use-age";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatDistance } from "@/lib/format";
import type { Venue, VenueType } from "@/lib/types";
import { cn } from "@/lib/utils";

const filters: { id: "todos" | VenueType; name: string }[] = [
  { id: "todos", name: "Todos" },
  { id: "bar", name: "Bares" },
  { id: "discoteca", name: "Discotecas" },
];

// Inicio: lista de locales (mismo contenido de antes, con el estilo de
// la pantalla "Lugares" del diseño).
export function VenueList({ venues }: { venues: Venue[] }) {
  const [filter, setFilter] = useState<string>("todos");
  const hydrated = useHydrated();
  const { isMinor, setAge } = useAge();

  const visible = venues
    .filter((v) => filter === "todos" || v.type === filter)
    // Primero los abiertos, luego por distancia
    .toSorted(
      (a, b) =>
        Number(b.isOpen) - Number(a.isOpen) || a.distanceMeters - b.distanceMeters
    );

  return (
    <MobileShell>
      <header className="flex items-center justify-between px-margen pt-[max(env(safe-area-inset-top),2.5rem)]">
        <Logo className="h-6" />
        <LoginButton />
      </header>

      <main className="px-margen pt-8 pb-6">
        <LargeTitle>¿Dónde estás hoy?</LargeTitle>
        <p className="mt-2 text-base text-muted-foreground">
          Escanea el QR del local o elígelo de la lista.
        </p>

        <div className="mt-6">
          <CategoryChips
            label="Tipo de local"
            options={filters}
            value={filter}
            onChange={setFilter}
          />
        </div>

        <ul className="mt-2">
          {visible.map((venue) => (
            <li key={venue.id} className="border-b border-border last:border-b-0">
              <Link
                href={`/${venue.slug}`}
                className="flex items-center gap-3 py-4 transition-opacity hover:opacity-80"
              >
                <ProductThumb
                  icon={venue.type === "discoteca" ? Music : Martini}
                  imageUrl={venue.coverUrl}
                  name={venue.name}
                  dimmed={!venue.isOpen}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[17px] font-medium">{venue.name}</p>
                  <p className="truncate text-base text-muted-foreground">
                    {venue.kind}, {venue.zone}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-base tabular-nums">
                    {formatDistance(venue.distanceMeters)}
                  </p>
                  <p
                    className={cn(
                      "text-base",
                      venue.isOpen ? "text-naranja" : "text-muted-foreground"
                    )}
                  >
                    {venue.isOpen ? "Abierto" : "Cerrado"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* Para corregir la respuesta de la bienvenida */}
        {hydrated && isMinor && (
          <p className="mt-6 text-base text-muted-foreground">
            Estás viendo la app sin alcohol.{" "}
            <button
              type="button"
              onClick={() => setAge(null)}
              className="font-medium text-primary"
            >
              Cambiar
            </button>
          </p>
        )}
      </main>

      <TabBar active="inicio" />
    </MobileShell>
  );
}
