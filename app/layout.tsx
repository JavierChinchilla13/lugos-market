import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url ? `${site.url}/` : "http://localhost:3000"),
  title: `${site.name} · Cartago`,
  description: site.metaDescription,
  alternates: { canonical: site.url ? `${site.url}/` : "/" },
  openGraph: {
    type: "website",
    locale: "es_CR",
    siteName: site.name,
    title: `${site.name} · Cartago`,
    description: site.metaDescription,
    images: [{ url: site.url ? `${site.url}/og.png` : "/og.png", width: 1200, height: 630, alt: `Logo de ${site.name}` }],
  },
  twitter: { card: "summary_large_image" },
  // Cerrado a buscadores hasta que `site.indexable` sea true (al publicar).
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2f5a48" },
    { media: "(prefers-color-scheme: dark)", color: "#1f4234" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CR" className={`${bricolage.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
