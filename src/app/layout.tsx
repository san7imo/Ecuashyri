import type { Metadata } from "next";
import "./globals.css";
import { RadioProvider } from "@/app/providers/RadioProvider";

export const metadata: Metadata = {
  title: "Ecuashyri - En construcción",
  description: "Ecuashyri — Imagen y sonido tricolor — Sitio en construcción",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="body-bg antialiased">
        <RadioProvider>
          {children}
        </RadioProvider>
      </body>
    </html>
  );
}
