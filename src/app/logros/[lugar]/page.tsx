import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/tap/mobile-shell";
import { getAlbum, getVenueSlugs } from "@/lib/mock-data";
import { AlbumView } from "./album-view";

export function generateStaticParams() {
  return getVenueSlugs().map((lugar) => ({ lugar }));
}

// Álbum de sellos de un lugar.
export default function AlbumPage({ params }: PageProps<"/logros/[lugar]">) {
  return (
    <Suspense fallback={<MobileShell />}>
      <AlbumContent params={params} />
    </Suspense>
  );
}

async function AlbumContent({
  params,
}: {
  params: PageProps<"/logros/[lugar]">["params"];
}) {
  const { lugar } = await params;
  const album = getAlbum(lugar);
  if (!album) notFound();
  return <AlbumView album={album} />;
}
