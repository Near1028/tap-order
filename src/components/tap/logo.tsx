import Image from "next/image";
import { cn } from "@/lib/utils";
import logo from "../../../public/brand/traguix-logo.png";

/**
 * Logo de Traguix (public/brand/traguix-logo.png, fondo transparente).
 * Se ajusta con la altura: className="h-8 w-auto".
 */
export function Logo({
  className,
  priority,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={logo}
      alt="Traguix"
      priority={priority}
      className={cn("h-8 w-auto", className)}
    />
  );
}
