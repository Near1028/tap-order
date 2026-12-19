import type { Metadata } from "next";
import { getAlbums } from "@/lib/mock-data";
import { NewStampView } from "./new-stamp-view";

export const metadata: Metadata = { title: "Sello nuevo · Traguix" };

// 12 · Sello nuevo. Aparece al recoger un pedido con una bebida nueva.
export default function NewStampPage() {
  return <NewStampView albums={getAlbums()} />;
}
