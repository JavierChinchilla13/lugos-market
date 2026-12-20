export type Coordinates = { lat: number; lng: number };

const n = (v: number) => v.toFixed(6);

/** Enlaces profundos a las coordenadas exactas del local. */
export function wazeUrl({ lat, lng }: Coordinates) {
  return `https://waze.com/ul?ll=${n(lat)},${n(lng)}&navigate=yes`;
}
export function googleMapsUrl({ lat, lng }: Coordinates) {
  return `https://www.google.com/maps/dir/?api=1&destination=${n(lat)},${n(lng)}`;
}
export function appleMapsUrl({ lat, lng }: Coordinates) {
  return `https://maps.apple.com/?daddr=${n(lat)},${n(lng)}&dirflg=d`;
}

/** Mapa embebido de OpenStreetMap (sin clave ni facturación) con marcador en el local. */
export function osmEmbedUrl({ lat, lng }: Coordinates, delta = 0.0035) {
  const bbox = [lng - delta, lat - delta * 0.7, lng + delta, lat + delta * 0.7].map(n).join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${n(lat)},${n(lng)}`;
}
