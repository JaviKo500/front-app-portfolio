import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageService } from './services/language.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html'
})
export class App {
  constructor() {
    // Se crea aquí para que lea el idioma desde la primera navegación.
    inject(LanguageService);
  }
}
