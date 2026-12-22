export interface Skill {
    title: string;
    subtitle: string;
    description?: string [];
    icons: string [];
}

export interface Technology {
    name: string;
    icon: string;
}

export interface TechLevel {
    level: string;
    technologies: Technology [];
}
