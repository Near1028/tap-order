import { MapPin } from "lucide-react";
import { ComingSoon } from "@/components/tap/coming-soon";

export default function LugaresPage() {
  return (
    <ComingSoon
      tab="lugares"
      title="Lugares"
      icon={MapPin}
      description="Busca bares, restaurantes y discotecas cerca de ti, con distancia y horario."
    />
  );
}
