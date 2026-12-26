# Changelog — Automatiza RD

## [2026-12-26] — SEO/GEO, diseño y rendimiento

> **Estado:** en `main`, **pendiente de desplegar**. Despliegue, verificación y rollback en [docs/HANDOFF-2026-12-26.md](docs/HANDOFF-2026-12-26.md).

- **PR #48 (`d007179`):** marca en la portada, FAQ citables, sin Instagram ni YouTube y 301 para URLs antiguas en 404.
- **Lote 2:** botón principal visible al entrar, enlaces `/#sim-…` arreglados, sectores plegables en móvil, imagen de 420 KB a 12 KB y validador de enlaces locales.

## [2026-12-21 a 2026-12-23] — Páginas por sector, veracidad y confirmaciones de Abel (PR #44, #45, #46)

> **Estado:** los tres PR están en `main` y en producción. El **2026-12-24 01:32 UTC** (23-dic, 9:32 p. m. RD) los 49 archivos comparados del sitio coincidían con `main` (`1123ab8`). IndexNow enviado a las **01:33 UTC**: `HTTP 200`, 30 URLs.

- **PR #44 (`e81fe78`):** índice `/sectores/` y 5 páginas (distribuidoras, inmobiliarias, supermercados y retail, tiendas online, talleres y oficios); correcciones móvil/desktop y SEO.
- **PR #45 (`a254399`):** retiradas o reescritas las afirmaciones sin respaldo (resultados prometidos, barras de porcentajes, contador «100%»). IndexNow `HTTP 200` el 22-dic 01:52 UTC.
- **PR #46 (`2ba26ea`):** confirmaciones de Abel (detalle en [docs/HANDOFF-2026-12-23.md](docs/HANDOFF-2026-12-23.md), sección 5).
- **Sitemap:** reenviado en Google Search Console (Correcto, 30 páginas) y Bing Webmaster Tools (quedó en *Processing*) el 21-dic, antes de los cambios del 23-dic.

## [2026-12-23] — Misión SEO estructura Reel (`837010c`) y sincronización `llms.txt` / `llms-full.txt` (`a6236ea`)

> **Estado:** **desplegado y verificado en producción (`https://automatizard.com/`)** el **`2026-12-23`** (`837010c` a las `21:19:41Z` y `a6236ea` a las `21:45:32Z`; respaldos `pre-20261223-837010c.tgz` y `pre-20261223-a6236ea.tgz`; `DEPLOY_OK`; `python3 scripts/validate_site.py` → `30 páginas revisadas; 0 problemas`). Detalle completo en [docs/HANDOFF-2026-12-23.md](docs/HANDOFF-2026-12-23.md).

### Cambios en `main` el 2026-12-23
- **Línea base GSC (28 días):** `1` clic, `41` impresiones, posición media `16.5` (`automatizacion con ia para empresas` pos `18.4`, `agente ia atencion cliente` pos `12.5`, `automatizar whatsapp negocio` pos `15.7`, `chatbot whatsapp empresas republica dominicana` pos `21`).
- **Commit `837010c` (SEO + estructura del Reel en 3 páginas + `styles.css` + `sitemap.xml`):**
  - Aplicada estructura completa (título `<60` chars con consulta + beneficio + `(2026)`, H1 frase exacta, respuesta directa 40–60 palabras con datos reales, viñetas de ideas clave + oferta visible arriba, H2 en forma de pregunta, tablas comparativas numeradas, FAQPage de 6–7 preguntas y bloque de confianza final) en `index.html`, `automatizacion-de-procesos-rd/index.html` (equivalente real de `servicios.html`, que no existe) y `chatbot-whatsapp-empresas-rd/index.html`.
  - Títulos nuevos: portada `Automatización con IA para empresas sin pago inicial (2026)`, hub `Automatizar WhatsApp negocio y agente IA: $0 inicio (2026)`, chatbot `Chatbot WhatsApp empresas RD: instalación $0 (2026)`.
  - Añadidos `.hero-key-points` y `.trust-box` en `styles.css` (`?v=20261223-m2`) y `<lastmod>2026-12-23</lastmod>` en `sitemap.xml`.
- **Commit `a6236ea` (`llms.txt` y `llms-full.txt`):**
  - Añadidas las frases exactas (con y sin acentos), enlaces con los títulos nuevos (2026) a portada, hub de servicios y página chatbot, y oferta vigente (instalación gratis + membresía mensual, sin permanencia, IA local).
