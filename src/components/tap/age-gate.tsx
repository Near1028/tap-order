"use client";

import { Martini, PackageCheck, ScanQrCode, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAge } from "@/hooks/use-age";
import { useHydrated } from "@/hooks/use-hydrated";
import { Logo } from "./logo";
import { MobileShell } from "./mobile-shell";

const steps = [
  { icon: ScanQrCode, title: "Escanea", text: "El QR del local" },
  { icon: Martini, title: "Pide", text: "Bebidas y comida desde tu celular" },
  { icon: Wallet, title: "Paga", text: "Directo en la barra" },
  { icon: PackageCheck, title: "Recoge", text: "Cuando tu pedido esté listo" },
];

/**
 * 01 · Bienvenida con confirmación de edad.
 * Se muestra la primera vez, en cualquier página (también si se entra por QR).
 * Quien indica que es menor ve la app sin alcohol.
 */
export function AgeGate({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated();
  const { age, setAge } = useAge();

  if (!hydrated || age !== null) return children;

  return (
    <MobileShell>
      <main className="flex flex-1 flex-col px-margen pt-[max(env(safe-area-inset-top),3.5rem)] pb-[max(env(safe-area-inset-bottom),1.25rem)]">
        <Logo className="h-6 self-start" />

        <h1 className="mt-10 text-[44px] leading-[1.05] font-bold tracking-tight">
          Pide sin
          <br />
          hacer fila
        </h1>
        <p className="mt-4 text-[17px] text-muted-foreground">
          En bares, restaurantes y discotecas de Guatemala.
        </p>

        <ul className="mt-auto space-y-6 pt-12 pb-10">
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4">
              <Icon className="mt-0.5 size-6 shrink-0" />
              <div>
                <p className="text-[17px] font-semibold">{title}</p>
                <p className="text-base text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-3">
          <Button size="xl" className="w-full" onClick={() => setAge("adult")}>
            Tengo 18 años o más
          </Button>
          <Button
            size="xl"
            variant="secondary"
            className="w-full"
            onClick={() => setAge("minor")}
          >
            Soy menor, ver sin alcohol
          </Button>
        </div>
      </main>
    </MobileShell>
  );
}
