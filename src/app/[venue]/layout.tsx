import { getVenueSlugs } from "@/lib/mock-data";

// Le dice a Next.js qué locales existen para poder pre-generar sus páginas
// (requerido por `cacheComponents` en next.config.ts).
export function generateStaticParams() {
  return getVenueSlugs().map((venue) => ({ venue }));
}

export default function VenueLayout({ children }: LayoutProps<"/[venue]">) {
  return children;
}
