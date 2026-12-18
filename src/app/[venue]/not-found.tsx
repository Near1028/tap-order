import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { MobileShell } from "@/components/tap/mobile-shell";
import { BACK } from "@/lib/nav";
import { cn } from "@/lib/utils";

export default function VenueNotFound() {
  return (
    <MobileShell className="items-center justify-center px-margen text-center">
      <p className="text-xl font-semibold">Local no encontrado</p>
      <p className="mt-1 text-base text-muted-foreground">
        Vuelve a escanear el código QR del local.
      </p>
      <Link
        href="/"
        transitionTypes={BACK}
        className={cn(buttonVariants({ size: "xl" }), "mt-8 w-full")}
      >
        Ver todos los locales
      </Link>
    </MobileShell>
  );
}
