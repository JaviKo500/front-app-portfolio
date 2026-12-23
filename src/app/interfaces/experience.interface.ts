import { Localized, Text } from '../i18n/languages';

export interface Experience {
    role: Localized;
    company: Text;
    period: Localized;
    location?: Localized;
    highlights: Localized<string []>;
}

export interface Education {
    title: Localized;
    place: Text;
}
