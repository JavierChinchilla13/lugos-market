"use client";

import { OPEN_DIRECTIONS_EVENT } from "@/lib/events";

/** Capa táctil sobre el mapa: al tocarlo abre la hoja «Cómo llegar». */
export default function MapTap({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-label="Cómo llegar: elegir Waze, Google Maps o Apple Maps"
      onClick={() => window.dispatchEvent(new Event(OPEN_DIRECTIONS_EVENT))}
    >
      {children}
    </button>
  );
}
