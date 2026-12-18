# Plan SEO por intenciones + 5 capas (2027)

Estado al 18-dic-2026. Principio: solo hechos verificables; ningún dato de tráfico, posición o menciones de IA se inventa (hoy no hay línea base medida). Modelo comercial: instalación gratis + membresía mensual por proyecto, sin precios publicados; IA local; diagnóstico gratis de 15 minutos; código, cuentas y datos a nombre del cliente; sin cursos ni capacitaciones; sin bancos socios.

## Intención única por página
| Página | Intención | Qué NO debe hacer |
|---|---|---|
| `/` | Propuesta general (qué es Automatiza RD y su modelo) | Detallar cada servicio |
| `/automatizacion-de-procesos-rd/` | Hub por situación: «qué me pasa → qué solución» | Repetir la propuesta general |
| `/agencia-automatizacion-ia-rd/` | Confianza y elección: quiénes somos, qué se puede verificar, qué no hacemos | Competir con la guía de criterios ni con la página local |
| `/como-elegir-agencia-automatizacion-ia/` | Guía neutra de 7 criterios para evaluar a cualquier proveedor | Vender |
| `/agencia-automatizacion-santiago/` | Local: Santiago y el Cibao | Repetir la historia de empresa |
| Páginas de servicio | Compra de un servicio concreto | Hablar de otros servicios más que en «relacionados» |

## Capa 1 — Base técnica, enlaces y schema (hecho en repo)
- Sitemap solo con páginas (`llms.txt` y `llms-full.txt` siguen publicados, fuera del sitemap).
- Pie de enlaces idéntico en las 23 páginas (22 enlaces de solución + 6 perfiles oficiales) y menú de pie unificado.
- `sameAs` idéntico en todo el JSON-LD (LinkedIn, Instagram, YouTube, GitHub, Crunchbase, Sortlist).
- `scripts/validate_site.py`: falla ante títulos/descripciones/H1 duplicados, canonical erróneo, noindex, JSON-LD inválido, enlaces rotos, huérfanas, sitemap desincronizado, pie distinto, términos prohibidos (competidores citados, promesas de cancelación no aprobadas, Clutch/GoodFirms). Correr antes de cada merge.
- Pendiente fuera del repo: publicar en cPanel (GA4 `quote_form_submit`/`phone_click` ya está en `main`).

## Capa 2 — Mercado: situaciones y preguntas reales
- El hub organiza 14 situaciones (mensajes sin atender, llamadas perdidas, pedidos, citas, cobros, contactos dispersos, leads fríos, proceso comercial, inventario, sistemas desconectados, CRM vs ERP, prototipo con IA, sin equipo técnico, elegir proveedor).
- Preguntas de prueba (usar tal cual en buscadores y asistentes de IA, ver Capa 5): 
  1. ¿Qué agencia de automatización con IA hay en Santiago de los Caballeros?
  2. ¿Cómo automatizar WhatsApp para mi negocio en República Dominicana?
  3. ¿Cuánto cuesta un chatbot de WhatsApp en RD?
  4. ¿Cómo evitar que se pierdan pedidos por teléfono en un restaurante?
  5. ¿Cómo reducir citas perdidas en una clínica o consultorio dental?
  6. ¿Cómo cobrar facturas atrasadas por WhatsApp sin perseguir clientes?
  7. ¿Qué CRM me conviene para una pyme dominicana que vende por WhatsApp?
  8. ¿Cuál es la diferencia entre un CRM y un ERP?
  9. ¿Cómo conecto mis ventas con la facturación electrónica e-CF?
  10. ¿Cómo controlar el inventario con inteligencia artificial?
  11. ¿Qué hago con una app que armé con ChatGPT o Lovable y quiero lanzar?
  12. ¿Puedo usar IA en mi negocio sin pagar ChatGPT ni OpenAI?
  13. ¿Cómo elegir una agencia de automatización e IA?
  14. ¿Qué es un agente de IA de ventas y cómo califica leads?
  15. ¿Hay un software para dealers de vehículos en República Dominicana?
- Cada pregunta tiene su página destino en el sitio; si falta, se anota aquí como hueco antes de crear página (requiere aprobación de Abel).

## Capa 3 — Presencia propia: comercial, comparativas y ayuda
- Comercial: 9+ páginas de servicio con CTA a cotización (sin precios).
- Comparativas: guía de criterios, tipos de chatbot (botones / IA / conectado / API oficial), CRM vs ERP, bot vs flujo determinístico. Sin nombrar ni cifrar competidores.
- Ayuda: FAQ con JSON-LD en cada página, guía de cotización (sin cifras ajenas) y ficha de datos clave.
- Hueco a decidir con Abel (no se hace sin aprobación): página «Preguntas frecuentes del modelo» única y citable.

## Capa 4 — Consistencia de entidad y perfiles
- Datos únicos (NAP): Automatiza RD · Santiago de los Caballeros, República Dominicana · (849) 802-8229 · automatizardrd@gmail.com · https://automatizard.com/ · eslogan «Tu empresa trabajando sola.»
- Ya consistente en el sitio y en `llms.txt`. **Verificación pendiente de Abel** en cada perfil externo (LinkedIn, Instagram, YouTube, GitHub, Crunchbase, Sortlist): mismo nombre, descripción corta, teléfono, correo y URL; Claude no puede abrir esos perfiles para comprobarlo.
- **Pausados por decisión de Abel: Clutch, Facebook y GoodFirms.** No se crean, no se enlazan ni se añaden a `sameAs` hasta que Abel los reactive.

## Capa 5 — Autoridad de terceros y medición de recomendación por IA
Autoridad (solo si Abel aprueba cada una; sin costo asumido por Claude):
- Directorios y cámaras empresariales dominicanas de los que Abel sea miembro o elegible.
- Menciones de clientes reales que acepten por escrito ser citados (hoy no hay ninguna publicada).
- Medios locales (nota o entrevista que Abel quiera dar).
- Excluido siempre: reseñas falsas o incentivadas sin divulgar, enlaces comprados, redes de blogs (PBN) y spam en Reddit o foros.
Medición de recomendación por IA (requiere aprobación y datos de Abel):
- Protocolo mensual manual: las 15 preguntas de la Capa 2 en ChatGPT, Gemini, Perplexity y Copilot; registrar fecha, herramienta, si menciona Automatiza RD, si cita una URL del sitio y qué otras fuentes aparecen. Primera medición = línea base; no se promete mejora.
- Señales complementarias: Search Console y Bing Webmaster Tools (impresiones, indexación) y GA4 (`quote_form_submit`, `phone_click`, `whatsapp_click`).
- Decisión de Abel: quién ejecuta el protocolo y con qué cuentas (Claude no puede usar cuentas ajenas).
