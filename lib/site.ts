/**
 * Datos del negocio. Todo lo que aún no tenemos es `null` o lleva el prefijo [PLACEHOLDER].
 * No inventar datos: el resumen de pendientes está en docs/PENDIENTES.md.
 */
export const PLACEHOLDER = "[PLACEHOLDER]";

export const site = {
  name: "Lugo's Market",
  shortName: "Lugo's Market",
  slogan: "Piensa en ti",
  locale: "es-CR",
  /** URL pública; se fija cuando haya dominio. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lugos-market.netlify.app") as string | null,
  phone: { display: "8394-0949", e164: "+50683940949", whatsapp: true },
  email: "lugosmarket@gmail.com",
  address: {
    full: "San Rafael, Oreamuno, Cartago",
    locality: "San Rafael",
    district: "Oreamuno",
    province: "Cartago",
    country: "CR",
    directions: "100 m sur de la Municipalidad de San Rafael",
  },
  /** Coordenadas dadas por el desarrollador (9.868466, -83.903870). */
  coordinates: { lat: 9.868466, lng: -83.90387 } as { lat: number; lng: number } | null,
  /** Horario: pendiente de la familia. */
  /** Horario de atención. `opens`/`closes` en formato 24 h (los usa Google). */
  hours: [
    { label: "Lunes a sábado", time: "7 a. m. a 7 p. m.", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:00", closes: "19:00" },
    { label: "Domingos", time: "8 a. m. a 1 p. m.", days: ["Sunday"], opens: "08:00", closes: "13:00" },
  ],
  social: {
    facebook: "https://www.facebook.com/share/1DBAXuZcaf/",
    instagram: null as string | null,
    tiktok: null as string | null,
  },
  /** Borrador: lo debe revisar la familia antes de publicar. */
  /** Texto corto para buscadores y redes (solo datos confirmados). */
  metaDescription:
    "Minisúper en San Rafael de Oreamuno, Cartago. Refrescos, helados, abarrotes y más. Llama o escribe al 8394-0949.",
  description: "Lugo's Market es tu minisúper en San Rafael de Oreamuno. Aquí encuentras refrescos, helados, abarrotes y otros productos para el día a día, cerca de tu casa.",
  /** Si es true se abre a buscadores (robots y sitemap). Ya publicado. */
  indexable: true,
  categories: ["Refrescos", "Helados", "Abarrotes"],
} as const;

export const whatsappUrl = `https://wa.me/${site.phone.e164.replace("+", "")}`;
export const telUrl = `tel:${site.phone.e164}`;
export const mailUrl = `mailto:${site.email}`;
