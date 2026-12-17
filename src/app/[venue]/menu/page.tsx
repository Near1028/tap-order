import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/tap/mobile-shell";
import { getMenu, getVenue } from "@/lib/mock-data";
import { MenuView } from "./menu-view";

// 02 · Menú. La página (servidor) carga los datos; MenuView (cliente) maneja
// los clics: filtrar por categoría y agregar al carrito.
export default function MenuPage({ params }: PageProps<"/[venue]/menu">) {
  // `params` se lee dentro de <Suspense> para que la navegación sea instantánea
  // (requisito de "Instant Navigations" en Next.js 16.3+).
  return (
    <Suspense fallback={<MobileShell />}>
      <MenuContent params={params} />
    </Suspense>
  );
}

async function MenuContent({
  params,
}: {
  params: PageProps<"/[venue]/menu">["params"];
}) {
  const { venue: slug } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();

  const { categories, products } = getMenu(venue.id);
  return <MenuView venue={venue} categories={categories} products={products} />;
}
