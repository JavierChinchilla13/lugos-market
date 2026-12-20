import Image from "next/image";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { ChatIcon, PhoneIcon } from "./Icons";
import s from "./sections.module.css";

export default function Hero() {
  return (
    <section className={`${s.wrap} ${s.hero}`} aria-labelledby="titulo">
      <h1 id="titulo" className={s.heroLogo}>
        <Image className="logo-light" src="/img/logo.png" alt={site.name} width={754} height={506} priority />
        <Image className="logo-dark" src="/img/logo-dark.png" alt={site.name} width={754} height={506} priority />
      </h1>
      <div className={s.heroText}>
        <p className={s.lead}>Refrescos, helados, abarrotes y más, a un paso de tu casa.</p>
        <p className={s.sub}>{site.address.full}</p>
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} href={telUrl}>
            <PhoneIcon /> Llamar
          </a>
          <a className={`${s.btn} ${s.outline}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <ChatIcon /> WhatsApp
          </a>
        </div>
        <p className={s.draft}>{site.description}</p>
      </div>
    </section>
  );
}
