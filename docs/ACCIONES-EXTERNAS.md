# Acciones externas de visibilidad (no se pueden hacer desde el repo)

Estado al 10-dic-2026 (despliegue cPanel y páginas del 16-dic: ver `INFORME-SEO-2026-12-16.md`). Nada de esto está verificado como hecho: se marca solo lo que se pueda comprobar.

## 1. Fichas y indexación
| Acción | Quién | Qué hace falta | Cómo verificarlo |
|---|---|---|---|
| Google Business Profile (Santiago de los Caballeros) | Abel | Cuenta de Google, verificación del negocio (postal, llamada o video) | Aparece en Maps al buscar «Automatiza RD» |
| Bing Places | Abel | Importar desde Google Business Profile | Ficha visible en Bing Maps |
| Apple Business Connect | Abel | Apple ID, verificación por teléfono | Ficha en Apple Maps |
| Google Search Console (propiedad de dominio; en uso el 16-dic-2026) | Abel | Registro TXT de verificación en el DNS (Spaceship) | Enviar sitemap.xml y revisar «Cobertura» |
| Bing Webmaster Tools (hecho el 16-dic-2026, ver sección 5) | Abel | Importar desde Search Console | Sitemap procesado sin errores |
| IndexNow | Quien despliegue | Tras cada despliegue, desde la Terminal de cPanel: `cd $HOME/repositories/automa-rd && bash scripts/indexnow.sh` (Claude no puede: su proxy bloquea api.indexnow.org). Hecho el 16-dic-2026 (ver sección 4) | Respuesta HTTP 200 o 202 |

Datos NAP idénticos en todas las fichas: Automatiza RD · Santiago de los Caballeros, República Dominicana · (849) 802-8229 · automatizardrd@gmail.com · https://automatizard.com/
No inventar horario ni dirección de calle: usar solo los que Abel confirme.

## 2. Reseñas y enlaces reales
- No hay reseñas ni testimonios en el repo y no se deben inventar. Cuando existan, hace falta: enlace de reseña de Google del negocio y permiso escrito del cliente para citarlo.
- Con reseñas reales y visibles en la página, recién entonces se pueden añadir `Review` o `AggregateRating` al schema.
- Enlaces entrantes legítimos a pedir (con el mismo NAP): perfiles propios en redes (Facebook, Instagram, LinkedIn, YouTube) enlazados al sitio, directorios empresariales dominicanos y cámaras de comercio de las que Abel sea miembro, menciones de clientes que lo acepten. Al existir los perfiles, añadir `sameAs` al Organization.

## 3. Medición
- Cada enlace a WhatsApp ya lleva «Página: <página>» en el mensaje: la bandeja de WhatsApp Business muestra desde qué página escribió cada persona.
- Para medir en analítica: crear una propiedad GA4 y pegar su ID (G-XXXXXXXXXX) en `GA4_MEASUREMENT_ID` al inicio del bloque de medición de `script.js`. Sin ID no se carga ningún script externo.
- Evento: `whatsapp_click` con `page_path`, `page_key`, `placement` y `link_text`. Marcarlo como conversión en GA4.

## 4. Registro 16-dic-2026 (todo hecho)
- **Despliegue (hecho):** Abel, en la Terminal de cPanel (Spaceship, server4), actualizó el repo del servidor a `main` (HEAD `f49d63c`) y ejecutó las tareas de `.cpanel.yml` (EXIT:0). Producción verificada: portada con el H1 nuevo, 2 páginas nuevas y sitemap en 200.
- **Comando de despliegue vigente** (ignora la sangría del YAML; con `'^  - '` o un número de espacios que no coincida no copia nada y no avisa):
  `R=$HOME/repositories/automa-rd; { [ -d "$R/.git" ] && git -C "$R" fetch -q origin main && git -C "$R" reset -q --hard origin/main || git clone -q -b main https://github.com/Abel222209/automa-rd.git "$R"; } && cd "$R" && git log --oneline -1 && grep -E '^[[:space:]]+- ' .cpanel.yml | sed -E 's/^[[:space:]]+- //' | bash -e -c "$(cat)" && echo DEPLOY_OK`
- **Search Console (hecho por Abel):** sitemap.xml reenviado («Correcto», 21 páginas) e indexación solicitada para `/agentes-de-voz-call-center-ia-rd/` y `/auditoria-proyectos-hechos-con-ia-rd/`. Claude no tiene acceso y no lo verificó. Siguiente: revisar en 1–2 semanas Páginas → «Indexada».
- **IndexNow (hecho por Abel):** enviadas la portada y las 2 páginas nuevas; la API respondió sin error (cuerpo vacío). El `curl` se quedó colgado sin código, así que el HTTP 200/202 no está confirmado. Si se repite, usar `curl --max-time 30 -w '%{http_code}'` para obtener el código.

