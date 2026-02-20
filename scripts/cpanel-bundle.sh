#!/usr/bin/env bash
set -euo pipefail

if [ ! -f ".next/standalone/server.js" ]; then
  echo "No se encontro .next/standalone/server.js"
  echo "Ejecuta primero: npm run build:standalone"
  exit 1
fi

rm -rf cpanel_bundle
mkdir -p cpanel_bundle/.next

cp -R .next/standalone/. cpanel_bundle/
cp -R .next/static cpanel_bundle/.next/static
cp -R public cpanel_bundle/public
cp package.json cpanel_bundle/package.json

echo "Bundle listo en: cpanel_bundle/"
