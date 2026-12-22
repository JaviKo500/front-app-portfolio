import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private _linkThemeCss = inject(DOCUMENT).getElementById('theme');

  public readonly isDarkTheme = signal(true);
  public readonly theme = computed(() => this.isDarkTheme() ? 'dark' : 'light');

  constructor() {
    effect(() => {
      this._linkThemeCss?.setAttribute('href', `./assets/css/${this.theme()}.css`);
    });
  }

  toggleTheme = (): void => {
    this.isDarkTheme.update(isDark => !isDark);
  }
}
