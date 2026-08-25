import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Café Altura — Café colombiano cada mañana",
  description:
    "Café colombiano de origen, tostado localmente en Pasto. Conoce nuestra carta y pide por WhatsApp.",
};

export default function CleanLayout({ children }: { children: ReactNode }) {
  return children;
}
