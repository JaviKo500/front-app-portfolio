export interface ProjectLink {
    label: string;
    url: string;
}

export interface Project {
    title: string;
    description: string;
    image?: string;
    imageAlt?: string;
    code?: string;
    technologies: string [];
    links: ProjectLink [];
}
