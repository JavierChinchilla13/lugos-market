import { site } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";
import s from "./sections.module.css";

export default function SiteHeader() {
  return (
    <>
      <a className={s.skip} href="#contenido">Saltar al contenido</a>
      <header className={s.wrap} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBlock: "var(--space-3)" }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--brand)" }}>{site.shortName}</span>
        <ThemeToggle />
      </header>
    </>
  );
}
