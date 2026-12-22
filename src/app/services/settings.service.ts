import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';

const STORAGE_KEY = 'theme';

/**
 * Tema claro u oscuro.
 * El tema se aplica con la clase "dark" en <html>; los colores están en src/styles.css.
 */
@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private _document = inject(DOCUMENT);

  // El script de index.html ya puso la clase antes de arrancar Angular.
  public readonly isDarkTheme = signal(this._document.documentElement.classList.contains('dark'));
  public readonly theme = computed(() => this.isDarkTheme() ? 'dark' : 'light');

  toggleTheme = (): void => {
    const apply = () => {
      this.isDarkTheme.update(isDark => !isDark);
      this._document.documentElement.classList.toggle('dark', this.isDarkTheme());
      localStorage.setItem(STORAGE_KEY, this.theme());
    };

    // Fundido suave entre temas si el navegador lo soporta y se permite movimiento.
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this._document.startViewTransition && !reduceMotion) {
      this._document.startViewTransition(apply);
    } else {
      apply();
    }
  }
}
