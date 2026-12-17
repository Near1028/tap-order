import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MobileShell } from "@/components/tap/mobile-shell";
import { cn } from "@/lib/utils";

export default function VenueNotFound() {
  return (
    <MobileShell className="items-center justify-center px-6 text-center">
      <p className="text-lg font-semibold">Local no encontrado</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Volvé a escanear el código QR del local.
      </p>
      <Link
        href="/"
        className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")}
      >
        <ArrowLeft />
        Ver todos los locales
      </Link>
    </MobileShell>
  );
}
