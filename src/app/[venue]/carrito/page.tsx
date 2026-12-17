import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/tap/mobile-shell";
import { getMenu, getVenue } from "@/lib/mock-data";
import { CartView } from "./cart-view";

// 03 · Tu carrito.
export default function CartPage({ params }: PageProps<"/[venue]/carrito">) {
  // `params` se lee dentro de <Suspense> para que la navegación sea instantánea
  // (requisito de "Instant Navigations" en Next.js 16.3+).
  return (
    <Suspense fallback={<MobileShell />}>
      <CartContent params={params} />
    </Suspense>
  );
}

async function CartContent({
  params,
}: {
  params: PageProps<"/[venue]/carrito">["params"];
}) {
  const { venue: slug } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();

  const { products } = getMenu(venue.id);
  return <CartView venue={venue} products={products} />;
}
