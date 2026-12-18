import Link from "next/link";
import { House, MapPin, ScanQrCode, Trophy, User } from "lucide-react";
import { cn } from "@/lib/utils";

export type Tab = "inicio" | "lugares" | "escanear" | "logros" | "perfil";

const tabs: {
  id: Tab;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "inicio", label: "Inicio", href: "/", icon: House },
  { id: "lugares", label: "Lugares", href: "/lugares", icon: MapPin },
  { id: "escanear", label: "Escanear", href: "/escanear", icon: ScanQrCode },
  { id: "logros", label: "Logros", href: "/logros", icon: Trophy },
  { id: "perfil", label: "Perfil", href: "/perfil", icon: User },
];

/**
 * Barra inferior: Inicio, Lugares, Escanear, Logros, Perfil.
 * El tab activo va en morado con un punto de 4 px debajo.
 * Escanear es un círculo de 56 px que sobresale.
 * No se usa en Bienvenida ni en Producto.
 */
export function TabBar({ active }: { active?: Tab }) {
  return (
    <>
      <div aria-hidden className="h-tabbar shrink-0" />
      <nav
        aria-label="Navegación principal"
        className="fixed inset-x-0 bottom-0 z-40 mx-auto h-tabbar w-full max-w-[430px] border-t border-border bg-background pb-[max(env(safe-area-inset-bottom),20px)]"
      >
        <ul className="grid h-full grid-cols-5">
          {tabs.map(({ id, label, href, icon: Icon }) => {
            const isActive = id === active;
            const isScan = id === "escanear";
            return (
              <li key={id} className="flex">
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative flex flex-1 flex-col items-center justify-end gap-1 pb-1 text-[15px]",
                    isActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isScan ? (
                    <span className="absolute -top-6 flex size-14 items-center justify-center rounded-full border-2 border-primary bg-background text-primary shadow-glow-morado">
                      <Icon className="size-6" />
                    </span>
                  ) : (
                    <Icon className="size-6" />
                  )}
                  <span>{label}</span>
                  <span
                    aria-hidden
                    className={cn(
                      "size-1 rounded-full",
                      isActive ? "bg-primary" : "bg-transparent"
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
