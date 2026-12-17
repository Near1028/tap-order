import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, QrCode, Store } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BottomAction, MobileShell } from "@/components/tap/mobile-shell";
import { StatusBadge } from "@/components/tap/status-badge";
import { getVenue } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// 01 · Bienvenida — lo primero que ve el cliente al escanear el QR.
export default function WelcomePage({ params }: PageProps<"/[venue]">) {
  // `params` se lee dentro de <Suspense> para que la navegación sea instantánea
  // (requisito de "Instant Navigations" en Next.js 16.3+).
  return (
    <Suspense fallback={<MobileShell />}>
      <Welcome params={params} />
    </Suspense>
  );
}

async function Welcome({
  params,
}: {
  params: PageProps<"/[venue]">["params"];
}) {
  const { venue: slug } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();

  return (
    <MobileShell>
      {/* Portada: foto del local, o un fondo cálido mientras no haya foto */}
      <div className="relative h-[52dvh] min-h-80 w-full overflow-hidden">
        {venue.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={venue.coverUrl}
            alt={venue.name}
            className="size-full object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="size-full bg-[radial-gradient(ellipse_at_20%_10%,rgba(255,176,77,0.55)_0%,transparent_35%),radial-gradient(ellipse_at_80%_25%,rgba(240,130,40,0.45)_0%,transparent_40%),radial-gradient(ellipse_at_50%_60%,rgba(120,60,20,0.8)_0%,transparent_65%),linear-gradient(180deg,#2a1708_0%,#140c06_100%)]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-background" />
      </div>

      <main className="relative -mt-24 flex flex-1 flex-col px-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-card/80 backdrop-blur">
            <Store className="size-4" />
          </span>
          <span className="text-xs font-bold tracking-[0.14em] uppercase">
            {venue.kind}
          </span>
        </div>

        <h1 className="mt-2 text-5xl font-extrabold tracking-tight">
          {venue.name}
        </h1>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5" />
          {venue.address}
        </p>

        <section className="mt-5 rounded-2xl border border-border bg-card p-4">
          {venue.isOpen && <StatusBadge kind="abierto" />}
          <h2 className="mt-3 text-sm font-semibold">
            Recoge tu pedido en la barra
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Pedí desde tu celular y pagá en la barra. No necesitás una cuenta.
          </p>
        </section>

        <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
          <QrCode className="size-3.5" />
          Tap Order
        </p>
      </main>

      <BottomAction>
        <Link
          href={`/${venue.slug}/menu`}
          className={cn(buttonVariants({ size: "xl" }), "w-full")}
        >
          Ver menú
          <ArrowRight />
        </Link>
      </BottomAction>
    </MobileShell>
  );
}
