import type { Metadata } from "next";
import { getVenues } from "@/lib/mock-data";
import { Scanner } from "./scanner";

export const metadata: Metadata = { title: "Escanear · Traguix" };

// 05 · Escanear el QR del local. Lleva directo al menú.
export default function EscanearPage() {
  const venues = getVenues().map((v) => ({ slug: v.slug, name: v.name }));
  return <Scanner venues={venues} />;
}
