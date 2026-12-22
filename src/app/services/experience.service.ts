import { Injectable } from '@angular/core';
import { Education, Experience } from '../interfaces/experience.interface';

@Injectable({
  providedIn: 'root'
})
export class ExperienceService {

  private _experiences: Experience [] = [
    {
      role: 'Desarrollador',
      company: 'La Motora',
      period: 'oct. 2022 – actualidad',
      location: 'Ecuador · Jornada completa',
      highlights: [
        'Desarrollo backend y frontend de aplicaciones web para clientes de la empresa.',
        'Construcción de APIs y lógica de negocio con Node.js, TypeScript y Directus sobre PostgreSQL.',
        'Integración con servicios externos (pagos, mensajería por WhatsApp, correo) y despliegue con Docker en AWS.',
        'Pruebas de integración automatizadas y uso de herramientas de IA en el flujo de desarrollo.'
      ]
    },
    {
      role: 'Desarrollador de aplicaciones web y móviles',
      company: 'Profesional independiente',
      period: 'mar. 2022 – actualidad',
      highlights: [
        'Desarrollo de aplicaciones móviles con Flutter.',
        'Desarrollo de aplicaciones web con Node.js y Angular.',
        'Publicación de librerías de código abierto para validar cédula y RUC ecuatorianos.'
      ]
    }
  ];

  private _education: Education [] = [
    {
      title: 'Análisis de Sistemas',
      place: 'Instituto Superior Universitario Tecnológico del Azuay · Cuenca, Ecuador'
    },
    {
      title: 'Formación continua',
      place: 'Cursos en Udemy de Flutter, Node.js, NestJS, Vue, React y Angular'
    }
  ];

  private _languages: string [] = [
    'Español: nativo',
    'Inglés: intermedio alto'
  ];

  get experiences(){
    return [...this._experiences];
  }
  get education(){
    return [...this._education];
  }
  get languages(){
    return [...this._languages];
  }
}
