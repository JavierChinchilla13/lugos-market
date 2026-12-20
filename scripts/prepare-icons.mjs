// Genera iconos e imagen para redes a partir del logo sin fondo.
import sharp from "sharp";

const BG = "#fbf9f3";
const logo = "assets-source/logo-transparente.png";

async function onCanvas(w, h, logoW, out) {
  const l = await sharp(logo).resize({ width: logoW }).toBuffer();
  await sharp({ create: { width: w, height: h, channels: 4, background: BG } })
    .composite([{ input: l, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(out);
}
await onCanvas(512, 512, 440, "app/icon.png");
await onCanvas(180, 180, 150, "app/apple-icon.png");
await onCanvas(1200, 630, 820, "public/og.png");
console.log("iconos listos");
