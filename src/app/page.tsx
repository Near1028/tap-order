import { redirect } from "next/navigation";

// En producción el cliente entra por el QR del local (ej. /el-patio).
// Mientras tanto, la raíz lleva al local de ejemplo.
export default function Home() {
  redirect("/el-patio");
}
