import type { MetadataRoute } from "next";

// Manifest de la PWA: permite "Agregar a pantalla de inicio" en el celular.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tap Order",
    short_name: "Tap Order",
    description: "Pedí desde tu celular y recogé en la barra.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0e",
    theme_color: "#0b0b0e",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
