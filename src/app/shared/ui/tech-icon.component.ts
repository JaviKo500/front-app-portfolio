import { Component, input } from '@angular/core';

/**
 * Icono de una tecnología (skill-icons), en public/assets/icons/skills.
 * Usa siempre la ficha oscura (-dark), que se lee bien en gris en ambos temas.
 * Se ve en gris y recupera su color al pasar el cursor por el elemento
 * padre que tenga la clase "group".
 *
 *   <app-tech-icon name="flutter" />
 */
@Component({
  selector: 'app-tech-icon',
  host: { class: 'inline-block' },
  template: `
    <img
      [src]="'assets/icons/skills/' + name() + '-dark.svg'"
      [width]="size()" [height]="size()" alt="" loading="lazy"
      class="rounded-[23%] grayscale contrast-125 transition dark:ring-1 dark:ring-line duration-(--duration-base) group-hover:grayscale-0 group-hover:contrast-100 group-focus-within:grayscale-0 group-focus-within:contrast-100">
  `
})
export class TechIconComponent {
  public readonly name = input.required<string>();
  public readonly size = input(40);

}
