import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'portfolio',
    loadComponent: () => import('./portfolio/portfolio.component').then(m => m.PortfolioComponent),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./portfolio/pages/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'projects',
        loadComponent: () => import('./portfolio/pages/projects/projects.component').then(m => m.ProjectsComponent)
      },
      {
        path: 'contactme',
        loadComponent: () => import('./portfolio/pages/contact-me/contact-me.component').then(m => m.ContactMeComponent)
      },
      {
        path: 'skills',
        loadComponent: () => import('./portfolio/pages/skills/skills.component').then(m => m.SkillsComponent)
      },
      {
        path: '**',
        redirectTo: 'home'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'portfolio'
  }
];
