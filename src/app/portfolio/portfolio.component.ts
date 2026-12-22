import { Component } from '@angular/core';
import { NavBarComponent } from '../shared/nav-bar/nav-bar.component';
import { FooterComponent } from '../shared/footer/footer.component';
import { HeroComponent } from './sections/hero/hero.component';
import { BenefitsComponent } from './sections/benefits/benefits.component';
import { StoryComponent } from './sections/story/story.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { ProcessComponent } from './sections/process/process.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { CaseStudiesComponent } from './sections/case-studies/case-studies.component';
import { ToolsComponent } from './sections/tools/tools.component';
import { ContactComponent } from './sections/contact/contact.component';

/** Página única: cada sección es un componente en ./sections, en este orden. */
@Component({
  imports: [
    NavBarComponent, FooterComponent, HeroComponent, BenefitsComponent, StoryComponent, ProjectsComponent,
    ProcessComponent, ExperienceComponent, CaseStudiesComponent, ToolsComponent, ContactComponent
  ],
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html'
})
export class PortfolioComponent {}
