import Image from "next/image";
import { asset } from "@/lib/asset";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { ChatIcon, PhoneIcon } from "./Icons";
import s from "./sections.module.css";

export default function Hero() {
  return (
    <div id="inicio" className={s.shell}>
      <section className={`${s.wrap} ${s.hero}`} aria-labelledby="titulo">
        <h1 id="titulo" className={s.badgeWrap}>
          <span className={s.badge}>
            <Image src={asset("/img/logo.webp")} alt={site.name} width={640} height={430} priority />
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
      <svg className={s.wave} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,40 C240,110 480,0 760,30 C1040,60 1240,10 1440,50 L1440,120 L0,120Z" fill="var(--yellow)" />
        <path d="M0,62 C260,120 500,28 780,56 C1060,84 1260,38 1440,72 L1440,120 L0,120Z" fill="var(--red)" />
        <path d="M0,86 C280,120 520,62 800,84 C1080,106 1280,68 1440,94 L1440,120 L0,120Z" fill="var(--bg)" stroke="var(--bg)" strokeWidth="2" />
      </svg>
    </div>
  );
}
