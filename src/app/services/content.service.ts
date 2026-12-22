import { Injectable } from '@angular/core';
import { CaseStudy, NavLink, Stat, Step } from '../interfaces/content.interface';

/**
 * Textos generales de la página: navegación, hero, historia y las secciones
 * "Qué obtienes", "Cómo trabajo" y "Casos de estudio".
 * Para actualizar un texto, edítalo aquí; no hace falta tocar el HTML.
 */
@Injectable({
  providedIn: 'root'
})
export class ContentService {

  public readonly name = 'Javier Gutierrez';
  public readonly location = 'Cuenca, Ecuador';
  public readonly email = 'javikogutierrez64@gmail.com';
  public readonly cvUrl = 'assets/docs/CV_Javier_Gutierrez.pdf';
  public readonly availability = 'Disponible para freelance';

  public readonly navLinks: NavLink [] = [
    { label: 'Historia', section: 'historia' },
    { label: 'Proyectos', section: 'proyectos' },
    { label: 'Experiencia', section: 'experiencia' },
    { label: 'Herramientas', section: 'herramientas' },
    { label: 'Contacto', section: 'contacto' }
  ];

  // Hero
  public readonly tagline = 'Desarrollador de aplicaciones móviles y web';
  public readonly roles = ['Apps móviles', 'Apps web', 'Backend y APIs'];

  // Mi historia
  public readonly storyLead = 'Soy desarrollador en Cuenca, Ecuador, con más de 4 años de experiencia.';
  public readonly story = [
    'Construyo aplicaciones móviles con Flutter y aplicaciones web con Node.js, TypeScript, Vue y Directus sobre PostgreSQL. También manejo lo básico de servidores en AWS para desplegar lo que desarrollo.',
    'Actualmente trabajo en La Motora y mantengo librerías de código abierto para validar cédula y RUC ecuatorianos.'
  ];

  // Qué obtienes
  // TODO: reemplazar estas tres frases y el texto por los tuyos.
  public readonly benefitLines = ['Lorem ipsum dolor', 'Sit amet consectetur', 'Adipiscing elit'];
  public readonly benefitText = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
  // TODO: revisar las cifras. Salen de tu contenido actual (experiencia, librerías y plataformas).
  public readonly stats: Stat [] = [
    { value: 4, prefix: '+', label: 'Años de experiencia' },
    { value: 2, label: 'Librerías de código abierto' },
    { value: 2, label: 'Plataformas: móvil y web' }
  ];

  // Cómo trabajo
  // TODO: reemplazar los pasos y sus descripciones por tu forma de trabajar.
  public readonly steps: Step [] = [
    { title: 'Entender', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { title: 'Planificar', description: 'Sed do eiusmod tempor incididunt ut labore et dolore.' },
    { title: 'Construir', description: 'Ut enim ad minim veniam, quis nostrud exercitation.' },
    { title: 'Entregar', description: 'Duis aute irure dolor in reprehenderit in voluptate.' }
  ];

  // Casos de estudio
  // TODO: reemplazar por casos reales (título y resumen).
  public readonly caseStudies: CaseStudy [] = [
    { title: 'Lorem ipsum dolor sit amet', summary: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
    { title: 'Ut enim ad minim veniam', summary: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip.' },
    { title: 'Duis aute irure dolor', summary: 'In reprehenderit in voluptate velit esse cillum dolore.' }
  ];
}
