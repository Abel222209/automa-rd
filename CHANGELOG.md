# Changelog — Automatiza RD

## [2026-12-20 UTC / 2026-12-19 RD] — Seguridad, rendimiento, CI y cache-busting (`c1d6e58`, PRs #23–#27)

### Fusionado en `main` (5/5 PRs) y desplegado en producción (`https://automatizard.com/`)
- **#23** (`9528be4`, `sec/sri-gsap-cdn`): SRI SHA-384, `crossorigin="anonymous"` y `referrerpolicy="no-referrer"` en scripts CDN de GSAP (`gsap.min.js` y `ScrollTrigger.min.js`) en las 23 páginas.
- **#24** (`31cd759`, `sec/remove-innerhtml-script-js`): eliminados los 7 usos de `innerHTML` y añadido `noreferrer` en `script.js` (`51,883` → `53,450` bytes; `innerHTML=0`, `noreferrer=3`).
- **#26** (`dbb32df`, `perf/optimize-nav-logo`): logo de navegación/pie optimizado `assets/logo-automatiza-rd-nav-192.png` (`192×108`, `12,031` bytes, −97.1%) y `fetchpriority="high"` en header en las 23 páginas.
- **#27** (`b10b923`, `chore/validate-site-ci`): compatibilidad Windows/UTF-8 en `scripts/validate_site.py` + workflow GitHub Actions `Validar sitio` (`.github/workflows/validate-site.yml`).
- **#25** (`c1d6e58`, `perf/cache-bust-post-stitch`; resolución de conflicto en `50925d7`): mergeado `origin/main` (`b10b923`) conservando #23/#24/#26/#27 y actualizado cache-busting `?v=20261218-m17` → `?v=20261219-s1` en **232 referencias** (23 páginas, `0` referencias `m17` restantes).

### Despliegues y verificación en vivo
- **Despliegue intermedio `b10b923`:** respaldo `~/backups-automatiza/pre-20261220-b10b923.tgz` (`1.2M`), `DEPLOY_OK`. Detectó que Cloudflare seguía sirviendo el `script.js` anterior (`51,883` B, `innerHTML=7`, `CF=HIT`) bajo `?v=20261218-m17` (`max-age=604800`).
- **Despliegue final `c1d6e58`:** respaldo `~/backups-automatiza/pre-20261220-c1d6e58.tgz` (`1.2M`), `python3 scripts/validate_site.py` en servidor (`23 páginas revisadas; 0 problemas`), `.cpanel.yml` ejecutado sin borrar extras (`DEPLOY_OK`), `.htaccess` (1,522 B) y `.ftpquota` (10 B) intactos.
- **Evidencia en vivo:**
  - `/`, `/agencia-automatizacion-ia-rd/`, `/cuanto-cuesta-chatbot-whatsapp-rd/`, `/automatizacion-de-procesos-rd/`: HTTP 200, `Last-Modified: Sun, 20 Dec 2026 00:51:00 GMT`, solo `?v=20261219-s1` (`m17=0`), `SRI=True`, `logo-nav-192x2=True`, `fetchpriority="high"`.
  - `/script.js?v=20261219-s1`: HTTP 200 · `53,450` B · `innerHTML=0` · `noreferrer=3` · `quote_form_submit`/`phone_click`/`whatsapp_click` activos.
  - `/styles.css?v=20261219-s1`: HTTP 200 · `86,540` B · `/assets/logo-automatiza-rd-nav-192.png?v=20261219-s1`: HTTP 200 · `12,031` B.
  - Hashes SRI SHA-384 de GSAP y ScrollTrigger verificados (`SRI MATCH=True`) contra `cdn.jsdelivr.net`.
  - SEO (`title`, `description`, `canonical`, OG), teléfono `(849) 802-8229` (`8498028229`), correo `automatizardrd@gmail.com`, instalación gratis + membresía + cancelación + IA local, `Botmaker=0`, sin precios inventados (solo `$0` en `/`), `/sitemap.xml` (23 `<loc>`, sin `llms`) y `/robots.txt` (887 B) verificados.
- **CI GitHub Actions (`Validar sitio`):** en verde para `c9f3a2d`, `b10b923`, `50925d7` y `c1d6e58`.

## [2026-12-19] — Verificación de producción post-Stitch (`bb11657`) y auditoría

### Verificado en `main` y producción (`https://automatizard.com/`)
- Confirmados los **8/8 PRs de accesibilidad Stitch** fusionados en `main` (ancestros de `5b2cf96`): `#15` (`6156411`), `#16` (`5110c42`), `#17` (`7b3b14d`), `#18` (`dfcdd5b`), `#19` (`bb11657`), `#20` (`47d7f1c`), `#21` (`7e72943`) y `#22` (`f43a4ef`).
- Producción verificada en vivo con `Last-Modified: Sat, 19 Dec 2026 18:57:48 GMT` y coincidencia byte-por-byte (LF) en `/`, `/agencia-automatizacion-ia-rd/`, `/cuanto-cuesta-chatbot-whatsapp-rd/`, `/styles.css`, `/script.js`, `/consola.js`, `/consola.css`, `/depth.css` y logo principal.
- `/sitemap.xml` activo con 23 `<loc>` y sin `llms.txt`/`llms-full.txt`; `script.js` en vivo conserva `quote_form_submit`, `phone_click` y `whatsapp_click`.
- `scripts/validate_site.py`: **23 páginas revisadas; 0 problemas** (en Windows requirió normalización `os.sep` → `/` y UTF-8, corregido en PR #27).
- Reglas comerciales y de marca intactas: instalación gratis (`$0`) + membresía mensual, sin precios inventados, cancelación aprobada, IA local, teléfono `(849) 802-8229` (`8498028229`), correo `automatizardrd@gmail.com`, `sameAs` unificado con 6 perfiles (sin Clutch/Facebook/GoodFirms), 0 términos prohibidos.

### Propuesto en PRs separados (histórico — todos ya fusionados y desplegados en `c1d6e58`)
- **PR #23** — Seguridad: SRI SHA-384, `crossorigin="anonymous"` y `referrerpolicy="no-referrer"` en scripts CDN de GSAP (`9528be4`).
- **PR #24** — Seguridad: eliminar los 7 usos de `innerHTML` y endurecer `rel="noopener noreferrer"` en `script.js` (`31cd759`).
- **PR #25** — Rendimiento: actualizar cache-busting `?v=20261218-m17` → `?v=20261219-s1` en las 23 páginas (`c1d6e58`).
- **PR #26** — Rendimiento: logo de navegación/pie `192×108` RGBA (`420,102` → `12,031` bytes, −97.1%) + `fetchpriority="high"` en header (`dbb32df`).
- **PR #27** — Calidad/CI: compatibilidad Windows/UTF-8 en `scripts/validate_site.py` + workflow GitHub Actions (`b10b923`).

### Pendientes de decisión (no aplicados)
- Cabeceras HTTP faltantes en producción: `Strict-Transport-Security` (HSTS) y `Content-Security-Policy` (CSP, sugerido iniciar en `Report-Only` desde Cloudflare o LiteSpeed).
- Evaluación de carga de GSAP en subpáginas, fuentes no bloqueantes y protección de rama `main` en GitHub (ya con check `Validar sitio` disponible para requerirse).