"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { OPEN_DIRECTIONS_EVENT } from "@/lib/events";
import { appleMapsUrl, googleMapsUrl, wazeUrl, type Coordinates } from "@/lib/maps";
import { CloseIcon, RouteIcon } from "./Icons";
import styles from "./DirectionsSheet.module.css";

type Props = { coordinates: Coordinates; address: string; triggerClassName?: string; triggerLabel: string; children?: React.ReactNode };

/**
 * Hoja inferior en celular (cuadro centrado en pantallas grandes) con Waze, Google Maps y Apple Maps.
 * Usa <dialog> nativo: foco atrapado, Esc cierra y el fondo queda inerte.
 */
export default function DirectionsSheet({ coordinates, address, triggerClassName, triggerLabel, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ y: number; moved: number } | null>(null);

  const open = () => {
    if (ref.current && !ref.current.open) ref.current.showModal();
  };

  // Otros botones (p. ej. el mapa) piden abrir la hoja con un evento.
  useEffect(() => {
    window.addEventListener(OPEN_DIRECTIONS_EVENT, open);
    return () => window.removeEventListener(OPEN_DIRECTIONS_EVENT, open);
  }, []);
  const close = () => ref.current?.close();

  function onDown(e: PointerEvent<HTMLDivElement>) {
    drag.current = { y: e.clientY, moved: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !ref.current) return;
    drag.current.moved = Math.max(0, e.clientY - drag.current.y);
    ref.current.style.transform = `translateY(${drag.current.moved}px)`;
    ref.current.style.transition = "none";
  }
  function onUp() {
    const el = ref.current;
    if (!drag.current || !el) return;
    const moved = drag.current.moved;
    drag.current = null;
    el.style.transition = "";
    el.style.transform = "";
    if (moved > 90) close();
  }

  const options = [
    { name: "Waze", href: wazeUrl(coordinates) },
    { name: "Google Maps", href: googleMapsUrl(coordinates) },
    { name: "Apple Maps", href: appleMapsUrl(coordinates) },
  ];

  return (
    <>
      <button type="button" className={triggerClassName} onClick={open} aria-haspopup="dialog">
        {children}
        {triggerLabel}
      </button>
      <dialog
        ref={ref}
        className={styles.sheet}
        aria-labelledby="sheet-title"
        onClick={(e) => { if (e.target === ref.current) close(); }}
      >
        <div className={styles.inner}>
          <div className={styles.handle} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} aria-hidden="true">
            <span />
          </div>
          <div className={styles.head}>
            <div>
              <h2 id="sheet-title">Cómo llegar</h2>
              <p>{address}</p>
            </div>
            <button type="button" className={styles.close} onClick={close} aria-label="Cerrar">
              <CloseIcon />
            </button>
          </div>
          <ul className={styles.list}>
            {options.map((o) => (
              <li key={o.name}>
                <a href={o.href} target="_blank" rel="noopener noreferrer" onClick={close}>
                  <RouteIcon />
                  <span>Abrir en {o.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
