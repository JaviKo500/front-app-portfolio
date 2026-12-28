import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { langPath } from '../i18n/languages';
import { LanguageService } from './language.service';

interface GoatCounter {
  count?: (vars: { path: string; title: string; referrer: string }) => void;
}

const TOTAL_URL = 'https://javiko500.goatcounter.com/counter/TOTAL.json';

/**
 * Visitas con GoatCounter. El script de src/index.html registra la carga de la página;
 * aquí se registra el cambio de idioma, que no recarga, y se lee el total para el pie de página.
 */
@Injectable({
  providedIn: 'root'
})
export class VisitsService {
  private _document = inject(DOCUMENT);
  private _language = inject(LanguageService);

  private _total = signal<number | null>(null);
  /** Visitas totales, o null si no se pudieron leer (sin conexión, bloqueador de anuncios...). */
  public readonly total = this._total.asReadonly();

  constructor() {
    let counted: string | undefined;
    inject(Router).events.subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      const lang = this._language.lang();
      // La primera página ya la registra el script; los saltos entre secciones no cambian el idioma.
      if (counted && counted !== lang) this._count();
      counted = lang;
    });

    this._loadTotal();
  }

  private _count(): void {
    const lang = this._language.lang();
    // Misma ruta que la etiqueta canonical de cada idioma, que es la que usa el script al cargar.
    const path = new URL(langPath(lang).slice(1), this._document.baseURI).pathname;
    const { goatcounter } = window as Window & { goatcounter?: GoatCounter };
    goatcounter?.count?.({
      path: path.endsWith('/') ? path : `${path}/`,
      title: this._language.text().meta.title,
      referrer: '' // Sin esto se repetiría la referencia de la primera página.
    });
  }

  private async _loadTotal(): Promise<void> {
    try {
      const response = await fetch(TOTAL_URL);
      if (!response.ok) return;
      const { count } = await response.json() as { count: string };
      // Llega como texto con separador de miles ("1,234").
      const total = Number.parseInt(String(count).replace(/\D/g, ''), 10);
      if (!Number.isNaN(total)) this._total.set(total);
    } catch {
      // El contador es opcional: si falla, el pie de página no lo muestra.
    }
  }
}
