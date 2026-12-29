import Image from "next/image";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";
import s from "./sections.module.css";

const INSIDE = [
  { file: "local-entrada", width: 515, height: 688, alt: "Entrada del local con el rótulo ovalado de Lugo's Market y los estantes a la vista" },
  { file: "local-pasillo", width: 512, height: 684, alt: "Interior del local: estantes de snacks, dulces y abarrotes sobre piso claro" },
  { file: "local-estantes", width: 517, height: 686, alt: "Estantes con bolsas de snacks, galletas y confites" },
] as const;

export default function Store() {
  return (
    <section id="local" className={`${s.wrap} ${s.section} ${s.anchor}`} aria-labelledby="local-titulo">
      <h2 id="local-titulo">Conoce el local</h2>
      <p className={s.intro}>Así se ve por fuera y por dentro. {site.address.directions}.</p>
      <div className={`${s.gallery} ${s.reveal}`}>
        <figure className={`${s.shot} ${s.facade}`}>
          <Image src={asset("/img/local-fachada.webp")} alt="Fachada de Lugo's Market en esquina, con la puerta abierta y carteles de abarrotes en las ventanas" width={917} height={675} />
        </figure>
        {/* En celular se desliza de lado; tabIndex permite recorrerlo con el teclado. */}
        <ul className={s.strip} tabIndex={0} aria-label="Fotos de la entrada y del interior">
          {INSIDE.map((p) => (
            <li key={p.file} className={s.shot}>
              <Image src={asset(`/img/${p.file}.webp`)} alt={p.alt} width={p.width} height={p.height} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
