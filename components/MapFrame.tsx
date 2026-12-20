"use client";

import { useEffect, useState } from "react";

/**
 * Mapa de OpenStreetMap en un iframe. El mapa de dentro calcula su tamaño una sola vez al cargar;
 * si la ventana cambia de tamaño (girar el teléfono, modo celular del navegador) se queda con el
 * tamaño viejo y dibuja solo un pedazo. Se vuelve a montar al cambiar el ancho para que se ajuste.
 */
export default function MapFrame({ src, title }: { src: string; title: string }) {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let width = window.innerWidth;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.innerWidth !== width) {
          width = window.innerWidth;
          setVersion((v) => v + 1);
        }
      }, 250);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <iframe key={version} title={title} src={src} loading="lazy" referrerPolicy="no-referrer" tabIndex={-1} />;
}
