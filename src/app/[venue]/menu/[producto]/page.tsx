import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/tap/mobile-shell";
import { getMenu, getProductIds, getVenue } from "@/lib/mock-data";
import { ProductView } from "./product-view";

// Productos del menú de cada local, para pre-generar sus páginas
// (requisito de `cacheComponents`). `params.venue` viene del layout de [venue].
export async function generateStaticParams({
  params,
}: {
  params: { venue: string };
}) {
  return getProductIds(params.venue).map((producto) => ({ producto }));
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
