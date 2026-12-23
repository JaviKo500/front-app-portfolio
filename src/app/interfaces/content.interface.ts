import { Localized } from '../i18n/languages';

export interface NavLink {
    label: 'story' | 'projects' | 'experience' | 'tools' | 'contact'; // texto en "nav" de src/app/i18n
    section: string; // id de la sección a la que salta; es igual en todos los idiomas
}

export interface Stat {
    value: number;
    prefix?: Localized;
    suffix?: Localized;
    label: Localized;
}

export interface CaseStudy {
    title: string;
    summary: string;
}
