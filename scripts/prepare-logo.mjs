// Quita el fondo blanco del logo (color a transparencia) y recorta el teléfono inferior.
import sharp from "sharp";

const src = "assets-source/logo-original.png";
const CROP_BOTTOM = 560; // altura útil: sin la línea de teléfono del original
const { data, info } = await sharp(src)
  .extract({ left: 0, top: 0, width: 760, height: CROP_BOTTOM })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  // alpha = cuánto se aleja del blanco; color recuperado quitando la mezcla con blanco
  const a = Math.max(255 - r, 255 - g, 255 - b) / 255;
  if (a < 0.03) { data[i + 3] = 0; continue; }
  data[i] = Math.round(Math.min(255, Math.max(0, (r - 255 * (1 - a)) / a)));
  data[i + 1] = Math.round(Math.min(255, Math.max(0, (g - 255 * (1 - a)) / a)));
  data[i + 2] = Math.round(Math.min(255, Math.max(0, (b - 255 * (1 - a)) / a)));
  data[i + 3] = Math.round(a * 255);
}

const base = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).trim();
await base.clone().png({ compressionLevel: 9 }).toFile("assets-source/logo-transparente.png");
await base.clone().webp({ quality: 90, alphaQuality: 100 }).toFile("assets-source/logo-transparente.webp");
// Misma versión sobre fondo oscuro para comprobar el resultado a ojo
await base.clone().flatten({ background: "#14140f" }).png().toFile("assets-source/_preview-logo-oscuro.png");
await base.clone().flatten({ background: "#ffffff" }).png().toFile("assets-source/_preview-logo-claro.png");
console.log("logo listo", (await sharp("assets-source/logo-transparente.png").metadata()).width, (await sharp("assets-source/logo-transparente.png").metadata()).height);

// Variante para tema oscuro: aclara los tonos oliva y gris; el ámbar y el rojo casi no cambian.
const dark = Buffer.from(data);
for (let i = 0; i < dark.length; i += 4) {
  if (dark[i + 3] === 0) continue;
  const r = dark[i], g = dark[i + 1], b = dark[i + 2];
  const warm = Math.min(1, Math.max(0, ((r - g) / 255) * 2.2));
  const k = 0.62 * (1 - warm) + 0.38 * Math.max(0, (warm - 0.6) / 0.4);
  dark[i] = Math.round(r + (255 - r) * k);
  dark[i + 1] = Math.round(g + (255 - g) * k);
  dark[i + 2] = Math.round(b + (255 - b) * k * 0.7);
}
const darkImg = sharp(dark, { raw: { width: info.width, height: info.height, channels: 4 } }).trim();
await darkImg.clone().png({ compressionLevel: 9 }).toFile("public/img/logo-dark.png");
await darkImg.clone().webp({ quality: 90, alphaQuality: 100 }).toFile("public/img/logo-dark.webp");
await darkImg.clone().flatten({ background: "#14130c" }).png().toFile("assets-source/_preview-logo-dark-variant.png");
