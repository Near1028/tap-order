import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AgeGate } from "@/components/tap/age-gate";
import { TabBar } from "@/components/tap/tab-bar";
import "./globals.css";

// Tipografías del diseño: Geist (textos) y Geist Mono (precios y números).
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Traguix",
  description: "Pide sin hacer fila en bares, restaurantes y discotecas.",
  applicationName: "Traguix",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // usa toda la pantalla en iPhone (con safe-area)
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-GT"
      className={`${geist.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-background">
        {/* Pide confirmar la edad la primera vez, en cualquier página */}
        <AgeGate>
          {children}
          {/* Barra inferior: vive aquí para no recrearse al cambiar de página */}
          <TabBar />
        </AgeGate>
      </body>
    </html>
  );
}
