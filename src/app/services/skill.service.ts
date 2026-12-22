import { Injectable } from '@angular/core';
import { Skill, TechLevel } from '../interfaces/skills.interface';
import { Interest, Aptitudes } from '../interfaces/interest_aptitud.interface';

@Injectable({
  providedIn: 'root'
})
export class SkillService {

  private _skills: Skill [] = [
    {
      title: 'Desarrollo móvil',
      subtitle: 'Desarrollo aplicaciones para Android y iOS con Flutter, usando Riverpod para el manejo de estado y Firebase para autenticación, datos y notificaciones.',
      icons: ['flutter', 'dart']
    },
    {
      title: 'Desarrollo backend',
      subtitle: 'Construyo APIs y lógica de negocio con Node.js, TypeScript y Directus.',
      icons: ['nodejs', 'typescript', 'directus']
    },
    {
      title: 'Desarrollo frontend',
      subtitle: 'Desarrollo aplicaciones web con Vue. También he usado Angular y React en proyectos pequeños y personales.',
      icons: ['vue']
    },
    {
      title: 'Bases de datos',
      subtitle: 'PostgreSQL es mi base de datos principal. En aplicaciones móviles uso Firebase. En proyectos del trabajo también he usado MySQL y BigQuery.',
      icons: ['postgresql', 'firebase', 'mysql'],
      tools: ['PostgreSQL', 'Firebase', 'MySQL', 'BigQuery']
    },
    {
      title: 'Integraciones',
      subtitle: 'Conecto aplicaciones con servicios externos de mensajería, pagos y correo, y con sistemas de terceros por REST y SOAP.',
      icons: [],
      tools: ['Twilio', 'ManyChat', 'REST', 'SOAP']
    },
    {
      title: 'Servidores y despliegue',
      subtitle: 'Manejo lo básico de servidores en AWS y despliego aplicaciones con Docker.',
      icons: ['aws', 'docker']
    },
    {
      title: 'Control de versiones',
      subtitle: 'Uso git para el control de versiones de mi código, además uso GitHub y GitLab para el alojamiento de código remoto.',
      icons: ['git', 'github', 'gitlab']
    },
    {
      title: 'IA y automatización',
      subtitle: 'Uso asistentes de IA para desarrollar, construyo agentes y automatizo flujos de trabajo con n8n.',
      icons: ['claude', 'copilot', 'gemini', 'n8n'],
      tools: ['Claude', 'GitHub Copilot', 'Gemini', 'Agentes de IA', 'n8n']
    },
    {
      title: 'Entorno de desarrollo',
      subtitle: 'Las herramientas que uso a diario para programar, probar APIs y trabajar con bases de datos.',
      icons: ['vscode', 'postman', 'dbeaver', 'warp', 'docker'],
      tools: ['VS Code', 'Postman', 'DBeaver', 'Warp', 'Docker']
    }
  ];

  private _techLevels: TechLevel [] = [
    {
      level: 'Domino',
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
      level: 'He usado en proyectos pequeños y personales',
      technologies: [
        { name: 'Angular', icon: 'angular' },
        { name: 'React', icon: 'react' },
        { name: 'TanStack Query', icon: 'tanstack-query' },
        { name: 'PHP', icon: 'php' }
      ]
    },
    {
      level: 'He probado',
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
      name: 'Fútbol'
    },
    {
      name: 'Ver películas'
    },
    {
      name: 'Escuchar música'
    },
    {
      name: 'Matemáticas'
    },
    {
      name: 'Pescar'
    },
    {
      name: 'Viajar'
    },
  ];

  private _aptitudes: Aptitudes [] = [
    {
      name: 'Me apasiona el código'
    },
    {
      name: 'Rápido aprendizaje'
    },
    {
      name: 'Capacidad de adaptación'
    },
    {
      name: 'Proactivo'
    },
    {
      name: 'Perseverante'
    },
    {
      name: 'Trabajo en equipo'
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
