# Portafolio de Javier Gutierrez

Portafolio personal de una sola página hecho con Angular 22 (componentes standalone y signals), Tailwind CSS 4, iconos Lucide, skill-icons e ilustraciones de unDraw. Tiene modo claro y oscuro, en español (`/`) e inglés (`/en`).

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
| `npm run build:pages` | Build para GitHub Pages, con un `index.html` por idioma y copias en las rutas antiguas |
| `npm run deploy` | `build:pages` y publicación en la rama `gh-pages` |

## Despliegue

El sitio es una sola página. Las rutas antiguas (`/portfolio/projects`, etc.) redirigen a su sección en
`src/app/app.routes.ts`. Como GitHub Pages no reescribe rutas, `scripts/spa-routes.mjs` copia `index.html`
a esas rutas para que los enlaces viejos respondan 200 en lugar de 404. También genera `/en/index.html` con su
título, descripción y etiquetas para buscadores y redes; se detiene si no encuentra alguna etiqueta en `src/index.html`.

## Cómo actualizar el contenido

No hace falta tocar el HTML:

- `src/app/i18n/es.ts` y `en.ts`: textos generales (navegación, hero, historia, "Qué obtienes", "Cómo trabajo",
  contacto) y el CV de cada idioma. Lo pendiente está marcado con `TODO`.
- `src/app/services`: proyectos, experiencia, habilidades y redes, con sus idiomas juntos:
  `{ es: 'Código', en: 'Code' }`.
- `content.service.ts`: nombre, correo y cifras. "Casos de estudio" está oculta hasta tener casos reales;
  `portfolio.component.ts` explica cómo mostrarla.
- `cv/`: fuentes HTML de los dos CV (los PDF están en `public/assets/docs`)

Si falta una traducción, el build falla e indica dónde.

Colores, tipografía y animaciones: `src/styles.css` (variables de `:root` y `.dark`).

### Añadir un idioma

1. Agrégalo en `src/app/i18n/languages.ts`.
2. Crea su archivo de textos copiando `en.ts` y regístralo en `language.service.ts`.
3. Ejecuta `npm run build` y completa los textos que marque el compilador.

## Visitas

Se registran con [GoatCounter](https://www.goatcounter.com): el script está en `src/index.html` y
`visits.service.ts` registra el cambio de idioma y lee el total que muestra el pie de página. Países, páginas y
referencias se ven en https://javiko500.goatcounter.com. Requiere activar "Allow adding visitor counts on your
website" en sus ajustes; si el total no se puede leer, no se muestra. Las visitas desde `localhost` no cuentan.

## Estructura

- `src/app/portfolio/sections`: un componente por sección, en el orden de `portfolio.component.html`
- `src/app/shared/ui`: piezas reutilizables (título de sección, ilustración, icono de tecnología,
  directivas `appReveal` y `appCountUp`)
- `src/app/shared`: barra de navegación y pie de página
- `src/app/i18n`: idiomas y textos generales
- `src/app/services`: contenido, idioma activo y tema claro/oscuro
- `public/assets`: imágenes, iconos, ilustraciones (`img/undraw`) y CV
