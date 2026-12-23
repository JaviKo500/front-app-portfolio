// GitHub Pages no reescribe rutas de una SPA: sin esto, /en o /portfolio/home responden 404.
// 1. Genera un index.html por idioma con sus propios metadatos: buscadores y vistas previas
//    (LinkedIn, WhatsApp) leen el HTML, no lo que Angular cambia después.
// 2. Copia el del idioma principal a cada ruta antigua para que los enlaces viejos respondan 200.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DEFAULT_LANG, LANGUAGES } from '../src/app/i18n/languages.ts';

const dist = join(import.meta.dirname, '..', 'dist', 'app-portfolio', 'browser');
const routes = ['portfolio', 'portfolio/home', 'portfolio/skills', 'portfolio/experience', 'portfolio/projects', 'portfolio/contactme'];
const index = join(dist, 'index.html');

if (!existsSync(index)) {
  console.error(`No existe ${index}. Ejecuta primero el build.`);
  process.exit(1);
}

const source = readFileSync(index, 'utf8');

// Falla si no encuentra la etiqueta exactamente una vez, para no publicar metadatos en otro idioma sin darse cuenta.
const replaceOnce = (html, pattern, replacement) => {
  const found = html.match(new RegExp(pattern, 'g'))?.length ?? 0;
  if (found !== 1) throw new Error(`spa-routes: se esperaba 1 coincidencia de ${pattern} en index.html y hay ${found}.`);
  return html.replace(pattern, () => replacement);
};

const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const site = source.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
if (!site) throw new Error('spa-routes: index.html no tiene la etiqueta canonical.');
// Con barra final: es la forma en que GitHub Pages sirve /en/index.html.
const urlOf = code => code === DEFAULT_LANG ? site : `${site}${code}/`;

const pages = await Promise.all(LANGUAGES.map(async ({ code }) => {
  const { [code]: content } = await import(`../src/app/i18n/${code}.ts`);
  return { code, meta: content.meta };
}));

for (const { code, meta } of pages) {
  const title = escape(meta.title);
  const description = escape(meta.description);
  const url = urlOf(code);
  const alternates = [
    ...pages.map(page => `<link rel="alternate" hreflang="${page.code}" href="${urlOf(page.code)}">`),
    `<link rel="alternate" hreflang="x-default" href="${site}">`,
    ...pages.filter(page => page.code !== code).map(page => `<meta property="og:locale:alternate" content="${page.meta.locale}">`)
  ];

  const html = [
    [/<html lang="[^"]*"/, `<html lang="${code}"`],
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/<meta name="description" content="[^"]*">/, `<meta name="description" content="${description}">`],
    [/<link rel="canonical" href="[^"]*">/, [`<link rel="canonical" href="${url}">`, ...alternates].join('\n  ')],
    [/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${meta.locale}">`],
    [/<meta property="og:site_name" content="[^"]*">/, `<meta property="og:site_name" content="${title}">`],
    [/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`],
    [/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${description}">`],
    [/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`]
  ].reduce((result, [pattern, replacement]) => replaceOnce(result, pattern, replacement), source);

  const folder = code === DEFAULT_LANG ? dist : join(dist, code);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'index.html'), html);
}

for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true });
  copyFileSync(index, join(dist, route, 'index.html'));
}
console.log(`index.html generado en ${pages.length} idiomas y copiado a ${routes.length} rutas.`);
