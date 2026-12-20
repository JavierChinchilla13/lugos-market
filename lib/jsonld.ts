import { site } from "./site";

/** Datos estructurados GroceryStore. Solo incluye lo que sabemos (nada de horario ni valoraciones inventados). */
export function localBusinessJsonLd() {
  const sameAs = Object.values(site.social).filter((v): v is string => typeof v === "string");
  return {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: site.name,
    slogan: site.slogan,
    telephone: site.phone.e164,
    email: site.email,
    ...(site.url ? { url: site.url } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.directions,
      addressLocality: site.address.locality,
      addressRegion: site.address.province,
      addressCountry: site.address.country,
    },
    ...(site.coordinates
      ? { geo: { "@type": "GeoCoordinates", latitude: site.coordinates.lat, longitude: site.coordinates.lng } }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
