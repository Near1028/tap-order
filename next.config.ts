import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Permite abrir el servidor de desarrollo desde el celular en la misma
  // red WiFi (ej. http://192.168.1.12:3000). Solo afecta a `npm run dev`.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // La raíz del proyecto es esta carpeta (evita que Next.js mire
    // el package-lock.json de otro proyecto en /Users/a50230).
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
