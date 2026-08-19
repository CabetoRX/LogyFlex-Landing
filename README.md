# LogyFlex Landing

Landing oficial de LogyFlex migrada desde Hostinger Horizons a un proyecto React + Vite independiente y preparado para GitHub/Hostinger.

## Stack

- React 18
- Vite 7
- Tailwind CSS 3
- React Router
- Framer Motion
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

El build final se genera en `dist/`.

## Hostinger

Configurar:

- Node.js: 20 o superior
- Build command: `npm run build`
- Output directory: `dist`

## Migración desde Horizons

Se eliminaron del proyecto de producción los plugins internos de Hostinger Horizons relacionados con editor visual, sesión, iframe, PocketBase de preview y páginas del editor.

### Pendiente recomendado

Las imágenes de la landing siguen referenciadas desde `horizons-cdn.hostinger.com`. Antes de retirar definitivamente el proyecto de Horizons, conviene descargarlas a `public/images/` y cambiar las constantes de `src/pages/HomePage.jsx` por rutas locales.
