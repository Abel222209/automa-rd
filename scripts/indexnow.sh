#!/usr/bin/env bash
# Avisa a Bing y otros buscadores IndexNow de las URLs del sitio. Ejecutar DESPUÉS de desplegar.
# Uso: bash scripts/indexnow.sh
set -euo pipefail
KEY="f4dab128271751fdeff8b3f08134fc89"
HOST="automatizard.com"
URLS=$(grep -o '<loc>[^<]*' sitemap.xml | sed 's/<loc>//' | grep -v '\.txt$')
BODY=$(python3 - <<EOF
import json,sys
urls="""$URLS""".split()
print(json.dumps({"host":"$HOST","key":"$KEY","keyLocation":"https://$HOST/$KEY.txt","urlList":urls}))
EOF
)
echo "Comprobando que la clave está publicada..."
curl -fsS "https://$HOST/$KEY.txt" | grep -qx "$KEY"
curl -sS -o /dev/null -w "IndexNow HTTP %{http_code}\n" -H 'Content-Type: application/json; charset=utf-8' -d "$BODY" https://api.indexnow.org/indexnow
