# Playbook y Auditoría SEO Local Legítimo — Automatiza RD (2026-12-20)

> Alcance autorizado por Abel: **100% tácticas legítimas (white-hat)**. Cero reseñas falsas, GBP comprado, direcciones ficticias, CTR artificial, PBN, compra de enlaces/reseñas, keyword stuffing, schema engañoso ni datos inventados. Todo dato no verificado permanece marcado como **PENDIENTE Abel/Abby**.
>
> Base auditada: `main` (`8809546`) / producción en vivo (`c1d6e58`, `https://automatizard.com/`). **Sin despliegue a producción hasta aprobación de Abby.**

---

## Resumen priorizado de hallazgos

| Prioridad | Área | Hallazgo | Estado |
|---|---|---|---|
| **P1 — Alta** | Schema JSON-LD | **5 referencias `@id` `#service` colgadas** (`WebPage.about` apuntando a un `#service` inexistente en `agentes-ia-ventas-calificacion-seguimiento-leads-rd/`, `sistema-comercial-automatizado-agentes-ia-rd/`, `conectar-facturacion-electronica-e-cf-rd/`, `crm-vs-erp-diferencia-automatizacion-rd/` y `cuanto-cuesta-chatbot-whatsapp-rd/`). | Corregido en **PR #28** |
| **P1 — Alta** | GBP (Externo) | No aparece ficha verificada de Google Business Profile en búsqueda web para `Automatiza RD` + `automatizard.com` + `Santiago`. Tampoco constan `hasMap`, `streetAddress`, `geo` ni `openingHoursSpecification`. | **PENDIENTE Abel** (verificación externa) |
| **P1 — Alta** | IA / GEO | `llms-full.txt` omitía **4 páginas canónicas** (`/automatizacion-n8n-erp-ocr/`, `/ia-para-negocios-locales/`, `/casos-automatizacion-rd/`, `/como-elegir-agencia-automatizacion-ia/`), tenía conteo desactualizado (`13 soluciones + 2 diferenciadores` vs 16 listadas), citaba `Formación corporativa` sin aclarar que no impartimos cursos, y ni `llms.txt` ni `llms-full.txt` reflejaban la regla de cancelación aprobada en vivo. | Corregido en **PR #30** |
| **P2 — Media** | Schema JSON-LD | La entidad `#organization` (`LocalBusiness` / `ProfessionalService`) difería entre `index.html`, `agencia-automatizacion-santiago/` (sin `description`) y `datos-clave-automatiza-rd/` (sin `alternateName`, `description` ni `image`, y con `og:type="article"` siendo `AboutPage`). | Corregido en **PR #29** |
| **P2 — Media** | CI / Calidad | `scripts/validate_site.py` no detectaba `@id` colgados ni URLs faltantes en `llms.txt` / `llms-full.txt`. | Corregido en **PR #31** (fusionar tras #28 y #30) |
| **P2 — Media** | Perfiles externos | Los 6 perfiles `sameAs` están unificados en las 23 páginas y 3 nodos `#organization` (Sortlist aparece indexado en búsqueda web). Falta verificar manualmente **dentro de cada perfil** que nombre, teléfono, correo, ciudad y URL coincidan. | **PENDIENTE Abel/Abby** |
| **P3 — Baja** | `sitemap.xml` / `dateModified` | Todas las URLs mantienen `<lastmod>2026-12-18</lastmod>` y 6 páginas tienen `dateModified` entre `2026-12-10` y `2026-12-13`. No se hicieron cambios masivos artificiales; actualizar `<lastmod>` solo cuando cambie el contenido visible. | Observación (higiene) |
| **OK** | NAP web | `Automatiza RD`, `(849) 802-8229` (`tel:+18498028229`, `wa.me/18498028229`), `automatizardrd@gmail.com` (protegido con `email_off`) y `Santiago de los Caballeros, RD` consistentes en las **23/23** páginas. | Verificado |
| **OK** | FAQ y Breadcrumbs | `FAQPage`: **0 discrepancias** (todas las preguntas y respuestas son visibles en página). `BreadcrumbList`: **22/22** subpáginas coinciden con `<nav aria-label="Ruta de navegación">` (`/` con `aria-hidden="true"`). | Verificado |
| **OK** | Reseñas y precios | **0** nodos `Review` / `AggregateRating`, **0** testimonios inventados, **0** precios inventados (solo `$0` en instalación gratis en `/` y `/chatbot-whatsapp-empresas-rd/`). | Verificado |
| **OK** | Puerta local (doorway) | Solo existe 1 página ciudad: `/agencia-automatizacion-santiago/` (1,365 palabras, intención local real). No hay páginas duplicadas por ciudad. El solapamiento de 8-gramas entre páginas de servicio corresponde al bloque compartido de contacto/garantías/CTA. | Verificado |

