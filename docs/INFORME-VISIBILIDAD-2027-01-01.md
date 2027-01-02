# Automatiza RD — Auditoría SEO, GEO y autoridad externa
Fecha: 1 de enero de 2027 (RD). Base auditada: main 36df9bd. No es un informe de tráfico ni una garantía de recomendaciones.

## Evidencia de producción
- La portada descargada mediante curl coincide byte a byte con la portada de main (SHA256 415984c28bd3035866cc8b4c5284dd52ba3928d723b85dd31f68e3bd7f33caf0).
- Sitemap: 30 URL. Las 30 devuelven HTTP 200, URL final canónica sin redirección, una etiqueta H1, canonical correcto y sin X-Robots-Tag noindex observado.
- robots.txt publicado permite Googlebot, Bingbot, Applebot, OAI-SearchBot y otros agentes indicados. Las reglas explícitas no heredaban las exclusiones /admin/ y /private/ del comodín; corregidas sin alterar el consentimiento de bots. Robots no es seguridad de acceso.
- 7 redirecciones de legado ya funcionan (sectores.html, servicios.html, simuladores, sector-clinicas.html, sector-inmobiliaria.html, sector-restaurante.html y sector-ventas.html). Las tres rutas sin equivalente (hotel, seguros, /de/) devuelven 404 correctamente.
- En una muestra de búsqueda web de `site:automatizard.com` no aparecieron páginas propias. Esto no prueba desindexación en Google/Bing; revisar las propiedades verificadas de Search Console y Bing Webmaster Tools. No ejecutar envíos duplicados.
- Confirmados en fuentes públicas: [Sortlist](https://www.sortlist.com/agency/automatiza-rd) (0 reseñas), [LinkedIn](https://www.linkedin.com/company/automatiza-rd/) y [GitHub de la organización](https://github.com/automatiza-rd), los dos últimos enlazan al sitio. GitHub de la organización no muestra repositorios públicos. DD/Livio incluye Automatiza RD desde el 22-12-2026 en [Software](https://www.dd.com.do/dominican-business-economy/information-technology/software/).
- Crunchbase no pudo confirmarse mediante búsqueda; no se elimina sin evidencia. No se crean Clutch/GoodFirms/Facebook por decisión previa. Instagram/YouTube no existen como perfiles propios: corregido texto visible; los servicios que conectan canales de terceros conservan sus menciones.

## Cambios de este lote
1. Títulos comerciales vigentes y diferenciación de intención: hub de procesos, chatbot y sectores. Título, OG, Twitter, JSON-LD y archivos llms sincronizados.
2. Corrección de los perfiles visibles y enlaces concretos que permiten comprobar identidad, sin afirmar que un directorio avala a la empresa.
3. Recurso original: matriz de diagnóstico CSV, con ejemplo aritméticamente comprobado, sin datos de cliente ni valores comerciales inventados; metodología en la guía para elegir agencia. Se enlaza desde la página de agencia y archivos llms. No se crean páginas delgadas o duplicadas.
4. e-CF: la página mostraba un plazo original vencido sin reflejar la extensión. El [Aviso 06-26](https://www.dgii.gov.do/publicacionesOficiales/avisosInformativos/Documents/2026/06-26.pdf) amplió el último grupo hasta noviembre; la [DGII del 30-11-2026](https://dgii.gov.do/noticias/Paginas/Nuevos-plazos-Facturacion-Electronica-colmados-pymes-otros-sectores.aspx) anunció nuevos plazos durante Q1 2027. No inventar fecha definitiva. [Grandes Locales y Medianos](https://dgii.gov.do/noticias/Paginas/DGII-informa-emision-exclusiva-de-facturas-electronicas-para-Grandes-Locales-y-Medianos-contribuyentes-desde-noviembre.aspx): emisión exclusiva desde noviembre conforme a condiciones regulatorias. Se conserva el rol de integrador, no proveedor certificado ni asesor tributario.
5. Sitemap lastmod cambiado solo en las seis páginas editadas. Copia de CSV en .cpanel.yml. Validador reforzado con controles de títulos sociales, robots y datos de la matriz. GTM-MQDN7PNG, scripts de interacción, precios, datos NAP y condiciones comerciales intactos.

## Verificación reproducible
- `python scripts/validate_site.py`: 30 páginas; 0 problemas.
- `node --check script.js`: OK.
- `git diff --check`: OK.
- Despliegue simulado con .cpanel.yml redirigiendo DEPLOYPATH a un directorio temporal: las 30 páginas, JSON-LD, canonical, CSV y llms quedaron presentes, GTM intacto. No se tocó cPanel.

## Despliegue e indexación
Tras revisión y merge, usar el runbook existente con respaldo y sin borrar extras. Verificar los 6 HTML modificados, robots, sitemap, llms y CSV en producción. En Google Search Console y Bing, revisar cobertura de las 30 URL, inspeccionar los HTML modificados y enviar sitemap/IndexNow únicamente si no se hizo para el mismo despliegue. No atribuir los cambios a posiciones o citas antes de medir.

## Siguiente prioridad: autoridad real fuera del sitio
- Sortlist: comprobar que descripción, contacto y modelo comercial sean coherentes; pedir a clientes reales que dejen una opinión voluntaria, sin incentivos ni texto predeterminado.
- LinkedIn: difundir el recurso de diagnóstico y el anuncio e-CF con fuentes oficiales; enlazar al artículo correspondiente, no solo a la portada.
- Directorio de expertos n8n: [programa cerrado](https://n8n.io/expert-partners/) pide actividad de comunidad, 3 clientes activos n8n y cobertura de regiones específicas; no presentar Automatiza RD como partner ni aplicar con información no confirmada.
- Alternativa de autoridad técnica: [Creator Hub](https://support.n8n.io/article/becoming-an-n8n-template-creator-and-getting-help). Crear tres plantillas originales, sin credenciales ni datos reales, probarlas en n8n y enviar de una en una con aprobación del propietario; 3 aprobadas habilitan la categoría de creador verificado. No es alianza comercial ni prueba de resultados de clientes.
- Medición independiente: mantener las 15 consultas del plan 5 capas y comparar tras al menos 7 días en ChatGPT, Gemini, Copilot y Perplexity, cuando estén accesibles. Registrar respuesta, enlace citado, ubicación/estado de sesión y competidores. No inferir ranking nacional de una prueba individual.
- Google Business Profile: únicamente de área de servicio si cumple elegibilidad real; no inventar dirección/horario. El mismo teléfono en ambas marcas puede causar ambigüedad, mantener datos vigentes hasta decisión de Abel.
- No crear fichas, contactar clientes o asumir costes sin autorización específica.
