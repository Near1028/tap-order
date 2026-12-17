import { MobileShell } from "@/components/tap/mobile-shell";

export default function VenueNotFound() {
  return (
    <MobileShell className="items-center justify-center px-6 text-center">
      <p className="text-lg font-semibold">Local no encontrado</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Volvé a escanear el código QR del local.
      </p>
    </MobileShell>
  );
}