---

## 1. Google Business Profile (GBP) — Ficha operativa

> **Regla:** No crear ni inventar dirección física de calle, horarios, categorías no disponibles ni precios fijos. Si Automatiza RD atiende como negocio de área de servicio sin atención al público en local fijo, configurar GBP como **Service Area Business (SAB)** ocultando la dirección postal (solo si cumple las políticas reales de verificación de Google).

- **Nombre exacto (sin keyword stuffing):** `Automatiza RD`
- **Sitio web:** `https://automatizard.com/`
- **Teléfono principal:** `(849) 802-8229` (`+1 849-802-8229`)
- **Correo de contacto:** `automatizardrd@gmail.com` (no siempre visible públicamente en GBP; usar en perfiles/web)
- **Área de servicio verificada:** Santiago de los Caballeros (sede), región del Cibao, Santo Domingo y toda la República Dominicana.
- **Dirección física / Horario / Atributos / URL de reseña (`g.page`) / Place ID:** **PENDIENTE Abel** (confirmar los datos reales antes de publicarlos en GBP o en JSON-LD).
- **Categorías candidatas (confirmar disponibilidad exacta en la interfaz de GBP en español):**
  - *Principal (candidata):* Agencia de automatización / Consultor empresarial / Empresa de software *(elegir la que exista exactamente en el selector de GBP y mejor describa la actividad principal; **PENDIENTE Abel**)*.
  - *Secundarias (candidatas, solo si reflejan servicios reales prestados):* Empresa de software, Servicio de marketing por internet (por SEO/GEO), Consultor de informática.
- **Descripción sugerida para GBP (basada solo en hechos publicados, ≤750 caracteres):**
  > Automatiza RD es una empresa dominicana con sede en Santiago de los Caballeros especializada en orden operativo, automatización de procesos empresariales con n8n, integración con ERP y OCR, agentes de IA para WhatsApp, agentes de voz, CRM a medida, cobranzas, inventario y auditoría de proyectos con IA para PYMEs en toda República Dominicana. Trabajamos bajo un modelo de instalación gratis y membresía mensual por proyecto, con diagnóstico gratis de 15 minutos, laboratorio propio para IA local y propiedad del código, las cuentas y los datos para el cliente. No ofrecemos cursos ni capacitaciones: entregamos sistemas operando y procedimientos documentados.
- **Servicios para cargar en GBP (sin precios fijos inventados; indicar «Cotización a medida» / «Instalación gratis + membresía mensual»):**
  1. Orden operativo (Mapa + SOPs)
  2. Automatización de procesos con n8n, ERP y OCR
  3. Chatbot y agente de IA para WhatsApp Business
  4. Sistema de pedidos por WhatsApp a despacho
  5. Control de inventario y reabastecimiento con IA
  6. Agentes de voz y call center con IA
  7. Facturación automática y recordatorios de cobranza por WhatsApp
  8. CRM a medida para PYMEs y dealers de vehículos
  9. Captura y seguimiento automático de leads
  10. Reportes automáticos y tableros gerenciales
  11. Marketplace con pasarela de pago
  12. Auditoría y puesta en producción de proyectos con IA
  13. Conexión de sistemas con e-CF (mediante proveedor autorizado por la DGII)
  14. Estudio de comportamiento del cliente en tienda (retail y supermercados)
  15. SEO y posicionamiento para IA (GEO)
  16. Inteligencia artificial local (laboratorio propio)
