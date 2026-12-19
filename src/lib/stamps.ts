import type { Album, StampCounts } from "./types";

/** Quita las bebidas con alcohol de los álbumes si la persona es menor. */
export function albumsFor(albums: Album[], isMinor: boolean): Album[] {
  if (!isMinor) return albums;
  return albums.map((a) => ({
    ...a,
    drinks: a.drinks.filter((d) => !d.alcohol),
  }));
}

/** Sellos distintos, bebidas en total y lugares con al menos un sello. */
export function summarize(albums: Album[], stamps: StampCounts) {
  let different = 0;
  let total = 0;
  let places = 0;
  for (const album of albums) {
    const counts = album.drinks
      .map((d) => stamps[album.slug]?.[d.id] ?? 0)
      .filter((n) => n > 0);
    different += counts.length;
    total += counts.reduce((sum, n) => sum + n, 0);
    if (counts.length > 0) places += 1;
  }
  return { different, total, places };
}
