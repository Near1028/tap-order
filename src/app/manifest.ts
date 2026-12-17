import type { MetadataRoute } from "next";

// Manifest de la PWA: permite "Agregar a pantalla de inicio" en el celular.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Traguix",
    short_name: "Traguix",
    description: "Pedí desde tu celular y recogé en la barra.",
    start_url: "/",
    display: "standalone",
    background_color: "#08060c",
    theme_color: "#08060c",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
