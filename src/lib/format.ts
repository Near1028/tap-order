import type { Cents } from "./types";

/** 2500 -> "Q25.00" */
export function formatGTQ(cents: Cents): string {
  return `Q${(cents / 100).toFixed(2)}`;
}

/** 1 -> "1 producto", 3 -> "3 productos" */
export function pluralize(n: number, singular: string, plural: string) {
  return `${n} ${n === 1 ? singular : plural}`;
}
