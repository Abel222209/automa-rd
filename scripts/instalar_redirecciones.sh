#!/usr/bin/env bash
# Inserta (o actualiza) el bloque de redirecciones en el .htaccess del docroot sin tocar el resto.
# Uso en el servidor: bash scripts/instalar_redirecciones.sh /home/znsmexueor/automatizard.com
set -euo pipefail
DOCROOT="${1:?Uso: $0 <docroot>}"
SNIPPET="$(cd "$(dirname "$0")" && pwd)/redirects_legacy.htaccess"
TARGET="$DOCROOT/.htaccess"
[ -d "$DOCROOT" ] || { echo "No existe $DOCROOT" >&2; exit 1; }
touch "$TARGET"
# Un BEGIN sin su END haría perder líneas al filtrar: mejor parar.
[ "$(grep -c '^# BEGIN automatiza-legacy-301' "$TARGET" || true)" = "$(grep -c '^# END automatiza-legacy-301' "$TARGET" || true)" ] \
  || { echo "Marcadores incompletos en $TARGET; revisar a mano" >&2; exit 1; }
BACKUP="${BACKUP_DIR:-$HOME/backups-automatiza}"; mkdir -p "$BACKUP"
cp -p "$TARGET" "$BACKUP/htaccess-$(date +%Y%m%d-%H%M%S)"
TMP="$(mktemp)"
cat "$SNIPPET" > "$TMP"
sed '/^# BEGIN automatiza-legacy-301/,/^# END automatiza-legacy-301/d' "$TARGET" >> "$TMP"
cat "$TMP" > "$TARGET"; rm -f "$TMP"
echo "REDIRECCIONES_OK $TARGET"
