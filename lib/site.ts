/**
 * Datos del negocio. Todo lo que aún no tenemos es `null` o lleva el prefijo [PLACEHOLDER].
 * No inventar datos: el resumen de pendientes está en docs/PENDIENTES.md.
 */
export const PLACEHOLDER = "[PLACEHOLDER]";

export const site = {
  name: "Minisúper Lugo's Market",
  shortName: "Lugo's Market",
  slogan: "Piensa en ti",
  locale: "es-CR",
  /** URL pública; se fija cuando haya dominio. */
  url: null as string | null,
  phone: { display: "8394-0949", e164: "+50683940949", whatsapp: true },
  email: "lugov9271@gmail.com",
  address: {
    locality: "San Rafael",
    district: "Oreamuno",
    province: "Cartago",
    country: "CR",
    directions: "100 m sur de la Municipalidad de San Rafael",
  },
  /** Coordenadas dadas por el desarrollador (9.868466, -83.903870). */
  coordinates: { lat: 9.868466, lng: -83.90387 } as { lat: number; lng: number } | null,
  /** Horario: pendiente de la familia. */
  hours: null as string | null,
  social: {
    facebook: "https://www.facebook.com/share/1DBAXuZcaf/",
    instagram: null as string | null,
    tiktok: null as string | null,
  },
  /** Borrador: lo debe revisar la familia antes de publicar. */
  description: `${PLACEHOLDER} Borrador: minisúper de barrio en San Rafael de Oreamuno. Refrescos, helados, abarrotes y más.`,
  categories: ["Refrescos", "Helados", "Abarrotes"],
} as const;

export const whatsappUrl = `https://wa.me/${site.phone.e164.replace("+", "")}`;
export const telUrl = `tel:${site.phone.e164}`;
export const mailUrl = `mailto:${site.email}`;
