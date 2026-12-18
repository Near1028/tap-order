import type { Cents } from "./types";

/** 4500 -> "Q45" · 4550 -> "Q45.50" */
export function formatGTQ(cents: Cents): string {
  const q = cents / 100;
  return `Q${Number.isInteger(q) ? q : q.toFixed(2)}`;
}

/** Precio de un modificador: 0 -> "Incluida", 1500 -> "+Q15", -2000 -> "−Q20" */
export function formatExtra(cents: Cents): string {
  if (cents === 0) return "Incluida";
  return cents > 0 ? `+${formatGTQ(cents)}` : `−${formatGTQ(-cents)}`;
}

/** 350 -> "350 m" · 1200 -> "1.2 km" · 38000 -> "38 km" */
export function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters} m`;
  const km = meters / 1000;
  return `${km >= 10 ? Math.round(km) : km.toFixed(1)} km`;
}

/** Hora de Guatemala: 22:14 */
export function formatTime(ms: number): string {
  return new Intl.DateTimeFormat("es-GT", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Guatemala",
  }).format(ms);
}

/** 1 -> "1 producto", 3 -> "3 productos" */
export function pluralize(n: number, singular: string, plural: string) {
  return `${n} ${n === 1 ? singular : plural}`;
}

/** "barra 1" -> "Barra 1" */
export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
