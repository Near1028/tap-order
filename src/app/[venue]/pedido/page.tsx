import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/tap/mobile-shell";
import { getAlbum, getVenue } from "@/lib/mock-data";
import { OrderView } from "./order-view";

// 04 · Pago en barra  →  05 · Pedido listo (misma página, cambia según el estado).
export default function OrderPage({ params }: PageProps<"/[venue]/pedido">) {
  // `params` se lee dentro de <Suspense> para que la navegación sea instantánea
  // (requisito de "Instant Navigations" en Next.js 16.3+).
  return (
    <Suspense fallback={<MobileShell />}>
      <OrderContent params={params} />
    </Suspense>
  );
}

async function OrderContent({
  params,
}: {
  params: PageProps<"/[venue]/pedido">["params"];
}) {
  const { venue: slug } = await params;
  const venue = getVenue(slug);
  const album = getAlbum(slug);
  if (!venue || !album) notFound();

  return <OrderView venue={venue} album={album} />;
}
