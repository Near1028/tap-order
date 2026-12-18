import { cn } from "@/lib/utils";
import { PageTransition } from "./page-transition";

/**
 * Contenedor de cada pantalla: ancho de celular (máx. 430px) centrado.
 * En computadora se ve como una columna de teléfono al centro.
 * Incluye la animación de entrada y salida de la página.
 */
export function MobileShell({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <PageTransition>
      <div
        className={cn(
          "relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background",
          className,
        )}
      >
        {children}
      </div>
    </PageTransition>
  );
}

/**
 * Zona fija abajo (botón principal y texto de ayuda).
 * Con `aboveTabBar` flota encima de la barra inferior (menú, carrito, pedido).
 */
export function BottomAction({
  children,
  caption,
  aboveTabBar,
}: {
  children: React.ReactNode;
  caption?: string;
  aboveTabBar?: boolean;
}) {
  return (
    <>
      {/* Espaciador para que el contenido no quede tapado por la zona fija */}
      <div
        aria-hidden
        className={cn("shrink-0", caption || aboveTabBar ? "h-32" : "h-24")}
      />
      <div
        className={cn(
          "fixed inset-x-0 z-30 mx-auto w-full max-w-[430px] bg-gradient-to-t from-background via-background/95 to-background/0 px-margen pt-6",
          aboveTabBar
            ? "bottom-tabbar pb-8"
            : "bottom-0 pb-[max(env(safe-area-inset-bottom),1.25rem)]",
        )}
      >
        {children}
        {caption && (
          <p className="mt-3 text-center text-base text-muted-foreground">
            {caption}
          </p>
        )}
      </div>
    </>
  );
}
