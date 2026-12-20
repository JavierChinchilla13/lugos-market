import { site } from "@/lib/site";
import Nav from "./Nav";
import s from "./sections.module.css";

export default function SiteHeader() {
  return (
    <>
      <a className={s.skip} href="#contenido">Saltar al contenido</a>
      <header className={s.header}>
        <div className={`${s.wrap} ${s.bar}`}>
          <a className={s.brandName} translate="no" href="#inicio" style={{ color: "inherit", textDecoration: "none" }}>{site.shortName}</a>
          <Nav />
        </div>
      </header>
    </>
  );
}
