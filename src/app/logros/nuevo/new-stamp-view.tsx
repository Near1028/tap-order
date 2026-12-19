"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { MobileShell } from "@/components/tap/mobile-shell";
import { Stamp } from "@/components/tap/stamp";
import { useAge } from "@/hooks/use-age";
import { useStamps } from "@/hooks/use-stamps";
import { pluralize } from "@/lib/format";
import { BACK, FORWARD } from "@/lib/nav";
import { albumsFor, summarize } from "@/lib/stamps";
import type { Album } from "@/lib/types";
import { cn } from "@/lib/utils";

export function NewStampView({ albums }: { albums: Album[] }) {
  const { isMinor } = useAge();
  const { stamps, latest } = useStamps();
  const album = albumsFor(albums, isMinor).find(
    (a) => a.slug === latest?.venueSlug,
  );
  const earned = (album?.drinks ?? [])
    .map((drink, index) => ({ drink, index }))
    .filter(({ drink }) => latest?.drinkIds.includes(drink.id));
  const progress = album ? summarize([album], stamps) : null;

  return (
    <MobileShell>
      <main className="flex flex-1 flex-col px-margen pt-[max(env(safe-area-inset-top),3.5rem)] pb-[max(env(safe-area-inset-bottom),1.25rem)]">
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          {album && earned.length > 0 ? (
            <>
              <div className="flex flex-wrap justify-center gap-3">
                {earned.map(({ drink, index }) => (
                  <Stamp
                    key={drink.id}
                    drink={drink}
                    index={index}
                    earned
                    className={cn(
                      "animate-in duration-500 zoom-in-150 fade-in",
                      earned.length === 1 ? "size-36" : "size-24",
                    )}
                  />
                ))}
              </div>
              <p className="mt-8 font-mono text-base tracking-[0.15em] text-rosa uppercase">
                {earned.length === 1
                  ? "Sello nuevo"
                  : `${earned.length} sellos nuevos`}
              </p>
              <h1 className="mt-2 text-[32px] leading-tight font-bold tracking-tight">
                {earned.length === 1 ? earned[0].drink.name : album.name}
              </h1>
              <p className="mt-2 text-base text-muted-foreground">
                {earned.length === 1
                  ? `Lo ganaste en ${album.name}.`
                  : earned.map(({ drink }) => drink.name).join(", ")}
              </p>
            </>
          ) : (
            <p className="text-xl font-semibold">No hay sellos nuevos</p>
          )}
        </div>

        {album && progress && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
            <div className="min-w-0">
              <p className="truncate text-base">Álbum de {album.name}</p>
              <p className="text-base text-muted-foreground">
                {pluralize(progress.total, "bebida", "bebidas")} en total
              </p>
            </div>
            <span className="font-mono text-base tabular-nums">
              {progress.different}/{album.drinks.length}
            </span>
          </div>
        )}
        <div className="space-y-3">
          <Link
            href={album ? `/logros/${album.slug}` : "/logros"}
            transitionTypes={FORWARD}
            className={cn(buttonVariants({ size: "xl" }), "w-full")}
          >
            Ver mis sellos
          </Link>
          <Link
            href="/"
            transitionTypes={BACK}
            className={cn(
              buttonVariants({ variant: "secondary", size: "xl" }),
              "w-full",
            )}
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    </MobileShell>
  );
}
