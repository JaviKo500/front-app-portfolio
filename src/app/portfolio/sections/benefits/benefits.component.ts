import { Component, inject } from '@angular/core';
import { ContentService } from '../../../services/content.service';
import { LanguageService } from '../../../services/language.service';
import { CountUpDirective } from '../../../shared/ui/count-up.directive';
import { IllustrationComponent } from '../../../shared/ui/illustration.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { SectionTitleComponent } from '../../../shared/ui/section-title.component';

@Component({
  imports: [CountUpDirective, IllustrationComponent, RevealDirective, SectionTitleComponent],
  selector: 'app-benefits',
  templateUrl: './benefits.component.html'
})
export class BenefitsComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;
  protected t = this._language.t;

  protected content = inject(ContentService);
}
