# Misión SEO — 3 páginas (costo chatbot, e-CF, Santiago/Cibao) — 15-dic-2026

Fecha de consulta de todas las fuentes: **15 dic 2026**. No se tuvo acceso a Search Console ni a datos de volumen: la intención y la competencia salen de resultados de búsqueda públicos, no de métricas.

## 1. Batería de búsquedas (intención, consultas, competencia)

| Tema | Consultas probadas | Intención | Lo que domina hoy el resultado |
|---|---|---|---|
| Costo de chatbot WhatsApp RD | «cuánto cuesta un chatbot de WhatsApp República Dominicana precio mensual»; «precios WhatsApp Business Platform Meta tarifas por mensaje» | Comercial/precio (informacional con intención de compra) | Blogs de proveedores (SendPulse, Aurora Inbox, Asisteclick), páginas de precios de plataformas (Botmaker, respond.io), comparadores (Capterra RD, useinvent) y un artículo dominicano de Revista Mercado. No hay un precio público RD de agencias locales. |
| e-CF vía proveedor autorizado | «DGII facturación electrónica e-CF proveedor de servicios autorizado calendario»; «DGII comprobante fiscal electrónico requisitos certificación» | Informacional/transaccional (cumplimiento) | DGII (portal e-CF, ayuda, FAQ, guías), blogs de proveedores y software contable (Alegra, Edicom, Sovos, Siempre al Día). |
| Santiago / Cibao | «automatización empresas Santiago de los Caballeros Cibao agencia chatbot WhatsApp» | Local/comercial | No aparecen agencias locales claras en Santiago/Cibao; salen guías genéricas y el artículo de Revista Mercado. Hay hueco local, pero no hay datos de volumen. |

Límites: la búsqueda web es US-only y no mide volumen, dificultad ni CTR; no se afirma posición ni tráfico esperado.

## 2. Auditoría previa (repo y producción)
- Producción tenía 15 URLs (17 en sitemap con llms). Ninguna cubría e-CF/DGII.
- `/chatbot-whatsapp-empresas-rd/` ya tiene una sección «¿Cuánto cuesta…?» y una pregunta frecuente de precio: se mantiene como página de servicio y se enlaza a la nueva guía para no canibalizar (la nueva profundiza en factores de costo, qué incluye y rangos citados).
- `/agencia-automatizacion-santiago/` ya cubría sede en Santiago, Cibao, sesiones presenciales/remotas y FAQ.

## 3. Decisión de la página 3 (Santiago/Cibao)
**No se crea URL nueva.** La intención de «automatización/agencia en Santiago y el Cibao» es la misma que la de la URL existente; una página nueva sería doorway y canibalizaría. Se amplió `/agencia-automatizacion-santiago/`: título, meta, H1 y migas ahora mencionan Santiago y el Cibao; nueva sección «Santiago y el Cibao» (cómo se trabaja desde la sede y con empresas de otras ciudades, enlaces por necesidad) y 2 preguntas frecuentes nuevas (visibles y en JSON-LD). Sin clientes, casos, cifras ni oficinas inventadas. La lista de ciudades (La Vega, Moca, Puerto Plata, San Francisco de Macorís, Mao) es cobertura de atención, no presencia física: **Abel debe confirmarla.**

## 4. Fuentes
**DGII (oficiales):**
- Portal e-CF (formas de implementar, requisitos, proveedores): https://dgii.gov.do/cicloContribuyente/facturacion/comprobantesFiscalesElectronicosE-CF/Paginas/default.aspx
- Listados y calendario (Ley 32-23, 12/24/36 meses; 15 mayo 2026 para pequeños, micro y no clasificados): https://dgii.gov.do/cicloContribuyente/facturacion/comprobantesFiscalesElectronicosE-CF/Paginas/Listados-contribuyentes-obligados-implementar-facturacion-electronica.aspx
- Comunidad de Ayuda DGII CA4001 (requisitos; autorización vía proveedor certificado): https://ayuda.dgii.gov.do/dgii/topics/ca1694-cuales-son-los-requisitos-para-emitir-un-e-cf
- Lista oficial de proveedores (enlazada desde el portal): https://dgii.gov.do/cicloContribuyente/facturacion/comprobantesFiscalesElectronicosE-CF/Paginas/Proveedores-servicios-FE-autorizados.aspx

**Rangos de competencia (no son precios de Automatiza RD; consulta 15 dic 2026):**
- Botmaker: https://botmaker.com/prices (Standard USD 149/mes, 3.000 conversaciones; Scale USD 249/mes, 5.000; Pro USD 499/mes, 10.000; pago único USD 99 por cuenta WhatsApp Business Platform; Enterprise bajo solicitud). La misma página muestra en un simulador USD 150/250; se citaron las tarjetas de plan.
- SendPulse: https://sendpulse.com/latam/prices/messengers (plan gratuito: 3 chatbots, 10.000 mensajes/mes; ejemplo de plan de pago: USD 631,20/mes para 120.000 suscriptores).
- Revista Mercado, 18 nov 2026: https://revistamercado.do/technology/devices/negocios-que-venden-por-whatsapp-con-ia-bajan-sus-costos-como-funciona-y-cuanto-ahorra-una-mipyme/ (Avify, US$0.011 por mensaje de utilidad, según su CEO).
- Meta (oficial): https://whatsappbusiness.com/es-la/products/platform-pricing/?country=Dominican%20Republic (cuatro categorías; tarifas varían por mercado y categoría). La tabla de tarifas por país no se pudo leer en el HTML; no se citó ninguna cifra de Meta. Hay discrepancia entre fuentes sobre el cobro de mensajes de servicio: la página lo advierte.

## 5. Pendientes para Abel
Confirmar ciudades de cobertura; lista de proveedores e-CF con integración ya probada; fecha de Grandes Locales y Medianos (la DGII solo da meses); verificar qué mensualidad cubre exactamente cada plan antes de publicar cualquier precio propio.

## 6. Medición
Search Console, filtro país RD y por página, 28 días antes/después del despliegue: consultas «cuánto cuesta chatbot whatsapp», «e-cf proveedor autorizado», «automatización santiago cibao»; impresiones, clics, CTR, posición. GA4: `whatsapp_click` por `page_key`.
