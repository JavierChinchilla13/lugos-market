import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} · Cartago`,
  description: site.description,
  robots: { index: false, follow: false }, // se abre al indexado cuando se publique
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
