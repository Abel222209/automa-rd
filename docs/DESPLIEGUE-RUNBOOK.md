# RUNBOOK DE DESPLIEGUE — SOL CARIBE Y AUTOMATIZA RD

## Reglas generales
- No overages ni pagos.
- No tokens pegados en chat.
- Spaceship MCP 401 = reconectar API key/secret nuevos por interfaz segura y reiniciar Antigravity.
- cPanel `server4.shared.spaceship.host:2083` puede rechazar desde nube; desde la PC de Abel debe abrir.
- Verificar producción con `Last-Modified` + marca concreta + precios/NAP/marca.
- **Sol Caribe:** precios RD$580,000 / RD$385,000, teléfono (849) 802-8229, Pytes; no cambiar horario jueves/festivo sin Abel; no inventar garantías/stock/plazos/CODIA/Ley57-07/casos/financiamiento.
- **Automatiza:** instalación gratis + membresía mensual, sin precios inventados, IA local, no bancos socios ni cifras de competencia.

## Automatiza RD
- Repo: `Abel222209/automa-rd`, rama `main`.
- Docroot: `/home/znsmexueor/automatizard.com` — **NO `public_html`**.
- Comando en Terminal cPanel:

```bash
R=$HOME/repositories/automa-rd; { [ -d "$R/.git" ] && git -C "$R" fetch -q origin main && git -C "$R" reset -q --hard origin/main || git clone -q -b main https://github.com/Abel222209/automa-rd.git "$R"; } && cd "$R" && git log --oneline -1 && grep -E '^[[:space:]]+- ' .cpanel.yml | sed -E 's/^[[:space:]]+- //' | bash -e -c "$(cat)" && echo DEPLOY_OK
```

- Verificar: commit, `DEPLOY_OK`, agencia 200, costo sin Botmaker, sitemap sin llms, `script.js` con `quote_form_submit`/`phone_click`; luego sitemap en GSC/Bing, indexación de agencia, IndexNow.

## Sol Caribe
- Repo: `Abel222209/solcaribe-web`.
- Docroot: `~/solcariberd.com`. Clon en servidor: `~/solcaribe-web-clone`, deploy key `solcariberd-server4-deploy`.
- Flujo: rama → push → respaldo fuera de la raíz web → actualizar clon en cPanel Terminal → copiar solo archivos web sin borrar extras y excluir kits marcados → verificar producción: redirecciones, anclas, cero textos retirados, precios, teléfono, Pytes, JSON-LD, sitemap.

## Si bloquea
- Una línea con: intento, error exacto y qué falta de Abel.
- No reintentar igual en nube si es 2083/401.
## Notas Automatiza RD (19-dic-2026)
- Terminal cPanel en server4; repo en ~/repositories/automa-rd; docroot /home/znsmexueor/automatizard.com (no public_html).
- Pasos: actualizar a origin/main, ejecutar las tareas de .cpanel.yml, verificar Last-Modified y una marca concreta del cambio.
- Cancelación decidida por Abel: código, cuentas y datos quedan del cliente; la IA local deja de estar incluida; la IA externa la paga el cliente. Sin permanencia, penalidades, avisos, soporte ni migración post-cancelación.
