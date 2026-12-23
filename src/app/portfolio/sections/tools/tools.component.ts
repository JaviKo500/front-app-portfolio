import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../services/language.service';
import { SkillService } from '../../../services/skill.service';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { SectionTitleComponent } from '../../../shared/ui/section-title.component';
import { TechIconComponent } from '../../../shared/ui/tech-icon.component';

@Component({
  imports: [RevealDirective, SectionTitleComponent, TechIconComponent],
  selector: 'app-tools',
  templateUrl: './tools.component.html'
})
export class ToolsComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;
  protected t = this._language.t;

  private _skillService = inject(SkillService);

  protected skills = this._skillService.skills;
  protected techLevels = this._skillService.techLevels;
  protected aptitudes = this._skillService.aptitudes;
  protected interests = this._skillService.interests;
}
