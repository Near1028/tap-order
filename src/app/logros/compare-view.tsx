"use client";

import { useState } from "react";
import { pluralize } from "@/lib/format";
import { summarize } from "@/lib/stamps";
import type { Album, Friend, StampCounts } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Comparar con amigos. El orden es por sellos DISTINTOS, no por cantidad de
 * bebidas: premia probar cosas nuevas, no tomar más (regla de la guía).
 */
export function CompareView({
  albums,
  stamps,
  friends,
}: {
  albums: Album[];
  stamps: StampCounts;
  friends: Friend[];
}) {
  const [friendId, setFriendId] = useState(friends[0]?.id);
  const friend = friends.find((f) => f.id === friendId);

  const people = [{ id: "yo", name: "Tú", stamps }, ...friends]
    .map((p) => ({ ...p, ...summarize(albums, p.stamps) }))
    .toSorted((a, b) => b.different - a.different);

  return (
    <>
      <p className="mt-4 text-base text-muted-foreground">
        Gana quien prueba más bebidas distintas. Estas personas son de ejemplo.
      </p>

      <ul className="mt-4 space-y-2">
        {people.map((p) => {
          const isMe = p.id === "yo";
          const selected = p.id === friendId;
          const content = (
            <>
              <span className="min-w-0 flex-1 text-left">
                <span className="block truncate text-[17px] font-medium">
                  {p.name}
                </span>
                <span className="block text-base text-muted-foreground">
                  {pluralize(p.total, "bebida", "bebidas")} en total
                </span>
              </span>
              <span className="text-right">
                <span className="block font-mono text-2xl font-bold tabular-nums">
                  {p.different}
                </span>
                <span className="block text-base text-muted-foreground">
                  {p.different === 1 ? "sello" : "sellos"}
                </span>
              </span>
            </>
          );
          const box =
            "flex w-full items-center gap-3 rounded-2xl border bg-card p-4";
          return (
            <li key={p.id}>
              {isMe ? (
                <div className={cn(box, "border-border")}>{content}</div>
              ) : (
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFriendId(p.id)}
                  className={cn(
                    box,
                    "transition-colors",
                    selected
                      ? "border-primary"
                      : "border-border hover:bg-accent",
                  )}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {friend && <DrinkTable albums={albums} mine={stamps} friend={friend} />}
    </>
  );
}

/** Qué ha tomado cada quien, bebida por bebida y por lugar. */
function DrinkTable({
  albums,
  mine,
  friend,
}: {
  albums: Album[];
  mine: StampCounts;
  friend: Friend;
}) {
  const groups = albums
    .map((album) => ({
      album,
      rows: album.drinks
        .map((d) => ({
          drink: d,
          me: mine[album.slug]?.[d.id] ?? 0,
          them: friend.stamps[album.slug]?.[d.id] ?? 0,
        }))
        .filter((r) => r.me > 0 || r.them > 0),
    }))
    .filter((g) => g.rows.length > 0);

  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold">Tú y {friend.name}</h2>
      {groups.length === 0 && (
        <p className="mt-2 text-base text-muted-foreground">
          Todavía no hay bebidas para comparar.
        </p>
      )}
      {groups.map(({ album, rows }) => (
        <table key={album.slug} className="mt-4 w-full table-fixed text-base">
          <thead>
            <tr className="text-muted-foreground">
              <th scope="col" className="pb-2 text-left font-normal">
                {album.name}
              </th>
              <th scope="col" className="w-14 pb-2 text-right font-normal">
                Tú
              </th>
              <th
                scope="col"
                className="w-20 truncate pb-2 text-right font-normal"
              >
                {friend.name}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ drink, me, them }) => (
              <tr key={drink.id} className="border-t border-border">
                <th scope="row" className="truncate py-3 text-left font-medium">
                  {drink.name}
                </th>
                <Count value={me} />
                <Count value={them} />
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </section>
  );
}

function Count({ value }: { value: number }) {
  return (
    <td
      className={cn(
        "text-right font-mono tabular-nums",
        value === 0 && "text-muted-foreground",
      )}
    >
      {value}
    </td>
  );
}
