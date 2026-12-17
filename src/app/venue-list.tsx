"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronRight,
  MapPin,
  Martini,
  Music,
} from "lucide-react";
import { Logo } from "@/components/tap/logo";
import { LoginButton } from "@/components/tap/login-button";
import { CategoryChips } from "@/components/tap/category-chips";
import { MobileShell } from "@/components/tap/mobile-shell";
import { StatusBadge } from "@/components/tap/status-badge";
import type { Venue, VenueType } from "@/lib/types";
import { cn } from "@/lib/utils";

const filters: { id: "todos" | VenueType; name: string }[] = [
  { id: "todos", name: "Todos" },
  { id: "bar", name: "Bares" },
  { id: "discoteca", name: "Discotecas" },
];

export function VenueList({ venues }: { venues: Venue[] }) {
  const [filter, setFilter] = useState<string>("todos");

  const visible = venues
    .filter((v) => filter === "todos" || v.type === filter)
    // Primero los abiertos
    .toSorted((a, b) => Number(b.isOpen) - Number(a.isOpen));

  return (
    <MobileShell>
      <header className="flex items-center gap-2 px-4 pt-5">
        <Logo priority className="h-9" />
        <LoginButton className="ml-auto" />
      </header>

      <main className="px-4 pt-6 pb-8">
        <h1 className="text-[26px] font-extrabold tracking-tight">
          ¿Dónde estás hoy?
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Escaneá el QR del local o elegilo de la lista para ver el menú.
        </p>

        <div className="mt-5">
          <CategoryChips options={filters} value={filter} onChange={setFilter} />
        </div>

        <ul className="mt-4 space-y-2.5">
          {visible.map((venue) => (
            <li key={venue.id}>
              <VenueCard venue={venue} />
            </li>
          ))}
        </ul>
      </main>
    </MobileShell>
  );
}

function VenueCard({ venue }: { venue: Venue }) {
  const Icon = venue.type === "discoteca" ? Music : Martini;

  return (
    <Link
      href={`/${venue.slug}`}
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-colors hover:bg-accent",
        !venue.isOpen && "opacity-60"
      )}
    >
      <span
        className={cn(
          "flex size-14 shrink-0 items-center justify-center rounded-xl",
          venue.type === "discoteca"
            ? "bg-thumb-coral text-brand-coral"
            : "bg-thumb-purple text-primary"
        )}
      >
        <Icon className="size-6" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{venue.name}</p>
        <p className="truncate text-xs text-muted-foreground">{venue.kind}</p>
        <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-muted-foreground">
          <MapPin className="size-3 shrink-0" />
          {venue.address}
        </p>
      </div>

      <div className="flex flex-col items-end gap-2">
        <StatusBadge kind={venue.isOpen ? "abierto" : "cerrado"} />
        <ChevronRight className="size-4 text-muted-foreground" />
      </div>
    </Link>
  );
}
