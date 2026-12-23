import { Component, inject, signal } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideMapPin, LucideMenu, LucideMoon, LucideSun, LucideX } from '@lucide/angular';
import { LANGUAGES, Lang, langPath } from '../../i18n/languages';
import { ContentService } from '../../services/content.service';
import { LanguageService } from '../../services/language.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  imports: [RouterLink, LucideMapPin, LucideMenu, LucideMoon, LucideSun, LucideX],
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html'
})
export class NavBarComponent {
  private _settings = inject(SettingsService);
  private _language = inject(LanguageService);
  private _location = inject(LocationStrategy);

  protected content = inject(ContentService);
  protected isDarkTheme = this._settings.isDarkTheme;
  protected toggleTheme = this._settings.toggleTheme;

  protected lang = this._language.lang;
  protected text = this._language.text;
  protected homePath = this._language.homePath;

  // Enlaces reales, para poder abrirlos en otra pestaña; un clic normal cambia los textos sin recargar.
  protected languages = LANGUAGES.map(({ code, name }) =>
    ({ code, name, href: this._location.prepareExternalUrl(langPath(code)) }));

  protected useLanguage(event: MouseEvent, lang: Lang): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this._language.use(lang);
  }

  // Menú desplegable en pantallas pequeñas
  protected isMenuOpen = signal(false);
  protected toggleMenu = (): void => this.isMenuOpen.update(isOpen => !isOpen);
  protected closeMenu = (): void => this.isMenuOpen.set(false);
}
