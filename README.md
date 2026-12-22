# Portafolio de Javier Gutierrez

Portafolio personal de una sola página hecho con Angular 22 (componentes standalone y signals), Tailwind CSS 4, iconos Lucide, skill-icons e ilustraciones de unDraw. Tiene modo claro y oscuro.

Sitio: https://javiko500.github.io/front-app-portfolio/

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
| `npm run build:pages` | Build para GitHub Pages y copia de `index.html` a las rutas antiguas |
| `npm run deploy` | `build:pages` y publicación en la rama `gh-pages` |

## Despliegue

El sitio es una sola página. Las rutas antiguas (`/portfolio/projects`, etc.) redirigen a su sección en
`src/app/app.routes.ts`. Como GitHub Pages no reescribe rutas, `scripts/spa-routes.mjs` copia `index.html`
a esas rutas para que los enlaces viejos respondan 200 en lugar de 404.

## Cómo actualizar el contenido

Los textos y datos están en `src/app/services`; no hace falta tocar el HTML:

- `content.service.ts`: navegación, hero, historia, "Qué obtienes" y "Cómo trabajo"
  (lo pendiente está marcado con `TODO`). "Casos de estudio" está oculta hasta tener casos reales;
  `portfolio.component.ts` explica cómo mostrarla.
- `project.service.ts`, `experience.service.ts`, `skill.service.ts`, `social-media.service.ts`

Colores, tipografía y animaciones: `src/styles.css` (variables de `:root` y `.dark`).

## Estructura

- `src/app/portfolio/sections`: un componente por sección, en el orden de `portfolio.component.html`
- `src/app/shared/ui`: piezas reutilizables (título de sección, ilustración, icono de tecnología,
  directivas `appReveal` y `appCountUp`)
- `src/app/shared`: barra de navegación y pie de página
- `src/app/services`: contenido y tema claro/oscuro
- `public/assets`: imágenes, iconos, ilustraciones (`img/undraw`) y CV
