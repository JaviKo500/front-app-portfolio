# Portafolio de Javier Gutierrez

Portafolio personal hecho con Angular 22 (componentes standalone, signals y carga diferida por ruta), Bootstrap 5 y Font Awesome.

Sitio: https://javiko500.github.io/front-app-portfolio/portfolio/home

## Requisitos

- Node.js 22 (ver `.nvmrc`)
- npm

## Desarrollo

```bash
npm install
npm start
```

La aplicación queda en `http://localhost:4200/`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo con recarga automática |
| `npm run build` | Build de producción en `dist/app-portfolio` |
| `npm test` | Pruebas unitarias con Vitest |
| `npm run build:pages` | Build para GitHub Pages y copia de `index.html` a cada ruta |
| `npm run deploy` | `build:pages` y publicación en la rama `gh-pages` |

## Despliegue

GitHub Pages no reescribe las rutas de una SPA, así que `scripts/spa-routes.mjs` copia `index.html` a cada ruta
para que los enlaces directos respondan 200 en lugar de 404. Si agregas una ruta nueva en `src/app/app.routes.ts`,
agrégala también en ese script.

## Estructura

- `src/app/portfolio/pages`: páginas (inicio, habilidades, experiencia, proyectos, contacto)
- `src/app/components`: componentes reutilizables
- `src/app/shared`: barra de navegación y pie de página
- `src/app/services`: datos de habilidades, experiencia, proyectos, redes y tema claro/oscuro
- `public/assets`: imágenes, iconos, CV y hojas de estilo de los temas
