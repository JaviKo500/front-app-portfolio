/**
 * Idiomas del sitio. El primero es el principal y vive en "/"; los demás, en "/<código>".
 *
 * Para añadir uno (por ejemplo, portugués):
 *   1. Agrégalo aquí: { code: 'pt', name: 'Português' }.
 *   2. Crea pt.ts copiando en.ts y regístralo en LanguageService.
 *   3. El build marca cada texto de src/app/services al que le falte ese idioma.
 *
 * scripts/spa-routes.mjs también lee este archivo: no importes nada aquí.
 */
export const LANGUAGES = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' }
] as const;

export type Lang = typeof LANGUAGES[number]['code'];

/** Un valor en todos los idiomas: { es: 'Código', en: 'Code' }. */
export type Localized<T = string> = Record<Lang, T>;

/** Texto traducido, o uno solo si es igual en todos los idiomas ("npm", "GitHub"). */
export type Text = string | Localized;

export const DEFAULT_LANG: Lang = LANGUAGES[0].code;

export const isLang = (value?: string): value is Lang => LANGUAGES.some(({ code }) => code === value);

/** Ruta de la página en un idioma: "/" para el principal, "/en" para inglés. */
export const langPath = (lang: Lang): string => lang === DEFAULT_LANG ? '/' : `/${lang}`;
