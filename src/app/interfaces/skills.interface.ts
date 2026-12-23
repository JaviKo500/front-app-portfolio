import { Localized, Text } from '../i18n/languages';

export interface Skill {
    title: Localized;
    subtitle: Localized;
    icons: string [];
    tools?: Text []; // herramientas sin icono: se muestran como etiquetas de texto
}

export interface Technology {
    name: string;
    icon: string;
}

export interface TechLevel {
    level: Localized;
    technologies: Technology [];
}
