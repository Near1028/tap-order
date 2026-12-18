import { cn } from "@/lib/utils";

/**
 * Logo de Traguix (SVG oficial de docs/diseno/logo, copiado a public/brand).
 * - "una-linea": TRAGUIX en una línea.
 * - "dos-lineas": TRA / GUIX.
 * Se ajusta con la altura: className="h-8".
 */
export function Logo({
  variant = "una-linea",
  className,
}: {
  variant?: "una-linea" | "dos-lineas";
  className?: string;
}) {
  const src =
    variant === "dos-lineas"
      ? "/brand/traguix-logo-dos-lineas.svg"
      : "/brand/traguix-logo.svg";
  return (
    // Un SVG local no necesita la optimización de next/image.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="Traguix" className={cn("h-8 w-auto", className)} />
  );
}
