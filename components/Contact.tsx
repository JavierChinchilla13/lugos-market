import { PLACEHOLDER, mailUrl, site, telUrl, whatsappUrl } from "@/lib/site";
import { ChatIcon, ClockIcon, FacebookIcon, MailIcon, PhoneIcon } from "./Icons";
import s from "./sections.module.css";

export default function Contact() {
  return (
    <section id="contacto" className={s.contact} aria-labelledby="contacto-titulo">
      <div className={`${s.wrap} ${s.section}`}>
        <h2 id="contacto-titulo">Contáctanos</h2>
        <div className={s.contactGrid}>
          <div style={{ display: "grid", gap: "var(--space-6)", justifyItems: "start" }}>
            <a className={`${s.bigPhone} num`} href={telUrl} aria-label={`Llamar al ${site.phone.display}`}>
              {site.phone.display}
            </a>
            <div className={s.actions}>
              <a className={`${s.btn} ${s.primary}`} href={telUrl}><PhoneIcon /> Llamar</a>
              <a className={`${s.btn} ${s.outline}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer"><ChatIcon /> WhatsApp</a>
              <a className={`${s.btn} ${s.quiet}`} href={mailUrl}><MailIcon /> Escribir</a>
            </div>
          </div>
          <div style={{ display: "grid", gap: "var(--space-8)" }}>
            <dl className={s.facts}>
              <div>
                <dt>Dirección</dt>
                <dd>{site.address.full}. {site.address.directions}.</dd>
              </div>
              <div>
                <dt>Horario</dt>
                <dd style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
                  <ClockIcon /> {site.hours ?? `${PLACEHOLDER} Horario por confirmar`}
                </dd>
              </div>
              <div>
                <dt>Correo</dt>
                <dd><a href={mailUrl}>{site.email}</a></dd>
              </div>
            </dl>
            <div className={s.social}>
              <h3>Síguenos</h3>
              {site.social.facebook && (
                <a className={`${s.btn} ${s.quiet}`} href={site.social.facebook} target="_blank" rel="noopener noreferrer">
                  <FacebookIcon /> Facebook
                </a>
              )}
              <p className={s.sub} style={{ color: "var(--muted)" }}>{PLACEHOLDER} Otras redes (Instagram, TikTok…) por confirmar.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
