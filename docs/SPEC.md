# Spec — Sitio de Minisúper Lugo's Market

**Objetivo:** página publicitaria de una sola página, mobile-first (360–430 px primero), para que la gente encuentre el minisúper, lo ubique y lo contacte.

## Alcance
1. Portada con logo y nombre.
2. Descripción y qué venden (refrescos, helados, abarrotes). Texto borrador; lo revisa la familia.
3. Mapa (OpenStreetMap embebido) y «Cómo llegar» con hoja inferior: Waze, Google Maps, Apple Maps, con enlaces profundos a coordenadas exactas (salen del pin que dé el desarrollador).
4. Redes: Facebook (resto cuando existan).
4b. El local: fotos de la fachada y del interior, autorizadas por la familia.
5. Contacto: Llamar (`tel:`), WhatsApp (`wa.me`), Escribir (`mailto:`), dirección con señas, horario cuando exista. Sin formulario.

## Fuera de alcance
Formulario, analítica, backend, base de datos, tienda en línea. Si algún día se añaden, se avisa antes por privacidad.

## Decisiones
- Next.js App Router + TypeScript, exportación estática (`out/`), CSS con variables (tokens) y CSS Modules, sin Tailwind.
- Mapa: OpenStreetMap iframe (sin clave ni facturación). `frame-src` de la CSP solo admite ese dominio.
- Hosting: Cloudflare Pages (gratis, uso comercial permitido). Cabeceras en `public/_headers`.
- Tema claro/oscuro: solo según la preferencia del dispositivo (`prefers-color-scheme`), sin interruptor ni script: no hay parpadeo.
- Navegación: pestañas arriba en pantallas grandes; menú lateral con hamburguesa en celular; cada opción lleva a su sección (Inicio, Qué vendemos, Ubicación, Contacto).
- Identidad: verde profundo, rojo y amarillo de los carteles de la familia, con el logo en un óvalo; tipografía Bricolage Grotesque (títulos) e Instrument Sans (texto).
- Movimiento mínimo; respeta `prefers-reduced-motion`.
- Sitio cerrado a buscadores (`noindex` y `robots.txt` con `Disallow`) hasta publicar.

## Criterios de aceptación
- Sin datos inventados: lo que falta es `[PLACEHOLDER]` y está en `docs/PENDIENTES.md`.
- Zonas táctiles ≥ 44 px, foco visible, contraste AA, textos alternativos.
- Sin claves ni secretos en el repositorio.
- Lighthouse y revisión final una sola vez, al terminar.

## Etapas
1. Spec y andamiaje · 2. Tokens, tema y tipografía · 3. Portada y descripción · 4. Mapa y hoja inferior · 5. Contacto y redes · 6. SEO · 7. Seguridad y revisión de diseño · 8. Cierre (pruebas, Lighthouse, revisión, production-readiness).
