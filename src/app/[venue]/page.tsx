import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/tap/mobile-shell";
import { getMenu, getVenue } from "@/lib/mock-data";
import { VenueDetail } from "./venue-detail";

// 04 · Detalle del lugar. Se llega desde la lista de locales.
// (El QR del local lleva directo al menú: /[venue]/menu)
export default function VenuePage({ params }: PageProps<"/[venue]">) {
  // `params` se lee dentro de <Suspense> para que la navegación sea instantánea
  // (requisito de "Instant Navigations" en Next.js 16.3+).
  return (
    <Suspense fallback={<MobileShell />}>
      <VenueContent params={params} />
    </Suspense>
  );
}

async function VenueContent({
  params,
}: {
  params: PageProps<"/[venue]">["params"];
}) {
  const { venue: slug } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();

  // "Lo más pedido": de ejemplo, los primeros productos disponibles.
  const { products } = getMenu(venue.id);
  return (
    <VenueDetail
      venue={venue}
      popular={products.filter((p) => p.available).slice(0, 4)}
    />
  );
}
