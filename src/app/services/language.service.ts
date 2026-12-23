import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RoutesRecognized } from '@angular/router';
import { en } from '../i18n/en';
import { Content, es } from '../i18n/es';
import { DEFAULT_LANG, Lang, Localized, isLang, langPath } from '../i18n/languages';

const CONTENT: Localized<Content> = { es, en };

/**
 * Idioma activo. Lo decide la URL ("/" español, "/en" inglés), así cada idioma se puede compartir.
 *
 *   text().hero.tagline      textos de src/app/i18n
 *   t(project.description)   valores { es, en } de los demás servicios
 */
@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private _router = inject(Router);
  private _document = inject(DOCUMENT);
  private _title = inject(Title);
  private _meta = inject(Meta);

  private _lang = signal<Lang>(DEFAULT_LANG);
  public readonly lang = this._lang.asReadonly();
  public readonly text = computed(() => CONTENT[this.lang()]);
  /** Ruta de la página en el idioma activo. */
  public readonly homePath = computed(() => langPath(this.lang()));

  constructor() {
    // Se actualiza antes de mostrar la página, para no pintar primero el otro idioma.
    this._router.events.subscribe(event => {
      if (!(event instanceof RoutesRecognized)) return;
      const lang = event.state.root.firstChild?.params['lang'];
      this._lang.set(isLang(lang) ? lang : DEFAULT_LANG);
    });

    effect(() => {
      const { title, description } = this.text().meta;
      this._document.documentElement.lang = this.lang();
      this._title.setTitle(title);
      this._meta.updateTag({ name: 'description', content: description });
    });
  }

  /** Valor en el idioma activo. Si no está traducido, lo devuelve tal cual. */
  public readonly t = <T extends string | string []>(value: T | Localized<T>): T =>
    typeof value === 'string' || Array.isArray(value) ? value as T : (value as Localized<T>)[this.lang()];

  /** Cambia de idioma sin mover el scroll. */
  public readonly use = (lang: Lang): void => {
    this._router.navigateByUrl(langPath(lang), { scroll: 'manual' });
  }
}
