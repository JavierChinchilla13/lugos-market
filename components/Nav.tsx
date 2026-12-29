"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { telUrl } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import styles from "./Nav.module.css";

const ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "productos", label: "Qué vendemos" },
  { id: "local", label: "El local" },
  { id: "ubicacion", label: "Ubicación" },
  { id: "contacto", label: "Contacto" },
] as const;

/** Pestañas arriba en pantallas grandes; menú lateral con hamburguesa en celular. */
export default function Nav() {
  const [current, setCurrent] = useState<string>("inicio");
  const drawer = useRef<HTMLDialogElement>(null);

  // Marca la sección visible (sin escuchar el scroll: IntersectionObserver).
  useEffect(() => {
    const els = ITEMS.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function go(e: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    drawer.current?.close();
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
  }

  return (
    <>
      <nav className={styles.tabs} aria-label="Secciones">
        <ul>
          {ITEMS.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={current === i.id ? "true" : undefined} onClick={(e) => go(e, i.id)}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button type="button" className={styles.burger} aria-haspopup="dialog" aria-label="Abrir menú" onClick={() => drawer.current?.showModal()}>
        <MenuIcon />
      </button>
      <dialog
        ref={drawer}
        className={styles.drawer}
        aria-label="Menú"
        onClick={(e) => { if (e.target === drawer.current) drawer.current?.close(); }}
      >
        <div className={styles.panel}>
          <button type="button" className={styles.close} aria-label="Cerrar menú" onClick={() => drawer.current?.close()}>
            <CloseIcon />
          </button>
          <ul className={styles.links}>
            {ITEMS.map((i, n) => (
              <li key={i.id} style={{ ["--n" as string]: n }}>
                <a href={`#${i.id}`} aria-current={current === i.id ? "true" : undefined} onClick={(e) => go(e, i.id)}>
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
          <a className={styles.call} href={telUrl}>
            Llamar <span><PhoneIcon /></span>
          </a>
        </div>
      </dialog>
    </>
  );
}
