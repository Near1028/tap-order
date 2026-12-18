"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Flashlight, FlashlightOff, Keyboard } from "lucide-react";
import type QrScannerType from "qr-scanner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MobileShell } from "@/components/tap/mobile-shell";
import { TabBarSpacer } from "@/components/tap/tab-bar";
import { FORWARD } from "@/lib/nav";
import { cn } from "@/lib/utils";

type VenueRef = { slug: string; name: string };

/**
 * El QR del local contiene la dirección de su menú, por ejemplo
 * https://traguix.app/el-patio/menu. También se acepta solo el código
 * ("el-patio"). Devuelve el slug del local, o null si no es de un local.
 */
function venueFromCode(raw: string, venues: VenueRef[]): string | null {
  let candidate = raw.trim();
  try {
    candidate = new URL(candidate).pathname.split("/").filter(Boolean)[0] ?? "";
  } catch {
    // No es una URL: se toma como código escrito a mano.
  }
  const slug = candidate.toLowerCase().replace(/\s+/g, "-");
  return venues.some((v) => v.slug === slug) ? slug : null;
}

type Status =
  | { kind: "starting" }
  | { kind: "scanning" }
  | { kind: "unknown-code" }
  | { kind: "no-camera"; message: string };

export function Scanner({ venues }: { venues: VenueRef[] }) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const scannerRef = useRef<QrScannerType | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "starting" });
  const [hasFlash, setHasFlash] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState<string | null>(null);

  function goToMenu(slug: string) {
    scannerRef.current?.stop();
    router.push(`/${slug}/menu`, { transitionTypes: FORWARD });
  }

  // Enciende la cámara al entrar y la apaga al salir.
  useEffect(() => {
    let cancelled = false;

    async function start() {
      if (!window.isSecureContext) {
        setStatus({
          kind: "no-camera",
          message: "La cámara necesita una conexión segura. Usa el código.",
        });
        return;
      }
      // La librería solo funciona en el navegador: se carga aquí.
      const { default: QrScanner } = await import("qr-scanner");
      if (cancelled || !videoRef.current) return;

      const scanner = new QrScanner(
        videoRef.current,
        (result) => {
          const slug = venueFromCode(result.data, venues);
          if (slug) goToMenu(slug);
          else setStatus({ kind: "unknown-code" });
        },
        {
          returnDetailedScanResult: true,
          preferredCamera: "environment",
          maxScansPerSecond: 5,
        },
      );
      scannerRef.current = scanner;

      try {
        await scanner.start();
        if (cancelled) return;
        setStatus({ kind: "scanning" });
        setHasFlash(await scanner.hasFlash());
      } catch {
        if (!cancelled) {
          setStatus({
            kind: "no-camera",
            message: "No pudimos abrir la cámara. Usa el código del local.",
          });
        }
      }
    }

    start();
    return () => {
      cancelled = true;
      scannerRef.current?.destroy();
      scannerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function toggleFlash() {
    const scanner = scannerRef.current;
    if (!scanner) return;
    await scanner.toggleFlash();
    setFlashOn(scanner.isFlashOn());
  }

  function submitCode(e: React.FormEvent) {
    e.preventDefault();
    const slug = venueFromCode(code, venues);
    if (slug) goToMenu(slug);
    else setCodeError("No encontramos un local con ese código.");
  }

  const statusText =
    status.kind === "starting"
      ? "Abriendo la cámara"
      : status.kind === "scanning"
        ? "Buscando código"
        : status.kind === "unknown-code"
          ? "Ese QR no es de un local de Traguix"
          : status.message;

  return (
    <MobileShell>
      <main className="flex flex-1 flex-col px-margen pt-[max(env(safe-area-inset-top),3.5rem)]">
        <h1 className="text-center text-[32px] leading-tight font-bold tracking-tight">
          Escanea el QR
        </h1>
        <p className="mt-1 text-center text-base text-muted-foreground">
          Está en tu mesa o en la barra
        </p>

        {/* Visor: video de la cámara con esquinas moradas y línea de escaneo */}
        <div className="relative mx-auto mt-12 aspect-square w-full max-w-72">
          <video
            ref={videoRef}
            muted
            playsInline
            className="absolute inset-0 size-full rounded-2xl object-cover"
          />
          <span className="absolute top-0 left-0 size-12 rounded-tl-2xl border-t-[3px] border-l-[3px] border-primary" />
          <span className="absolute top-0 right-0 size-12 rounded-tr-2xl border-t-[3px] border-r-[3px] border-primary" />
          <span className="absolute bottom-0 left-0 size-12 rounded-bl-2xl border-b-[3px] border-l-[3px] border-primary" />
          <span className="absolute right-0 bottom-0 size-12 rounded-br-2xl border-r-[3px] border-b-[3px] border-primary" />
          <span
            aria-hidden
            className={cn(
              "absolute inset-x-5 top-1/2 h-0.5 bg-primary",
              status.kind === "scanning" && "animate-pulse",
            )}
          />
        </div>

        <p
          role="status"
          className="mt-auto pt-10 text-center text-base font-medium text-naranja"
        >
          {statusText}
        </p>

        {showCode ? (
          <form onSubmit={submitCode} className="mt-4 space-y-3 pb-6">
            <label htmlFor="codigo" className="block text-base font-medium">
              Código del local
            </label>
            <Input
              id="codigo"
              autoFocus
              autoCapitalize="none"
              autoComplete="off"
              placeholder="Por ejemplo: el-patio"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setCodeError(null);
              }}
              aria-invalid={!!codeError}
              className="h-14 rounded-2xl bg-card px-4 text-base"
            />
            {codeError && (
              <p role="alert" className="text-base text-rosa">
                {codeError}
              </p>
            )}
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="secondary"
                size="xl"
                onClick={() => setShowCode(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" size="xl">
                Ir al menú
              </Button>
            </div>
          </form>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 pb-6">
            <Button
              variant="secondary"
              size="xl"
              onClick={toggleFlash}
              disabled={!hasFlash}
              aria-pressed={flashOn}
            >
              {flashOn ? <FlashlightOff /> : <Flashlight />}
              Linterna
            </Button>
            <Button
              variant="secondary"
              size="xl"
              onClick={() => setShowCode(true)}
            >
              <Keyboard />
              Usar código
            </Button>
          </div>
        )}
      </main>
      <TabBarSpacer />
    </MobileShell>
  );
}
