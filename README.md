# automa-rd
Automatiza RD — automatización de procesos con IA en República Dominicana (`https://automatizard.com`).

## Validación y CI
- Validar las 30 páginas en local (Windows/Linux/macOS):
  ```bash
  python scripts/validate_site.py
  ```
- Verificación rápida de sintaxis JS:
  ```bash
  node --check script.js
  ```
- Workflow automático en GitHub Actions: `.github/workflows/validate-site.yml` (`Validar sitio`).

## Documentación operativa
- [CHANGELOG.md](CHANGELOG.md) — historial de cambios y despliegues (`c1d6e58`, PRs #23–#27).
- [docs/HANDOFF-2026-12-19.md](docs/HANDOFF-2026-12-19.md) — estado consolidado post-Stitch, seguridad, rendimiento, CI y evidencia de producción.
- [docs/DESPLIEGUE-RUNBOOK.md](docs/DESPLIEGUE-RUNBOOK.md) — procedimiento de respaldo, despliegue cPanel (`/home/znsmexueor/automatizard.com`, sin borrar extras) y verificación en vivo.

## Reglas comerciales y técnicas
- Modelo: instalación gratis (`$0`) + membresía mensual por proyecto, sin precios inventados, con IA local.
- Cache-busting: `styles.css` y `script.js` en `?v=20261223-m1`, `consola.js` en `?v=20261222-s1`, `consola.css` en `?v=20261220-s2` (resto en `20261219-s1`) (Cloudflare `max-age=604800`).
