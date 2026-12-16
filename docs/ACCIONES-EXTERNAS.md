# Acciones externas de visibilidad (no se pueden hacer desde el repo)

Estado al 10-dic-2026 (despliegue cPanel y páginas del 16-dic: ver `INFORME-SEO-2026-12-16.md`). Nada de esto está verificado como hecho: se marca solo lo que se pueda comprobar.

## 1. Fichas y indexación
| Acción | Quién | Qué hace falta | Cómo verificarlo |
|---|---|---|---|
| Google Business Profile (Santiago de los Caballeros) | Abel | Cuenta de Google, verificación del negocio (postal, llamada o video) | Aparece en Maps al buscar «Automatiza RD» |
| Bing Places | Abel | Importar desde Google Business Profile | Ficha visible en Bing Maps |
| Apple Business Connect | Abel | Apple ID, verificación por teléfono | Ficha en Apple Maps |
| Google Search Console (propiedad de dominio; en uso el 16-dic-2026) | Abel | Registro TXT de verificación en el DNS (Spaceship) | Enviar sitemap.xml y revisar «Cobertura» |
| Bing Webmaster Tools | Abel | Importar desde Search Console | Sitemap procesado sin errores |
| IndexNow | Quien despliegue | Tras cada despliegue, desde la Terminal de cPanel: `cd $HOME/repositories/automa-rd && bash scripts/indexnow.sh` (Claude no puede: su proxy bloquea api.indexnow.org). Pendiente tras el despliegue del 16-dic-2026 (y del cambio de H1 de la portada) | Respuesta HTTP 200 o 202 |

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

## 4. Registro 16-dic-2026
- HECHO 16-dic-2026 (por Abel, reportado a Claude): Search Console con sitemap.xml reenviado (procesado, «Correcto», 21 páginas) e indexación solicitada para `/agentes-de-voz-call-center-ia-rd/` y `/auditoria-proyectos-hechos-con-ia-rd/` («Se ha solicitado la indexación»). Claude no tiene acceso a Search Console y no lo verificó. Siguiente: revisar en 1–2 semanas Páginas → «Indexada» para ambas URL.
- Despliegue a producción: lo ejecuta quien tenga la Terminal de cPanel (`cd $HOME/repositories/automa-rd && git fetch origin main && git reset --hard origin/main` y luego las tareas de `.cpanel.yml`); Claude no puede acceder a cPanel.