- **Notas operativas registradas hoy:**
  - Instagram propio de Automatiza RD ya no existe (se convirtió en `@solcariberd.do` de Sol Caribe); no referenciarlo como activo.
  - Agente de voz **Pizza Getto** publicado en Firebase (`pizzeria-getto-demo`) con menú público de Uber Eats Padre Las Casas y número DIDLogic `849-941-8293` hacia Retell.

### Verificación en producción y pendientes
- **En vivo:** HTTP `200` verificado en `/`, `/automatizacion-de-procesos-rd/`, `/chatbot-whatsapp-empresas-rd/`, `/styles.css?v=20261223-m2`, `/sitemap.xml`, `/llms.txt` y `/llms-full.txt` con títulos, frases, enlaces y oferta correctos.
- **Pendientes:** monitorear Search Console tras los cambios, reenviar `sitemap.xml` en GSC/Bing (`scripts/indexnow.sh` ya se ejecutó: `HTTP 200`, 24-dic 01:33 UTC), retirar referencias heredadas a Instagram en web/schema/`llms*.txt` cuando Abel lo indique, y dar seguimiento a los pendientes externos heredados en `docs/HANDOFF-2026-12-23.md`.

## [2026-12-21] — Fase 1 posicionamiento: desambiguación no-domótica, área de servicio SAB, schema/llms (`881aa98`, PR #40) y ajustes MCP

> **Estado:** **PR #40 mergeado en `main`** (`881aa9828660d67bff15d7cd4d2f0b7a3f20191f`, `2026-12-21T22:56:03Z` / `18:56:03 -04:00` RD; CI `Validar sitio` `SUCCESS`: PR `50918844902`, `main` `50919604601`). **Desplegado y verificado en producción (`https://automatizard.com/`)** el **`2026-12-21T23:02:54Z`** (`19:02:54 -04:00` AST RD; respaldo `pre-20261221-881aa98.tgz`, `1.2M`; `DEPLOY_OK`; `CMP_OK_COUNT=10/10`; `.htaccess` y `.ftpquota` preservados).

### Cambios en `main` el 2026-12-21
- **PR #40 (`f7cb68e` → `881aa98`, `feat/fase1-posicionamiento-desambiguacion-sab`):**
  - **Desambiguación de marca (`no domótica / hogares inteligentes`):** añadida de forma neutra y explícita en `disambiguatingDescription` de los 3 nodos `#organization`, **FAQ Q7** (visible + JSON-LD) en `/`, ficha y FAQ Q1 en `/datos-clave-automatiza-rd/`, bloque *No hacemos* y tarjeta en `/agencia-automatizacion-ia-rd/`, alcance en `/agencia-automatizacion-santiago/`, `llms.txt` y `llms-full.txt`.
  - **Modalidad área de servicio (SAB) y modelo comercial confirmado por Abel:** base Santiago de los Caballeros y el Cibao, cobertura nacional, **sin dirección física exacta**; pago mensual sin inversión inicial (instalación gratis + membresía mensual por proyecto, **cero cifras mensuales**, rangos ni «desde»). Prioridades reflejadas: **clínicas, dealers, restaurantes y cobranzas/CRM/WhatsApp**.
  - **Schema JSON-LD y `sitemap.xml`:** los 3 nodos `#organization` sincronizados idénticamente (incluye `AdministrativeArea` `Región del Cibao` en `areaServed`); oferta *dealers* en `index.html` corregida a `/captador-clientes-dealers-vehiculos-rd/`; `<lastmod>2026-12-21</lastmod>` actualizado **solo** en las 4 URLs editadas.
  - **Guardrails en `scripts/validate_site.py`:** bloquea `streetAddress`/`postalCode`/`hasMap` en JSON-LD, exige `disambiguatingDescription` y paridad exacta en los 3 nodos `#organization`, y exige desambiguación explícita (`no domótica`) en `datos-clave-automatiza-rd/index.html`, `llms.txt` y `llms-full.txt`.
  - **Documentación operativa:** creado `docs/FASE-1-POSICIONAMIENTO-2026-12-21.md` (estado por frente, copy listo para GBP SAB / Bing Places, bloqueantes externos y checklist post-despliegue) y `docs/HANDOFF-2026-12-21.md`.
- **Commits en `tools/gsc-ga4-mcp/` (Abel, mañana 2026-12-21):**
  - `fb1d150` (`11:19:07 -04:00`): `fix(mcp): aceptar clave privada pegada como JSON o entre comillas`.
  - `bd13c85` (`11:30:48 -04:00`): `fix(mcp): activar observability en wrangler`.

