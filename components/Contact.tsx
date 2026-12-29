import { mailUrl, site, telUrl, whatsappUrl } from "@/lib/site";
import { ChatIcon, ClockIcon, FacebookIcon, MailIcon, PhoneIcon } from "./Icons";
import s from "./sections.module.css";

export default function Contact() {
  return (
    <section id="contacto" className={`${s.contact} ${s.anchor}`} aria-labelledby="contacto-titulo">
      <div className={`${s.wrap} ${s.section}`}>
        <h2 id="contacto-titulo">Contáctanos</h2>
        <div className={s.contactGrid}>
          <div className={s.callBox}>
            <a className={`${s.bigPhone} num`} href={telUrl} aria-label={`Llamar al ${site.phone.display}`}>
              {site.phone.display}
            </a>
            <div className={s.actions}>
              <a className={`${s.btn} ${s.primary}`} href={telUrl}>Llamar <span className={s.ico}><PhoneIcon /></span></a>
              <a className={`${s.btn} ${s.ghost}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <span className={s.ico}><ChatIcon /></span></a>
              <a className={`${s.btn} ${s.ghost}`} href={mailUrl}>Escribir <span className={s.ico}><MailIcon /></span></a>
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
                <dd className={s.hours}>
                  <ClockIcon />
                  <ul>
                    {site.hours.map((h) => (
                      <li key={h.label}>{h.label}: <span className="num">{h.time}</span></li>
                    ))}
                  </ul>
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
                <a className={`${s.btn} ${s.ghost}`} href={site.social.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook <span className={s.ico}><FacebookIcon /></span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
