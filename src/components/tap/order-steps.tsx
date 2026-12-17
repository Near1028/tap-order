import { Check, Clock, Receipt, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/types";

const steps = [
  {
    title: "Pedido recibido",
    icon: Receipt,
    hint: "Pagá en la barra para continuar.",
  },
  {
    title: "En preparación",
    icon: Clock,
    hint: "Estamos preparando tu pedido.",
  },
  {
    title: "Listo para recoger",
    icon: ShoppingBag,
    hint: "Te entregan el pedido en la barra.",
  },
];

const currentIndex: Record<OrderStatus, number> = {
  por_pagar: 0,
  preparando: 1,
  listo: 2,
};

/** Lista "Estado del pedido": pasos hechos (✓), actual (resaltado) y pendientes. */
export function OrderSteps({ status }: { status: OrderStatus }) {
  const current = currentIndex[status];
  const isReady = status === "listo";

  return (
    <section>
      <h2 className="mb-2 text-sm font-semibold">Estado del pedido</h2>
      <ol className="space-y-1">
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          const Icon = step.icon;

          return (
            <li
              key={step.title}
              aria-current={active ? "step" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-2 py-2",
                active && (isReady ? "bg-success-muted" : "bg-card")
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-md",
                  done && "bg-success-muted text-success",
                  active && !isReady && "bg-secondary text-foreground",
                  active && isReady && "text-success",
                  !done && !active && "text-muted-foreground"
                )}
              >
                {done ? (
                  <Check className="size-3.5" />
                ) : (
                  <Icon className="size-3.5" />
                )}
              </span>
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-xs",
                    active ? "font-semibold text-foreground" : "",
                    done && "text-foreground",
                    !done && !active && "text-muted-foreground"
                  )}
                >
                  {step.title}
                </p>
                {active && (
                  <p
                    className={cn(
                      "text-[11px]",
                      isReady ? "text-success/80" : "text-muted-foreground"
                    )}
                  >
                    {step.hint}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
