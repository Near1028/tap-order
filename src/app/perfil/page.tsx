import Link from "next/link";
import { User } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ComingSoon } from "@/components/tap/coming-soon";
import { FORWARD } from "@/lib/nav";
import { cn } from "@/lib/utils";

export default function PerfilPage() {
  return (
    <ComingSoon
      title="Perfil"
      icon={User}
      description="Tus pedidos recientes, avisos del pedido y ajustes de tu cuenta."
    >
      <Link
        href="/cuenta"
        transitionTypes={FORWARD}
        className={cn(
          buttonVariants({ variant: "secondary", size: "xl" }),
          "mt-8 w-full",
        )}
      >
        Iniciar sesión o crear cuenta
      </Link>
    </ComingSoon>
  );
}
