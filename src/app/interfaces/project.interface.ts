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
    status?: string; // aviso corto junto al título, por ejemplo "Descontinuado"
    technologies: string [];
    links: ProjectLink [];
}
