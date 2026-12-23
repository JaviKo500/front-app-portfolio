import { Component, inject, signal } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { Project } from '../../../interfaces/project.interface';
import { LanguageService } from '../../../services/language.service';
import { ProjectService } from '../../../services/project.service';
import { IllustrationComponent } from '../../../shared/ui/illustration.component';
import { InFocusDirective } from '../../../shared/ui/in-focus.directive';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { SectionTitleComponent } from '../../../shared/ui/section-title.component';

@Component({
  imports: [LucideArrowUpRight, IllustrationComponent, InFocusDirective, RevealDirective, SectionTitleComponent],
  selector: 'app-projects',
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;
  protected t = this._language.t;

  protected projects = inject(ProjectService).projects;

  // Proyecto bajo el cursor (o con foco): su vista previa reemplaza a la ilustración.
  protected activeProject = signal<Project | null>(null);
}
