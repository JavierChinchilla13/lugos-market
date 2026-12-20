# Cómo publicar (Cloudflare Pages) — lo hace el desarrollador

Nada de esto se ha hecho. Requiere cuenta de Cloudflare y, para el dominio, acceso al registrador.

1. En Cloudflare → Workers & Pages → Create → Pages → conectar el repositorio de GitHub `lugos-market`.
2. Build command: `npm run build`. Output directory: `out`. Node 22 o superior.
3. Variable de entorno de producción: `NEXT_PUBLIC_SITE_URL=https://<dominio>` (sin barra final).
4. En `lib/site.ts` poner `indexable: true` (abre `robots`, `sitemap` y quita `noindex`). Solo cuando la familia apruebe todo.
5. Dominio: Pages → Custom domains → Set up a domain. Si el dominio está en Cloudflare se enlaza solo; si no, crear el CNAME que indique Cloudflare en el registrador.
6. Las cabeceras de seguridad (CSP, etc.) salen de `public/_headers`; comprobar con `curl -I` tras publicar.
7. Con el sitio publicado: probar los enlaces de Waze/Google/Apple desde un celular y validar los datos estructurados con la prueba de resultados enriquecidos de Google.

Antes de publicar revisar `docs/PENDIENTES.md`: no debe quedar ningún `[PLACEHOLDER]` visible.

---

## Alternativa: GitHub Pages (con la dirección github.io)

Ya está preparado en el repositorio: `.github/workflows/pages.yml` compila y publica en cada `git push` a `main`, con `BASE_PATH=/lugos-market` y `NEXT_PUBLIC_SITE_URL=https://javierchinchilla13.github.io/lugos-market`.

Pasos manuales (solo en GitHub, una vez):
1. Repositorio → **Settings** → **Pages**.
2. En **Build and deployment → Source** elegir **GitHub Actions**.
3. Ir a la pestaña **Actions**, abrir «Publicar en GitHub Pages» y, si hace falta, **Run workflow**.
4. El enlace queda en el trabajo `deploy`: `https://javierchinchilla13.github.io/lugos-market/`.

Limitaciones frente a Cloudflare Pages:
- GitHub Pages no lee `public/_headers`: no hay CSP ni las demás cabeceras.
- `robots.txt` y `sitemap.xml` quedan en una subruta y los buscadores los ignoran (el sitio sigue en `noindex` hasta poner `indexable: true`).
- Con un dominio propio se quita `BASE_PATH` del flujo y se ajusta `NEXT_PUBLIC_SITE_URL`.
