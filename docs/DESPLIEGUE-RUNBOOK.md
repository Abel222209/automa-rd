# RUNBOOK DE DESPLIEGUE — SOL CARIBE Y AUTOMATIZA RD

## Reglas generales
- No overages ni pagos.
- No tokens pegados en chat.
- Spaceship MCP 401 = reconectar API key/secret nuevos por interfaz segura y reiniciar Antigravity.
- cPanel `server4.shared.spaceship.host:2083` puede rechazar desde nube; desde la PC de Abel debe abrir.
- Verificar producción con `Last-Modified` + marca concreta + precios/NAP/marca.
- **Sol Caribe:** precios RD$580,000 / RD$385,000, teléfono (849) 802-8229, Pytes; no cambiar horario jueves/festivo sin Abel; no inventar garantías/stock/plazos/CODIA/Ley57-07/casos/financiamiento.
- **Automatiza:** instalación gratis + membresía mensual, sin precios inventados, IA local, no bancos socios ni cifras de competencia.

## Automatiza RD
- Repo: `Abel222209/automa-rd`, rama `main`.
- Docroot: `/home/znsmexueor/automatizard.com` — **NO `public_html`**.
- Comando en Terminal cPanel:

```bash
R=$HOME/repositories/automa-rd; { [ -d "$R/.git" ] && git -C "$R" fetch -q origin main && git -C "$R" reset -q --hard origin/main || git clone -q -b main https://github.com/Abel222209/automa-rd.git "$R"; } && cd "$R" && git log --oneline -1 && grep -E '^[[:space:]]+- ' .cpanel.yml | sed -E 's/^[[:space:]]+- //' | bash -e -c "$(cat)" && echo DEPLOY_OK
```

- Verificar: commit, `DEPLOY_OK`, agencia 200, costo sin Botmaker, sitemap sin llms, `script.js` con `quote_form_submit`/`phone_click`; luego sitemap en GSC/Bing, indexación de agencia, IndexNow.

## Sol Caribe
- Repo: `Abel222209/solcaribe-web`.
- Docroot: `~/solcariberd.com`. Clon en servidor: `~/solcaribe-web-clone`, deploy key `solcariberd-server4-deploy`.
- Flujo: rama → push → respaldo fuera de la raíz web → actualizar clon en cPanel Terminal → copiar solo archivos web sin borrar extras y excluir kits marcados → verificar producción: redirecciones, anclas, cero textos retirados, precios, teléfono, Pytes, JSON-LD, sitemap.

## Si bloquea
- Una línea con: intento, error exacto y qué falta de Abel.
- No reintentar igual en nube si es 2083/401.
## Notas Automatiza RD (19–20-dic-2026)
- Terminal cPanel en server4 (o MCP `spaceship-hosting` con rutas absolutas `/home/znsmexueor/...`); repo en `~/repositories/automa-rd`; docroot `/home/znsmexueor/automatizard.com` (no `public_html`).
- **Pasos recomendados:**
  1. Respaldo fuera del docroot: `tar -czf ~/backups-automatiza/pre-YYYYMMDD-<sha>.tgz -C ~ automatizard.com`.
  2. Actualizar clon: `git -C ~/repositories/automa-rd fetch origin main && git -C ~/repositories/automa-rd reset --hard origin/main`.
  3. Validar antes de copiar: `python3 scripts/validate_site.py` (debe reportar `23 páginas revisadas; 0 problemas`).
  4. Copiar solo archivos del repo sin borrar extras (preserva `.htaccess`, `.ftpquota`, etc.): `grep -E '^[[:space:]]+- ' .cpanel.yml | sed -E 's/^[[:space:]]+- //' | tr -d '\r' | bash -e && echo DEPLOY_OK`.
  5. Verificar `cmp -s` repo vs docroot (`index.html`, `script.js`, assets tocados) + `Last-Modified` en vivo + marca concreta del cambio.
