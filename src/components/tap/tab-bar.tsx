"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, MapPin, ScanQrCode, Trophy, User } from "lucide-react";
import { TAB } from "@/lib/nav";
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
 * Qué pestaña está activa según la dirección, o null si la barra se oculta
 * (detalle del producto y cuenta).
 */
function activeTab(pathname: string): Tab | null {
  const [first, second, third] = pathname.split("/").filter(Boolean);
  if (!first) return "inicio";
  if (first === "cuenta") return null;
  if (first === "logros" && second === "nuevo") return null; // sello nuevo
  if (["lugares", "escanear", "logros", "perfil"].includes(first)) {
    return first as Tab;
  }
  // Rutas de un local: /[venue], /[venue]/menu, /[venue]/menu/[producto]...
  if (second === "menu" && third) return null; // detalle del producto
  if (second === "menu" || second === "carrito") return "escanear";
  return "inicio";
}

/**
 * Barra inferior flotante de vidrio (estilo iOS).
 * Vive en el layout raíz, así que NO se vuelve a crear al cambiar de página:
 * la píldora morada se desliza hasta la pestaña nueva.
 */
export function TabBar() {
  const pathname = usePathname();
  const active = activeTab(pathname);
  const hidden = active === null;
  const index = Math.max(
    0,
    tabs.findIndex((t) => t.id === active),
  );

  return (
    <nav
      aria-label="Navegación principal"
      aria-hidden={hidden}
      inert={hidden}
      className={cn(
        "fixed inset-x-0 bottom-(--tabbar-abajo) z-40 mx-auto w-full max-w-[430px] px-3 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
        hidden && "pointer-events-none translate-y-[150%] opacity-0",
      )}
    >
      {/* El nombre de transición va en la cápsula (no en <nav>): si estuviera
          en un contenedor, el desenfoque no vería la página de atrás. */}
      <div
        style={{ viewTransitionName: "tab-bar" }}
        className="glass-pill relative h-(--tabbar-capsula) rounded-full"
      >
        {/* Píldora que marca la pestaña activa y se desliza entre pestañas */}
        <span
          aria-hidden
          className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/5)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          style={{ transform: `translateX(${index * 100}%)` }}
        >
          <span className="block size-full rounded-full bg-primary/15" />
        </span>

        <ul className="relative grid h-full grid-cols-5 px-1.5">
          {tabs.map(({ id, label, href, icon: Icon }) => {
            const isActive = id === active;
            const isScan = id === "escanear";
            return (
              <li key={id} className="flex">
                <Link
                  href={href}
                  transitionTypes={TAB}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative flex flex-1 flex-col items-center justify-end gap-0.5 pb-2 text-[13px] transition-colors duration-300",
                    isActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isScan ? (
                    <span
                      className={cn(
                        "absolute -top-5 flex size-14 items-center justify-center rounded-full border-2 border-primary bg-background text-primary transition-shadow duration-300",
                        "shadow-glow-morado",
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                  ) : (
                    <Icon className="size-6" />
                  )}
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

/** Espacio al final de la página para que la barra no tape el contenido. */
export function TabBarSpacer() {
  return (
    <div aria-hidden className="h-[calc(var(--tabbar-total)+1rem)] shrink-0" />
  );
}
