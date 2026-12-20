import Image from "next/image";
import { asset } from "@/lib/asset";
import { PLACEHOLDER, site } from "@/lib/site";
import s from "./sections.module.css";

export default function Products() {
  return (
    <section id="productos" className={`${s.wrap} ${s.section} ${s.anchor}`} aria-labelledby="productos-titulo">
      <h2 id="productos-titulo">Lo que encuentras</h2>
      <p className={s.intro}>{site.description}</p>
      <ul className={s.ribbons}>
        <li className={`${s.rRed} ${s.reveal}`}>Refrescos</li>
        <li className={`${s.rYellow} ${s.reveal}`}>Helados</li>
        <li className={`${s.rGreen} ${s.reveal}`}>
          Abarrotes y más
          <small>{PLACEHOLDER} Lista de productos y promociones por confirmar con la familia.</small>
        </li>
      </ul>
      <div className={s.banners}>
        <figure className={`${s.shot} ${s.reveal}`}>
          <Image src={asset("/img/banner-abarrotes.webp")} alt="Cartel de Lugo's Market: abarrotes y más, con aceite, arroz, pastas, avena, frijoles, enlatados y harina en una canasta" width={1174} height={719} />
        </figure>
        <figure className={`${s.shot} ${s.reveal}`}>
          <Image src={asset("/img/banner-refrescos-helados.webp")} alt="Cartel de Lugo's Market: refrescos de varios sabores y helados, con el teléfono 8394-0949" width={879} height={718} />
        </figure>
      </div>
    </section>
  );
}
