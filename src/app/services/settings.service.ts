import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private _linkThemeCss = inject(DOCUMENT).getElementById('theme');

  public readonly isDarkTheme = signal(true);

  constructor() {
    effect(() => {
      const theme = this.isDarkTheme() ? 'dark' : 'light';
      this._linkThemeCss?.setAttribute('href', `./assets/css/${theme}.css`);
    });
  }

  toggleTheme = (): void => {
    this.isDarkTheme.update(isDark => !isDark);
  }
}
