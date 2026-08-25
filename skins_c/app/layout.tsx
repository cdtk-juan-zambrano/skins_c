import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Café Altura | Café bueno. Sin excusas.",
  description:
    "Café colombiano tostado en Bogotá. Visítanos en Chapinero o pide tu café por WhatsApp.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${poppins.variable} ${playfair.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
