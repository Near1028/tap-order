import { ViewTransition } from "react";

/**
 * Anima la página al entrar y salir según cómo se navegó:
 * avanzar (desliza a la izquierda), regresar (a la derecha) o cambiar de
 * pestaña (fundido). Navegaciones sin tipo no se animan.
 * Va en cada página (dentro de MobileShell), no en un layout: los layouts
 * no se desmontan al navegar y la animación no se dispararía.
 */
const animation = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "nav-tab": "nav-tab",
  default: "none",
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={animation} exit={animation} default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * Elemento que "viaja" entre dos pantallas (ej. el nombre del lugar en la
 * lista y el título grande del detalle). Ambos deben usar el mismo `name`.
 */
export function Morph({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
