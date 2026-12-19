import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export", // sitio estático: se publica la carpeta `out`
  trailingSlash: true,
  images: { unoptimized: true }, // la exportación estática no tiene optimizador de imágenes
  poweredByHeader: false,
};

export default config;
