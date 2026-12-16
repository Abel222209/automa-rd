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

## Pendiente
- IndexNow (tras desplegar también el cambio de H1): `bash scripts/indexnow.sh` desde la Terminal de cPanel (desde la sesión de Claude el proxy bloquea `api.indexnow.org`). Esperado: HTTP 200/202. No verificado como hecho.
- Search Console (hecho hoy por Abel, no por Claude): sitemap.xml reenviado, estado «Correcto», 21 páginas descubiertas; indexación solicitada para `/agentes-de-voz-call-center-ia-rd/` y `/auditoria-proyectos-hechos-con-ia-rd/` (ambas mostraron «Se ha solicitado la indexación»). Dato reportado por Abel; Claude no tiene acceso a Search Console para comprobarlo. Solicitar indexación no garantiza que ni cuándo se indexen.
- Medir 28 días antes/después: consultas «agente de voz con IA república dominicana», «call center con IA», «auditoría proyecto hecho con ChatGPT / Lovable»; GA4 `whatsapp_click` por `page_key`.
