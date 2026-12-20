import Image from "next/image";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { ChatIcon, PhoneIcon } from "./Icons";
import s from "./sections.module.css";

export default function Hero() {
  return (
    <div id="inicio" className={s.shell}>
      <section className={`${s.wrap} ${s.hero}`} aria-labelledby="titulo">
        <h1 id="titulo" className={s.badgeWrap}>
          <span className={s.badge}>
            <Image src="/img/logo.png" alt={site.name} width={754} height={506} priority />
          </span>
        </h1>
        <div className={s.heroText}>
          <p className={s.lead}>Lo de cada día, a un paso de <em>tu casa.</em></p>
          <p className={s.sub}>Refrescos, helados, abarrotes y más en {site.address.locality} de {site.address.district}.</p>
          <div className={s.actions}>
            <a className={`${s.btn} ${s.primary}`} href={telUrl}>
              Llamar <span className={s.ico}><PhoneIcon /></span>
            </a>
            <a className={`${s.btn} ${s.ghost}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp <span className={s.ico}><ChatIcon /></span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
