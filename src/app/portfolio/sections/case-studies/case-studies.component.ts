import { Component, inject } from '@angular/core';
import { ContentService } from '../../../services/content.service';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { SectionTitleComponent } from '../../../shared/ui/section-title.component';

@Component({
  imports: [RevealDirective, SectionTitleComponent],
  selector: 'app-case-studies',
  templateUrl: './case-studies.component.html'
})
export class CaseStudiesComponent {
  protected content = inject(ContentService);
}
