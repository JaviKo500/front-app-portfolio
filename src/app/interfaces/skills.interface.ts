export interface Skill {
    title: string;
    subtitle: string;
    description?: string [];
    icons: string [];
    tools?: string []; // herramientas sin icono: se muestran como etiquetas de texto
}

export interface Technology {
    name: string;
    icon: string;
}

export interface TechLevel {
    level: string;
    technologies: Technology [];
}
