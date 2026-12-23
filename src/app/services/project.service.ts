import { Injectable } from '@angular/core';
import { Project } from '../interfaces/project.interface';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private _projects: Project [] = [
    {
      title: 'Tipo+',
      description: {
        es: 'App móvil para guardar el tipo de sangre y la cédula de cada familiar y tenerlos a mano cuando te los piden. Los datos se guardan solo en el teléfono, sin cuentas ni servidor, y se copian a otro teléfono con códigos QR, sin internet.',
        en: 'Mobile app that stores the blood type and national ID of each family member and keeps them at hand when you are asked for them. Data is saved only on the phone, with no accounts or server, and is copied to another phone with QR codes, without internet.'
      },
      image: 'tipo-plus.webp',
      imageAlt: {
        es: 'Pantallas de la app Tipo+: nueva persona, ajustes y privacidad',
        en: 'Screens of the Tipo+ app: new person, settings and privacy'
      },
      technologies: ['Angular Native', 'Expo', 'SQLite', 'Tailwind CSS'],
      links: [
        { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/JaviKo500/blood-app' }
      ]
    },
    {
      title: 'ec_validations',
      description: {
        es: 'Paquete de código abierto para Dart y Flutter que valida cédula, RUC y números de teléfono del Ecuador. Sin dependencias externas y con demo interactiva.',
        en: 'Open source package for Dart and Flutter that validates Ecuadorian national IDs (cédula), tax IDs (RUC) and phone numbers. No external dependencies, with an interactive demo.'
      },
      image: 'ec-validations.webp',
      imageAlt: {
        es: 'Demo interactiva del paquete ec_validations',
        en: 'Interactive demo of the ec_validations package'
      },
      technologies: ['Dart', 'Flutter'],
      links: [
        { label: 'Demo', url: 'https://ec-validations.netlify.app/' },
        { label: 'pub.dev', url: 'https://pub.dev/packages/ec_validations' },
        { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/JaviKo500/ec_validations' }
      ]
    },
    {
      title: 'ec-validator-dni',
      description: {
        es: 'Librería de código abierto en TypeScript, publicada en npm, que valida cédula y RUC del Ecuador (personas naturales, sociedades privadas y entidades públicas). Sin dependencias externas y con pruebas en Vitest.',
        en: 'Open source TypeScript library, published on npm, that validates Ecuadorian national IDs (cédula) and tax IDs (RUC) for individuals, private companies and public entities. No external dependencies, tested with Vitest.'
      },
      code: "import { dniValidation } from 'ec-validator-dni';\n\nconst result = dniValidation('0105566046');\n// { isValid: true }",
      technologies: ['TypeScript', 'Node.js', 'Vitest'],
      links: [
        { label: 'npm', url: 'https://www.npmjs.com/package/ec-validator-dni' },
        { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/JaviKo500/ec-validator-dni' }
      ]
    },
    {
      title: 'Tic Tac Toe',
      description: {
        es: 'Juego de tres en raya con registro de jugadores, estadísticas y opciones de configuración.',
        en: 'Tic-tac-toe game with player registration, statistics and configuration options.'
      },
      image: 'tic-tac-toe.webp',
      imageAlt: {
        es: 'Pantalla de inicio del juego Tic Tac Toe',
        en: 'Home screen of the Tic Tac Toe game'
      },
      technologies: ['Vue 3', 'TypeScript', 'Pinia', 'Tailwind CSS'],
      links: [
        { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/JaviKo500/tic-tac-toe-game' }
      ]
    },
    {
      title: 'App Chat',
      status: { es: 'Descontinuado', en: 'Discontinued' },
      description: {
        es: 'Aplicación de chat en tiempo real con inicio de sesión, registro de cuentas y autenticación con JWT en backend y frontend.',
        en: 'Real-time chat application with login, account registration and JWT authentication on backend and frontend.'
      },
      image: 'chat-app.webp',
      imageAlt: { es: 'Captura de la aplicación de chat', en: 'Screenshot of the chat application' },
      technologies: ['Angular', 'Node.js', 'Socket.IO', 'MongoDB'],
      links: [
        { label: 'Demo', url: 'https://velvety-lamington-44ff23.netlify.app/' }
      ]
    }
  ];

  get projects(){
    return [...this._projects];
  }
}
