/**
 * Textos de la página en español. Los de proyectos, experiencia y habilidades están en src/app/services.
 * Las demás traducciones siguen la forma de este objeto: si falta un texto, el build falla.
 */
export const es = {
  // Buscadores y vista previa al compartir. scripts/spa-routes.mjs los escribe en el HTML publicado.
  meta: {
    locale: 'es_EC',
    title: 'Javier Gutierrez | Portafolio',
    description: 'Portafolio de Javier Gutierrez, desarrollador de aplicaciones móviles y web en Cuenca, Ecuador: experiencia, habilidades, proyectos y contacto.'
  },
  availability: 'Disponible para freelance',
  nav: {
    label: 'Principal',
    story: 'Historia',
    projects: 'Proyectos',
    experience: 'Experiencia',
    tools: 'Herramientas',
    contact: 'Contacto',
    language: 'Idioma',
    lightMode: 'Cambiar a modo claro',
    darkMode: 'Cambiar a modo oscuro',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú'
  },
  hero: {
    tagline: 'Desarrollador full stack, con foco en backend e integraciones',
    roles: ['Apps móviles', 'Apps web', 'Backend y APIs'],
    photoAlt: 'Foto de Javier Gutierrez',
    projectsButton: 'Ver proyectos',
    cvButton: 'Descargar CV',
    cvUrl: 'assets/docs/CV_Javier_Gutierrez.pdf'
  },
  // TODO: revisar estos textos (borrador). La última frase de "lines" sale en gris.
  benefits: {
    title: 'Qué',
    titleMuted: 'obtienes',
    lines: ['Apps móviles y web', 'Backend y despliegue', 'Código con pruebas'],
    text: 'Desarrollo la aplicación completa, del backend al despliegue. Elijo las tecnologías según el proyecto y el problema a resolver; suelo trabajar con Flutter, Vue, Node.js y PostgreSQL.'
  },
  story: {
    title: 'Mi',
    titleMuted: 'historia',
    lead: 'Empecé a programar en el instituto tecnológico, con Java. Hoy llevo más de 4 años como desarrollador en Cuenca, Ecuador.',
    paragraphs: [
      'Lo que más disfruto es el backend: diseñar APIs, modelar datos e integrar servicios externos para que distintos sistemas trabajen juntos. También construyo aplicaciones móviles con Flutter y aplicaciones web con Vue.',
      'Actualmente trabajo en La Motora y mantengo librerías de código abierto para validar cédula y RUC ecuatorianos.'
    ]
  },
  projects: {
    title: 'Proyectos',
    intro: 'Proyectos públicos que he desarrollado: librerías de código abierto y aplicaciones personales.',
    linkLabel: (link: string, project: string): string => `${link} de ${project}`
  },
  // TODO: revisar estos pasos (borrador) para que reflejen tu forma de trabajar.
  process: {
    title: 'Cómo',
    titleMuted: 'trabajo',
    steps: [
      { title: 'Entender', description: 'Reviso contigo qué necesitas y qué problema resuelve la aplicación antes de escribir código.' },
      { title: 'Planificar', description: 'Defino el alcance, las tecnologías y las entregas para que sepas qué esperar.' },
      { title: 'Construir', description: 'Desarrollo por partes y te muestro avances que puedes probar.' },
      { title: 'Entregar', description: 'Despliego la aplicación y te dejo el código listo para mantenerlo.' },
      { title: 'Acompañar', description: 'Doy garantía y seguimiento de lo entregado durante un tiempo acordado.' }
    ]
  },
  caseStudies: {
    title: 'Casos de',
    titleMuted: 'estudio'
  },
  experience: {
    title: 'Experiencia',
    education: 'Formación',
    languages: 'Idiomas'
  },
  tools: {
    title: 'Herramientas',
    technologies: 'Tecnologías',
    aptitudes: 'Aptitudes',
    interests: 'Intereses'
  },
  contact: {
    title: '¿Tienes un proyecto?',
    titleMuted: 'Hablemos.',
    writeMe: 'También puedes escribirme a',
    name: 'Nombre',
    message: 'Mensaje',
    messagePlaceholder: 'Cuéntame qué necesitas',
    submit: 'Escribir correo',
    submitHint: 'Se abrirá tu aplicación de correo con el mensaje listo.',
    emailSubject: (name: string): string => `Contacto desde el portafolio: ${name}`
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    visit: 'visita',
    visits: 'visitas'
  }
};

export type Content = typeof es;
