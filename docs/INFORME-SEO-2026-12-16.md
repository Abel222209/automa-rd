# Misión SEO RD — 16-dic-2026 (agentes de voz y auditoría de proyectos con IA)

## Punto de partida
Producción (`automatizard.com`, tras Cloudflare; hosting cPanel con docroot `/home/znsmexueor/automatizard.com`) coincidía con la rama `claude/hopeful-fermi-xod7y7`, que nunca se había fusionado a `main` (en `main` solo existía el README). Se importó el sitio vivo, se integró esa historia y se fusionó todo en `main` (PR 1, commit `c28fc39`).

## Cambios
- 2 páginas nuevas con intención de compra, sin precios, plazos, cifras ni clientes inventados (solo hechos ya publicados en el sitio):
  - `/agentes-de-voz-call-center-ia-rd/` — «Agente de voz con IA para llamadas en RD | Automatiza RD».
  - `/auditoria-proyectos-hechos-con-ia-rd/` — «Auditoría de proyectos hechos con IA | Automatiza RD».
  Cada una: título/meta únicos, H1, para quién es, qué incluye, beneficios, proceso, 5 preguntas frecuentes (visibles y en JSON-LD), CTA a WhatsApp (849) 802-8229 y formulario, canonical, Service + FAQPage + BreadcrumbList.
- Enlazado interno: pie de las 17 páginas existentes, tarjetas relacionadas (restaurantes, citas, chatbot, casos, IA para negocios locales, Santiago, n8n/ERP, cómo elegir agencia), hub de servicios (2 tarjetas) y enlaces «Ver agentes de voz» / «Ver auditoría» en las tarjetas del inicio.
- sitemap (21 URLs; las 2 nuevas con lastmod 2026-12-16), llms.txt y llms-full.txt.
- `.cpanel.yml`: ahora copia también las 2 páginas nuevas y `consola.css` / `consola.js` (el inicio los referencia; faltaban en el repo).
- No se reescribieron títulos ni H1 de las páginas existentes: ya eran únicos y de longitud adecuada.
- H1 de la portada (orden de Abel, 16-dic-2026): «Automatizamos tus procesos para que tu equipo se dedique a vender.» → «Automatización con IA en RD para que tu equipo se dedique a vender». Se mantiene `<em>` en «vender» (mismo estilo del hero) y sigue habiendo un solo H1. Se quitó el punto final para que el texto coincida exactamente con lo pedido.

## Verificación
- Local: 19 páginas sin títulos/descripciones/H1 duplicados, sin enlaces internos rotos, sin páginas huérfanas, canonicals y JSON-LD válidos, sitemap completo.
- Producción (16-dic-2026, tras el despliegue en cPanel hecho con autorización de Abel): `/`, las 2 URL nuevas, `/sitemap.xml`, `/llms.txt` y `/llms-full.txt` responden 200; títulos, H1 y canonicals correctos; el sitemap incluye las 2 URL nuevas.

## Despliegue y solicitudes externas (hechos el 16-dic-2026)
- Despliegue en cPanel (Spaceship, server4), ejecutado por Abel con autorización expresa: repo del servidor actualizado a `main` (HEAD `f49d63c`, PR 4) y tareas de `.cpanel.yml` ejecutadas con EXIT:0. Hubo un primer intento que no copió nada porque el patrón `grep` no coincidía con la sangría de 4 espacios de `.cpanel.yml`; con `'^    - '` funcionó. Lección: el comando documentado ahora ignora la sangría (`'^[[:space:]]+- '`) para que no dependa de cuántos espacios se conserven al pegar.
- Producción verificada por Abel y por Claude (16-dic-2026, con parámetro anti-caché): `/` muestra el H1 «Automatización con IA en RD para que tu equipo se dedique a vender» (un solo `<h1>`); `/agentes-de-voz-call-center-ia-rd/`, `/auditoria-proyectos-hechos-con-ia-rd/` y `/sitemap.xml` responden 200.
- Search Console (hecho por Abel, no por Claude): sitemap.xml reenviado, estado «Correcto», 21 páginas; indexación solicitada para `/agentes-de-voz-call-center-ia-rd/` y `/auditoria-proyectos-hechos-con-ia-rd/` («Se ha solicitado la indexación»). Claude no tiene acceso a Search Console y no lo verificó. Solicitar indexación no garantiza que ni cuándo se indexen.
- IndexNow (hecho por Abel): envió la portada y las 2 páginas nuevas a la API de IndexNow y respondió sin error (cuerpo vacío). El `curl` desde la Terminal de cPanel se quedó colgado sin devolver código, así que **no consta un código HTTP concreto** (200/202 no confirmado).

