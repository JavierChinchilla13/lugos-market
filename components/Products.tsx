import Image from "next/image";
import s from "./sections.module.css";

export default function Products() {
  return (
    <section className={`${s.wrap} ${s.section}`} aria-labelledby="productos">
      <h2 id="productos">Lo que encuentras</h2>
      <div className={s.products}>
        <ul className={s.productList}>
          <li>Refrescos</li>
          <li>Helados</li>
          <li>
            Abarrotes y más
            <span>[PLACEHOLDER] Lista de productos y promociones por confirmar con la familia.</span>
          </li>
        </ul>
        <div className={s.banners}>
          <Image src="/img/banner-abarrotes.webp" alt="Cartel de Lugo's Market: abarrotes y más, con aceite, arroz, pastas, avena, frijoles, enlatados y harina en una canasta" width={1174} height={719} />
          <Image src="/img/banner-refrescos-helados.webp" alt="Cartel de Lugo's Market: refrescos de varios sabores y helados, con el teléfono 8394-0949" width={879} height={718} />
        </div>
      </div>
    </section>
  );
}
