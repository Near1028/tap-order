import { MobileShell } from "./mobile-shell";
import { LargeTitle } from "./page-header";
import { TabBar, type Tab } from "./tab-bar";

/**
 * Pantalla "Próximamente" para las secciones que necesitan cuentas
 * (Lugares, Logros, Perfil) y todavía no se construyen.
 */
export function ComingSoon({
  tab,
  title,
  icon: Icon,
  description,
  children,
}: {
  tab: Tab;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <MobileShell>
      <main className="flex flex-1 flex-col px-margen pt-[max(env(safe-area-inset-top),3.5rem)]">
        <LargeTitle>{title}</LargeTitle>
        <div className="flex flex-1 flex-col items-center justify-center pb-10 text-center">
          <span className="flex size-24 items-center justify-center rounded-2xl border border-primary/60">
            <Icon className="size-10 text-primary" />
          </span>
          <p className="mt-6 font-mono text-base tracking-[0.2em] text-primary uppercase">
            Próximamente
          </p>
          <p className="mt-2 max-w-xs text-base text-muted-foreground">
            {description}
          </p>
          {children}
        </div>
      </main>
      <TabBar active={tab} />
    </MobileShell>
  );
}