- **Caché de Cloudflare:** los activos JS/CSS/PNG se sirven con `Cache-Control: public, max-age=604800`. Al modificar `script.js`, `styles.css` u otro activo existente, actualizar el query `?v=` en las 23 páginas HTML (o purgar caché en Cloudflare) para evitar servir la versión cacheada anterior. Versión de activos en vivo: `?v=20261219-s1` (sin cambios de JS/CSS/PNG desde `c1d6e58` hasta `109a399`). Nota: las sesiones sin MCP/token de Cloudflare no pueden ejecutar purga manual global.
- **Git en Windows:** evitar `git fetch origin` sin rama si el repo tiene ramas pesadas de assets (ej. `stitch/pr-assets`); usar `git fetch origin main` o `git fetch origin <rama> main` con `GIT_TERMINAL_PROMPT=0`.
- **Estado producción actual (20-dic-2026):** **`109a399`** (`109a399062ae3a21e24d10455779b2d0e19f10c4`, merge PR #32 con PRs #28–#32, desplegado `2026-12-20T11:13:35Z` / `07:13:35 -04:00` RD), respaldo `~/backups-automatiza/pre-20261220-109a399.tgz` (`1.2M`), `DEPLOY_OK`, `CMP_OK` (13 archivos), CI `Validar sitio` en verde (`50617225129`). Verificado en vivo: 23/23 URLs HTTP 200, `Last-Modified: Sun, 20 Dec 2026 11:13:35 GMT`, `llms.txt`/`llms-full.txt` idénticos a `109a399` (23/23 URLs), `0` `#service` ni `@id` internos colgados globales, `#organization` consistente en `/`, Santiago y datos-clave (16 propiedades compartidas idénticas), `sitemap.xml` (23 `<loc>`, sin `llms*.txt`), `robots.txt` (`887` B), `/script.js?v=20261219-s1` (`53,450` B, `innerHTML=0`), logo `logo-automatiza-rd-nav-192.png` (`12,031` B, `fetchpriority="high"`), SRI SHA-384 verificado contra `cdn.jsdelivr.net`, `/home/znsmexueor/lscache` vacío.
- **Docs vs producción:** los commits exclusivos de documentación (`CHANGELOG.md`, `docs/`) posteriores a `109a399` **no** se redespliegan a producción porque `.cpanel.yml` no los copia.
- **Reglas de datos y cancelación:**
  - Modelo comercial: instalación gratis (`$0`) + membresía mensual por proyecto activo (sin precios fijos ni tarifas inventadas).
  - NAP: `Automatiza RD`, Santiago de los Caballeros, RD, `(849) 802-8229` / `+1 (849) 802-8229` (`https://wa.me/18498028229`), `automatizardrd@gmail.com`, `https://automatizard.com/`.
  - `sameAs` activos (6): LinkedIn, Instagram, YouTube, GitHub, Crunchbase, Sortlist. Pausados: Clutch, Facebook, GoodFirms.
  - Prohibidos: `Botmaker`, `SendPulse`, `Avify`, `Revista Mercado`, `GoodFirms`, `Clutch.co`, `30 días`/`preaviso`, bancos socios o cifras de competencia, reseñas ficticias (`Review`/`AggregateRating`), cursos/capacitaciones, decir que Automatiza RD es proveedor certificado e-CF.
  - Cancelación decidida por Abel: código, cuentas y datos quedan del cliente; la IA local deja de estar incluida; la IA externa la paga el cliente. Sin permanencia, penalidades, avisos, soporte ni migración post-cancelación (nunca 30 días), escribiendo `CANCELAR` por WhatsApp. **Pendiente P0:** `109a399` solo publica la propiedad de código/cuentas/datos y la baja de IA local/pago de IA externa; aún no incluye las frases literales `CANCELAR` / sin permanencia / sin penalidades / sin avisos (y `'sin permanencia'` sigue en `BAN` en `scripts/validate_site.py`).
  - Detalle de cierre y pendientes: `docs/HANDOFF-2026-12-20.md`.
