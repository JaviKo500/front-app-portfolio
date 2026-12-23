import { Component, inject } from '@angular/core';
import { ContentService } from '../../../services/content.service';
import { LanguageService } from '../../../services/language.service';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { SectionTitleComponent } from '../../../shared/ui/section-title.component';

@Component({
  imports: [RevealDirective, SectionTitleComponent],
  selector: 'app-case-studies',
  templateUrl: './case-studies.component.html'
})
export class CaseStudiesComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;

  protected content = inject(ContentService);
}
