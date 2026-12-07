import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Camino a casa | Biblia Católica",
    template: "%s | Camino a casa"
  },
  description:
    "Un espacio gratuito para leer, escuchar y vivir la Palabra de Dios cada día.",
  applicationName: "Camino a casa"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
