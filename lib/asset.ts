/** Ruta de un archivo de /public respetando la subruta de GitHub Pages (next/image no la añade en exportación estática). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
