import { Injectable } from '@angular/core';
import { CaseStudy, NavLink, Stat } from '../interfaces/content.interface';

/**
 * Datos generales de la página que no dependen del idioma.
 * Los textos (hero, historia, "Qué obtienes", "Cómo trabajo", botones...) están en
 * src/app/i18n/es.ts y en.ts; no hace falta tocar el HTML.
 */
@Injectable({
  providedIn: 'root'
})
export class ContentService {

  public readonly name = 'Javier Gutierrez';
  public readonly location = 'Cuenca, Ecuador';
  public readonly email = 'javikogutierrez64@gmail.com';

  public readonly navLinks: NavLink [] = [
    { label: 'story', section: 'historia' },
    { label: 'projects', section: 'proyectos' },
    { label: 'experience', section: 'experiencia' },
    { label: 'tools', section: 'herramientas' },
    { label: 'contact', section: 'contacto' }
  ];

  // Qué obtienes
  // TODO: revisar las cifras. Salen de tu contenido actual (experiencia, librerías y plataformas).
  public readonly stats: Stat [] = [
    { value: 4, prefix: { es: '+', en: '' }, suffix: { es: '', en: '+' }, label: { es: 'Años de experiencia', en: 'Years of experience' } },
    { value: 2, label: { es: 'Librerías de código abierto', en: 'Open source libraries' } },
    { value: 2, label: { es: 'Plataformas: móvil y web', en: 'Platforms: mobile and web' } }
  ];

  // Casos de estudio
  // TODO: la sección está oculta. Reemplazar por casos reales (título y resumen, en cada idioma) antes de mostrarla.
  public readonly caseStudies: CaseStudy [] = [
    { title: 'Lorem ipsum dolor sit amet', summary: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
    { title: 'Ut enim ad minim veniam', summary: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip.' },
    { title: 'Duis aute irure dolor', summary: 'In reprehenderit in voluptate velit esse cillum dolore.' }
  ];
}
