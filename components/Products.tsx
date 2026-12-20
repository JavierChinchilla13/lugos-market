import Image from "next/image";
import { PLACEHOLDER, site } from "@/lib/site";
import s from "./sections.module.css";

export default function Products() {
  return (
    <section id="productos" className={`${s.wrap} ${s.section} ${s.anchor}`} aria-labelledby="productos-titulo">
      <h2 id="productos-titulo">Lo que encuentras</h2>
      <p className={s.intro}>{site.description}</p>
      <ul className={s.words}>
        <li className={`${s.cRed} ${s.reveal}`}><span>Refrescos</span></li>
        <li className={`${s.cYellow} ${s.reveal}`}><span>Helados</span></li>
        <li className={`${s.cGreen} ${s.reveal}`}>
          <span>Abarrotes y más</span>
          <small>{PLACEHOLDER} Lista de productos y promociones por confirmar con la familia.</small>
        </li>
      </ul>
      <div className={s.banners}>
        <figure className={`${s.shot} ${s.reveal}`}>
          <Image src="/img/banner-abarrotes.webp" alt="Cartel de Lugo's Market: abarrotes y más, con aceite, arroz, pastas, avena, frijoles, enlatados y harina en una canasta" width={1174} height={719} />
        </figure>
        <figure className={`${s.shot} ${s.reveal}`}>
          <Image src="/img/banner-refrescos-helados.webp" alt="Cartel de Lugo's Market: refrescos de varios sabores y helados, con el teléfono 8394-0949" width={879} height={718} />
        </figure>
      </div>
    </section>
  );
}
