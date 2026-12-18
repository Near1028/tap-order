import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatTime } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

const steps: { id: OrderStatus; title: string }[] = [
  { id: "recibido", title: "Recibido" },
  { id: "preparando", title: "Preparando" },
  { id: "listo", title: "Listo" },
];

/** Color de cada estado: recibido naranja, preparando rosa, listo morado. */
export const statusColor: Record<OrderStatus, { text: string; bg: string; glow: string }> = {
  recibido: { text: "text-naranja", bg: "bg-naranja", glow: "glow-text-naranja" },
  preparando: { text: "text-rosa", bg: "bg-rosa", glow: "glow-text-rosa" },
  listo: { text: "text-primary", bg: "bg-primary", glow: "glow-text-morado" },
};

/** Tarjeta "Estado del pedido": ✓ hecho, ● actual, ○ pendiente, con la hora. */
export function OrderSteps({
  status,
  times,
}: {
  status: OrderStatus;
  times: Record<OrderStatus, number | undefined>;
}) {
  const current = steps.findIndex((s) => s.id === status);

  return (
    <ol className="rounded-2xl border border-border bg-card px-4">
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        const time = times[step.id];

        return (
          <li
            key={step.id}
            aria-current={active ? "step" : undefined}
            className="flex h-12 items-center gap-4 border-b border-border last:border-b-0"
          >
            <span className="flex size-5 items-center justify-center">
              {done ? (
                <Check className="size-5 text-muted-foreground" />
              ) : active ? (
                <span className={cn("size-3.5 rounded-full", statusColor[step.id].bg)} />
              ) : (
                <span className="size-3.5 rounded-full border border-muted-foreground" />
              )}
            </span>
            <span
              className={cn(
                "flex-1 text-[17px]",
                active ? "font-semibold text-foreground" : "text-muted-foreground"
              )}
            >
              {step.title}
            </span>
            {time !== undefined && (
              <span
                className={cn(
                  "font-mono text-base tabular-nums",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {formatTime(time)}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
