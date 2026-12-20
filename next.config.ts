import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en una subruta (/lugos-market). Con dominio propio, BASE_PATH queda vacío.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export", // sitio estático: se publica la carpeta `out`
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true }, // la exportación estática no tiene optimizador de imágenes
  poweredByHeader: false,
};

export default config;
