import { Component, input } from '@angular/core';

/**
 * Ilustración de unDraw en escala de grises.
 *
 *   <app-illustration name="programming" class="w-full aspect-[4/3]" />
 *
 * Los SVG están en public/assets/img/undraw y toman sus tonos de las
 * variables --ill-* de src/styles.css, por eso cambian con el tema.
 * Son decorativas: quedan ocultas para los lectores de pantalla.
 */
@Component({
  selector: 'app-illustration',
  host: { class: 'block' },
  template: `
    <svg class="size-full" aria-hidden="true">
      <use [attr.href]="'assets/img/undraw/' + name() + '.svg#art'" width="100%" height="100%" />
    </svg>
  `
})
export class IllustrationComponent {
  public readonly name = input.required<string>();
}
