# LogyFlex Landing

Landing oficial de LogyFlex migrada desde Hostinger Horizons a un proyecto React + Vite independiente y preparado para GitHub/Hostinger.

## Stack

- React 18
- Vite 7
- Tailwind CSS 3
- React Router
- Lucide React
- React Helmet

## Desarrollo local

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

El build final se genera en `dist/`. Después de compilar, `scripts/prerender.mjs` genera el HTML completo de la portada con sus metadatos y datos estructurados. React hidrata este contenido en el navegador.

## Hostinger

Configurar:

- Node.js: 20 o superior
- Build command: `npm run build`
- Output directory: `dist`

## Migración desde Horizons

Se eliminaron del proyecto de producción los plugins internos de Hostinger Horizons relacionados con editor visual, sesión, iframe, PocketBase de preview y páginas del editor.

Las imágenes se alojan en `public/images/`; la landing no depende del CDN de Horizons. El sitemap público está en `public/sitemap.xml`, referenciado desde `public/robots.txt`.
