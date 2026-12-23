import { Localized, Text } from '../i18n/languages';

export interface ProjectLink {
    label: Text;
    url: string;
}

export interface Project {
    title: string;
    description: Localized;
    image?: string;
    imageAlt?: Localized;
    code?: string;
    status?: Localized; // aviso corto junto al título, por ejemplo "Descontinuado"
    technologies: string [];
    links: ProjectLink [];
}
