// app/layout.tsx
import type { Metadata } from "next";

import Footer from "@/app/components/footer";
import Navbar from "@/app/components/Navbar/Navbar";

import "../globals.css";

// ✅ Importa tus componentes correctamente (sin el "app/" en la ruta)

export const metadata: Metadata = {
  title: "Fiduprevisora",
  description: "Servicios fiduciarios de confianza",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
