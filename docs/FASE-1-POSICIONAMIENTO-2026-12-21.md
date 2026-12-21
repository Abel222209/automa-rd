# Fase 1 — Posicionamiento Automatiza RD (2026-12-21)

> **Estado:** **Mergeado en `main` (PR #40, `881aa98`) y desplegado/verificado en producción (`https://automatizard.com/`)** el `2026-12-21T23:02:54Z` (`19:02:54 -04:00` AST RD; respaldo `pre-20261221-881aa98.tgz`, `CMP_OK_COUNT=10/10`). Ver evidencia completa en [HANDOFF-2026-12-21.md](./HANDOFF-2026-12-21.md).
>
> **Datos confirmados por Abel (fuente de verdad aplicada tal cual):**
> - **Precio / modelo comercial:** pago mensual, sin inversión inicial; instalación gratis + membresía. **Sin ninguna cifra mensual, rango ni «desde».**
> - **Dirección / cobertura:** negocio de área de servicio (**SAB**), base Santiago / Cibao con cobertura nacional. **Sin dirección física exacta** en sitio, schema ni perfiles.
> - **Sectores / servicios prioritarios:** los que ya ofrece el sitio, priorizando **clínicas**, **dealers**, **restaurantes** y **cobranzas / CRM / WhatsApp**. Sin inventar servicios, clientes, casos ni testimonios.

---

## 1. Estado de cada frente en Fase 1

| Frente | Qué ya estaba en `main` (`bd13c85`) | Qué se hizo en este PR (pendiente de aprobación/despliegue) | Bloqueantes / acciones externas pendientes |
| :--- | :--- | :--- | :--- |
| **Google (técnico / on-page)** | GSC propiedad de dominio verificada (16-dic), `sitemap.xml` con 23 `<loc>`, `robots.txt` abierto, canonicals y `validate_site.py` en verde. | Refuerzo de modelo sin inversión inicial + área de servicio (SAB) + desambiguación en `/`, `/datos-clave-automatiza-rd/`, `/agencia-automatizacion-ia-rd/` y `/agencia-automatizacion-santiago/`. `<lastmod>` actualizado a `2026-12-21` **solo** en esas 4 URLs. | Post-despliegue: reenviar `sitemap.xml` en GSC y solicitar re-rastreo de las 4 URLs editadas. Pendiente: **lista exacta de las 40 consultas incógnito** (`1/40`) para poder repetir la medición base sin sesgos. |
| **Bing / IndexNow** | BWT importado desde GSC (16-dic), `Bingbot` permitido en `robots.txt`, clave IndexNow (`f4dab128271751fdeff8b3f08134fc89.txt`) y `scripts/indexnow.sh` listos. | Contenido, `sitemap.xml` y metadatos alineados con Fase 1 listos para ser re-rastreados tras despliegue. | **BLOQUEANTE post-despliegue:** ejecutar `bash scripts/indexnow.sh` (verificando `HTTP 200/202` con `curl --max-time 30 -w '%{http_code}'`) y revisar *Search Performance* / `site:automatizard.com` en BWT. Importar **Bing Places** tras verificar GBP. |
| **Perfil Local (GBP + Bing Places)** | Sin ficha verificada de GBP ni Bing Places. | Sitio, contacto y schema ajustados a **negocio de área de servicio (SAB)** sin dirección física pública. Copy listo para copiar/pegar más abajo (Sección 2). | **BLOQUEANTE externo (Abel):** crear/verificar GBP como SAB ocultando dirección, confirmar horario real y categorías exactas disponibles en español, importar **Bing Places**, y revisar consistencia dentro de los 6 perfiles `sameAs` (`LinkedIn`, `Instagram`, `YouTube`, `GitHub`, `Crunchbase`, `Sortlist`). |
| **Desambiguación de marca** | `0` menciones de desambiguación frente a domótica/hogares inteligentes. | Desambiguación neutra y explícita añadida en: `disambiguatingDescription` de los 3 nodos `#organization`, FAQ Q7 visible + JSON-LD en `/`, ficha + FAQ Q1 en `/datos-clave-automatiza-rd/`, *No hacemos* y tarjeta en `/agencia-automatizacion-ia-rd/`, alcance en `/agencia-automatizacion-santiago/`, `llms.txt` y `llms-full.txt`. Sin atacar a terceros. | Verificar en la próxima corrida de pruebas IA/incógnito si deja de mezclarse con empresas de domótica. |
| **Schema / JSON-LD** | 3 nodos `#organization` unificados, 0 `@id` colgados, sin precios inventados ni `Review`/`AggregateRating`. | Añadido `disambiguatingDescription` y `AdministrativeArea` (`Región del Cibao`) en `areaServed` en los 3 nodos `#organization` (idénticos propiedad por propiedad). `description` actualizada con modelo *pago mensual sin inversión inicial* y prioridades (*clínicas, dealers, restaurantes y cobranzas/CRM/WhatsApp*). En `index.html`, la oferta de *dealers* apunta ahora a `/captador-clientes-dealers-vehiculos-rd/`. Guardrails añadidos en `scripts/validate_site.py` para impedir `streetAddress`/`postalCode`/`hasMap` y exigir paridad entre los 3 `#organization`. | Post-despliegue: validar `/`, `/datos-clave-automatiza-rd/` y `/agencia-automatizacion-santiago/` en Rich Results Test / Schema Markup Validator. |
| **`llms.txt` / `llms-full.txt`** | 23/23 URLs canónicas, `#simuladores`, `#buscador`, teléfono uniforme `(849) 802-8229`, política sin permanencia. | Actualizados con: modalidad SAB (sin dirección física pública), base Santiago/Cibao con cobertura nacional, modelo *pago mensual sin inversión inicial* (sin montos, rangos ni «desde»), prioridades (*clínicas, dealers, restaurantes y cobranzas/CRM/WhatsApp*) y desambiguación explícita (**NO** domótica / hogares inteligentes). | Post-despliegue: confirmar `HTTP 200` en `/llms.txt` y `/llms-full.txt`, y ejecutar la línea base de preguntas en ChatGPT, Gemini, Perplexity y Copilot. |

---

## 2. Ficha lista para Perfil Local (GBP SAB + Bing Places)

> **Importante:** Configurar **Google Business Profile** como **Negocio de área de servicio (SAB)** y **ocultar la dirección postal** durante el alta/verificación (Google la pide solo para verificar, no se publica). **No** publicar dirección de calle exacta en GBP, Bing Places, sitio ni schema.

- **Nombre exacto (sin palabras clave extra):** `Automatiza RD`
- **Sitio web:** `https://automatizard.com/`
- **Teléfono principal:** `(849) 802-8229`
- **Modalidad:** Negocio de área de servicio (sin atención al público en local fijo)
- **Área de servicio:**
  - Santiago de los Caballeros *(base)*
  - Región del Cibao
  - Santo Domingo
  - República Dominicana *(cobertura nacional)*
- **Dirección física / Horario / Categorías exactas GBP / Enlace de reseña (`g.page`):** **`PENDIENTE de Abel`** (no inventar).
- **Descripción sugerida (≤750 caracteres, basada solo en hechos confirmados):**
  > Automatiza RD es una empresa dominicana de automatización de procesos empresariales e inteligencia artificial local para PYMEs (no ofrecemos domótica ni hogares inteligentes). Operamos como negocio de área de servicio con base en Santiago de los Caballeros y el Cibao, con cobertura nacional en República Dominicana. Priorizamos clínicas, dealers de vehículos, restaurantes y soluciones de cobranzas, CRM y WhatsApp. Modelo de pago mensual, sin inversión inicial: instalación gratis + membresía mensual por proyecto (cotización a medida tras diagnóstico gratis de 15 minutos). IA local propia y propiedad de código, cuentas y datos para el cliente. No ofrecemos cursos ni capacitaciones.
- **Servicios prioritarios a cargar (sin cifras mensuales ni rangos):**
  1. Citas y recordatorios por WhatsApp para clínicas y dentistas *(Cotización a medida)*
  2. Captador de clientes y CRM para dealers de vehículos *(Cotización a medida)*
  3. Automatización para restaurantes: pedidos por WhatsApp y agentes de voz *(Cotización a medida)*
  4. Cobros y recordatorios automáticos por WhatsApp *(Cotización a medida)*
  5. CRM a medida con WhatsApp para PYMEs *(Cotización a medida)*
  6. Chatbot y agente de IA para WhatsApp Business *(Cotización a medida)*
  *(Resto de servicios: usar los ya publicados en el sitio; ver `docs/PLAYBOOK-SEO-LOCAL-2026-12-20.md`.)*
- **Bing Places:** Una vez verificada la ficha de GBP, importar los mismos datos exactos desde GBP hacia Bing Places for Business para mantener NAP idéntico.

---

## 3. Bloqueantes explícitos de acceso y datos (sin suponer)

1. **Google Business Profile (Abel):** no se puede crear ni verificar desde el repositorio; requiere cuenta Google de Abel, dirección privada solo para verificación y elección de categorías exactas/horario real.
2. **Bing Places (Abel):** depende de la verificación previa de GBP (o verificación manual directa en cuenta Microsoft).
3. **Consistencia en los 6 perfiles `sameAs` (Abel / Abby):** revisar manualmente `LinkedIn`, `Instagram`, `YouTube`, `GitHub`, `Crunchbase` y `Sortlist` para alinear área de servicio (sin dirección exacta), no-domótica, prioridades y teléfono `(849) 802-8229`.
4. **Línea base incógnito `1/40` (Abel / Abby):** falta el listado literal de las **40 consultas**, ubicación/dispositivo/fecha de la corrida base y en qué consulta exacta salió Automatiza RD, para repetir la comparación sin sesgo.
5. **Correo en dominio propio (opcional — decisión de Abel):** actualmente sigue publicado `automatizardrd@gmail.com`. No se cambió para no romper contacto; confirmar si se mantiene o se migra a correo `@automatizard.com`.
6. **Precios, casos y reseñas públicas (Abel):** no existen montos mensuales confirmados ni reseñas/permisos de clientes publicados; no se añadió ninguna cifra mensual, `priceRange`, `Review` ni `AggregateRating`.
7. **Acciones post-despliegue (tras filtro/aprobación de Abby):**
   - Desplegar cambios desde cPanel según `docs/DESPLIEGUE-RUNBOOK.md`.
   - Ejecutar `bash scripts/indexnow.sh` desde el servidor (o con acceso externo) y confirmar HTTP `200`/`202`.
   - Reenviar `sitemap.xml` en GSC y BWT e inspeccionar `/`, `/datos-clave-automatiza-rd/`, `/agencia-automatizacion-ia-rd/` y `/agencia-automatizacion-santiago/`.
   - Purgar caché de Cloudflare si corresponde (los HTML, `sitemap.xml` y `llms*.txt` ya son `CF=DYNAMIC`).

---

## 4. Checklist de verificación para Abby tras el despliegue

- [ ] `python3 scripts/validate_site.py` pasa en verde (`23 páginas revisadas; 0 problemas`).
- [ ] HTTP `200` en `/`, `/datos-clave-automatiza-rd/`, `/agencia-automatizacion-ia-rd/`, `/agencia-automatizacion-santiago/`, `/llms.txt`, `/llms-full.txt`, `/sitemap.xml` y `/robots.txt`.
- [ ] Sin `streetAddress`, `postalCode` ni `hasMap` en ningún JSON-LD; `areaServed` incluye `Santiago de los Caballeros`, `Región del Cibao` y `República Dominicana`.
- [ ] Sin montos mensuales, rangos ni tarifas «desde» (solo `$0` de instalación gratis existente).
- [ ] Desambiguación (`no domótica` / `hogares inteligentes`) visible en HTML y presente en `disambiguatingDescription`, `llms.txt` y `llms-full.txt`.
- [ ] `sitemap.xml` mantiene `23` `<loc>` con `<lastmod>2026-12-21</lastmod>` únicamente en las 4 URLs editadas.
- [ ] `scripts/indexnow.sh` ejecutado post-despliegue con respuesta HTTP `200` o `202`.
- [ ] Schema Markup Validator / Rich Results Test sin errores ni advertencias críticas en `/`, `/datos-clave-automatiza-rd/` y `/agencia-automatizacion-santiago/`.
