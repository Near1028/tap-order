import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Tipografía del diseño: Inter.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tap Order",
  description: "Pedí desde tu celular y recogé en la barra.",
  applicationName: "Tap Order",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // usa toda la pantalla en iPhone (con safe-area)
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // La clase "dark" activa la paleta oscura definida en globals.css.
    <html lang="es" className={`${inter.variable} dark h-full antialiased`}>
      <body className="min-h-full bg-background">{children}</body>
    </html>
  );
}