### Verificación y pendientes
- **Local:** `python scripts/validate_site.py` → `23 páginas revisadas; 0 problemas`; paridad `FAQPage` JSON-LD ↔ HTML visible → `PARITY_ERRORS: 0`; `0` cifras mensuales inventadas y `0` campos de dirección física prohibidos.
- **En vivo (`2026-12-21T23:02:54Z`):** los 7 archivos web de PR #40 HTTP `200`, `CF=DYNAMIC`, `LM=Mon, 21 Dec 2026 23:02:53–54 GMT`; `/llms.txt` (`13,272 B`), `/llms-full.txt` (`22,456 B`) y `/sitemap.xml` (`4,470 B`, 23 URLs, 4 `<lastmod>2026-12-21</lastmod>`) con `exact_881aa98=True`; las 4 páginas HTML (`/` `170,707 B`, `/agencia-automatizacion-ia-rd/` `38,956 B`, `/agencia-automatizacion-santiago/` `44,371 B`, `/datos-clave-automatiza-rd/` `41,728 B`) con marcas Fase 1 activas (`domótica`/`hogares inteligentes`/`SAB`/`sin inversión inicial`, `+367 B` solo por beacon CF); `#organization` con **17 propiedades compartidas idénticas**, `disambiguatingDescription`, `Región del Cibao` y `0` campos de dirección prohibidos; oferta *dealers* apuntando a `/captador-clientes-dealers-vehiculos-rd/`.
- **CI remoto:** `Validar sitio` (`validate`) **`SUCCESS`** (`50918844902` / `50919604601`); `Workers Builds: gsc-ga4-mcp` **`FAILURE`** (revisar aparte en Cloudflare Dashboard; PR #40 no tocó `tools/gsc-ga4-mcp/`).
- **Pendientes:** ejecutar `scripts/indexnow.sh` (HTTP `200`/`202`), reenviar `sitemap.xml` en GSC/BWT, Rich Results Test en las 3 páginas `#organization`, verificar GBP (SAB ocultando dirección) e importar Bing Places, revisar los 6 perfiles `sameAs`, recopilar las 40 consultas literales de la línea base (`1/40`) y revisar el build de `gsc-ga4-mcp`. Ver detalle en [docs/HANDOFF-2026-12-21.md](docs/HANDOFF-2026-12-21.md).

## [2026-12-20] — Alineación del buscador de inicio, CTAs de consola y enlaces a simuladores en las 22 subpáginas (`839547d`, PR #38)

> **Estado:** mergeado en `main` (`839547d47e45e054f887784478c28669d6c7b7d4`, `2026-12-20T16:16:16Z`, CI `50649071279` `success`), **desplegado y verificado en producción (`https://automatizard.com/`)** el **`2026-12-20T16:53:15Z`** (`?v=20261220-s2`, respaldo `/home/znsmexueor/backups-automatiza/pre-lote2-20261220-839547d.tgz`, `1.2M`).

### Cambios aplicados
- **Enrutamiento del buscador de inicio y copy del formulario (`script.js`):**
  - Actualizado `finderSolutions` para enlazar `inventario` → `/control-inventario-ia-rd/`, `llamadas` → `/agentes-de-voz-call-center-ia-rd/`, `dealer` → `/captador-clientes-dealers-vehiculos-rd/` y `ialocal` → `/ia-para-negocios-locales/` con etiquetas acordes (`pageLabel`).
  - Actualizado el mensaje inicial de WhatsApp en `#contact-form` para solicitar explícitamente el *«diagnóstico gratis de 15 minutos»* en lugar de una visita de levantamiento.
- **CTA secundario al formulario dentro de `#ops-console` (`index.html`, `consola.js`, `consola.css`):**
  - Añadido `#ops-cta-form` (`href="#contacto"`, clase `.ops-cta-secondary`) debajo de `#ops-cta` en `#ops-console`, manteniendo el color naranja reservado para la acción principal de WhatsApp.
  - Al hacer clic en `#ops-cta-form`, `consola.js` rellena `#f-proceso` con el simulador activo (`Simulador elegido: <nombre>`) y desplaza suavemente (respetando `prefers-reduced-motion`) hacia `#contacto`, manteniendo `#ops-cta` funcional para WhatsApp.
- **Cobertura de enlaces contextuales a simuladores en `<main>` (15 subpáginas actualizadas → 22/22 = 100 %):**
  - Corregidos 3 botones existentes en `.hero-actions` que apuntaban a `/#inicio`: `automatizacion-restaurantes-pedidos-whatsapp/index.html` (`/#simuladores`), `captador-clientes-dealers-vehiculos-rd/index.html` (`/#simuladores`) y `control-inventario-ia-rd/index.html` (`/#sim-inventario`).
  - Añadido enlace contextual `<main>` en `#contacto` hacia anclas verificadas (`/#simuladores`, `/#buscador`, `/#sim-voz`, `/#sim-crm`, `/#sim-cobranzas`) en las 12 subpáginas restantes: `agencia-automatizacion-ia-rd`, `agencia-automatizacion-santiago`, `agentes-de-voz-call-center-ia-rd`, `agentes-ia-ventas-calificacion-seguimiento-leads-rd`, `auditoria-proyectos-hechos-con-ia-rd`, `automatizacion-n8n-erp-ocr`, `como-elegir-agencia-automatizacion-ia`, `conectar-facturacion-electronica-e-cf-rd`, `crm-vs-erp-diferencia-automatizacion-rd`, `cuanto-cuesta-chatbot-whatsapp-rd`, `datos-clave-automatiza-rd` y `sistema-comercial-automatizado-agentes-ia-rd`.
- **Cache-busting y validación:**
  - Actualizado `?v=` a `?v=20261220-s2` en `script.js` (23 páginas HTML), `consola.js` (`index.html`) y `consola.css` (`index.html`).
  - `python3 scripts/validate_site.py`: `23 páginas revisadas; 0 problemas`.

### Delta de medición esperado, riesgo y rollback
- **Antes:** 4 soluciones del buscador mal enrutadas o sin página dedicada, `#contact-form` abriendo WhatsApp con texto de visita de levantamiento, `#ops-console` sin opción directa al formulario `#contacto`, y solo 7 de 22 subpáginas (31.8 %) con enlace contextual `<main>` a simuladores.
- **Después:** 100 % de las 22 subpáginas (22/22) enlazan desde `<main>` a un simulador o buscador verificado, las 4 intenciones del buscador dirigen a sus guías dedicadas, `#contact-form` prellena *«diagnóstico gratis de 15 minutos»* y `#ops-console` ofrece ruta directa al formulario conservando el simulador elegido.
- **Riesgo y rollback:** riesgo técnico bajo (HTML estático, CSS y JS vanilla sin estado de servidor). Para revertir, hacer `git revert` de los commits en `main` y redesplegar mediante `.cpanel.yml`.
## [2026-12-20] — Sincronización de citabilidad (`llms*.txt`), enlaces de entidad y validador estático (`676a751`, PR #37)

> **Estado:** mergeado en `main` (`676a751f5f386dd22fa328a724efb6b09306ff49`, `2026-12-20T16:09:26Z`, CI `50648335642` `success`) y **desplegado en producción dentro de `839547d`** (`2026-12-20T16:53:15Z`; `/llms.txt` `12,054 B`, `/llms-full.txt` `21,278 B` y `/casos-automatizacion-rd/` `#transparencia-datos` verificados en vivo).

### Cambios aplicados
- **`llms.txt`:** añadida sección concisa *«Buscador interactivo y 12 simuladores en vivo»* documentando el buscador «¿Qué quieres automatizar en tu empresa?» (`https://automatizard.com/#buscador`) y los 12 simuladores interactivos (`https://automatizard.com/#simuladores`), alineada con `llms-full.txt`.
- **`llms-full.txt`:** normalizado el teléfono en la línea 17 de `+1 (849) 802-8229` a `(849) 802-8229` para mantener un único formato visible en `llms.txt`, `llms-full.txt` y las 23 páginas HTML (estándar NAP de Capa 4).
- **`casos-automatizacion-rd/index.html`:** incorporado dentro de `<main>` (`#transparencia-datos`) un bloque explícito de garantía de propiedad (código, cuentas y datos a nombre del cliente + política de cancelación aprobada sin permanencia) e IA local en laboratorio y data center propio sin pagar a ChatGPT, OpenAI ni Claude de Anthropic.
- **`index.html`:** añadidos enlaces contextuales dentro de `<main>` (`#membresia`, bloque de garantía de propiedad) hacia `/datos-clave-automatiza-rd/` y `/agencia-automatizacion-ia-rd/`.
- **`scripts/validate_site.py`:** extendido (sin dependencias externas, solo biblioteca estándar de Python y sin alterar `BAN`, `BAN_RE`, HSTS/CSP ni `sitemap.xml`) con 4 comprobaciones estáticas de citabilidad:
  1. Presencia de `#simuladores` y `#buscador` en `llms.txt`.
  2. Uso uniforme de `(849) 802-8229` y cero ocurrencias de `+1 (849) 802-8229` en `llms.txt` y `llms-full.txt`.
  3. Mención de propiedad del cliente (código/cuentas/datos) e IA local dentro de `<main>` en las 23 páginas HTML.
  4. Enlaces contextuales dentro de `<main>` en `index.html` hacia `/datos-clave-automatiza-rd/` y `/agencia-automatizacion-ia-rd/`.
- **Validación:** `python3 scripts/validate_site.py` → `23 páginas revisadas; 0 problemas` (exit 0); pruebas negativas locales confirmaron exit 1 al romper cada una de las 4 reglas nuevas; verificación visual en Chrome headless sobre `/#membresia` y `/casos-automatizacion-rd/#transparencia-datos`.

### Medición esperada (antes / después), riesgo y rollback
- **Antes:** auditoría GEO (`metric_1_geo_consistency`) en `1/10` (10 %) al commit `b0eb523`; `3` enlaces entrantes contextuales en `<main>` hacia `/datos-clave-automatiza-rd/` y `3` hacia `/agencia-automatizacion-ia-rd/`.
- **Después:** `metric_1_geo_consistency` sube a `5/10` (50 %) al pasar `llms_txt_mentions_simulators_and_finder`, `phone_format_uniform_in_llms_files`, `all_23_pages_mention_local_ai_and_ownership` y `homepage_main_links_core_entity_pages`; enlaces entrantes contextuales en `<main>` suben de `3` a `4` para cada página de entidad; impacto en vivo medido post-despliegue en Search Console (impresiones, clics, CTR, posición) y GA4 (`whatsapp_click`, `phone_click`, `quote_form_submit`) sin cifras inventadas.
- **Riesgo y mitigación:** expresiones regulares demasiado rígidas en `scripts/validate_site.py` podrían causar falsos positivos en futuras ediciones de copy; mitigado usando raíces concisas validadas contra las 23 páginas actuales.
- **Rollback:** ejecutar `git revert <commit_sha>` en `main`, verificar `python3 scripts/validate_site.py` (0 problemas) y redesplegar mediante `.cpanel.yml`.

## [2026-12-20] — Enriquecimiento de eventos GA4 y atribución de página en WhatsApp (`a71ce83`, PR #36)

> **Estado:** mergeado en `main` (`a71ce83d98bdb142d273692020d7e87f8853b11c`, `2026-12-20T14:32:34Z`, CI `50637964183` `success`), **desplegado y verificado en producción** el `2026-12-20T14:40:51Z` (`10:40:51 -04:00` RD; respaldo `pre-20261220-a71ce83.tgz`, `1.2M`; `CMP_OK_COUNT=25/25`; `/script.js?v=20261220-s1` `54,568 B` y `/consola.js?v=20261220-s1` `9,057 B` idénticos byte a byte; posteriormente superado por `839547d` con `?v=20261220-s2`).

### Cambios aplicados
- **Atribución unificada en `wa.me/18498028229` (`script.js`, `index.html`, `datos-clave-automatiza-rd/index.html`):**
  - Añadidos helpers `withPageAttribution` y `buildWaUrl` en `script.js` para incluir siempre `Página: <pageKey>` (sin duplicarlo) incluso en enlaces sin parámetro `text` y en reescrituras dinámicas (`selectFinderSolution`, `showNoMatchState`, `selectWaBotOption`).
  - Añadidos textos por defecto con `Página:` en `#finder-res-wa` (`index.html`) y en el enlace oficial de WhatsApp de `datos-clave-automatiza-rd/index.html` para que la atribución funcione incluso antes de ejecutar JS.
  - Añadido `data-page-title` al `<body>` de `index.html` para que `#contact-form` incluya `Página consultada:` en los envíos desde inicio.
- **Payloads enriquecidos en `dataLayer` / `gtag` (`script.js`):**
  - `whatsapp_click` incorpora `simulator_id` (desde `data-sim`) y `solution_key` (desde `data-solution`, incluyendo `no_match`) cuando aplican.
  - `phone_click` incorpora `page_key` y `placement`.
  - `quote_form_submit` (`#contact-form` y `#guide-form`) incorpora `page_key`, `placement` y `simulator_id` opcional desde `#ops-console`, manteniendo todos los campos de texto libre fuera de `dataLayer` (cero PII).
  - Se conserva el modelo de un solo evento por acción y la arquitectura GTM sin cookies.
- **Telemetría de simuladores (`consola.js`):**
  - Añadido `trackSimEvent` (con inicialización defensiva de `window.dataLayer` y soporte opcional `window.gtag`, sin SDKs ni cookies).
  - Emite `simulator_select` únicamente en interacciones del usuario (clic, teclado y saltos por `#sim-...`), omitiendo la selección inicial por defecto al cargar la página.
  - Emite `simulator_run` al ejecutar una simulación (incluyendo modo `prefers-reduced-motion: reduce`) con `page_path`, `page_key` y `simulator_id`.
- **Cache-busting y validación:**
  - Actualizado `?v=20261219-s1` → `?v=20261220-s1` en `script.js` (23 páginas HTML) y `consola.js` (`index.html`).
  - `python3 scripts/validate_site.py`: `23 páginas revisadas; 0 problemas`.
  - Verificación automatizada en Chrome headless sobre `/` y `/datos-clave-automatiza-rd/` confirmando 0 enlaces `wa.me` sin `Página:`, 0 `simulator_select` en carga inicial, 0 PII en `dataLayer` y payloads completos para los 5 eventos.

### Delta de medición esperado y notas de despliegue
- **Antes:** `phone_click` sin `page_key`/`placement`, `quote_form_submit` sin `page_key`/`placement`/`simulator_id`, `whatsapp_click` sin `simulator_id`/`solution_key`, 0 eventos `simulator_select`/`simulator_run` y enlaces `wa.me` desnudos o dinámicos sin `Página:`.
- **Después:** 100 % de los enlaces `wa.me` estáticos y dinámicos llevan `Página: <pageKey>`, los 3 eventos de conversión clave llevan `page_key`, `placement` y contexto de simulador/solución sin PII, y GA4 recibe interacción de simuladores (`simulator_select`, `simulator_run`).
- **Despliegue y rollback:** tras mergear a `main`, desplegar con `.cpanel.yml`; `?v=20261220-s1` invalida automáticamente caché de navegador y Cloudflare para `script.js` y `consola.js`. Para revertir, hacer `git revert` del commit en `main` y redesplegar vía `.cpanel.yml`.

## [2026-12-20] — Política de cancelación sin permanencia (`f0a846a`, PR #34)

> **Estado:** mergeado en `main` (`f0a846a`, `2026-12-20T13:13:13Z`), desplegado y verificado en producción (`https://automatizard.com/`) el **`2026-12-20T13:14:10Z`**. El PR documental posterior de cierre (`CHANGELOG.md`, `docs/`) no altera archivos del docroot ni requiere despliegue; producción permanece en `f0a846a`.

### Merge, despliegue y verificación en vivo (`f0a846a`)
- **PR #34** (`feat/politica-cancelacion-sin-permanencia` → `main`, `f0a846a88ea2a4740ee4a014337bb12aaf72562f`, `2026-12-20T13:13:13Z`): filtrado y mergeado por Abby (`20` archivos, `+92 / −43`; sin precios nuevos ni promesas no decididas).
- **CI GitHub Actions (`Validar sitio`):** `pass` (`5s`, run `50629452730`).
- **Respaldo previo:** `/home/znsmexueor/backups-automatiza/pre-20261220-f0a846a.tgz` (`1.2M`).
- **Validación local y servidor:** `23 páginas revisadas; 0 problemas`.
- **Despliegue:** `.cpanel.yml` ejecutado (`DEPLOY_OK`, `2026-12-20T13:14:10Z`) + `CMP_OK (17/17 files identical)` (15 HTML + `llms.txt` + `llms-full.txt`); `.htaccess` y `.ftpquota` preservados.
- **Verificación HTTP en vivo (URLs normales y `?cb=f0a846a`, idénticas):**
  - `/`, `/cuanto-cuesta-chatbot-whatsapp-rd/`, `/datos-clave-automatiza-rd/`, `/llms.txt` y `/llms-full.txt`: HTTP `200`, `Last-Modified: Sun, 20 Dec 2026 13:14:10 GMT`, `CF-Cache-Status: DYNAMIC`, `preaviso=0`, `30 días=0`; `/llms.txt` (`10,872 B`) y `/llms-full.txt` (`21,281 B`) con `match_repo_LF=True`.
- **Verificación independiente de Abby en navegador (URLs normales, sin cache-bust):**
  - `https://automatizard.com/` muestra *«Sin permanencia — Puedes cancelar cuando quieras, sin permanencia»* en Garantía.
  - `/cuanto-cuesta-chatbot-whatsapp-rd/` y `/datos-clave-automatiza-rd/` (FAQ expandida) muestran *«Puedes cancelar cuando quieras, sin permanencia»*.
  - `/llms.txt` y `/llms-full.txt` incluyen la política en Modelo comercial/Garantía y `llms.txt` no contiene `preaviso`.

### Alcance aplicado (fuente de verdad de Abel)
- Texto canónico breve incorporado: *«Puedes cancelar cuando quieras, sin permanencia»*, sin añadir ni modificar precios, montos, monedas, bancos ni condiciones económicas.
- **Web (15 páginas HTML donde ya se trataba membresía, modelo, salida/propiedad o FAQ/JSON-LD):** `/`, `/cuanto-cuesta-chatbot-whatsapp-rd/`, `/agencia-automatizacion-ia-rd/`, `/datos-clave-automatiza-rd/`, `/agencia-automatizacion-santiago/`, `/agentes-de-voz-call-center-ia-rd/`, `/auditoria-proyectos-hechos-con-ia-rd/`, `/crm-whatsapp-pymes-rd/`, `/captador-clientes-dealers-vehiculos-rd/`, `/automatizacion-de-procesos-rd/`, `/automatizacion-restaurantes-pedidos-whatsapp/`, `/chatbot-whatsapp-empresas-rd/`, `/citas-clinicas-dentistas-whatsapp/`, `/cobros-recordatorios-whatsapp/` y `/control-inventario-ia-rd/`.
- **GEO (`llms.txt` y `llms-full.txt`):** política integrada en modelo comercial y garantía de propiedad/cancelación (y resumen en `llms.txt` / sección 2 en `llms-full.txt`), preservando cobertura 23/23 URLs y estructura.
- **Validador (`scripts/validate_site.py`):** retirado `'sin permanencia'` de `BAN`; añadida exigencia de `'cancelar cuando quieras'` y `'sin permanencia'` en 5 páginas clave y ambos `llms*.txt`; añadidos patrones `BAN_RE` para impedir `preaviso`, permanencia obligatoria/mínima, `con permanencia`, plazo/período/compromiso mínimo, aviso previo, plazos de cancelación en días, `30 días`, meses de permanencia/compromiso y prohibición de cancelar (sin bloquear `'sin permanencia'`).
- **Memoria:** actualizados `docs/HANDOFF-2026-12-20.md` y este `CHANGELOG.md`.

### Límites y ambigüedad preservada (no publicada)
- No se añadieron *«escribiendo CANCELAR por WhatsApp»*, *«sin penalidades»*, *«sin avisos»*, reembolsos, fechas de efecto ni efectos adicionales sobre soporte/migración post-cancelación porque no forman parte de la decisión confirmada (*«Puedes cancelar cuando quieras, sin permanencia»*).
- `docs/DESPLIEGUE-RUNBOOK.md:48` aún conserva esos detalles de una nota previa; quedan pendientes de decisión explícita de Abel antes de publicarlos en el sitio.
- `'cancela cuando quieras'` y `'sin contrato'` permanecen en `BAN` en `scripts/validate_site.py`.

## [2026-12-20] — Schema JSON-LD, GEO `llms-full.txt`, validador CI y playbook SEO local (`109a399`, PRs #28–#32)

> **Estado:** desplegado y verificado en producción (`https://automatizard.com/`) en **`109a399`** (`2026-12-20T11:13:35Z`). El PR posterior de documentación de cierre (`CHANGELOG.md`, `docs/`) no altera archivos del docroot ni se redespliega.

### Fusionado en `main` (5/5 PRs) y desplegado en producción
- **#28** (`de14169`, `fix/schema-dangling-service-ids`, `2026-12-20T11:04:50Z`): `fix(schema): corregir 5 referencias #service colgadas en JSON-LD`.
- **#29** (`fab4767`, `fix/schema-org-entity-consistency`, `2026-12-20T11:05:09Z`): `fix(schema): unificar entidad #organization en inicio, Santiago y datos clave`.
- **#30** (`4e5cd9b`, `docs/llms-full-geo-sync`, `2026-12-20T11:05:26Z`): `docs(geo): sincronizar llms-full.txt con 23 páginas y política de cancelación`.
- **#31** (`f499bc0`, `chore/validate-site-jsonld-refs`, `2026-12-20T11:07:15Z`): `chore(ci): validar referencias @id JSON-LD y cobertura en llms*.txt`.
- **#32** (`109a399`, `docs/local-seo-playbook-audit`, `2026-12-20T11:07:38Z`): `docs(seo-local): auditoría y playbook local SEO legítimo (2026-12-20)`.

### Despliegue y evidencia de verificación en vivo (`109a399`, `2026-12-20T11:13:35Z`)
- **Respaldo previo:** `/home/znsmexueor/backups-automatiza/pre-20261220-109a399.tgz` (`1.2M`).
- **Validación en servidor:** `python3 scripts/validate_site.py` → `23 páginas revisadas; 0 problemas`.
- **Despliegue:** `.cpanel.yml` ejecutado desde `/home/znsmexueor/repositories/automa-rd` hacia `/home/znsmexueor/automatizard.com/` (`DEPLOY_OK`) + `CMP_OK` en los 13 archivos verificados (9 modificados + `index.html`, `script.js`, `sitemap.xml`, `robots.txt`).
- **CI GitHub Actions (`Validar sitio`):** verde en PR #28–#32 (último run `50617225129`, `2026-12-20T11:07:51Z`, `11s`).
- **Verificado en vivo (`https://automatizard.com/`):**
  - `23/23` URLs de `sitemap.xml` → HTTP `200`, `Last-Modified: Sun, 20 Dec 2026 11:13:35 GMT` (`CF-Cache-Status: DYNAMIC`; `robots.txt` `MISS`).
  - `/llms-full.txt`: HTTP `200` · `21,133 B` · idéntico a `109a399` · `23/23` URLs · `+1 (849) 802-8229` · `0` menciones de `30 días`/`preaviso`/`Botmaker`/precios/bancos inventados.
  - `/llms.txt`: HTTP `200` · `10,724 B` · idéntico a `109a399` · `23/23` URLs · `(849) 802-8229` (`https://wa.me/18498028229`) · `0` menciones prohibidas/inventadas.
  - `/sitemap.xml`: HTTP `200` · `4,470 B` · `23` `<loc>`, sin `llms*.txt`. `/robots.txt`: HTTP `200` · `887 B`.
  - JSON-LD en las 23 páginas (`72` `@id` definidos): `0` `#service` colgados globales y `0` `@id` internos colgados globales (`/cuanto-cuesta-chatbot-whatsapp-rd/` → `/chatbot-whatsapp-empresas-rd/#service` resuelve en destino).
  - `#organization` en `/`, `/agencia-automatizacion-santiago/` y `/datos-clave-automatiza-rd/`: las 16 propiedades compartidas son 100 % idénticas (`/` añade `hasOfferCatalog`, 17 ítems).
  - `/script.js?v=20261219-s1`: HTTP `200` · `53,450 B` · `quote_form_submit=True`, `phone_click=True`, `innerHTML=False`.
  - LiteSpeed `/home/znsmexueor/lscache` vacío. Sin acceso API/MCP de Cloudflare en la sesión (no cambiaron JS/CSS/PNG desde `c1d6e58`).

### Discrepancia y pendientes registrados (sin cambios aplicados en producción)
- **Discrepancia P0 (copy de cancelación — resuelto en PR #34 / `f0a846a`):** `109a399` no incluía *«sin permanencia»* ni *«cancelar cuando quieras»* (corregido y desplegado en `f0a846a`). Los detalles adicionales de la nota previa (*«escribiendo CANCELAR por WhatsApp»*, *«sin penalidades»*, *«sin avisos»*) siguen sin publicarse y pendientes de decisión explícita de Abel.
- Resto de pendientes priorizados (GBP, verificación de 6 perfiles `sameAs`, HSTS/CSP, branch protection en `main`, línea base IA/GEO, Cloudflare purge, higiene `<lastmod>`): ver [docs/HANDOFF-2026-12-20.md](docs/HANDOFF-2026-12-20.md) y [docs/PLAYBOOK-SEO-LOCAL-2026-12-20.md](docs/PLAYBOOK-SEO-LOCAL-2026-12-20.md).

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