- **Enlaces recomendados en GBP (cuando estén activos):**
  - Sitio web: `https://automatizard.com/` (o con UTM limpia de medición si Abel lo aprueba, p. ej. `?utm_source=google&utm_medium=organic&utm_campaign=gbp`)
  - Enlace de cita/diagnóstico: `https://wa.me/18498028229` (confirmar que GBP acepte el formato o usar `/#contacto`)

---

## 2. Consistencia NAP (Nombre, Dirección, Teléfono)

| Dato | Web (23 páginas) | Schema `#organization` | `llms.txt` / `llms-full.txt` | GBP / 6 perfiles externos |
|---|---|---|---|---|
| **Nombre** | `Automatiza RD` | `Automatiza RD` (`alternateName` unificado en PR #29) | `Automatiza RD` | **PENDIENTE verificar** |
| **Ubicación** | Santiago de los Caballeros, RD | `PostalAddress`: `Santiago de los Caballeros`, `Santiago`, `DO` (sin `streetAddress` hasta confirmar) | Santiago de los Caballeros, República Dominicana | **PENDIENTE verificar** |
| **Teléfono** | `(849) 802-8229` (`tel:+18498028229`) | `+1-849-802-8229` | `(849) 802-8229` / `https://wa.me/18498028229` | **PENDIENTE verificar** |
| **Correo** | `automatizardrd@gmail.com` (`<!--email_off-->`) | `automatizardrd@gmail.com` | `automatizardrd@gmail.com` | **PENDIENTE verificar** |
| **Web** | `https://automatizard.com/` | `https://automatizard.com/` | `https://automatizard.com/` | **PENDIENTE verificar** |

---

## 3. Citaciones legítimas y perfiles oficiales (`sameAs`)

**Activos y consistentes en las 23 páginas y 3 nodos `#organization`:**
- LinkedIn: `https://www.linkedin.com/company/automatiza-rd/`
- Crunchbase: `https://www.crunchbase.com/organization/automatiza-rd`
- GitHub: `https://github.com/automatiza-rd`
- YouTube: `https://www.youtube.com/@automatizard`
- Instagram: `https://www.instagram.com/automatiza.rd/`
- Sortlist: `https://www.sortlist.com/agency/automatiza-rd` *(confirmado indexado en búsqueda web)*

**Pausados por decisión de Abel (NO crear, NO enlazar, NO añadir a `sameAs`):**
- Clutch, Facebook y GoodFirms.

**Citaciones legítimas futuras (solo si Abel es miembro/elegible y aprueba cada una):**
- Bing Places (importar desde GBP una vez verificado).
- Apple Business Connect (tras verificación telefónica de Abel).
- Cámaras de comercio y asociaciones empresariales dominicanas de las que Abel sea miembro (p. ej. cámara local de Santiago si aplica).
- Menciones editoriales de prensa local o clientes reales que autoricen por escrito ser citados.
- **Prohibido:** directorios spam, granjas de enlaces, compra de menciones, PBN o perfiles duplicados.

---

## 4. Páginas servicio-ciudad (anti-doorway)

- **Estado actual:** Solo **1** página local dedicada: `/agencia-automatizacion-santiago/` (`1,365` palabras, cobertura de Santiago y el Cibao, intención local real, casos y contexto verificables).
- **Auditoría anti-duplicación:** El análisis de 8-gramas confirmó que el solapamiento entre páginas verticales (p. ej. `restaurantes` y `citas`) proviene únicamente del bloque compartido de contacto/garantías/CTA. Cada página tiene contenido específico de su industria (~955 a 1,668 palabras).
- **Criterio para futuras páginas ciudad (p. ej. Santo Domingo):** **NO crear** páginas ciudad cambiando solo el nombre del lugar. Solo crear una nueva página local cuando existan: (a) demanda/intención verificable, (b) operación/atención confirmada por Abel en esa ciudad, (c) contenido y casos únicos (no plantilla), y (d) aprobación previa de Abel.

---

## 5. Schema válido y veraz

- **`LocalBusiness` / `ProfessionalService` (`#organization`):** Unificado entre `/`, `/agencia-automatizacion-santiago/` y `/datos-clave-automatiza-rd/` (PR #29). Sin campos inventados.
- **`Service`:** Presente en todas las páginas de servicio reales (14 previos + 3 añadidos en PR #28 = **17** `Service` válidos). `conectar-facturacion-electronica-e-cf-rd/` aclara expresamente que *Automatiza RD no es proveedor de e-CF*.
- **`Offer`:** Solo descripción veraz (`Instalación gratis y membresía mensual por proyecto tras diagnóstico gratis de 15 minutos`), **sin `price` numérico inventado**.
- **`FAQPage`:** 23/23 páginas, **0** preguntas/respuestas ocultas o discrepantes.
- **`BreadcrumbList`:** 22/22 subpáginas sincronizadas con `<nav aria-label="Ruta de navegación">`.
- **Pendientes en schema (solo si Abel los confirma y publica en web):** `streetAddress`, `postalCode`, `geo` (solo si local abierto al público), `openingHoursSpecification`, `hasMap` (URL real de GBP), `founder`, `foundingDate`, `taxID` (RNC).

---

## 6. Proceso legítimo de reseñas reales

> **Estado actual:** 0 reseñas publicadas en la web y 0 nodos `Review`/`AggregateRating`. Esto es correcto y honesto hasta contar con reseñas reales verificables.

**Cuándo pedir una reseña:** Solo a clientes reales con un sistema ya entregado/operando (nunca a conocidos, empleados ni a cambio de dinero/descuentos).

**Flujo legítimo:**
1. Obtener el enlace oficial corto de reseña desde la ficha GBP verificada (**PENDIENTE Abel**).
2. Enviar una solicitud breve, respetuosa y sin incentivos por WhatsApp o correo:
   > «Hola [Nombre], gracias por confiar en Automatiza RD para [sistema instalado]. Si te ha resultado útil, ¿podrías dejarnos una reseña honesta en Google sobre cómo te ayudó? Nos ayuda muchísimo a seguir mejorando y a que otras empresas nos conozcan con transparencia: [enlace real de GBP]. ¡Gracias!»
3. **Cómo responder reseñas reales (siempre en ≤48 h hábiles si aplica):**
   - *Positiva:* agradecer por el nombre, mencionar el proyecto/proceso (sin revelar datos privados ni keyword stuffing) y reiterar disponibilidad.
   - *Negativa o crítica:* responder con calma y hechos, disculparse por cualquier fricción real, ofrecer continuar por `(849) 802-8229` o `automatizardrd@gmail.com` y nunca atacar al cliente ni pedir borrar la reseña.
4. **Regla para la web y schema:** Solo enlazar reseñas verificables de Google y **solo** añadir `Review`/`AggregateRating` cuando existan reseñas reales visibles en la página con permiso escrito si se cita el nombre del cliente.

---

## 7. Autoridad para IA / GEO

- `robots.txt`: permite explícitamente `Googlebot`, `Bingbot`, `Applebot`, `DuckDuckBot`, `Slurp`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`.
- `llms.txt` y `llms-full.txt`: sincronizados con las **23/23** páginas canónicas, `16 soluciones y diferenciadores`, aclaración de formación corporativa y política de cancelación aprobada (PR #30).
- Fuentes oficiales verificables enlazadas: páginas oficiales de la **DGII** en `/conectar-facturacion-electronica-e-cf-rd/` (consulta 15 dic 2026).
- **Línea base pendiente (Capa 5 de `PLAN-SEO-5-CAPAS-2027.md`):** Ejecutar manualmente las 15 preguntas de prueba en ChatGPT, Gemini, Perplexity y Copilot para registrar menciones reales, URLs citadas y brechas (**PENDIENTE Abel/Abby**).

---

## Pendientes para Abel / Abby (NO inventados)

| # | Dato o acción pendiente | Responsable | Para qué se necesita |
|---|---|---|---|
| 1 | Crear/verificar **Google Business Profile** (o confirmar si ya existe y compartir enlace `g.page` / Place ID). | Abel | Pilar 1, `hasMap` en schema y enlace real de reseñas. |
| 2 | Confirmar si Automatiza RD tiene **dirección física abierta al público** o es **SAB** (área de servicio sin calle pública). | Abel | GBP y `PostalAddress` / `geo`. |
| 3 | Confirmar **horario real de atención** (días y horas, zona horaria RD). | Abel | GBP y `openingHoursSpecification`. |
| 4 | Confirmar **categorías principal y secundarias** disponibles en GBP en español y **atributos reales**. | Abel | Completar GBP sin suposiciones. |
| 5 | Verificar **NAP idéntico dentro de los 6 perfiles** (`LinkedIn`, `Crunchbase`, `GitHub`, `YouTube`, `Instagram`, `Sortlist`). | Abel / Abby | Consistencia de entidad (Pilar 2 y 3). |
| 6 | Importar **Bing Places** y verificar **Apple Business Connect** tras aprobar GBP. | Abel | Cobertura local en Bing Maps y Apple Maps. |
| 7 | Confirmar si desea publicar **fundador, año de fundación o RNC** (`founder`, `foundingDate`, `taxID`). | Abel | Autoridad E-E-A-T / entidad verificable. |
| 8 | Aprobar lista de **cámaras/directorios dominicanos** elegibles y **responsable de la línea base IA/GEO** (15 preguntas). | Abel | Pilar 3 y Pilar 7. |
| 9 | Decidir si corresponde una **futura página para Santo Domingo** (solo con diferenciación y evidencia local real). | Abel / Abby | Pilar 4 (sin doorway pages). |

---

## Checklist maestro de verificación post-despliegue (tras aprobación de Abby)

- [ ] **PRs fusionados en orden:** PR #28 (`fix/schema-dangling-service-ids`), PR #29 (`fix/schema-org-entity-consistency`), PR #30 (`docs/llms-full-geo-sync`), PR #31 (`chore/validate-site-jsonld-refs`) y este PR.
- [ ] **CI:** workflow `Validar sitio` en verde en `main`.
- [ ] **Validación en servidor cPanel:** `python3 scripts/validate_site.py` → `23 páginas revisadas; 0 problemas`.
- [ ] **URLs HTTP 200 + `Last-Modified` actualizado:**
  - [ ] `/agentes-ia-ventas-calificacion-seguimiento-leads-rd/`
  - [ ] `/sistema-comercial-automatizado-agentes-ia-rd/`
  - [ ] `/conectar-facturacion-electronica-e-cf-rd/`
  - [ ] `/crm-vs-erp-diferencia-automatizacion-rd/`
  - [ ] `/cuanto-cuesta-chatbot-whatsapp-rd/`
  - [ ] `/agencia-automatizacion-santiago/`
  - [ ] `/datos-clave-automatiza-rd/`
  - [ ] `/llms.txt` y `/llms-full.txt`
- [ ] **Schema:** Rich Results Test / Schema Markup Validator sin errores ni `@id` colgados; `#organization` consistente; sin `Review`/`AggregateRating` ficticios ni precios inventados.
- [ ] **GBP / NAP:** `(849) 802-8229`, `automatizardrd@gmail.com`, Santiago de los Caballeros, RD, 6 perfiles `sameAs` intactos.
- [ ] **Indexación:** `/sitemap.xml` con 23 `<loc>` (sin `llms*.txt`), `/robots.txt` accesible, Inspección de URL en GSC/Bing si aplica e IndexNow tras despliegue si corresponde.
