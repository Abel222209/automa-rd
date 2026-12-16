# Misión SEO RD — 15-dic-2026

## Punto de partida (verificado en producción el 15-dic-2026)
Producción (`?v=20261212-m14`, tras Cloudflare) ya difería del repo: 13 URLs 200 con FAQ + JSON-LD coincidentes con el texto visible. El repo se sincronizó con producción (commit `98569ac`, decodificando la ofuscación de correos de Cloudflare) antes de tocar nada.

## Cambios
- 2 páginas nuevas por intención, solo con hechos de los casos verificados: `/captador-clientes-dealers-vehiculos-rd/` y `/control-inventario-ia-rd/`.
- Enlaces internos: pie de todas las páginas, tarjetas relacionadas (hub, casos, CRM, IA negocios locales, n8n/ERP), enlaces desde las fichas de casos y desde la portada.
- Títulos ≤60 y descripciones ≤160 en 8 páginas que los excedían (sin tocar H1/canonical).
- sitemap (17 URLs, lastmod 2026-12-15), llms.txt, llms-full.txt, `.cpanel.yml` (todas las páginas; ruta `$HOME/automatizard.com/` PENDIENTE de confirmar).

## Pendiente de Abel (no inventado)
Nombre/autorización de clientes, métricas auditadas antes/después, canales exactos del captador, con qué sistemas se conecta el inventario.

## Medir en Search Console (semanas 1–8)
Rendimiento > Resultados de búsqueda, filtro Página = cada URL nueva/modificada; comparar 28 días antes/después de la fecha de despliegue: impresiones, clics, CTR, posición media; filtro País = República Dominicana. Consultas objetivo: «captador de clientes dealers», «software dealers república dominicana», «control de inventario con IA». Inspección de URL + solicitar indexación de las 2 páginas nuevas y reenviar el sitemap. En GA4, evento `whatsapp_click` por `page_key`.
