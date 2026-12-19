"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { MobileShell } from "@/components/tap/mobile-shell";
import { LargeTitle, PageHeader } from "@/components/tap/page-header";
import { Stamp } from "@/components/tap/stamp";
import { TabBarSpacer } from "@/components/tap/tab-bar";
import { useAge } from "@/hooks/use-age";
import { useStamps } from "@/hooks/use-stamps";
import { pluralize } from "@/lib/format";
import { FORWARD } from "@/lib/nav";
import { albumsFor, summarize } from "@/lib/stamps";
import type { Album } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AlbumView({ album: fullAlbum }: { album: Album }) {
  const { isMinor } = useAge();
  const { stamps } = useStamps();
  const [album] = albumsFor([fullAlbum], isMinor);
  const { different, total } = summarize([album], stamps);

  return (
    <MobileShell>
      <PageHeader backHref="/logros" compactTitle={album.name} />
      <main className="px-margen pb-6">
        <LargeTitle>{album.name}</LargeTitle>
        <p className="mt-1 text-base text-muted-foreground">
          {different} de {album.drinks.length} sellos ·{" "}
          {pluralize(total, "bebida", "bebidas")} en total
        </p>

        <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-6">
          {album.drinks.map((drink, index) => {
            const count = stamps[album.slug]?.[drink.id] ?? 0;
            return (
              <li key={drink.id}>
                <Link
                  href={`/${album.slug}/menu/${drink.id}`}
                  transitionTypes={FORWARD}
                  className="flex flex-col items-center text-center transition-opacity hover:opacity-80"
                >
                  <Stamp drink={drink} index={index} earned={count > 0} />
                  <span
                    className={cn(
                      "mt-2 line-clamp-2 text-base leading-tight",
                      count === 0 && "text-muted-foreground",
                    )}
                  >
                    {drink.name}
                  </span>
                  <span className="mt-1 font-mono text-base text-muted-foreground">
                    {count > 0 ? `×${count}` : "Sin sello"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href={`/${album.slug}/menu`}
          transitionTypes={FORWARD}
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
