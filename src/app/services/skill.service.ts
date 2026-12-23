import { Injectable } from '@angular/core';
import { Skill, TechLevel } from '../interfaces/skills.interface';
import { Interest, Aptitudes } from '../interfaces/interest_aptitud.interface';

@Injectable({
  providedIn: 'root'
})
export class SkillService {

  private _skills: Skill [] = [
    {
      title: { es: 'Desarrollo móvil', en: 'Mobile development' },
      subtitle: {
        es: 'Desarrollo aplicaciones para Android y iOS con Flutter, usando Riverpod para el manejo del estado y Firebase para autenticación, datos y notificaciones.',
        en: 'I build apps for Android and iOS with Flutter, using Riverpod for state management and Firebase for authentication, data and notifications.'
      },
      icons: ['flutter', 'dart']
    },
    {
      title: { es: 'Desarrollo backend', en: 'Backend development' },
      subtitle: {
        es: 'Construyo APIs y lógica de negocio con Node.js, TypeScript y Directus.',
        en: 'I build APIs and business logic with Node.js, TypeScript and Directus.'
      },
      icons: ['nodejs', 'typescript', 'directus']
    },
    {
      title: { es: 'Desarrollo frontend', en: 'Frontend development' },
      subtitle: {
        es: 'Desarrollo aplicaciones web con Vue. También he usado Angular y React en proyectos pequeños y personales.',
        en: 'I build web apps with Vue. I have also used Angular and React in small and personal projects.'
      },
      icons: ['vue']
    },
    {
      title: { es: 'Bases de datos', en: 'Databases' },
      subtitle: {
        es: 'PostgreSQL es mi base de datos principal. En aplicaciones móviles uso Firebase. En proyectos del trabajo también he usado MySQL y BigQuery.',
        en: 'PostgreSQL is my main database. In mobile apps I use Firebase. In work projects I have also used MySQL and BigQuery.'
      },
      icons: ['postgresql', 'firebase', 'mysql'],
      tools: ['PostgreSQL', 'Firebase', 'MySQL', 'BigQuery']
    },
    {
      title: { es: 'Integraciones', en: 'Integrations' },
      subtitle: {
        es: 'Conecto aplicaciones con servicios externos de mensajería, pagos y correo, y con sistemas de terceros por REST y SOAP.',
        en: 'I connect applications with external messaging, payment and email services, and with third-party systems over REST and SOAP.'
      },
      icons: [],
      tools: ['Twilio', 'ManyChat', 'REST', 'SOAP']
    },
    {
      title: { es: 'Servidores y despliegue', en: 'Servers and deployment' },
      subtitle: {
        es: 'Manejo lo básico de servidores en AWS y despliego aplicaciones con Docker.',
        en: 'I know the basics of AWS servers and deploy applications with Docker.'
      },
      icons: ['aws', 'docker']
    },
    {
      title: { es: 'Control de versiones', en: 'Version control' },
      subtitle: {
        es: 'Uso Git para el control de versiones, y GitHub y GitLab para alojar los repositorios.',
        en: 'I use Git for version control, and GitHub and GitLab to host repositories.'
      },
      icons: ['git', 'github', 'gitlab']
    },
    {
      title: { es: 'IA y automatización', en: 'AI and automation' },
      subtitle: {
        es: 'Uso asistentes de IA para desarrollar, construyo agentes y automatizo flujos de trabajo con n8n.',
        en: 'I use AI assistants for development, build agents and automate workflows with n8n.'
      },
      icons: ['claude', 'copilot', 'gemini', 'n8n'],
      tools: ['Claude', 'GitHub Copilot', 'Gemini', { es: 'Agentes de IA', en: 'AI agents' }, 'n8n']
    },
    {
      title: { es: 'Entorno de desarrollo', en: 'Development environment' },
      subtitle: {
        es: 'Las herramientas que uso a diario para programar, probar APIs y trabajar con bases de datos.',
        en: 'The tools I use every day to code, test APIs and work with databases.'
      },
      icons: ['vscode', 'postman', 'dbeaver', 'warp', 'docker'],
      tools: ['VS Code', 'Postman', 'DBeaver', 'Warp', 'Docker']
    }
  ];

  private _techLevels: TechLevel [] = [
    {
      level: { es: 'Domino', en: 'Proficient' },
      technologies: [
        { name: 'Flutter', icon: 'flutter' },
        { name: 'Riverpod', icon: 'riverpod' },
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'Directus', icon: 'directus' },
        { name: 'Vue', icon: 'vue' },
        { name: 'PostgreSQL', icon: 'postgresql' },
        { name: 'Firebase', icon: 'firebase' }
      ]
    },
    {
      level: {
        es: 'He usado en proyectos pequeños y personales',
        en: 'Used in small and personal projects'
      },
      technologies: [
        { name: 'Angular', icon: 'angular' },
        { name: 'React', icon: 'react' },
        { name: 'TanStack Query', icon: 'tanstack-query' },
        { name: 'PHP', icon: 'php' }
      ]
    },
    {
      level: { es: 'He probado', en: 'Tried' },
      technologies: [
        { name: 'Spring Boot', icon: 'spring' },
        { name: 'NestJS', icon: 'nestjs' },
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'Supabase', icon: 'supabase' }
      ]
    }
  ];

  private _interests: Interest [] = [
    {
      name: { es: 'Fútbol', en: 'Soccer' }
    },
    {
      name: { es: 'Ver películas', en: 'Watching movies' }
    },
    {
      name: { es: 'Escuchar música', en: 'Listening to music' }
    },
    {
      name: { es: 'Matemáticas', en: 'Math' }
    },
    {
      name: { es: 'Pescar', en: 'Fishing' }
    },
    {
      name: { es: 'Viajar', en: 'Traveling' }
    },
  ];

  private _aptitudes: Aptitudes [] = [
    {
      name: { es: 'Pasión por el código', en: 'Passion for code' }
    },
    {
      name: { es: 'Aprendizaje rápido', en: 'Fast learning' }
    },
    {
      name: { es: 'Capacidad de adaptación', en: 'Adaptability' }
    },
    {
      name: { es: 'Proactividad', en: 'Proactivity' }
    },
    {
      name: { es: 'Perseverancia', en: 'Perseverance' }
    },
    {
      name: { es: 'Trabajo en equipo', en: 'Teamwork' }
    },
  ];

  get skills(){
    return [...this._skills];
  }
  get techLevels(){
    return [...this._techLevels];
  }
  get interests(){
    return [...this._interests];
  }
  get aptitudes(){
    return [...this._aptitudes];
  }
  constructor() { }

}
