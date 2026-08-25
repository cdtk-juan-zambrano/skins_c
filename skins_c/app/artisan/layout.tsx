import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Café Altura — Café colombiano de origen",
  description:
    "Café colombiano de origen, tostado cuidadosamente en Pasto. Descubre nuestra carta y pide por WhatsApp.",
};

export default function ArtisanLayout({ children }: { children: ReactNode }) {
  return children;
}
