import type { Content } from './es';

/** Textos de la página en inglés. */
export const en: Content = {
  meta: {
    locale: 'en_US',
    title: 'Javier Gutierrez | Portfolio',
    description: 'Portfolio of Javier Gutierrez, a mobile and web app developer in Cuenca, Ecuador: experience, skills, projects and contact.'
  },
  availability: 'Available for freelance work',
  nav: {
    label: 'Main',
    story: 'Story',
    projects: 'Projects',
    experience: 'Experience',
    tools: 'Tools',
    contact: 'Contact',
    language: 'Language',
    lightMode: 'Switch to light mode',
    darkMode: 'Switch to dark mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu'
  },
  hero: {
    tagline: 'Full stack developer focused on backend and integrations',
    roles: ['Mobile apps', 'Web apps', 'Backend & APIs'],
    photoAlt: 'Photo of Javier Gutierrez',
    projectsButton: 'View projects',
    cvButton: 'Download CV',
    cvUrl: 'assets/docs/CV_Javier_Gutierrez_EN.pdf'
  },
  benefits: {
    title: 'What',
    titleMuted: 'you get',
    lines: ['Mobile and web apps', 'Backend and deployment', 'Tested code'],
    text: 'I build the whole application, from backend to deployment. I choose the technologies based on the project and the problem to solve; I usually work with Flutter, Vue, Node.js and PostgreSQL.'
  },
  story: {
    title: 'My',
    titleMuted: 'story',
    lead: 'I started programming at my technical institute, with Java. Today I have more than 4 years of experience as a developer in Cuenca, Ecuador.',
    paragraphs: [
      'What I enjoy most is backend work: designing APIs, modeling data and integrating external services so that different systems work together. I also build mobile apps with Flutter and web apps with Vue.',
      'I currently work at La Motora and maintain open source libraries that validate Ecuadorian national ID (cédula) and tax ID (RUC) numbers.'
    ]
  },
  projects: {
    title: 'Projects',
    intro: 'Public projects I have built: open source libraries and personal apps.',
    linkLabel: (link, project) => `${project}: ${link}`
  },
  process: {
    title: 'How',
    titleMuted: 'I work',
    steps: [
      { title: 'Understand', description: 'We go over what you need and what problem the application solves before I write any code.' },
      { title: 'Plan', description: 'I define the scope, technologies and deliverables so you know what to expect.' },
      { title: 'Build', description: 'I develop in stages and show you progress you can try out.' },
      { title: 'Deliver', description: 'I deploy the application and hand over code that is ready to maintain.' },
      { title: 'Support', description: 'I provide a warranty and follow-up on the delivered work for an agreed period.' }
    ]
  },
  caseStudies: {
    title: 'Case',
    titleMuted: 'studies'
  },
  experience: {
    title: 'Experience',
    education: 'Education',
    languages: 'Languages'
  },
  tools: {
    title: 'Tools',
    technologies: 'Technologies',
    aptitudes: 'Strengths',
    interests: 'Interests'
  },
  contact: {
    title: 'Have a project?',
    titleMuted: 'Let’s talk.',
    writeMe: 'You can also email me at',
    name: 'Name',
    message: 'Message',
    messagePlaceholder: 'Tell me what you need',
    submit: 'Write email',
    submitHint: 'Your email app will open with the message ready to send.',
    emailSubject: name => `Contact from your portfolio: ${name}`
  },
  footer: {
    rights: 'All rights reserved.',
    visit: 'visit',
    visits: 'visits'
  }
};
