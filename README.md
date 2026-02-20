# Ecuashyri Web

Sitio hecho con Next.js 15 (App Router).

## Deploy en cPanel sin SSH (ZIP) - Recomendado para tu caso

Como no tienes acceso a terminal en el servidor, usa deploy estatico por ZIP.

### 1) Generar ZIP listo para cPanel (en tu PC)

```bash
npm install
npm run cpanel:zip-static
```

Se genera el archivo:
- `deploy-ecuashyri-static.zip`

### 2) Re-crear carpeta de despliegue en cPanel

Si eliminaron la carpeta `ecuashyri.es`, vuelve a crearla desde `File Manager`.

Revisa tambien en `Domains` (o `Addon Domains`) que el `Document Root` del dominio apunte a:
- `public_html/ecuashyri.es`

Si tu dominio principal usa `public_html` directamente, despliega ahi en lugar de `ecuashyri.es`.

### 3) Subir y extraer el ZIP

1. Entra a `File Manager`.
2. Abre la carpeta destino (`public_html/ecuashyri.es` o `public_html`).
3. Sube `deploy-ecuashyri-static.zip`.
4. Extrae el ZIP en esa misma carpeta.
5. Verifica que queden al mismo nivel:
- `index.html`
- `404.html`
- `/_next`
- archivos de imagen (`logo1.png`, `banner-top.png`, etc.)

### 4) Probar dominio

- Abre `https://ecuashyri.es`.
- Si no carga cambios, limpia cache del navegador y del cPanel/CDN (si aplica).

## Scripts disponibles

- `npm run dev`: desarrollo local
- `npm run build`: build normal
- `npm run start`: arranque Node con `server.js` (cuando hay entorno Node)
- `npm run build:static`: genera export estatico en `out/`
- `npm run cpanel:zip-static`: genera ZIP estatico listo para importar
- `npm run build:standalone`: build standalone
- `npm run cpanel:prepare`: prepara `cpanel_bundle/` (modo Node/standalone)
