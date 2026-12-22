export interface NavLink {
    label: string;
    section: string; // id de la sección a la que salta
}

export interface Stat {
    value: number;
    prefix?: string;
    suffix?: string;
    label: string;
}

export interface Step {
    title: string;
    description: string;
}

export interface CaseStudy {
    title: string;
    summary: string;
}
