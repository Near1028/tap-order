import type { Metadata } from "next";
import { getAlbums, getFriends } from "@/lib/mock-data";
import { AchievementsView } from "./achievements-view";

export const metadata: Metadata = { title: "Logros · Traguix" };

// 13 · Logros: álbum de sellos por lugar, récord y comparación con amigos.
export default function LogrosPage() {
  return <AchievementsView albums={getAlbums()} friends={getFriends()} />;
}
