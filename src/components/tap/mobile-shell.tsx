import { cn } from "@/lib/utils";

/**
 * Contenedor de cada pantalla: ancho de celular (máx. 430px) centrado.
 * En computadora se ve como una columna de teléfono al centro.
 */
export function MobileShell({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:border-x sm:border-border",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Zona fija abajo de la pantalla (botón principal + texto de ayuda).
 * Deja espacio para la barra del iPhone (safe-area).
 */
export function BottomAction({
  children,
  caption,
}: {
  children: React.ReactNode;
  caption?: string;
}) {
  return (
    <>
      {/* Espaciador para que el contenido no quede tapado por la barra fija */}
      <div aria-hidden className={caption ? "h-32" : "h-24"} />
      <div className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-[430px] bg-gradient-to-t from-background via-background to-background/0 px-4 pt-6 pb-[max(env(safe-area-inset-bottom),1rem)]">
        {children}
        {caption && (
          <p className="mt-2.5 text-center text-xs text-muted-foreground">
            {caption}
          </p>
        )}
      </div>
    </>
  );
}
