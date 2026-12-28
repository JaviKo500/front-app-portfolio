import { Component, computed, inject } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { ContentService } from '../../services/content.service';
import { LanguageService } from '../../services/language.service';
import { SocialMediaService } from '../../services/social-media.service';
import { VisitsService } from '../../services/visits.service';

@Component({
  imports: [LucideArrowUpRight],
  selector: 'app-footer',
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;
  protected t = this._language.t;

  protected content = inject(ContentService);
  protected socialMedias = inject(SocialMediaService).socialMedias;
  protected year = new Date().getFullYear();

  private _totalVisits = inject(VisitsService).total;
  /** "1.234 visitas", o null si no se pudo leer el total. */
  protected visits = computed(() => {
    const total = this._totalVisits();
    if (total === null) return null;
    const { visit, visits } = this.text().footer;
    const number = new Intl.NumberFormat(this._language.lang(), { useGrouping: true }).format(total);
    return `${number} ${total === 1 ? visit : visits}`;
  });
}
