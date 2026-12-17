import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Store } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BackButton } from "@/components/tap/back-button";
import { LoginButton } from "@/components/tap/login-button";
import { Logo } from "@/components/tap/logo";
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
            className="bg-hero-placeholder size-full"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-background" />
        {/* Regresar a la lista de locales */}
        <BackButton href="/" floating className="absolute top-3 left-4" />
        <LoginButton floating className="absolute top-3.5 right-4" />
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
          <StatusBadge kind={venue.isOpen ? "abierto" : "cerrado"} />
          <h2 className="mt-3 text-sm font-semibold">
            Recoge tu pedido en la barra
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Pedí desde tu celular y pagá en la barra. No necesitás una cuenta.
          </p>
        </section>

        <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
          <span>Pedidos con</span>
          <Logo className="h-5" />
        </div>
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
