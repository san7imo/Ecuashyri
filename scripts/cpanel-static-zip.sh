#!/usr/bin/env bash
set -euo pipefail

if [ ! -d "out" ]; then
  echo "No se encontro la carpeta out/"
  echo "Ejecuta primero: npm run build:static"
  exit 1
fi

rm -rf cpanel_static deploy-ecuashyri-static.zip
mkdir -p cpanel_static

cp -R out/. cpanel_static/

cat > cpanel_static/.htaccess <<'EOF'
DirectoryIndex index.html

RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
EOF

(
  cd cpanel_static
  zip -rq ../deploy-ecuashyri-static.zip .
)

echo "ZIP listo: deploy-ecuashyri-static.zip"
