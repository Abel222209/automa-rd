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
- **Caché de Cloudflare:** los activos JS/CSS/PNG se sirven con `Cache-Control: public, max-age=604800`. Al modificar `script.js`, `styles.css`, `consola.js`, `consola.css` u otro activo existente, actualizar el query `?v=` en las páginas HTML afectadas (o purgar caché en Cloudflare) para evitar servir la versión cacheada anterior. Versión de activos en vivo: `?v=20261220-s2` en `script.js`/`consola.js`/`consola.css` (`839547d`), `?v=20261219-s1` en `styles.css`/`depth.js`/logo. Nota: las sesiones sin MCP/token de Cloudflare no pueden ejecutar purga manual global.
- **Git en Windows:** evitar `git fetch origin` sin rama si el repo tiene ramas pesadas de assets (ej. `stitch/pr-assets`); usar `git fetch origin main` o `git fetch origin <rama> main` con `GIT_TERMINAL_PROMPT=0`.
- **Estado producción actual (21-dic-2026):** **`881aa98`** (`881aa9828660d67bff15d7cd4d2f0b7a3f20191f`, merge **PR #40** — Fase 1 posicionamiento: desambiguación no-domótica, área de servicio SAB y schema/llms — desplegado **`2026-12-21T23:02:54Z` / `19:02:54 -04:00` AST RD**), respaldo `~/backups-automatiza/pre-20261221-881aa98.tgz` (`1.2M`), `DEPLOY_OK`, `CMP_OK_COUNT=10/10`, `.htaccess` y `.ftpquota` preservados, CI `Validar sitio` en verde (`50919604601`). Verificado en vivo: `/llms.txt` (`13,272 B`), `/llms-full.txt` (`22,456 B`), `/sitemap.xml` (`4,470 B`, `4` `<lastmod>2026-12-21</lastmod>`) y `/robots.txt` (`887 B`) con `exact_881aa98=True`; las 4 HTML actualizadas (`/`, `/agencia-automatizacion-ia-rd/`, `/agencia-automatizacion-santiago/`, `/datos-clave-automatiza-rd/`) HTTP `200`, `CF=DYNAMIC`, `LM=Mon, 21 Dec 2026 23:02:53–54 GMT`, marcas Fase 1 activas (`+367 B` solo por beacon CF); `#organization` con **17 propiedades compartidas idénticas** (`disambiguatingDescription` + `Región del Cibao`, `0` `streetAddress`/`postalCode`/`hasMap`). *(Despliegues previos del 20-dic: `839547d` a las `16:53:15Z`, `a71ce83` a las `14:40:51Z`, `f0a846a` a las `13:14:10Z`, `109a399` a las `11:13:35Z`.)*
- **Docs vs producción:** los commits exclusivos de documentación (`CHANGELOG.md`, `docs/`) posteriores a `881aa98` **no** se redespliegan a producción porque `.cpanel.yml` no los copia.
- **Reglas de datos y cancelación:**
  - Modelo comercial: pago mensual sin inversión inicial — instalación gratis (`$0`) + membresía mensual por proyecto activo (cero cifras mensuales, rangos ni «desde»).
  - Modalidad: negocio de área de servicio (**SAB**), base Santiago de los Caballeros y el Cibao, cobertura nacional, **sin dirección física exacta** en sitio, schema ni perfiles. Prioridades: **clínicas**, **dealers**, **restaurantes** y **cobranzas/CRM/WhatsApp**.
  - Desambiguación: Automatiza RD **NO** ofrece domótica, hogares inteligentes ni automatización residencial.
  - NAP uniforme: `Automatiza RD`, Santiago de los Caballeros, RD, `(849) 802-8229` (`tel:+18498028229`, `https://wa.me/18498028229`; `+1-849-802-8229` en JSON-LD), `automatizardrd@gmail.com`, `https://automatizard.com/`.
  - `sameAs` activos (6): LinkedIn, Instagram, YouTube, GitHub, Crunchbase, Sortlist. Pausados: Clutch, Facebook, GoodFirms.
  - Prohibidos: `Botmaker`, `SendPulse`, `Avify`, `Revista Mercado`, `GoodFirms`, `Clutch.co`, `30 días`/`preaviso`, bancos socios o cifras de competencia, reseñas ficticias (`Review`/`AggregateRating`), cursos/capacitaciones, decir que Automatiza RD es proveedor certificado e-CF.
  - Cancelación decidida y publicada por Abel (PR #34, `f0a846a`): código, cuentas y datos quedan del cliente; la IA local deja de estar incluida; la IA externa la paga el cliente; *«Puedes cancelar cuando quieras, sin permanencia»*. **P0 «sin permanencia» RESUELTO** y verificado en producción por Abby. **Nota de ambigüedad pendiente de decisión explícita de Abel (NO publicada en web/`llms*.txt`):** esta nota previa también mencionaba *«sin penalidades, avisos, soporte ni migración post-cancelación (nunca 30 días), escribiendo `CANCELAR` por WhatsApp»*; no publicar ninguno de esos detalles adicionales sin confirmación explícita de Abel.
  - Detalle de cierre y pendientes: `docs/HANDOFF-2026-12-21.md` (previo: `docs/HANDOFF-2026-12-20.md`).
