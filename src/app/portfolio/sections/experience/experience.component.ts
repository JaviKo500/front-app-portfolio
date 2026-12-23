import { Component, inject } from '@angular/core';
import { ExperienceService } from '../../../services/experience.service';
import { LanguageService } from '../../../services/language.service';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { SectionTitleComponent } from '../../../shared/ui/section-title.component';

@Component({
  imports: [RevealDirective, SectionTitleComponent],
  selector: 'app-experience',
  templateUrl: './experience.component.html'
})
export class ExperienceComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;
  protected t = this._language.t;

  private _experienceService = inject(ExperienceService);

  protected experiences = this._experienceService.experiences;
  protected education = this._experienceService.education;
  protected languages = this._experienceService.languages;
}
