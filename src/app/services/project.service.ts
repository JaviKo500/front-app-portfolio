import { Injectable } from '@angular/core';
import { Project } from '../interfaces/project.interface';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private _projects: Project [] = [
    {
      title: 'ec_validations',
      description: 'Paquete de código abierto para Dart y Flutter que valida cédula, RUC y números de teléfono del Ecuador. Sin dependencias externas y con demo interactiva.',
      image: 'ec-validations.webp',
      imageAlt: 'Demo interactiva del paquete ec_validations',
      technologies: ['Dart', 'Flutter'],
      links: [
        { label: 'Demo', url: 'https://ec-validations.netlify.app/' },
        { label: 'pub.dev', url: 'https://pub.dev/packages/ec_validations' },
        { label: 'Código', url: 'https://github.com/JaviKo500/ec_validations' }
      ]
    },
    {
      title: 'ec-validator-dni',
      description: 'Librería de código abierto en TypeScript, publicada en npm, que valida cédula y RUC del Ecuador (personas naturales, sociedades privadas y entidades públicas). Sin dependencias externas y con pruebas en Vitest.',
      code: "import { dniValidation } from 'ec-validator-dni';\n\nconst result = dniValidation('0105566046');\n// { isValid: true }",
      technologies: ['TypeScript', 'Node.js', 'Vitest'],
      links: [
        { label: 'npm', url: 'https://www.npmjs.com/package/ec-validator-dni' },
        { label: 'Código', url: 'https://github.com/JaviKo500/ec-validator-dni' }
      ]
    },
    {
      title: 'Tic Tac Toe',
      description: 'Juego de tres en raya con registro de jugadores, estadísticas y opciones de configuración.',
      image: 'tic-tac-toe.webp',
      imageAlt: 'Pantalla de inicio del juego Tic Tac Toe',
      technologies: ['Vue 3', 'TypeScript', 'Pinia', 'Tailwind CSS'],
      links: [
        { label: 'Código', url: 'https://github.com/JaviKo500/tic-tac-toe-game' }
      ]
    },
    {
      title: 'App Chat',
      description: 'Aplicación de chat en tiempo real con inicio de sesión, registro de cuentas y autenticación con JWT en backend y frontend.',
      image: 'chat-app.webp',
      imageAlt: 'Captura de la aplicación de chat',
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
