# Changelog — Automatiza RD

## [2026-12-19] — Verificación de producción post-Stitch (`bb11657`) y auditoría

### Verificado en `main` y producción (`https://automatizard.com/`)
- Confirmados los **8/8 PRs de accesibilidad Stitch** fusionados en `main` (ancestros de `5b2cf96`): `#15` (`6156411`), `#16` (`5110c42`), `#17` (`7b3b14d`), `#18` (`dfcdd5b`), `#19` (`bb11657`), `#20` (`47d7f1c`), `#21` (`7e72943`) y `#22` (`f43a4ef`).
- Producción verificada en vivo con `Last-Modified: Sat, 19 Dec 2026 18:57:48 GMT` y coincidencia byte-por-byte (LF) en `/`, `/agencia-automatizacion-ia-rd/`, `/cuanto-cuesta-chatbot-whatsapp-rd/`, `/styles.css`, `/script.js`, `/consola.js`, `/consola.css`, `/depth.css` y logo principal.
- `/sitemap.xml` activo con 23 `<loc>` y sin `llms.txt`/`llms-full.txt`; `script.js` en vivo conserva `quote_form_submit`, `phone_click` y `whatsapp_click`.
- `scripts/validate_site.py`: **23 páginas revisadas; 0 problemas** (en Windows requirió normalización `os.sep` → `/` y UTF-8, corregido en PR #27).
- Reglas comerciales y de marca intactas: instalación gratis (`$0`) + membresía mensual, sin precios inventados, cancelación aprobada, IA local, teléfono `(849) 802-8229` (`8498028229`), correo `automatizardrd@gmail.com`, `sameAs` unificado con 6 perfiles (sin Clutch/Facebook/GoodFirms), 0 términos prohibidos.

### Propuesto en PRs separados (pendientes de aprobación Abby/Abel; NO fusionados ni desplegados)
- **PR #23** — Seguridad: SRI SHA-384, `crossorigin="anonymous"` y `referrerpolicy="no-referrer"` en scripts CDN de GSAP.
- **PR #24** — Seguridad: eliminar los 7 usos de `innerHTML` y endurecer `rel="noopener noreferrer"` en `script.js`.
- **PR #25** — Rendimiento: actualizar cache-busting `?v=20261218-m17` → `?v=20261219-s1` en las 23 páginas.
- **PR #26** — Rendimiento: logo de navegación/pie `192×108` RGBA (`420,102` → `12,031` bytes, −97.1%) + `fetchpriority="high"` en header.
- **PR #27** — Calidad/CI: compatibilidad Windows/UTF-8 en `scripts/validate_site.py` + workflow GitHub Actions.

### Pendientes de decisión (no aplicados)
- Cabeceras HTTP faltantes en producción: `Strict-Transport-Security` (HSTS) y `Content-Security-Policy` (CSP, sugerido iniciar en `Report-Only` desde Cloudflare o LiteSpeed).
- Evaluación de carga de GSAP en subpáginas, fuentes no bloqueantes y protección de rama `main` en GitHub.