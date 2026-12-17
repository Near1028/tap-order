import { getVenues } from "@/lib/mock-data";
import { VenueList } from "./venue-list";

// Inicio: para quien entra sin escanear un QR. Muestra los bares y
// discotecas disponibles (por ahora, datos de ejemplo).
export default function Home() {
  return <VenueList venues={getVenues()} />;
}
