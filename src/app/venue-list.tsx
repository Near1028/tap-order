"use client";

import Link from "next/link";
import { useState } from "react";
import { Martini, Music, Search, X } from "lucide-react";
import { CategoryChips } from "@/components/tap/category-chips";
import { LoginButton } from "@/components/tap/login-button";
import { Logo } from "@/components/tap/logo";
import { MobileShell } from "@/components/tap/mobile-shell";
import { LargeTitle, PageHeader } from "@/components/tap/page-header";
import { Morph } from "@/components/tap/page-transition";
import { ProductThumb } from "@/components/tap/product-thumb";
import { TabBarSpacer } from "@/components/tap/tab-bar";
import { useAge } from "@/hooks/use-age";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatDistance } from "@/lib/format";
import { FORWARD } from "@/lib/nav";
import type { Venue, VenueType } from "@/lib/types";
import { cn } from "@/lib/utils";

const filters: { id: "todos" | VenueType; name: string }[] = [
  { id: "todos", name: "Todos" },
  { id: "bar", name: "Bares" },
  { id: "discoteca", name: "Discotecas" },
];

/** "Cervecería" -> "cerveceria": para buscar sin importar tildes ni mayúsculas. */
function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

// Inicio: lista de locales (mismo contenido de antes, con el estilo de
// la pantalla "Lugares" del diseño).
export function VenueList({ venues }: { venues: Venue[] }) {
  const [filter, setFilter] = useState<string>("todos");
  const [query, setQuery] = useState("");
  const q = normalize(query);
  const hydrated = useHydrated();
  const { isMinor, setAge } = useAge();

  const visible = venues
    .filter((v) => filter === "todos" || v.type === filter)
    // Busca por nombre, tipo o zona
    .filter(
      (v) => !q || normalize(`${v.name} ${v.kind} ${v.address}`).includes(q),
    )
    // Primero los abiertos, luego por distancia
    .toSorted(
      (a, b) =>
        Number(b.isOpen) - Number(a.isOpen) ||
        a.distanceMeters - b.distanceMeters,
    );

  return (
    <MobileShell>
      <PageHeader back={<Logo className="h-6" />} right={<LoginButton />} />

      <main className="px-margen pt-4 pb-6">
        <LargeTitle>¿Dónde estás hoy?</LargeTitle>
        <p className="mt-2 text-base text-muted-foreground">
          Escanea el QR del local o búscalo para ver su menú.
        </p>

        <label className="mt-6 flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-naranja">
          <Search className="size-6 shrink-0 text-muted-foreground" />
          <span className="sr-only">Buscar lugar o zona</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar lugar o zona"
            enterKeyHint="search"
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Borrar búsqueda"
              className="-mr-2 flex size-10 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground"
            >
              <X className="size-5" />
            </button>
          )}
        </label>

        <div className="mt-3">
          <CategoryChips
            label="Tipo de local"
            options={filters}
            value={filter}
            onChange={setFilter}
          />
        </div>

        <ul className="mt-2">
          {visible.map((venue) => (
            <li
              key={venue.id}
              className="border-b border-border last:border-b-0"
            >
              <Link
                href={`/${venue.slug}`}
                transitionTypes={FORWARD}
                className="flex items-center gap-3 py-4 transition-opacity hover:opacity-80"
              >
                <ProductThumb
                  icon={venue.type === "discoteca" ? Music : Martini}
                  imageUrl={venue.coverUrl}
                  name={venue.name}
                  dimmed={!venue.isOpen}
                />
                <div className="min-w-0 flex-1">
                  <Morph name={`venue-${venue.slug}`}>
                    <p className="truncate text-[17px] font-medium">
                      {venue.name}
                    </p>
                  </Morph>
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
                      venue.isOpen ? "text-naranja" : "text-muted-foreground",
                    )}
                  >
                    {venue.isOpen ? "Abierto" : "Cerrado"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {visible.length === 0 && (
          <p className="py-10 text-center text-base text-muted-foreground">
            No encontramos lugares con “{query.trim()}”.
          </p>
        )}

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

      <TabBarSpacer />
    </MobileShell>
  );
}
