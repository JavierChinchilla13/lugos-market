import { describe, expect, it } from "vitest";
import { appleMapsUrl, googleMapsUrl, osmEmbedUrl, wazeUrl } from "../lib/maps";
import { localBusinessJsonLd } from "../lib/jsonld";
import { mailUrl, site, telUrl, whatsappUrl } from "../lib/site";

const c = { lat: 9.868466, lng: -83.90387 };

describe("enlaces de mapa", () => {
  it("Waze, Google Maps y Apple Maps apuntan a las coordenadas exactas", () => {
    expect(wazeUrl(c)).toBe("https://waze.com/ul?ll=9.868466,-83.903870&navigate=yes");
    expect(googleMapsUrl(c)).toBe("https://www.google.com/maps/dir/?api=1&destination=9.868466,-83.903870");
    expect(appleMapsUrl(c)).toBe("https://maps.apple.com/?daddr=9.868466,-83.903870&dirflg=d");
  });
  it("el mapa embebido es de OpenStreetMap y marca el local", () => {
    const u = new URL(osmEmbedUrl(c));
    expect(u.origin).toBe("https://www.openstreetmap.org");
    expect(u.searchParams.get("marker")).toBe("9.868466,-83.903870");
    const [w, s, e, n] = (u.searchParams.get("bbox") ?? "").split(",").map(Number) as [number, number, number, number];
    expect(w).toBeLessThan(c.lng);
    expect(e).toBeGreaterThan(c.lng);
    expect(s).toBeLessThan(c.lat);
    expect(n).toBeGreaterThan(c.lat);
  });
  it("las coordenadas del sitio están en Cartago, Costa Rica", () => {
    expect(site.coordinates?.lat).toBeGreaterThan(9.7);
    expect(site.coordinates?.lat).toBeLessThan(10.0);
    expect(site.coordinates?.lng).toBeLessThan(-83.7);
    expect(site.coordinates?.lng).toBeGreaterThan(-84.1);
  });
});

describe("enlaces de contacto", () => {
  it("teléfono, WhatsApp y correo", () => {
    expect(telUrl).toBe("tel:+50683940949");
    expect(whatsappUrl).toBe("https://wa.me/50683940949");
    expect(mailUrl).toBe("mailto:lugosmarket@gmail.com");
  });
});

describe("datos estructurados", () => {
  it("GroceryStore con teléfono, dirección y geo; con el horario real", () => {
    const j = localBusinessJsonLd() as Record<string, unknown>;
    expect(j["@type"]).toBe("GroceryStore");
    expect(j.telephone).toBe("+50683940949");
    expect(j.geo).toMatchObject({ latitude: 9.868466, longitude: -83.90387 });
    expect(j.openingHoursSpecification).toMatchObject([
      { opens: "07:00", closes: "19:00" },
      { dayOfWeek: ["Sunday"], opens: "08:00", closes: "13:00" },
    ]);
    expect(j).not.toHaveProperty("aggregateRating");
    expect(j.sameAs).toEqual([site.social.facebook]);
  });
});
