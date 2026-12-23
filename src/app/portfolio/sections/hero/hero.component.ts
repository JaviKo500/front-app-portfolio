import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowDown, LucideDownload } from '@lucide/angular';
import { ContentService } from '../../../services/content.service';
import { LanguageService } from '../../../services/language.service';

@Component({
  imports: [RouterLink, LucideArrowDown, LucideDownload],
  selector: 'app-hero',
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;
  protected homePath = this._language.homePath;

  protected content = inject(ContentService);
  // Nombre y apellido en líneas separadas
  protected nameLines = this.content.name.split(' ');
}
