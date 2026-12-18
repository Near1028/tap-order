import { Trophy } from "lucide-react";
import { ComingSoon } from "@/components/tap/coming-soon";

export default function LogrosPage() {
  return (
    <ComingSoon
      tab="logros"
      title="Logros"
      icon={Trophy}
      description="Gana logros por conocer lugares nuevos, tomar agua y acompañar con comida."
    />
  );
}