## Seguimiento (no es pendiente de despliegue)
- En 1–2 semanas, Search Console → Páginas: comprobar «Indexada» para las 2 URL nuevas.
- Medir 28 días antes/después: consultas «agente de voz con IA república dominicana», «call center con IA», «auditoría proyecto hecho con ChatGPT / Lovable», y la portada con el H1 nuevo; GA4 `whatsapp_click` por `page_key`.

## Bing y otros buscadores (16-dic-2026)
Síntoma (comprobado por Abel): `site:automatizard.com` y `site:solcariberd.com` sin resultados en Bing, DuckDuckGo, Brave y Yahoo (todos dependen en gran parte del índice de Bing; Safari/Siri usan Applebot, que tampoco tiene portal de envío).

**Revisión técnica de Automatiza (Claude, desde el repo y en vivo):**
- Ningún `noindex` en el repo; cada página tiene `<meta name="robots" content="index, follow, max-image-preview:large">`, canonical propio correcto y sin cabecera `X-Robots-Tag`.
- Pedidas con los user-agent de Bingbot, Applebot y DuckDuckBot: `/`, `/robots.txt` y `/sitemap.xml` responden 200 (sin bloqueos, sin redirecciones extrañas). `www` redirige 301 al dominio sin `www`. DNS resuelve (Cloudflare).
- No hay `.htaccess` ni `_headers` en el repo; el servidor (cPanel) podría tener uno propio que el repo no refleja y que Claude no puede ver.
- Causa más probable (no confirmada): Bing registró un fallo de DNS en el último rastreo (23-mar-2026) y la portada quedó «Discovered but not crawled»; el dominio es poco conocido y Bing rastrea despacio los sitios nuevos. No hay evidencia de bloqueo técnico actual.
- Mejora segura: `robots.txt` ahora nombra explícitamente `Applebot`, `DuckDuckBot` y `Slurp` (Allow: / como ya tenían Googlebot y Bingbot). Antes los cubría la regla `*`, así que el efecto práctico es mínimo; sirve de claridad. **Desplegado el 16-dic-2026** por Abel en cPanel (servidor en `7072bb2`, EXIT:0); Abel verificó en vivo y Claude lo comprobó también: `https://automatizard.com/robots.txt` incluye los tres grupos.

**Acciones hechas por Abel hoy (reportadas; Claude no tiene acceso a Bing Webmaster Tools):**
- Automatiza y Sol Caribe registrados en Bing Webmaster Tools (importados desde Google Search Console); sitemaps enviados («Your sitemap was successfully submitted»); URL enviadas: las 21 del sitemap de Automatiza y 26 principales de Sol Caribe.
- URL Inspection de Bing: portada de Automatiza «Discovered but not crawled»; solicitada indexación de la portada y de las 2 páginas nuevas («URL submitted successfully»). Las 2 nuevas ya figuran como descubiertas el 16-dic-2026.
- Sol Caribe: sitemap reenviado en Google Search Console (Correcto, 52 páginas).
- Apple/Safari: sin portal de envío; depende de Applebot y de Bing.

**Estado:** enviado y en proceso. **No consta que ya aparezcan en Bing ni en otros buscadores.**

**Sol Caribe (solcariberd.com):** no está en este repo y el proxy de esta sesión bloquea el dominio, así que Claude no pudo revisar sus páginas, robots.txt ni cabeceras. Solo consta lo que Abel verificó (robots.txt permite los rastreadores, sitemaps responden). Revisión de noindex/canonical/cabeceras pendiente de quien tenga acceso a ese código.

**Seguimiento (1–2 semanas, ~30-dic-2026 a 6-ene-2027):** en Bing Webmaster Tools revisar URL Inspection de la portada y de las 2 páginas nuevas, informe de rastreo y «Sitemaps»; repetir `site:` en Bing. Si sigue «Discovered but not crawled», revisar errores de rastreo/DNS en Bing y reenviar URL.

**Otros buscadores (comprobado por Abel el 16-dic-2026):** Ecosia sí muestra ambos sitios (Automatiza con URL antiguas en su índice; Sol Caribe con portada y páginas). Yandex no muestra ninguno. Mojeek devolvió 403 a la red de Abel, no verificable. Claude no pudo comprobar ninguno.

**IndexNow de Sol Caribe (hecho por Abel):** el sitio no tenía clave; Abel creó `138dc65f8147a3287ac6ad503214a6cb.txt` en la raíz de solcariberd.com (verificado en vivo) y envió a IndexNow la portada, `energia-solar.html` y `cotizacion.html`, sin error. **Riesgo:** el archivo existe solo en el servidor; si Sol Caribe se despliega desde un repositorio, hay que añadirlo a ese repo o se perderá en el próximo despliegue. Claude no tiene acceso a solcariberd.com y no lo verificó.