## 5. Bing, otros buscadores y Sol Caribe — 16-dic-2026
- **HECHO por Abel (reportado; Claude no tiene acceso):** Automatiza y Sol Caribe registrados en Bing Webmaster Tools (importados desde Search Console), sitemaps enviados, URL enviadas (21 de Automatiza, 26 principales de Sol Caribe) e indexación solicitada para la portada y las 2 páginas nuevas de Automatiza («URL submitted successfully»). Sol Caribe: sitemap reenviado en Google Search Console (Correcto, 52 páginas).
- **EN PROCESO, no confirmado:** que Bing (y por extensión DuckDuckGo, Yahoo, Brave; Apple depende de Applebot) indexe los sitios. No afirmar que ya aparecen.
- **HECHO (robots.txt):** desplegado por Abel en cPanel (servidor en `7072bb2`, EXIT:0) y verificado en vivo (Abel y Claude): incluye `Applebot`, `DuckDuckBot` y `Slurp` con Allow.
- **Pendiente (Sol Caribe):** revisar `noindex`, canonical y cabeceras en el código de solcariberd.com; no está en este repo y Claude no puede acceder al dominio desde su sesión.
- **Seguimiento 1–2 semanas (~30-dic-2026 a 6-ene-2027):** Bing Webmaster Tools → URL Inspection (portada y 2 páginas nuevas), Sitemaps, errores de rastreo/DNS; repetir `site:automatizard.com` y `site:solcariberd.com` en Bing. Apple/Safari: sin portal de envío; no hay acción directa.
- **Otros buscadores (Abel, 16-dic-2026):** Ecosia sí muestra ambos sitios (Automatiza con URL antiguas); Yandex no muestra ninguno; Mojeek dio 403 a la red de Abel (sin verificar). Claude no lo comprobó. Revisar Yandex en el seguimiento de 1–2 semanas (Yandex Webmaster si se quiere forzar el envío).
- **IndexNow Sol Caribe (hecho por Abel):** clave `138dc65f8147a3287ac6ad503214a6cb.txt` creada en la raíz de solcariberd.com (verificada en vivo); enviadas portada, `energia-solar.html` y `cotizacion.html` sin error. **Pendiente:** guardar ese archivo en el repo de Sol Caribe si existe uno, o se perderá al desplegar; no es verificable desde esta sesión.

## 6. Medición GA4 — 17-dic-2026
- Cambio en `script.js` (commit de merge `5e0b308`, PR 9): `#contact-form` emite `quote_form_submit` (`form_type: diagnostico`, `page_path`) y ya no `whatsapp_click`; `#guide-form` emite `quote_form_submit` con `form_type: guia`; enlaces `tel:` emiten `phone_click` (`page_path`); `whatsapp_click` queda solo para enlaces wa.me. Assets con `?v=20261217-m15`.
- Verificado en local (Playwright, un solo evento por acción). **Despliegue a producción pendiente** de ejecutar el comando de la sección 4 en cPanel; luego comprobar que `https://automatizard.com/script.js` contiene `quote_form_submit` y `phone_click`.
- Ojo: `guia` cuenta como `quote_form_submit`; si no se quiere que infle el evento clave, excluir `form_type = guia` en GA4 o decidir un evento aparte.
- Enlaces `tel:+18498028229` añadidos (17-dic-2026) en las 22 páginas: en el bloque de contacto y en el pie, con el texto visible idéntico (el enlace hereda color, peso y sin subrayado por la regla global `a`). Assets ahora `?v=20261217-m16`.
- `form_type = guia` queda como valor distinguible dentro de `quote_form_submit` (sin evento aparte).

## 7. Ahrefs: «Page has links to broken page» (22 URL) — 18-dic-2026
- **Causa probable:** la ofuscación de correos de Cloudflare (Scrape Shield, activa por defecto) convierte cada `mailto:` y cada correo visible en un enlace a `/cdn-cgi/l/email-protection`, que los rastreadores ven como 404. Las 22 páginas tienen el correo en el bloque de contacto, lo que encaja con 22 páginas afectadas y 1 sola URL 404. No se pudo ver el HTML crudo de producción desde la sesión de Claude: confirmar en Ahrefs que la URL rota es `/cdn-cgi/l/email-protection`.
- **Cambio en el repo:** los enlaces `mailto:` de las 22 páginas van envueltos en `<!--email_off-->…<!--/email_off-->`, que Cloudflare respeta. Visualmente no cambia nada. Requiere desplegar con el comando de la sección 4.
- **Alternativa (Abel, en Cloudflare):** Security → Settings → Email Address Obfuscation → Off. Con el cambio del repo no hace falta.
- **Después de desplegar:** relanzar el rastreo en Ahrefs Site Audit y comprobar que el error baja a 0.

## 7. Misión por intenciones + 5 capas — 18-dic-2026
- En `main` tras el PR de esta misión (detalle en `INFORME-SEO-2026-12-18.md`, plan en `PLAN-SEO-5-CAPAS-2027.md`). **Pendiente de desplegar** con el comando de la sección 4 (copia ahora también `agencia-automatizacion-ia-rd`). El script de despliegue no cambia.
- Después de desplegar, verificar en producción: `/agencia-automatizacion-ia-rd/` 200, `sitemap.xml` sin `llms` y con 23 URL, `cuanto-cuesta-chatbot-whatsapp-rd` sin «Botmaker», y `script.js` con `quote_form_submit` y `phone_click`; luego reenviar sitemap en Search Console y Bing, y solicitar indexación de `/agencia-automatizacion-ia-rd/` (Abel).
- Preguntas abiertas para Abel: ver «Preguntas para Abel» en `INFORME-SEO-2026-12-18.md`.

