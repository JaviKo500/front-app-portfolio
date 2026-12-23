import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../services/language.service';
import { IllustrationComponent } from '../../../shared/ui/illustration.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { SectionTitleComponent } from '../../../shared/ui/section-title.component';

@Component({
  imports: [IllustrationComponent, RevealDirective, SectionTitleComponent],
  selector: 'app-story',
  templateUrl: './story.component.html'
})
export class StoryComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;
}
