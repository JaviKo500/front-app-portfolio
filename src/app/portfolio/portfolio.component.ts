import { Component } from '@angular/core';
import { NavBarComponent } from '../shared/nav-bar/nav-bar.component';
import { FooterComponent } from '../shared/footer/footer.component';
import { HeroComponent } from './sections/hero/hero.component';
import { BenefitsComponent } from './sections/benefits/benefits.component';
import { StoryComponent } from './sections/story/story.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { ProcessComponent } from './sections/process/process.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { ToolsComponent } from './sections/tools/tools.component';
import { ContactComponent } from './sections/contact/contact.component';

/**
 * Página única: cada sección es un componente en ./sections, en este orden.
 * "Casos de estudio" (./sections/case-studies) está oculta hasta tener casos reales:
 * para mostrarla, importa CaseStudiesComponent aquí y añade <app-case-studies /> en el HTML.
 */
@Component({
  imports: [
    NavBarComponent, FooterComponent, HeroComponent, BenefitsComponent, StoryComponent, ProjectsComponent,
    ProcessComponent, ExperienceComponent, ToolsComponent, ContactComponent
  ],
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html'
})
export class PortfolioComponent {}
