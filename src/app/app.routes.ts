import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';

// El sitio es una sola página. Las rutas antiguas redirigen a su sección
// para que los enlaces viejos sigan funcionando.
const toSection = (fragment?: string) => () => inject(Router).createUrlTree(['/'], { fragment });

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Javier Gutierrez | Portafolio',
    loadComponent: () => import('./portfolio/portfolio.component').then(m => m.PortfolioComponent)
  },
  { path: 'portfolio/skills', redirectTo: toSection('herramientas') },
  { path: 'portfolio/experience', redirectTo: toSection('experiencia') },
  { path: 'portfolio/projects', redirectTo: toSection('proyectos') },
  { path: 'portfolio/contactme', redirectTo: toSection('contacto') },
  { path: '**', redirectTo: toSection() }
];
