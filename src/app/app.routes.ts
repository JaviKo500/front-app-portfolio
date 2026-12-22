import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'portfolio',
    loadComponent: () => import('./portfolio/portfolio.component').then(m => m.PortfolioComponent),
    children: [
      {
        path: 'home',
        title: 'Javier Gutierrez | Portafolio',
        loadComponent: () => import('./portfolio/pages/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'experience',
        title: 'Experiencia | Javier Gutierrez',
        loadComponent: () => import('./portfolio/pages/experience/experience.component').then(m => m.ExperienceComponent)
      },
      {
        path: 'projects',
        title: 'Proyectos | Javier Gutierrez',
        loadComponent: () => import('./portfolio/pages/projects/projects.component').then(m => m.ProjectsComponent)
      },
      {
        path: 'contactme',
        title: 'Contacto | Javier Gutierrez',
        loadComponent: () => import('./portfolio/pages/contact-me/contact-me.component').then(m => m.ContactMeComponent)
      },
      {
        path: 'skills',
        title: 'Habilidades | Javier Gutierrez',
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
