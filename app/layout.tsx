import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin-ext"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin-ext"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "fscan — Fiş yığınına son",
  description:
    "Fişini çek, fscan okusun: tutar, KDV, tarih, kategori. Ay sonunda muhasebeciye tek Excel.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
