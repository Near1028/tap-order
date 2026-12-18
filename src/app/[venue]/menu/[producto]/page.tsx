import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/tap/mobile-shell";
import { getMenu, getProductIds, getVenue } from "@/lib/mock-data";
import { ProductView } from "./product-view";

// Productos que existen, para pre-generar sus páginas (requisito de
// `cacheComponents`). Se combina con los locales del layout de [venue].
export function generateStaticParams() {
  return getProductIds().map((producto) => ({ producto }));
}

// 07 · Detalle del producto: opciones, extras, cantidad y total en vivo.
export default function ProductPage({
  params,
}: PageProps<"/[venue]/menu/[producto]">) {
  return (
    <Suspense fallback={<MobileShell />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({
  params,
}: {
  params: PageProps<"/[venue]/menu/[producto]">["params"];
}) {
  const { venue: slug, producto } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();

  const product = getMenu(venue.id).products.find((p) => p.id === producto);
  if (!product) notFound();

  return <ProductView venue={venue} product={product} />;
}
