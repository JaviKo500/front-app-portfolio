import { Injectable } from '@angular/core';
import { Localized } from '../i18n/languages';
import { Education, Experience } from '../interfaces/experience.interface';

@Injectable({
  providedIn: 'root'
})
export class ExperienceService {

  private _experiences: Experience [] = [
    {
      role: { es: 'Desarrollador', en: 'Developer' },
      company: 'La Motora',
      period: { es: 'oct. 2022 – actualidad', en: 'Oct 2022 – Present' },
      location: { es: 'Ecuador · Jornada completa', en: 'Ecuador · Full-time' },
      highlights: {
        es: [
          'Desarrollo backend y frontend de aplicaciones web para clientes de la empresa.',
          'Construcción de APIs y lógica de negocio con Node.js, TypeScript y Directus sobre PostgreSQL.',
          'Integración con servicios externos (pagos, mensajería por WhatsApp, correo) y despliegue con Docker en AWS.',
          'Pruebas de integración automatizadas y uso de herramientas de IA en el flujo de desarrollo.'
        ],
        en: [
          'Backend and frontend development of web applications for the company’s clients.',
          'APIs and business logic built with Node.js, TypeScript and Directus on PostgreSQL.',
          'Integration with external services (payments, WhatsApp messaging, email) and deployment with Docker on AWS.',
          'Automated integration tests and use of AI tools in the development workflow.'
        ]
      }
    },
    {
      role: {
        es: 'Desarrollador de aplicaciones web y móviles',
        en: 'Web and mobile app developer'
      },
      company: { es: 'Profesional independiente', en: 'Freelance' },
      period: { es: 'mar. 2022 – actualidad', en: 'Mar 2022 – Present' },
      highlights: {
        es: [
          'Desarrollo de aplicaciones móviles con Flutter.',
          'Desarrollo de aplicaciones web con Node.js y Angular.',
          'Publicación de librerías de código abierto para validar cédula y RUC ecuatorianos.'
        ],
        en: [
          'Mobile app development with Flutter.',
          'Web app development with Node.js and Angular.',
          'Published open source libraries that validate Ecuadorian national ID (cédula) and tax ID (RUC) numbers.'
        ]
      }
    }
  ];

  private _education: Education [] = [
    {
      title: { es: 'Análisis de Sistemas', en: 'Systems Analysis' },
      place: 'Instituto Superior Universitario Tecnológico del Azuay · Cuenca, Ecuador'
    },
    {
      title: { es: 'Formación continua', en: 'Continuing education' },
      place: {
        es: 'Cursos en Udemy de Flutter, Node.js, NestJS, Vue, React y Angular',
        en: 'Udemy courses in Flutter, Node.js, NestJS, Vue, React and Angular'
      }
    }
  ];

  private _languages: Localized [] = [
    { es: 'Español: nativo', en: 'Spanish: native' },
    { es: 'Inglés: intermedio alto', en: 'English: upper intermediate' }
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
