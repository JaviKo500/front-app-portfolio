import { inject } from '@angular/core';
import { Router, Routes, UrlMatcher, UrlSegment } from '@angular/router';
import { DEFAULT_LANG, isLang, langPath } from './i18n/languages';

// El sitio es una sola página. Las rutas antiguas redirigen a su sección
// para que los enlaces viejos sigan funcionando.
const toSection = (fragment?: string) => () => inject(Router).createUrlTree(['/'], { fragment });

// "/" (idioma principal) y "/en" usan la misma ruta: al cambiar de idioma solo cambian los textos,
// sin volver a crear la página ni repetir sus animaciones.
const languagePage: UrlMatcher = segments => {
  if (!segments.length) return { consumed: [], posParams: { lang: new UrlSegment(DEFAULT_LANG, {}) } };

  const [lang, ...rest] = segments;
  const matches = !rest.length && lang.path !== DEFAULT_LANG && isLang(lang.path);
  return matches ? { consumed: segments, posParams: { lang } } : null;
};

export const routes: Routes = [
  {
    matcher: languagePage,
    loadComponent: () => import('./portfolio/portfolio.component').then(m => m.PortfolioComponent)
  },
  { path: 'portfolio/skills', redirectTo: toSection('herramientas') },
  { path: 'portfolio/experience', redirectTo: toSection('experiencia') },
  { path: 'portfolio/projects', redirectTo: toSection('proyectos') },
  { path: 'portfolio/contactme', redirectTo: toSection('contacto') },
  {
    // Ruta desconocida: a la portada, en el idioma con el que empieza ("/en/algo" va a "/en").
    path: '**',
    redirectTo: ({ url }) => {
      const lang = url[0]?.path;
      return inject(Router).createUrlTree([langPath(isLang(lang) ? lang : DEFAULT_LANG)]);
    }
  }
];
