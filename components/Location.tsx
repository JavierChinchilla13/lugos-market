import { osmEmbedUrl } from "@/lib/maps";
import { PLACEHOLDER, site } from "@/lib/site";
import DirectionsSheet from "./DirectionsSheet";
import MapTap from "./MapTap";
import { PinIcon, RouteIcon } from "./Icons";
import s from "./sections.module.css";

export default function Location() {
  const c = site.coordinates;
  return (
    <section id="ubicacion" className={`${s.wrap} ${s.section} ${s.location} ${s.anchor}`} aria-labelledby="donde">
      <div>
        <h2 id="donde">Dónde estamos</h2>
        <div className={s.place}>
          <p className={s.strong}>{site.address.locality}, {site.address.district}, {site.address.province}</p>
          <p className={s.muted}>{site.address.directions}</p>
          {c && (
            <DirectionsSheet coordinates={c} address={`${site.name} · ${site.address.full}`} triggerLabel="Cómo llegar" triggerClassName={`${s.btn} ${s.solid}`}>
              <RouteIcon />
            </DirectionsSheet>
          )}
        </div>
      </div>
      {c ? (
        <div className={`${s.mapShell} ${s.reveal}`}>
        <div className={s.mapBox}>
          <iframe
            title={`Mapa con la ubicación de ${site.name}`}
            src={osmEmbedUrl(c)}
            loading="lazy"
            referrerPolicy="no-referrer"
            tabIndex={-1}
          />
          <MapTap className={s.mapTap}>
            <span className={s.mapChip}><PinIcon /> Cómo llegar</span>
          </MapTap>
        </div>
        </div>
      ) : (
        <p className={s.muted}>{PLACEHOLDER} Mapa pendiente de las coordenadas del local.</p>
      )}
    </section>
  );
}
