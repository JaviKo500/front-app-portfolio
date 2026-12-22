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
  // TODO: revisar estos textos (borrador). La última frase sale en gris.
  public readonly benefitLines = ['Apps móviles y web', 'Backend y despliegue', 'Código con pruebas'];
  public readonly benefitText = 'Desarrollo la aplicación completa, del backend al despliegue. Elijo las tecnologías según el proyecto y el problema a resolver; suelo trabajar con Flutter, Vue, Node.js y PostgreSQL.';
  // TODO: revisar las cifras. Salen de tu contenido actual (experiencia, librerías y plataformas).
  public readonly stats: Stat [] = [
    { value: 4, prefix: '+', label: 'Años de experiencia' },
    { value: 2, label: 'Librerías de código abierto' },
    { value: 2, label: 'Plataformas: móvil y web' }
  ];

  // Cómo trabajo
  // TODO: revisar estos pasos (borrador) para que reflejen tu forma de trabajar.
  public readonly steps: Step [] = [
    { title: 'Entender', description: 'Reviso contigo qué necesitas y qué problema resuelve la aplicación antes de escribir código.' },
    { title: 'Planificar', description: 'Defino el alcance, las tecnologías y las entregas para que sepas qué esperar.' },
    { title: 'Construir', description: 'Desarrollo por partes y te muestro avances que puedes probar.' },
    { title: 'Entregar', description: 'Despliego la aplicación y te dejo el código listo para mantenerlo.' },
    { title: 'Acompañar', description: 'Doy garantía y seguimiento de lo entregado durante un tiempo acordado.' }
  ];

  // Casos de estudio
  // TODO: la sección está oculta. Reemplazar por casos reales (título y resumen) antes de mostrarla.
  public readonly caseStudies: CaseStudy [] = [
    { title: 'Lorem ipsum dolor sit amet', summary: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
    { title: 'Ut enim ad minim veniam', summary: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip.' },
    { title: 'Duis aute irure dolor', summary: 'In reprehenderit in voluptate velit esse cillum dolore.' }
  ];
}
