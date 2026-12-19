"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { CategoryChips } from "@/components/tap/category-chips";
import { MobileShell } from "@/components/tap/mobile-shell";
import { LargeTitle } from "@/components/tap/page-header";
import { Stamp } from "@/components/tap/stamp";
import { TabBarSpacer } from "@/components/tap/tab-bar";
import { useAge } from "@/hooks/use-age";
import { useStamps } from "@/hooks/use-stamps";
import { FORWARD } from "@/lib/nav";
import { albumsFor, summarize } from "@/lib/stamps";
import type { Album, Friend, StampCounts } from "@/lib/types";
import { CompareView } from "./compare-view";

const tabs = [
  { id: "sellos", name: "Mis sellos" },
  { id: "comparar", name: "Comparar" },
];

export function AchievementsView({
  albums,
  friends,
}: {
  albums: Album[];
  friends: Friend[];
}) {
  const [tab, setTab] = useState("sellos");
  const { isMinor } = useAge();
  const { stamps } = useStamps();
  const allowed = albumsFor(albums, isMinor);

  return (
    <MobileShell>
      <main className="px-margen pt-[max(env(safe-area-inset-top),3.5rem)] pb-6">
        <LargeTitle>Logros</LargeTitle>
        <div className="mt-4">
          <CategoryChips
            label="Sección de logros"
            options={tabs}
            value={tab}
            onChange={setTab}
          />
        </div>
        {tab === "sellos" ? (
          <MyStamps albums={allowed} stamps={stamps} />
        ) : (
          <CompareView albums={allowed} stamps={stamps} friends={friends} />
        )}
      </main>
      <TabBarSpacer />
    </MobileShell>
  );
}

function MyStamps({
  albums,
  stamps,
}: {
  albums: Album[];
  stamps: StampCounts;
}) {
  const record = summarize(albums, stamps);
  const facts = [
    { label: "Sellos", value: record.different },
    { label: "Bebidas", value: record.total },
    { label: "Lugares", value: record.places },
  ];
  const rows = albums
    .map((album) => ({
      album,
      earned: summarize([album], stamps).different,
    }))
    // Primero los álbumes que ya empezaste
    .toSorted((a, b) => b.earned - a.earned);

  return (
    <>
      <section
        aria-label="Tu récord"
        className="mt-4 rounded-2xl border border-border bg-card p-4"
      >
        <dl className="grid grid-cols-3 text-center">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-base text-muted-foreground">{label}</dt>
              <dd className="font-mono text-[32px] leading-tight font-bold tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-4 text-base text-muted-foreground">
        Cada bebida distinta te da un sello. Si la repites, suma a tu récord.
        También cuentan el agua y las bebidas sin alcohol.
      </p>

      <h2 className="mt-6 text-xl font-semibold">Álbumes por lugar</h2>
      <ul>
        {rows.map(({ album, earned }) => (
          <li key={album.slug} className="border-b border-border last:border-0">
            <Link
              href={`/logros/${album.slug}`}
              transitionTypes={FORWARD}
              className="flex items-center gap-3 py-4 transition-opacity hover:opacity-80"
            >
              <AlbumCover album={album} stamps={stamps} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="truncate text-[17px] font-medium">
                    {album.name}
                  </p>
                  <p className="font-mono text-base tabular-nums">
                    {earned}/{album.drinks.length}
                  </p>
                </div>
                <div
                  aria-hidden
                  className="mt-2 h-1 overflow-hidden rounded-full bg-border"
                >
                  <div
                    className="h-full rounded-full bg-rosa"
                    style={{
                      width: `${(earned / album.drinks.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Portada del álbum: el primer sello conseguido, o una silueta. */
function AlbumCover({ album, stamps }: { album: Album; stamps: StampCounts }) {
  const first = album.drinks.findIndex((d) => stamps[album.slug]?.[d.id]);
  const index = Math.max(0, first);
  return (
    <Stamp
      drink={album.drinks[index]}
      index={index}
      earned={first >= 0}
      className="size-12 shrink-0"
    />
  );
}
